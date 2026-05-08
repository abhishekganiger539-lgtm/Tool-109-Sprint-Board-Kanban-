from flask import Flask, request, jsonify
from flask_cors import CORS
from services.groq_client import GroqClient
import os

app = Flask(__name__)
CORS(app)
groq_client = GroqClient()
 
@app.errorhandler(ValueError)
def handle_value_error(e):
    return jsonify({"error": str(e)}), 400

@app.errorhandler(Exception)
def handle_exception(e):
    return jsonify({"error": "An unexpected error occurred", "details": str(e)}), 500

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "healthy"}), 200

@app.route('/describe', methods=['POST'])
def describe():
    data = request.json
    title = data.get('title')
    prompt = f"Generate a short, professional Kanban task description for the following task title: {title}"
    description = groq_client.get_completion(prompt)
    return jsonify({"description": description})

@app.route('/recommend', methods=['POST'])
def recommend():
    data = request.json
    title = data.get('title')
    description = data.get('description')
    prompt = f"Given a Kanban task with title '{title}' and description '{description}', recommend the most appropriate status (TODO, IN_PROGRESS, DONE) and priority (LOW, MEDIUM, HIGH). Return as JSON: {{\"status\": \"...\", \"priority\": \"...\"}}"
    recommendation = groq_client.get_completion(prompt)
    return jsonify({"recommendation": recommendation})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)

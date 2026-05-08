# Tool-109 — Sprint Board (Kanban)

Tool-109 is a real-world, AI-powered Kanban web application built as an internship capstone project. It features a robust Spring Boot backend, a React + Vite frontend, and an AI microservice for task recommendations.

## Tech Stack
- **Backend**: Java 17, Spring Boot 3.x, Spring Security + JWT, Flyway, PostgreSQL 15, Redis 7.
- **AI Service**: Python 3.11, Flask 3.x, Groq API (LLaMA-3.3-70b).
- **Frontend**: React 18, Vite, Tailwind CSS, Axios.
- **Infrastructure**: Docker & Docker Compose.

## Key Features
- **Kanban Board**: Drag-and-drop task management (TODO, In Progress, Done).
- **Authentication**: JWT-based login and Role-Based Access Control (RBAC).
- **AI Integration**: Automatic task description generation and status recommendations via Groq AI.
- **Auditing**: Automated creation and modification timestamps for all tasks.

## Getting Started

### Prerequisites
- Docker & Docker Compose installed.

### Setup & Running
1. Clone the repository.
2. Create a `.env` file from `.env.example` and add your `GROQ_API_KEY`.
3. Run the following command from the root directory:
   ```bash
   docker-compose up --build
   ```
4. Access the applications:
   - **Frontend**: `http://localhost` (or the port defined in your configuration).
   - **Backend API**: `http://localhost:8080/api`.
   - **Swagger UI**: `http://localhost:8080/swagger-ui.html`.

## Team Roles
- **Java Developer 1**: Spring Boot setup, Service layer, JWT auth, Docker Compose, data seeder, README.md.
- **Java Developer 2**: DB schema (Flyway), Repository layer, full React frontend, email notifications.
- **AI Developer 1**: Flask setup, prompt templates, AI endpoints.
- **AI Developer 2**: GroqClient, security review, prompt tuning.
- **Security Reviewer**: Security testing and validation.

## License
MIT License.

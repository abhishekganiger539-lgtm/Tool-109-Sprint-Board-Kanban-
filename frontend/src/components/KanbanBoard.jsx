import React, { useState, useEffect } from 'react';
import TaskService from '../services/task.service';
import AuthService from '../services/auth.service';
import { Plus, Trash2, BrainCircuit, Loader2 } from 'lucide-react';

const KanbanBoard = ({ onLogout }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', status: 'TODO', priority: 'MEDIUM' });
  const [aiLoading, setAiLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const response = await TaskService.getTasks();
      // Safety check for backend response format
      setTasks(Array.isArray(response.data.content) ? response.data.content : []);
    } catch (err) {
      console.error("Failed to load tasks:", err);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await TaskService.createTask(newTask);
      setIsModalOpen(false);
      setNewTask({ title: '', description: '', status: 'TODO', priority: 'MEDIUM' });
      loadTasks();
    } catch (err) {
      console.error("Task creation error:", err);
      const status = err.response?.status;
      const data = err.response?.data;
      
      if (data && typeof data === 'object' && !data.message) {
        const errorMessages = Object.entries(data)
          .map(([field, msg]) => `${field}: ${msg}`)
          .join(', ');
        setError(`Validation Error (${status}): ${errorMessages}`);
      } else {
        setError(data?.message ? `Error (${status}): ${data.message}` : `Failed to create task (Status: ${status || 'Network Error'}).`);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await TaskService.deleteTask(id);
      loadTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAiDescribe = async () => {
    if (!newTask.title) return;
    setAiLoading(true);
    try {
      const response = await TaskService.getAiDescription(newTask.title);
      setNewTask({ ...newTask, description: response.data.description });
    } catch (err) {
      console.error(err);
    } finally {
      setAiLoading(false);
    }
  };

  const columns = ['TODO', 'IN_PROGRESS', 'DONE'];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0c] flex items-center justify-center">
        <Loader2 className="text-blue-500 animate-spin" size={48} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white p-8">
      <header className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-black tracking-tighter bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            SPRINT BOARD
          </h1>
          <p className="text-gray-500 font-medium">Manage your team's workflow</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold transition-all shadow-lg shadow-blue-900/20"
          >
            <Plus size={20} /> Create Task
          </button>
          <button 
            onClick={onLogout}
            className="px-6 py-3 bg-red-600/10 text-red-400 border border-red-500/20 rounded-xl hover:bg-red-600/20 transition-all font-bold"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {columns.map((col) => (
          <div key={col} className="bg-white/5 rounded-2xl p-6 border border-white/10 flex flex-col gap-4">
            <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest px-2">{col.replace('_', ' ')}</h3>
            <div className="flex flex-col gap-4 min-h-[500px]">
              {tasks
                .filter((t) => t.status === col)
                .map((task) => (
                  <div
                    key={task.id}
                    className="group bg-[#161618] p-5 rounded-xl border border-white/5 hover:border-blue-500/50 transition-all shadow-xl"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span
                        className={`text-[10px] font-bold px-2 py-1 rounded-md ${
                          task.priority === 'HIGH' ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'
                        }`}
                      >
                        {task.priority}
                      </span>
                      <button onClick={() => handleDeleteTask(task.id)} className="text-gray-600 hover:text-red-400 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <h4 className="font-bold text-lg mb-2">{task.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{task.description}</p>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#161618] w-full max-w-lg p-8 rounded-2xl border border-white/10 shadow-2xl animate-in fade-in zoom-in duration-200">
            <h2 className="text-2xl font-bold mb-6">New Task</h2>
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg mb-4 text-sm font-medium">
                {error}
              </div>
            )}
            <form onSubmit={handleCreateTask} className="space-y-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Task Title"
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                />
                <button
                  type="button"
                  onClick={handleAiDescribe}
                  disabled={aiLoading}
                  className="px-4 bg-purple-600/20 text-purple-400 border border-purple-500/30 rounded-lg hover:bg-purple-600/30 transition-all flex items-center gap-2"
                >
                  {aiLoading ? <Loader2 className="animate-spin" size={18} /> : <BrainCircuit size={18} />} AI
                </button>
              </div>
              <textarea
                placeholder="Description"
                rows="4"
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
              />
              <div className="flex gap-4">
                <select
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none"
                  value={newTask.status}
                  onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
                >
                  <option value="TODO">TODO</option>
                  <option value="IN_PROGRESS">IN PROGRESS</option>
                  <option value="DONE">DONE</option>
                </select>
                <select
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none"
                  value={newTask.priority}
                  onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                >
                  <option value="LOW">LOW</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HIGH">HIGH</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-lg font-bold transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={submitting}
                  className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-bold transition-all flex items-center justify-center gap-2"
                >
                  {submitting ? <Loader2 className="animate-spin" size={20} /> : 'Create Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default KanbanBoard;

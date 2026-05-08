import axios from 'axios';
import AuthService from './auth.service';

const API_URL = import.meta.env.VITE_API_BASE_URL + '/tasks';
const AI_URL = import.meta.env.VITE_AI_API_BASE_URL;

const authHeader = () => {
  const user = AuthService.getCurrentUser();
  if (user && user.token) {
    return { Authorization: 'Bearer ' + user.token };
  } else {
    return {};
  }
};

const getTasks = (page = 0, size = 10) => {
  return axios.get(`${API_URL}?page=${page}&size=${size}`, { headers: authHeader() });
};

const createTask = (task) => {
  return axios.post(API_URL, task, { headers: authHeader() });
};

const deleteTask = (id) => {
  return axios.delete(API_URL + '/' + id, { headers: authHeader() });
};

const getAiDescription = (title) => {
  return axios.post(AI_URL + '/describe', { title });
};

const getAiRecommendation = (title, description) => {
  return axios.post(AI_URL + '/recommend', { title, description });
};

const TaskService = {
  getTasks,
  createTask,
  deleteTask,
  getAiDescription,
  getAiRecommendation,
};

export default TaskService;

import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // backend base URL
});

// Attach token for protected routes
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// ===== Planner APIs =====
export const getTasks = () => API.get("/plans");
export const addTask = (task) => API.post("/plans", task);
export const updateTask = (id, task) => API.put(`/plans/${id}`, task);
export const deleteTask = (id) => API.delete(`/plans/${id}`);

// ===== Roadmap APIs =====
export const generateRoadmap = (data) => API.post("/roadmaps/generate", data);
export const getRoadmaps = () => API.get("/roadmaps");

export default API;

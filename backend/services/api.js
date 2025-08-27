// src/services/api.js
// Simple API service using fetch. Configure base URL via REACT_APP_API_URL or it will use same origin.
const API_BASE = process.env.REACT_APP_API_URL || '';

function getAuthHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(path, { method = 'GET', body = null, extraHeaders = {} } = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...extraHeaders,
  };

  const opts = {
    method,
    headers,
  };

  if (body) opts.body = JSON.stringify(body);

  const res = await fetch(`${API_BASE}${path}`, opts);

  // Read text first (handles non-json responses gracefully)
  const text = await res.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch (err) {
      // fallback: return raw text
      data = { raw: text };
    }
  }

  if (!res.ok) {
    const err = new Error((data && data.message) || res.statusText || 'Request failed');
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

/* ---------- Auth ---------- */

export async function registerUser({ name, email, password }) {
  return request('/api/auth/register', {
    method: 'POST',
    body: { name, email, password },
  });
}

export async function loginUser({ email, password }) {
  const data = await request('/api/auth/login', {
    method: 'POST',
    body: { email, password },
  });

  if (data && data.token) {
    localStorage.setItem('token', data.token);
  }
  return data;
}

export function logout() {
  localStorage.removeItem('token');
}

export async function getProfile() {
  return request('/api/auth/profile', {
    method: 'GET',
    extraHeaders: getAuthHeaders(),
  });
}

/* ---------- Roadmaps (AI-generated) ---------- */

// Generate & auto-save via the backend
export async function generateRoadmap({ topic, duration }) {
  return request('/api/roadmaps/generate', {
    method: 'POST',
    extraHeaders: getAuthHeaders(),
    body: { topic, duration },
  });
}

// Fetch user's saved roadmaps
export async function getUserRoadmaps() {
  return request('/api/roadmaps/my-roadmaps', {
    method: 'GET',
    extraHeaders: getAuthHeaders(),
  });
}

/* ---------- Planner (tasks) - adjust base path if your backend uses different route ---------- */

const PLANNER_BASE = '/api/plans'; // change to '/api/planner' if backend uses that

export async function getPlans() {
  return request(`${PLANNER_BASE}`, {
    method: 'GET',
    extraHeaders: getAuthHeaders(),
  });
}

export async function createPlan(planData) {
  // planData: { title, description, day } or your actual schema
  return request(`${PLANNER_BASE}`, {
    method: 'POST',
    extraHeaders: getAuthHeaders(),
    body: planData,
  });
}

export async function updatePlan(id, updateData) {
  return request(`${PLANNER_BASE}/${id}`, {
    method: 'PUT',
    extraHeaders: getAuthHeaders(),
    body: updateData,
  });
}

export async function deletePlan(id) {
  return request(`${PLANNER_BASE}/${id}`, {
    method: 'DELETE',
    extraHeaders: getAuthHeaders(),
  });
}

/* ---------- Helpers ---------- */

export function isAuthenticated() {
  return !!localStorage.getItem('token');
}

export function getToken() {
  return localStorage.getItem('token');
}

export function setToken(token) {
  localStorage.setItem('token', token);
}

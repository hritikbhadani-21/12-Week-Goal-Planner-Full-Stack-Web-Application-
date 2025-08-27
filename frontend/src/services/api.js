const API_URL = "http://localhost:5000/api/auth";

// ------------------ AUTH ------------------

// Login
export async function loginUser(email, password) {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) throw new Error("Login failed");
  return res.json();
}

// Register
export async function registerUser(name, email, password) {
  const res = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  if (!res.ok) throw new Error("Register failed");
  return res.json();
}

// ------------------ ROADMAP ------------------

// Generate & Auto-Save Roadmap
export async function generateRoadmap(topic) {
  const token = localStorage.getItem("token");
  const res = await fetch(`http://localhost:5000/api/roadmap/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`, // auth required
    },
    body: JSON.stringify({ topic }),
  });

  if (!res.ok) throw new Error("Failed to generate roadmap");
  return res.json();
}

// Fetch All Roadmaps (user-specific)
export async function fetchRoadmaps() {
  const token = localStorage.getItem("token");
  const res = await fetch(`http://localhost:5000/api/roadmap`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error("Failed to fetch roadmaps");
  return res.json();
}

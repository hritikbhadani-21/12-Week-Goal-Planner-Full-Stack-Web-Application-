// backend/services/geminiService.js
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateRoadmap = async (goal) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

    const prompt = `
    You are a productivity planner. 
    The user wants to achieve this goal in 12 weeks: "${goal}".
    Break it down into a detailed week-by-week roadmap (Week 1 to Week 12).
    For each week, include: main focus, key tasks, and measurable outcomes.
    Return the result in clean JSON format like this:
    [
      {"week": 1, "focus": "...", "tasks": ["task1","task2"], "outcome": "..."},
      {"week": 2, "focus": "...", "tasks": ["task1","task2"], "outcome": "..."}
    ]
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    // Try parsing JSON
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini error:", error);
    throw new Error("Failed to generate roadmap");
  }
};

module.exports = { generateRoadmap };

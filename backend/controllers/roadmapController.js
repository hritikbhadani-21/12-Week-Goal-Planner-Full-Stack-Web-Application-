const asyncHandler = require("express-async-handler");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const Roadmap = require("../models/roadmapModel");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Generate + Auto-Save Roadmap
const generateRoadmap = asyncHandler(async (req, res) => {
  const { topic, duration } = req.body;

  if (!topic || !duration) {
    res.status(400);
    throw new Error("Please provide both topic and duration");
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
    Create a detailed learning roadmap for ${topic} over ${duration}.
    Break it into weekly steps with focus areas.
    Respond ONLY in JSON format:
    {
      "topic": "...",
      "duration": "...",
      "plan": [
        { "week": 1, "focus": "..." },
        { "week": 2, "focus": "..." }
      ]
    }
    `;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    let roadmap;
    try {
      roadmap = JSON.parse(responseText);
    } catch (err) {
      // fallback if AI response isn’t valid JSON
      roadmap = { topic, duration, plan: [{ week: 1, focus: responseText }] };
    }

    // 🔥 Auto-save to DB
    const savedRoadmap = await Roadmap.create({
      user: req.user.id,
      topic: roadmap.topic,
      duration: roadmap.duration,
      plan: roadmap.plan,
    });

    res.status(201).json(savedRoadmap);
  } catch (error) {
    console.error("Roadmap generation error:", error);
    res.status(500);
    throw new Error("Failed to generate roadmap");
  }
});

// Get User Roadmaps
const getUserRoadmaps = asyncHandler(async (req, res) => {
  const roadmaps = await Roadmap.find({ user: req.user.id });
  res.json(roadmaps);
});

module.exports = { generateRoadmap, getUserRoadmaps };

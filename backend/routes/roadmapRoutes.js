const express = require("express");
const router = express.Router();
const { generateRoadmap, getUserRoadmaps } = require("../controllers/roadmapController");
const { protect } = require("../middleware/authMiddleware");

// Auto-generate & save roadmap
router.post("/generate", protect, generateRoadmap);

// Get all roadmaps for logged-in user
router.get("/my-roadmaps", protect, getUserRoadmaps);

module.exports = router;

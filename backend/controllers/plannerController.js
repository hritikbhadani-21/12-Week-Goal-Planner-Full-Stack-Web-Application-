const asyncHandler = require('express-async-handler');
const Planner = require('../models/plannerModel');
const { generateRoadmap } = require('../services/geminiService');

// @desc    Generate 12-week roadmap with Gemini
// @route   POST /api/planner/generate
// @access  Private
const generatePlan = asyncHandler(async (req, res) => {
  const { goal } = req.body;
  if (!goal) {
    res.status(400);
    throw new Error("Goal is required");
  }

  try {
    const roadmap = await generateRoadmap(goal);

    if (!roadmap) {
      res.status(500);
      throw new Error("Gemini did not return a roadmap");
    }

    res.json({ success: true, roadmap });
  } catch (error) {
    console.error("Gemini API error:", error.message);
    res.status(500);
    throw new Error("Failed to generate roadmap");
  }
});

// @desc    Get all planner tasks for logged-in user
// @route   GET /api/planner
// @access  Private
const getPlans = asyncHandler(async (req, res) => {
  const plans = await Planner.find({ user: req.user.id });
  res.json(plans);
});

// @desc    Add new planner task
// @route   POST /api/planner
// @access  Private
const addPlan = asyncHandler(async (req, res) => {
  const { title, description, day } = req.body;

  if (!title || !day) {
    res.status(400);
    throw new Error('Title and Day are required');
  }

  const plan = await Planner.create({
    user: req.user.id,
    title,
    description,
    day,
  });

  res.status(201).json(plan);
});

// @desc    Update planner task
// @route   PUT /api/planner/:id
// @access  Private
const updatePlan = asyncHandler(async (req, res) => {
  const plan = await Planner.findById(req.params.id);

  if (!plan) {
    res.status(404);
    throw new Error('Plan not found');
  }

  if (plan.user.toString() !== req.user.id) {
    res.status(401);
    throw new Error('Not authorized');
  }

  const updatedPlan = await Planner.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updatedPlan);
});

// @desc    Delete planner task
// @route   DELETE /api/planner/:id
// @access  Private
const deletePlan = asyncHandler(async (req, res) => {
  const plan = await Planner.findById(req.params.id);

  if (!plan) {
    res.status(404);
    throw new Error('Plan not found');
  }

  if (plan.user.toString() !== req.user.id) {
    res.status(401);
    throw new Error('Not authorized');
  }

  await plan.deleteOne();

  res.json({ message: 'Plan removed' });
});

module.exports = {
  getPlans,
  addPlan,
  updatePlan,
  deletePlan,
  generatePlan,   // 👈 export new controller
};

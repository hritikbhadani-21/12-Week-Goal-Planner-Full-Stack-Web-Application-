const express = require("express");
const {
  getPlans,
  addPlan,
  updatePlan,
  deletePlan,
  generatePlan,   // 👈 new controller for roadmap generation
} = require("../controllers/plannerController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Planner CRUD
router.route("/")
  .get(protect, getPlans)
  .post(protect, addPlan);

router.route("/:id")
  .put(protect, updatePlan)
  .delete(protect, deletePlan);

// AI Roadmap generation
router.post("/generate", protect, generatePlan);

module.exports = router;

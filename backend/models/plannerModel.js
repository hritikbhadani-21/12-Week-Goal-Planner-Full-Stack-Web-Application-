const mongoose = require('mongoose');

const plannerSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'users', // 👈 make sure your User model is actually named "users"
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please add a title'],
    },
    description: {
      type: String,
    },
    week: {
      type: Number,
      required: true,
      min: 1,
      max: 12, // 👈 because it’s a 12-week planner
    },
    completed: {
      type: Boolean,
      default: false, // 👈 easier toggle than enum
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt automatically
  }
);

const Planner = mongoose.model('Planner', plannerSchema);

module.exports = Planner;

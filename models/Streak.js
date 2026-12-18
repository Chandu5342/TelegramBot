const mongoose = require('mongoose');

const streakSchema = mongoose.Schema({
  telegramId: {
    type: String,
    required: true,
    unique: true,
  },
  currentStreak: {
    type: Number,
    default: 0,
  },
  longestStreak: {
    type: Number,
    default: 0,
  },
  lastCompletedDate: {
    type: Date,
    default: null,
  },
}, { timestamps: true });

module.exports = mongoose.model("Streak", streakSchema);

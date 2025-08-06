const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  userId: { type: Number, required: true },
  text: { type: String, required: true },
  done: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

// ✅ Correct export
module.exports = mongoose.model('Task', taskSchema);

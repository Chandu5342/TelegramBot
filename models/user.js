const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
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
});

module.exports = mongoose.model('User', userSchema);

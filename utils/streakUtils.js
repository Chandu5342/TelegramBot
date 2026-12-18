const Streak = require('../models/Streak');
const Task = require('../models/Task');

const isSameDay = (date1, date2) => {
  return date1.getFullYear() === date2.getFullYear() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getDate() === date2.getDate();
};

const checkAndUpdateStreak = async (telegramId) => {
  const today = new Date();
  const startOfDay = new Date(today.setHours(0, 0, 0, 0));
  const endOfDay = new Date(today.setHours(23, 59, 59, 999));

  const todayTasks = await Task.find({
    userId: telegramId,
    createdAt: { $gte: startOfDay, $lt: endOfDay }
  });

  if (!todayTasks || todayTasks.length === 0) return;

  const allCompleted = todayTasks.every(task => task.completed === true);
  if (!allCompleted) return;

  let streak = await Streak.findOne({ telegramId });
  if (!streak) {
    streak = new Streak({ telegramId });
  }

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  if (isSameDay(streak.lastCompletedDate || new Date(0), yesterday)) {
    streak.currentStreak += 1;
  } else {
    streak.currentStreak = 1;
  }

  if (streak.currentStreak > streak.longestStreak) {
    streak.longestStreak = streak.currentStreak;
  }

  streak.lastCompletedDate = new Date();
  await streak.save();
};

module.exports = { checkAndUpdateStreak };

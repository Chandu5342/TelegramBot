const Streak = require('../models/Streak');

const streakCommand = async (ctx) => {
  const telegramId = ctx.from.id.toString();
  const streak = await Streak.findOne({ telegramId });

  if (!streak) {
    return ctx.reply("You haven't started a streak yet! Complete all tasks for today to begin 🔥");
  }

  ctx.reply(`🔥 *Your Streaks:*\n\n✅ Current Streak: ${streak.currentStreak} days\n🏆 Longest Streak: ${streak.longestStreak} days`, {
    parse_mode: "Markdown"
  });
};

module.exports = streakCommand;

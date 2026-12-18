const Task = require('../models/Task');
const { checkAndUpdateStreak } = require('../utils/streakUtils');

module.exports = async (bot, msg, match) => {
  const chatId = msg.chat.id;
  const taskId = match[1]; // Assuming format: /done <task_id>

  try {
    const task = await Task.findOne({ _id: taskId, userId: chatId });

    if (!task) {
      return bot.sendMessage(chatId, 'Task not found or does not belong to you.');
    }

    if (task.completed) {
      return bot.sendMessage(chatId, 'This task is already marked as completed.');
    }

    task.completed = true;
    await task.save();

    // Check and update streak after marking task done
    await checkAndUpdateStreak(chatId);

    return bot.sendMessage(chatId, `✅ Task "${task.title}" marked as completed.`);
  } catch (error) {
    console.error('Error completing task:', error);
    return bot.sendMessage(chatId, '❌ An error occurred while completing the task.');
  }
};

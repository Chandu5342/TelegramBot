const Task = require('../../models/Task');
const keyboard = require('../keyboard');

module.exports = function (bot) {
  bot.onText(/\/tasks/, async (msg) => {
    const chatId = msg.chat.id;

    try {
      const tasks = await Task.find({ userId: chatId });

      if (tasks.length === 0) {
        return bot.sendMessage(chatId, "📭 You don't have any tasks yet.", keyboard);
      }

      const taskList = tasks.map((task, i) =>
        `${task.done ? '✅' : '🕒'} ${i + 1}. ${task.text}`
      ).join('\n');

      bot.sendMessage(chatId, `🗒️ *Your Tasks:*\n\n${taskList}`, {
        parse_mode: 'Markdown',
        ...keyboard
      });
    } catch (err) {
      console.error(err);
      bot.sendMessage(chatId, "❌ Couldn't fetch your tasks. Please try again.", keyboard);
    }
  });
};

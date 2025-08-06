const Task = require('../../models/Task');
const keyboard = require('../keyboard');

module.exports = function (bot) {
  bot.onText(/\/today/, async (msg) => {
    const chatId = msg.chat.id;

    // Get start and end of today (based on server local time)
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

    try {
      const tasks = await Task.find({
        userId: chatId,
        createdAt: {
          $gte: startOfDay,
          $lt: endOfDay
        }
      });

      if (tasks.length === 0) {
        return bot.sendMessage(chatId, "📭 You haven't added any tasks today.", keyboard);
      }

      const list = tasks.map((task, i) =>
        `${task.done ? '✅' : '🕒'} ${i + 1}. ${task.text}`
      ).join('\n');

      bot.sendMessage(chatId, `📅 *Today's Tasks:*\n\n${list}`, {
        parse_mode: 'Markdown',
        ...keyboard
      });

    } catch (err) {
      console.error('❌ Error in /today:', err);
      bot.sendMessage(chatId, "❌ Couldn't load today's tasks. Try again.", keyboard);
    }
  });
};

const Task = require('../../models/Task');

module.exports = function (bot) {
  bot.onText(/\/summary/, async (msg) => {
    const chatId = msg.chat.id;

    const total = await Task.countDocuments({ userId: chatId });
    const done = await Task.countDocuments({ userId: chatId, done: true });
    const pending = total - done;

    bot.sendMessage(chatId, `📊 *Task Summary:*
Total Tasks: ${total}
✅ Done: ${done}
🕒 Pending: ${pending}`, { parse_mode: 'Markdown' });
  });
};

const Task = require('../../models/Task');

module.exports = function (bot) {
  bot.onText(/\/cleartasks/, async (msg) => {
    const chatId = msg.chat.id;

    await Task.deleteMany({ userId: chatId });

    bot.sendMessage(chatId, "🧹 All your tasks have been cleared.");
  });
};

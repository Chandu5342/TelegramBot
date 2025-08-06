const keyboard = require('../keyboard');

module.exports = function (bot) {
  bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;

    bot.sendMessage(chatId, `👋 Hello ${msg.from.first_name || 'there'}!
I'm your Daily Productivity Assistant Bot.

Use the buttons below to manage your tasks:`, keyboard);
  });
};

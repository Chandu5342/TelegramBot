const { addReminder } = require('../reminderStore');
const keyboard = require('../keyboard');

module.exports = function (bot) {
  bot.onText(/\/remindme(?:\s(\d{1,2}):(\d{2}))?/, (msg, match) => {
    const chatId = msg.chat.id;

    let hour = 8;
    let minute = 0;

    if (match[1] && match[2]) {
      hour = parseInt(match[1]);
      minute = parseInt(match[2]);

      // Validate time
      if (isNaN(hour) || isNaN(minute) || hour > 23 || minute > 59) {
        return bot.sendMessage(chatId, "❌ Invalid time. Use 24h format like `/remindme 20:30`", keyboard);
      }
    }

    addReminder(chatId, hour, minute);

    bot.sendMessage(chatId, `🔔 Daily reminder set at ${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`, keyboard);
  });
};

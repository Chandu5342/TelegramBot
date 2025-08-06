const cron = require('node-cron');
const { getReminders } = require('./reminderStore');
const bot = require('../bot');

cron.schedule('* * * * *', () => {
  const now = new Date();
  const hour = now.getHours();
  const minute = now.getMinutes();

  getReminders().forEach(user => {
    if (user.hour === hour && user.minute === minute) {
      bot.sendMessage(user.chatId, '⏰ Don’t forget to check or add your tasks today!');
    }
  });
});

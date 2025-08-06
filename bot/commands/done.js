const Task = require('../../models/Task');
const keyboard = require('../keyboard');

module.exports = function (bot) {
  bot.onText(/\/done/, async (msg) => {
    const chatId = msg.chat.id;

    const tasks = await Task.find({ userId: chatId, done: false });

    if (tasks.length === 0) {
      return bot.sendMessage(chatId, "🎉 You have no pending tasks!", keyboard);
    }

    let message = '📝 *Choose a task number to mark as done:*\n\n';
    tasks.forEach((task, i) => {
      message += `${i + 1}. ${task.text}\n`;
    });

    bot.sendMessage(chatId, message, {
      parse_mode: 'Markdown',
      ...keyboard
    });

    // Use text listener instead of once('message')
    const listener = (res) => {
      const choice = parseInt(res.text);
      if (!isNaN(choice) && choice >= 1 && choice <= tasks.length) {
        const selectedTask = tasks[choice - 1];
        selectedTask.done = true;
        selectedTask.save().then(() => {
          bot.sendMessage(chatId, `✅ Marked as done: "${selectedTask.text}"`, keyboard);
        });
      } else {
        bot.sendMessage(chatId, "❌ Invalid task number. Try again.", keyboard);
      }

      bot.removeListener('message', listener); // cleanup
    };

    bot.on('message', listener);
  });
};

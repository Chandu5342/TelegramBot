const Task = require('../../models/Task');
const keyboard = require('../keyboard');

module.exports = function (bot) {
  bot.onText(/\/addtask/, (msg) => {
    const chatId = msg.chat.id;

    bot.sendMessage(chatId, '📝 What task would you like to add?', keyboard);

    bot.once('message', async (responseMsg) => {
      const taskText = responseMsg.text;

      try {
        const newTask = new Task({
          userId: chatId,
          text: taskText,
        });

        await newTask.save();

        bot.sendMessage(chatId, `✅ Task added: "${taskText}"`, keyboard);
      } catch (err) {
        console.error(err);
        bot.sendMessage(chatId, "❌ Couldn't save your task. Please try again.");
      }
    });
  });
};

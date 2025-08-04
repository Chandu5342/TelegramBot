const userTasks = {}; // temporary object

module.exports = function (bot) {
  bot.onText(/\/addtask/, (msg) => {
    const chatId = msg.chat.id;

    bot.sendMessage(chatId, '📝 What task would you like to add?');

    bot.once('message', (responseMsg) => {
      const taskText = responseMsg.text;

      if (!userTasks[chatId]) {
        userTasks[chatId] = [];
      }

      userTasks[chatId].push({ text: taskText, done: false });

      bot.sendMessage(chatId, `✅ Task added: "${taskText}"`);
    });
  });
};

const Task = require('../../models/Task');

module.exports = function (bot) {
  bot.onText(/\/delete/, async (msg) => {
    const chatId = msg.chat.id;
    const tasks = await Task.find({ userId: chatId });

    if (tasks.length === 0) {
      return bot.sendMessage(chatId, "📭 No tasks to delete.");
    }

    let message = '❌ Choose a task number to delete:\n\n';
    tasks.forEach((task, i) => {
      message += `${i + 1}. ${task.text}\n`;
    });

    bot.sendMessage(chatId, message);

    bot.once('message', async (res) => {
      const choice = parseInt(res.text);
      if (isNaN(choice) || choice < 1 || choice > tasks.length) {
        return bot.sendMessage(chatId, "❌ Invalid task number.");
      }

      const taskToDelete = tasks[choice - 1];
      await Task.deleteOne({ _id: taskToDelete._id });

      bot.sendMessage(chatId, `🗑️ Deleted: "${taskToDelete.text}"`);
    });
  });
};

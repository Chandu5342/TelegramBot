const userTasks = {}; // same temp store

module.exports = function (bot) {
  bot.onText(/\/tasks/, (msg) => {
    const chatId = msg.chat.id;
    const tasks = userTasks[chatId] || [];

    if (tasks.length === 0) {
      return bot.sendMessage(chatId, "📭 You don't have any tasks yet. Use /addtask to add one.");
    }

    const taskList = tasks.map((task, i) => `${task.done ? '✅' : '🕒'} ${i + 1}. ${task.text}`).join('\n');

    bot.sendMessage(chatId, `🗒️ *Your Tasks:*\n\n${taskList}`, { parse_mode: 'Markdown' });
  });
};

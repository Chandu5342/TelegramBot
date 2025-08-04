module.exports = function (bot) {
  bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, `👋 Hello ${msg.from.first_name || 'there'}!\nI'm your Daily Productivity Assistant Bot.\n\nUse /addtask to add a task.\nUse /tasks to view tasks.`);
  });
};

module.exports = {
  reply_markup: {
    keyboard: [
      ['/addtask', '/tasks'],
      ['/done', '/delete'],
      ['/summary', '/cleartasks'],
      ['/today', '/remindme'] // ✅ Add these here
    ],
    resize_keyboard: true,
    one_time_keyboard: false
  }
};

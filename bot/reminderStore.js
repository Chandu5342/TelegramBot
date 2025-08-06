// Simple in-memory store
const reminders = [];

function addReminder(chatId, hour, minute) {
  const index = reminders.findIndex(r => r.chatId === chatId);
  const newReminder = { chatId, hour, minute };

  if (index !== -1) {
    reminders[index] = newReminder;
  } else {
    reminders.push(newReminder);
  }
}

function getReminders() {
  return reminders;
}

module.exports = { addReminder, getReminders };

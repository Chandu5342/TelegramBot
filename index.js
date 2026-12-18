require('dotenv').config();
const bot = require('./bot'); // 👈 loads bot instance
require('./config/db');       // 👈 MongoDB connection

// Load all bot commands
require('./bot/commands/start')(bot);
require('./bot/commands/addTask')(bot);
require('./bot/commands/listTasks')(bot);
require('./bot/commands/done')(bot);
require('./bot/commands/delete')(bot);
require('./bot/commands/cleartasks')(bot);
require('./bot/commands/summary')(bot);
require('./bot/commands/today')(bot);
require('./bot/commands/remindme')(bot); // 👈 new remindme command
require('./bot/commands/streak')(bot);

require('./bot/scheduler'); // 👈 this runs the cron job

console.log('🤖 Bot is running...');

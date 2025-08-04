const TelegramBot=require('node-telegram-bot-api')

const startCmd=require('./commands/start')
const addtskcmd=require('./commands/addTask')
const listtskcmd=require('./commands/listTasks')

const bot=new TelegramBot(process.env.BOT_TOKEN,{polling:true})

startCmd(bot)
addtskcmd(bot)
listtskcmd(bot)

module.exports=bot
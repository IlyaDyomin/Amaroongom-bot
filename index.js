const TelegramApi = require('node-telegram-bot-api')
const {gameOptions, againOptions} = require('./options.js')
const token = '7563263601:AAFuOjk98lAPFI3-8Zm8CPg0vPePLiNFE34'

const bot = new TelegramApi(token, {polling: true})

const chats = {}

const startGame = async(chatId) => {
    await bot.sendMessage(chatId, 'Хорошо, давай поиграем. Я загадаю одно число от 0 до 10, а ты должнен его угадать')
    const randomNumber = Math.floor((Math.random() * 10) + 1)
    chats[chatId] = randomNumber;
    await bot.sendMessage(chatId, `Я загадал цифру, попробуй угадай`, gameOptions)
}

const start = () => {
bot.setMyCommands([
    {command: '/start', description: 'Начальное приветствие'},
    {command: '/info', description: 'Получить информацию о пользователе'},
    {command: '/game', description: 'Игра в угадывание чисел'}
])

bot.on('message', async msg => {
    const text = msg.text;
    const chatId = msg.chat.id;

    if(text === '/start') {
        await bot.sendSticker(chatId, 'https://cdn2.combot.org/programming_stickers/webp/0xf09f92bb.webp')
        return bot.sendMessage(chatId, 'Добро пожаловать в телеграм бот автора Amaroongom')
    }
    if(text === '/info') {
        return bot.sendMessage(chatId, `Тебя зовут ${msg.from.first_name} ${msg.from.last_name}`)
    }
    if(text === '/game') {
        return startGame(chatId)
    }
    return bot.sendMessage(chatId, 'Ничего не понял, повтори еще раз')
    })
    bot.on('callback_query', async msg => {
        const data = msg.data
        const chatId = msg.message.chat.id
        if(data === '/again') {
            return startGame(chatId)
        }
        if(+data === chats[chatId]) {
            bot.sendSticker(chatId, 'https://cdn2.combot.org/moi_stikeri_lol/webp/72xf09fa499.webp')
            return bot.sendMessage(chatId, `Молодец, ты угадал цифру ${chats[chatId]}!`, againOptions)
        } else {
            bot.sendSticker(chatId, 'https://cdn2.combot.org/moi_stikeri_lol/webp/73xf09fa499.webp')
            return bot.sendMessage(chatId, `Неправильно, бот загадал цифру ${chats[chatId]}`, againOptions)
        }
    })
}

start()
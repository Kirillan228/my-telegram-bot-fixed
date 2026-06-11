const TelegramBot = require('node-telegram-bot-api');
const http = require('http');

const TOKEN = process.env.BOT_TOKEN;
const PORT = process.env.PORT || 3000;

// Telegram бот
const bot = new TelegramBot(TOKEN, { polling: true });

const MEDIA = {
    video_1: 'BAACAgIAAxkBAAOAaie-NvVEBrMa-MVgMtGGeODOg9UAAoamAALbIkBJ1aRYekOuifc7BA',
    photo_1: 'AgACAgIAAxkBAAN9aie9krwUVbSZ6OPnCzgC1y7Z_NcAAmseaxvhc0FJzpM5X3UJgx4BAAMCAAN5AAM7BA',
};

bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, 'Привет! Выбери:', {
        reply_markup: {
            inline_keyboard: [
                [{ text: '🎬 Как кормить кота', callback_data: 'video_1' }],
                [{ text: '🪣 Как убирать лоток', callback_data: 'litter_box' }],
                [{ text: '🖼️ Где корм кота', callback_data: 'photo_1' }],
            ]
        }
    });
});

bot.on('callback_query', (query) => {
    const data = query.data;
    const chatId = query.message.chat.id;

    if (data === 'video_1') {
        bot.sendVideo(chatId, MEDIA.video_1, { caption: 'Как кормить кота 🎥' });
    } else if (data === 'photo_1') {
        bot.sendPhoto(chatId, MEDIA.photo_1, { caption: 'Где корм кота 🐱' });
    } else if (data === 'litter_box') {
        bot.sendMessage(chatId, '😿 Извини, это видео я не успел снять. Скоро добавлю!');
    }

    bot.answerCallbackQuery(query.id);
});

// Маленький сервер для Render (чтобы видел порт)
http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Bot is running!\n');
}).listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
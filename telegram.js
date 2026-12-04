import TelegramBot from "node-telegram-bot-api";
import dotenv from "dotenv";
import he from "he";
import {config} from "./config.js";
import {sendHuginMessage} from "./hugin.js";
import {telegramPost, sendTelegramText} from "./telegramRelay.js";

dotenv.config();
let bot;

export function startTelegram() {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    if (!token || !config.TELEGRAM_GROUP_ID || !config.TELEGRAM_BOARD) return;

    bot = new TelegramBot(token, {polling: true});
    bot.on('polling_error', error => console.error('Telegram polling failed:', error.code));
    bot.on('message', async update => {
        const post = telegramPost(update, config.TELEGRAM_GROUP_ID);
        if (!post) return;
        try {
            await sendHuginMessage(post.nickname, post.text, config.TELEGRAM_BOARD, 10000, 1, {source: 'Telegram'});
        } catch (error) {
            console.error('Telegram to Hugin delivery failed:', error.name);
        }
    });
}

export async function sendTelegramMessage(nickname, message, board) {
    if (!bot || board !== config.TELEGRAM_BOARD || typeof message !== 'string' || !message.trim()) return;
    await sendTelegramText(bot, config.TELEGRAM_GROUP_ID, he.decode(nickname || config.DEFAULT_NICKNAME), he.decode(message));
}

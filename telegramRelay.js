export function telegramPost(update, groupId) {
    if (!update?.chat || !['group', 'supergroup'].includes(update.chat.type) ||
        String(update.chat.id) !== String(groupId) || !update.from || update.from.is_bot ||
        update.has_protected_content || update.forward_from || update.forward_from_chat ||
        update.forward_sender_name || update.forward_origin ||
        typeof update.text !== 'string' || !update.text.trim() ||
        update.entities?.some(entity => entity.type === 'bot_command' && entity.offset === 0)) return;

    return {nickname: update.from.username || update.from.first_name || 'Anon', text: update.text};
}

export async function sendTelegramText(bot, groupId, nickname, text) {
    // Keep each request within Telegram's limit without splitting a surrogate pair.
    let part = '';
    for (const character of `${nickname}: ${text}`) {
        if (part.length + character.length > 4096) {
            await bot.sendMessage(groupId, part);
            part = '';
        }
        part += character;
    }
    if (part) await bot.sendMessage(groupId, part);
}

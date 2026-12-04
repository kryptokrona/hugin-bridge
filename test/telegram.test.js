import test from 'node:test';
import assert from 'node:assert/strict';
import {telegramPost, sendTelegramText} from '../telegramRelay.js';

const update = {chat: {type: 'supergroup', id: -123}, from: {username: 'alice'}, text: 'Hello 🐝'};
test('only ordinary text from the configured group is published', () => {
    assert.deepEqual(telegramPost(update, '-123'), {nickname: 'alice', text: 'Hello 🐝'});
    for (const change of [{chat: {type: 'private', id: -123}}, {chat: {type:'group', id:-1}},
        {from:{is_bot:true}}, {from:null}, {text: null}, {has_protected_content:true},
        {forward_origin:{}}, {forward_sender_name:'Someone'}, {entities:[{type:'bot_command', offset:0}]}]) {
        assert.equal(telegramPost({...update, ...change}, '-123'), undefined);
    }
});
test('long Unicode messages arrive in order without splitting a character', async () => {
    const sent = [];
    const text = 'a'.repeat(4092) + '🐝'.repeat(2600);
    await sendTelegramText({async sendMessage(id, part) {
        assert.equal(id, '-123');
        assert.ok(part.length <= 4096 && part.isWellFormed());
        sent.push(part);
    }}, '-123', 'Al', text);
    assert.equal(sent.join(''), 'Al: ' + text);
});

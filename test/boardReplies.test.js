import test from 'node:test';
import assert from 'node:assert/strict';
import {createBoardReplies} from '../boardReplies.js';

test('both directions identify the same parent and board', () => {
    const index = createBoardReplies();
    index.remember('hash', 'discord', 'Garden');
    assert.deepEqual(index.fromDiscord('discord'), {hash:'hash', id:'discord', board:'Garden'});
    assert.equal(index.fromHash('hash'), index.fromDiscord('discord'));
    index.remember(undefined, 'failed', 'Garden');
    assert.equal(index.fromDiscord('failed'), undefined);
});

test('replacement and eviction leave no dangling references', () => {
    const index = createBoardReplies(2);
    index.remember('a', '1', 'A');
    index.remember('b', '2', 'B');
    index.remember('a', '2', 'A');
    assert.equal(index.fromDiscord('1'), undefined);
    assert.equal(index.fromHash('b'), undefined);
    index.remember('c', '3', 'C');
    index.remember('d', '4', 'D');
    assert.equal(index.fromDiscord('2'), undefined);
    assert.equal(index.fromHash('a'), undefined);
    assert.equal(index.fromHash('c').id, '3');
});

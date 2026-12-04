// Public board posts have a transaction hash, a Discord message ID and a board.
export function createBoardReplies(limit = 5000) {
    const byHash = new Map();
    const byDiscord = new Map();

    function remove(post) {
        byHash.delete(post.hash);
        byDiscord.delete(post.id);
    }

    function remember(hash, id, board) {
        if (!hash || !id || !board) return;
        if (byHash.has(hash)) remove(byHash.get(hash));
        if (byDiscord.has(id)) remove(byDiscord.get(id));
        const post = {hash, id, board};
        byHash.set(hash, post);
        byDiscord.set(id, post);
        if (byHash.size > limit) remove(byHash.values().next().value);
    }

    return {remember, fromHash: hash => byHash.get(hash), fromDiscord: id => byDiscord.get(id)};
}

export const boardReplies = createBoardReplies();

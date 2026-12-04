export const config = {
    WEBSOCKET_URL: 'wss://n1.vxo.nu/ws',
    NODE: 'localhost',
    PORT: '11898',
    DISCORD_CHANNEL_ID: '1005512632855445654',
    DISCORD_BOT_ID:'1005518787484856400',
    DEFAULT_NICKNAME: 'Anon',
    BOT_ADDRESS: 'enter address',
    get TELEGRAM_GROUP_ID() { return process.env.TELEGRAM_GROUP_ID },
    get TELEGRAM_BOARD() { return process.env.TELEGRAM_BOARD }
}

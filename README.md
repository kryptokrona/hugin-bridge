# Hugin Bridge

<p>
<a href="https://chat.kryptokrona.se">
    <img src="https://img.shields.io/discord/562673808582901793?label=Discord&logo=Discord&logoColor=white&style=flat">
</a> 
<a href="https://github.com/swepool/hugin-faucet/issues">
    <img src="https://img.shields.io/github/issues/kryptokrona/hugin-bridge">
</a>
<a href="https://github.com/kryptokrona/hugin-api/pulls">
    <img src="https://img.shields.io/github/issues-pr/kryptokrona/hugin-api">
</a>
<a href="https://github.com/kryptokrona/hugin-cache/commits/main">
    <img src="https://img.shields.io/github/commit-activity/m/kryptokrona/hugin-bridge">
</a>
<a href="https://github.com/kryptokrona/hugin-cache/graphs/contributors">
    <img src="https://img.shields.io/github/contributors/kryptokrona/hugin-bridge">
</a>
<a href="https://twitter.com/kryptokrona">
    <img src="https://img.shields.io/twitter/follow/kryptokrona">
</a>
</p>

## A simple bridge between social platforms and Hugin Messenger.


## Telegram bridge

Create a bot with BotFather and add it to a group whose members have agreed to relay their messages to a public Hugin board. Disable bot privacy mode for this bot in BotFather and re-add it to the group so it receives ordinary text. Set `TELEGRAM_BOT_TOKEN`, the numeric `TELEGRAM_GROUP_ID` (including its minus sign) and the exact `TELEGRAM_BOARD` in `.env`. Leave these settings empty to run without Telegram.

Text from this group is published on-chain to the named public board with the sender’s display name. Posts from that board are delivered back to the group. Direct messages, protected or forwarded messages, commands, bot posts and non-text updates are skipped.

# Technologies

- Node
- Express
- kryptokrona-wallet-backend-js
- kryptokrona-crypto
- Discord.js
- Telegram API

## Donate

### Bitcoin (BTC)
bc1ql97dlhhexma7agkk7gmg76t7ljycuqc9xgr4vl


### Monero (XMR)
49AWzFTrZZvDKNzCUHPSXm5ZUyBrFan7xXXrKmfS6ircfcTAeiXBH1Yg99V4jiiEdT8RYhXvEiAgbMjEzq8AJJCbAd5ckJG


### Kryptokrona (XKR)
SEKReXXU9aJPiwjX2XkpbK8ACMWbUNXcYPxUVSiUYpNdhj8Z2snEy8CjjorZUNyswQNfzAmVWuGksU72Sf3Kq79Zd3fJWHq4Nyx


# Help and Support

For questions and support please use the channel #support in Kryptokrona Discord server. The issue tracker is for bug reports and feature discussions only.

# Contributors

The following contributors have either helped to start this project, have contributed
code, are actively maintaining it (including documentation), or in other ways
being awesome contributors to this project. **We'd like to take a moment to recognize them.**

[<img src="https://github.com/Swepool.png?size=72" alt="Swepool" width="72">](https://github.com/Swepool)
[<img src="https://avatars.githubusercontent.com/u/3246908?v=4?size=72" alt="f-r00t" width="72">](https://github.com/f-r00t)
[<img src="https://avatars.githubusercontent.com/u/33717111?v=4?size=72" alt="mjovanc" width="72">](https://github.com/mjovanc)
[<img src="https://avatars.githubusercontent.com/u/65623992?v=4?size=72" alt="TechyGuy17" width="72">](https://github.com/TechyGuy17)

# License

The license is GPL-3.0 License.

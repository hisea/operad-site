---
description: 在 Telegram 里和 Bot 聊，等你处理的事也会发过来。
---
# Telegram {#telegram}

接上 Telegram 以后，你可以在那里给 Bot 发消息，和 App 里是同一段聊天。收件箱里等你处理的事也会发过来，当场就能回。

不接也没关系。不接的话，什么都不会发到 Telegram。

## 怎么接 {#set-it-up}

在装了服务器的电脑上做一次就行。

1. 在 Telegram 里找 [BotFather](https://t.me/BotFather)，发 `/newbot`，照它说的做，最后会拿到一个 token。请用新的，一个 token 只能给一个程序用。
2. 建一个只有你能读的文件来放 token：

   ```sh
   mkdir -p ~/.operad/secrets && chmod 700 ~/.operad/secrets
   touch ~/.operad/secrets/telegram.json && chmod 600 ~/.operad/secrets/telegram.json
   ```

3. 用编辑器打开这个文件，写上：

   ```json
   { "token": "<your token>" }
   ```

4. 在 `~/.operad/telegram.json` 里写清谁可以发消息、发给哪个 Bot。数字是你的 Telegram 用户 id，`ada` 是这个 Bot 的 id，也就是它在 `~/.operad/bots.json` 里列出的那个名字：

   ```json
   { "users": [123456789], "bot": "ada" }
   ```

5. 运行 `operad serve restart`，然后在 Telegram 里给 Bot 发一条消息。看到 👀 就说明它收到了。

> **不要把 token 发给聊天里的 Bot**，让它帮你设置也不行。自己写进文件里。

## 顺便说几点 {#good-to-know}

- 只有你列出来的人能得到回复，群聊一律不理。
- 可以发文件，每个最大 20 MB。
- 有选项的问题会带按钮。想用自己的话回答，就回复那条消息。
- 如果你的 Telegram Bot 开了话题，它们在 App 里也是这个 Bot 的话题。

## 关掉 {#turn-it-off}

删掉 `~/.operad/secrets/telegram.json`，运行 `operad serve restart`。

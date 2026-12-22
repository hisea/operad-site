---
description: Talk to a bot from Telegram, and get what waits for you as a message.
---
# Telegram

With Telegram connected, you write to a bot there and it is the same chat as in the apps. What waits in your inbox also comes as a message, and you can answer it on the spot.

This is optional. Without it, nothing is sent to Telegram.

## Set it up

You do this once, on the computer with the server.

1. In Telegram, write to [BotFather](https://t.me/BotFather), send `/newbot`, and follow what it says. At the end you get a token. Use a new one: a token works in one program only.
2. Make a file for the token that only you can read:

   ```sh
   mkdir -p ~/.operad/secrets && chmod 700 ~/.operad/secrets
   touch ~/.operad/secrets/telegram.json && chmod 600 ~/.operad/secrets/telegram.json
   ```

3. Open that file in an editor and write:

   ```json
   { "token": "<your token>" }
   ```

4. Say who may write, and to which bot, in `~/.operad/telegram.json`. The number is your Telegram user id, and `ada` is the bot's id, the name it is listed under in `~/.operad/bots.json`:

   ```json
   { "users": [123456789], "bot": "ada" }
   ```

5. Run `operad serve restart`, and write to your bot in Telegram. A 👀 means it got your message.

> **Do not give the token to a bot in a chat,** also not to have it set this up. Write it in the file yourself.

## Good to know

- Only the people you listed get an answer. Groups are ignored.
- You can send files, up to 20 MB each.
- A question with choices has a button for each. To answer in your own words, reply to the message.
- If your Telegram bot has topics turned on, they are the bot's topics in the app, too.

## Turn it off

Delete `~/.operad/secrets/telegram.json` and run `operad serve restart`.

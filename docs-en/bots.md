---
description: Make bots, decide how far they may act alone, and give them skills and tools.
---
# Bots

A bot is a chat that does not end. It remembers how you work, opens tasks in your projects, and can do things on its own at a set time.

One bot is enough to start. A second one makes sense when it has a different job, such as one for code and one for your reading.

## Make one

Press the plus beside **Bots**. A name and an agent are all it needs. The rest can be changed later in the bot's **Settings**.

Changing the agent keeps the chat going. The bot keeps its memory, and the new agent sees the recent messages.

## How far it may go

**Access** decides what the bot does without asking you:

- **Ask first**: reads files, and asks before it writes.
- **Edit its folder**: writes in its own folder, and asks before it runs a command.
- **Full access**: does everything that is not forbidden, without asking.

A new bot has the middle one. Choose **Ask first** if you want to see every change coming, and raise it when you find yourself always saying yes. Codex and Grok work only with full access; the app says so when you choose them.

Whatever you choose, a bot cannot accept a task for you.

## Give each subject its own chat

Topics keep subjects apart. The bot has the same memory in each, but does not mix up what was said.

Press the plus beside the open bot, or type `/new`. **Close topic** puts one away when you are done, and **Open again** brings it back.

## Teach it something

- **Skills** are folders with instructions for one kind of work, such as how you write release notes. Add them in the bot's settings, then type `/` and a skill's name in the chat to use it. Bots on Claude Code and pi can use them.
- **Tool servers** connect a bot to other programs through MCP. Ask the bot to add one, or do it in its settings. Bots on Claude Code and pi can use these, too. If a server's tools change later, it is switched off until you agree to the change.

## While it is replying

You can keep typing. Your message waits until the reply is finished, and until then you can **Edit** or **Withdraw** it, or **Send** it at once. **Stop** ends the reply.

To try another model or agent for this chat only, press the model's name in the message field. The bot's other chats and its tasks stay as they are.

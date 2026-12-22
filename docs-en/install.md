---
description: What you need, how to install the server and the desktop app, and how to check that it works.
---
# Install operad

operad has two parts: a server that does the work, and apps that show it. Both run on your computer. For now you build them from the source, which takes a handful of commands.

## What you need

- [Bun](https://bun.com) and git.
- At least one coding agent, installed and signed in: Claude Code, Codex, pi, Grok or Antigravity (agy). operad uses your own accounts.
- For the desktop app: a Mac with [Native Shell](https://nsh.dev) (`nsh`) and Rust.

## 1. Start the server

```sh
git clone https://github.com/operad-io/operad
cd operad
bun install
bun link
operad serve install
```

The server now runs in the background. It starts again when you log in, and tasks go on when no app is open.

## 2. Build the desktop app

In the same folder:

```sh
bun scripts/desktop-package.ts --sign -
```

Move `operad.app` from `dist/desktop/` to your Applications folder and open it.

> `--sign -` makes an app for this computer only. If you have an Apple Developer ID, put its name there instead. Updates need one more step: once you have a bot, ask it how to set them up, and build the app again.

## 3. Check that it works

At the foot of the app's sidebar it says **This computer** with a green dot. If it does not, run:

```sh
operad doctor
```

It goes through everything operad needs and prints `FAIL` beside what is wrong. [When something goes wrong](trouble.md) says what to do about it.

## Where your things are

Everything is in one folder, `~/.operad`: your chats, tasks, bots and settings. To make a backup, run `operad serve stop`, copy the folder, and start again with `operad serve restart`.

## Take a new version

```sh
git pull
bun install
operad serve restart
```

Then go on with [your first project and task](first-task.md).

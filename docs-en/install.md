---
description: What you need, how to install the server and the desktop app, and how to check that it works.
---
# Install operad

operad has two parts: a server that does the work, and apps that show it. Both run on your computer. The Mac app brings the server with it, so there is one thing to install.

## What you need

- A Mac with Apple Silicon and macOS 14 or later. Without one, [run the server from the source](#from-the-source).
- git. macOS offers to install it the first time something asks for it.
- At least one coding agent: Claude Code, Codex, pi, Grok or Antigravity (agy). operad uses your own accounts, and the app helps you install the agent and log in.

## 1. Install the app

Download the disk image from [the latest release](https://github.com/hisea/operad/releases/latest), open it and move operad to Applications. Or use Homebrew:

```sh
brew install --cask hisea/tap/operad
```

The app is signed and notarized by Apple.

## 2. Open it

operad asks whether to keep running on this computer. Say **Yes**: tasks and bots then go on when the window is closed, and start again when you log in.

The page **Get started** shows your agents. Install one or log in where it says so, then make your first bot.

## 3. Check that it works

At the foot of the app's sidebar it says **This computer** with a green dot. If it does not, run:

```sh
operad doctor
```

Homebrew puts this command in place. With the disk image, run `/Applications/operad.app/Contents/Resources/bin/operad doctor`.

It goes through everything operad needs and prints `FAIL` beside what is wrong. [When something goes wrong](trouble.md) says what to do about it.

## Where your things are

Everything is in one folder, `~/.operad`: your chats, tasks, bots and settings. To make a backup, run `operad serve stop`, copy the folder, and start again with `operad serve restart`.

## Take a new version

The app looks for new versions itself. When one is ready, **Restart to update** shows in the sidebar; the server is updated with it.

## From the source

For Linux, or to change operad itself. You need [Bun](https://bun.com), git and a coding agent.

```sh
git clone https://github.com/hisea/operad
cd operad
bun install
bun link
operad serve install
```

The server now runs in the background. To take a new version, run `git pull`, `bun install` and `operad serve restart`.

To build the desktop app too, you need a Mac with [Native Shell](https://nsh.dev) (`nsh`) and Rust. Run this in the same folder and move `operad.app` from `dist/desktop/` to Applications:

```sh
bun scripts/desktop-package.ts --sign -
```

Then go on with [your first project and task](first-task.md).

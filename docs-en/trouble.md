---
description: The problems people meet most, and what to do about each.
---
# When something goes wrong

Two things solve most problems:

1. **Run `operad doctor`** in a terminal. It checks everything and prints `FAIL` beside what is wrong.
2. **Ask a bot**: "Why does this task not start?" It can see your tasks and knows how operad works.

## The server does not start

- **It says the folder belongs to the earlier operad.** You used an old version before. Rename its folder with `mv ~/.operad ~/.operad.old` and start again.
- **Port 8766 is held by another program.** Quit that program, or start operad with `--port` and another number.
- **It names a settings file.** There is a mistake in that file, and the message says where.

## The phone does not connect

- **At home**: is it on the same Wi-Fi? Your computer may have a new address; compare it with `~/.operad/listen.json`.
- **Away**: **Tailnet node** has to be on in both places, and the address has to end in `.ts.net`.
- **It asks to pair again**: run `operad pair` as you did the first time, and scan the new code.

## A task does not move

The reason is written beside it.

- **The queue is full**: other tasks go first. **Move to front** lets this one go next.
- **It waits for other tasks**: it starts when they are done. If one of them was closed, write in this one to go on without it.
- **Prepare failed**: the project's setup command does not work in a fresh copy of the repository.
- **A worker node does not answer**: the other machine is off or not connected.

## The tests pass for me, but not in operad

operad tests in a fresh copy of the repository. Look for something that is only on your disk: a file you did not commit, or packages that nobody installs there.

## An agent does not start

- **It is not found**: install it. If it is installed, run `operad serve install` again from a terminal where the agent works.
- **It is not signed in**: start it once in a terminal and sign in.
- **Its limit is used up**: the operad icon in the menu bar shows when it starts again.

## A bot does not do what I expect

- **It forgot something**: it may have asked you whether to keep it. Look in the **Inbox**.
- **It asks about everything**: raise its **Access**. See [Bots](bots.md).
- **It is silent in Telegram**: check that your number is in `~/.operad/telegram.json`, and restart the server.

## Still stuck

Look at the end of `~/.operad/serve.log`, or open an issue on [GitHub](https://github.com/operad-io/operad/issues). Take out names, paths and keys before you post a log.

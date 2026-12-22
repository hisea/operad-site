---
description: What a bot remembers, how to correct it, and the notes that all bots share.
---
# Memory and the wiki

A bot's **memory** is what it knows about working with you. The **wiki** is a folder of notes for all your bots, and for you.

## Tell it to remember

> Remember that I want commit messages in English.

It is written down at once. "Forget that" and "that changed, it is now…" work the same way.

## What it suggests by itself

When a bot thinks something is worth keeping, it asks. You see the exact lines, and choose **Apply** or **Do not apply**. It will not bring up what you turned down again for 30 days.

A bot can also look back over your recent chats and suggest what to keep. Press **Reflect now** in its settings, or turn on **Reflect automatically**. That is off until you want it, and happens at most four times a day.

Over time a memory collects lines that repeat each other or are out of date. Turn on **Dreaming** in the settings, and the bot looks through its memory at 03:30 each night and suggests how to tidy it, five changes at most. You still decide on each one. **Dream now** does it at once. Dreaming is off until you want it, too.

## See and correct it

Memory is plain text, one folder for each bot, under `~/.operad/bots/`, or in the bot's own folder if you gave it one. Ask the bot "what do you remember about me?" and correct what is wrong.

What every bot should know, such as your name and how you like to work, goes in `~/.operad/profile.md`. You write that file. Bots read it and never change it.

Something got lost? Copies are kept before every change. Ask the bot to show them and bring one back.

## The wiki

Ask a bot to write down something worth keeping:

> Put what we found about the login problem in the wiki.

You read the notes under **Wiki**, search them, and follow the links between them. On the phone, press the book button on the **Bots** page.

Bots put new notes in one folder, the wiki's inbox. They never change your other notes. Move a note out of there when it is good.

## Use the notes you already have

If you keep notes in Obsidian or any folder of Markdown files, operad can use that folder as the wiki. Ask your bot how to point it there. You can also name folders in which bots may write freely; without that, they only add to the inbox.

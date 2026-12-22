---
description: What to look at before you accept a task, and how to let some work be merged without you.
---
# Reviewing and accepting work

Nothing reaches your main branch before the task is accepted. At first you do that yourself, every time. Later you can hand over the parts you no longer need to look at.

## What waits for you

The **Inbox** has everything that needs you: finished tasks, questions from agents, and changes a bot suggests. When it is empty, nobody is waiting.

## Before you press Done

1. **Read the agent's last message.** It says what was done, and often what was not.
2. **Look at Checks.** *Passed* means your own tests ran on this change, in a fresh copy of the repository.
3. **Look at Review**, if your project has one. Another agent read the change and listed what it found.
4. **Read the change** where it matters to you.

Not sure about something? Ask in the task. The agent that did the work answers.

## What the findings mean

- **critical** and **major**: something is wrong. The task goes back to work by itself.
- **minor** and **nit**: small things. They do not hold up the work.

If a task was sent back several times and still is not right, it stops and waits for you.

## When Done asks again

**Done anyway** appears when the checks failed or a serious finding is still open. You may go on, and the task remembers that you did. An agent cannot.

## Let work be merged without you

There are three steps up, each a setting of the project. Ask your bot for the one you want, and where to write it: agents may not turn these on themselves.

- **A clean review is enough.** When another agent reads the change and finds nothing serious, it is merged. This is what happens as soon as a project has a review.
- **The agent that leads the work may accept.** For when you plan with your own agent session and let it follow the tasks.
- **Passing checks are enough.** Only for projects where your tests really catch mistakes.

> **Keep the last word on what matters.** You can name files that always wait for you, such as your settings, your payment code or your design decisions. This holds whatever else you turned on.

## If you change your mind

A merged change is an ordinary merge in git. Ask a bot to undo it, and it opens a task that does.

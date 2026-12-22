---
description: Add a repository, hand a bot its first piece of work, and accept the result.
---
# Your first project and task

This page takes one small change from "I want this" to merged. You need operad running, one coding agent signed in, and a git repository with at least one commit.

## 1. Make a bot

A bot is who you talk to. It hands work out and tells you how it went.

Press the plus beside **Bots** in the sidebar, give it a name, choose its agent, and press **Create**.

## 2. Add your repository

Tell the bot where it is:

> Add my repository in ~/Code/greeter

The bot looks around and shows you what it found: the folder, the command that runs your tests, and the agent that will write the code. Check the test command, since every piece of work has to pass it. Then choose **Add**. Until you do, nothing is written.

## 3. Say what you want

Start with something small that you could check yourself:

> In greeter, say "Good evening" after six. Add a test.

The bot opens a task and tells you its number. You can close the window now. The work goes on without it.

> **Your own files are safe.** The agent works in a copy of the repository. What you have open, and what you have not committed, is not touched.

## 4. Watch, or don't

The task goes through up to four steps:

1. **Code**: the agent makes the change.
2. **Checks**: your tests run. If they fail, the agent gets the errors and tries again.
3. **Review**: if you have turned it on, a second agent reads the change with fresh eyes.
4. **Merge**: the change goes into your main branch.

Changed your mind halfway? Write it in the task. The agent takes it in, and whatever was already checked is checked again.

## 5. Accept it

When the task needs you, it is in the **Inbox**, "waiting for you to accept the task". Open it and read what changed.

- **It is right.** Press **Done**, and it is merged.
- **It is not right yet.** Say what should be different, as you would to a colleague. It goes back to work.
- **You don't want it after all.** Choose **Close** in the `⋯` menu. Nothing is merged.

> **If the repository has a remote called `origin`,** operad also pushes your main branch there after merging. To keep everything on your computer, ask the bot how to turn that off before your first **Done**.

## What next

- Get tasks on your phone, and accept them from the sofa: [Your phone](phone.md).
- Tired of accepting every small thing? See what may be [merged without you](accept.md).

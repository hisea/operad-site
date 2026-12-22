---
description: Let a second computer run your tests and agents, so your own stays free.
---
# Other machines

When tests make your computer slow, let another one run them. operad calls it a worker node: a Linux machine or a Mac that takes work from your server. You do not need this to start.

## What the other machine needs

- Bun, git, and whatever your tests need.
- [Tailscale](https://tailscale.com), on the same account as your server. The server's **Tailnet node** has to be on: see [Your phone](phone.md).
- A copy of the operad repository, for the first command.

## Connect it

1. On your server's computer, ask for a code. `linux` is the name you give the machine:

   ```sh
   operad serve join-code --node linux
   ```

2. It prints a command. Run that on the other machine, in its copy of operad, within 10 minutes.

The machine is now listed in the desktop app's **Settings**, under **Worker nodes**. From here on it takes new versions from your server by itself.

## Send your tests there

Add a queue for it to `.operad/project.json` in your repository, and name that queue in the check:

```json
{
  "checks": [{ "run": "bun test", "queue": "linux" }],
  "queues": {
    "default": { "agents": ["claude"] },
    "linux": { "workerNode": "linux", "places": 2 }
  }
}
```

`places` is how many run there at the same time. If you already have this file, add only what is missing. You have to write it yourself: a bot can explain it but may not choose where your code runs.

## Run agents there

Agents can work there too, for now only pi. Install pi on that machine, sign in to it there once, and give a queue both `"agents": ["pi"]` and `"workerNode": "linux"`. Skills and tool servers are not available there.

## When it is off

Its work waits until the machine is back. It is never moved to your own computer behind your back.

To disconnect a machine for good, press **Remove** beside it in **Settings**.

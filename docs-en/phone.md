---
description: Install the iPhone app and pair it with your server, at home or from anywhere.
---
# Your phone

The iPhone app shows the same bots, projects and tasks as your desktop. It talks to your own server and to nothing else.

## Install the app

It is not in the App Store yet. Build it on a Mac with Xcode from the `ios` folder of the repository; the README there has the steps.

## Choose how it connects

Out of the box the server answers only on its own computer. Pick one of these two ways to let the phone in.

| | At home only | From anywhere |
|---|---|---|
| Works | on your own Wi-Fi | wherever the phone has a connection |
| Needs | your computer's address | a free [Tailscale](https://tailscale.com) account |
| Traffic | not encrypted, so only on a network you trust | encrypted |

## At home only

1. Find your computer's address on the network. On a Mac it is in System Settings, under Wi-Fi, **Details**.
2. Write it in `~/.operad/listen.json`:

   ```json
   { "addresses": ["192.168.1.20"] }
   ```

3. Restart the server and show the code:

   ```sh
   operad serve restart
   operad pair
   ```

4. Open the app on the phone and scan the code.

## From anywhere

Tailscale joins your own devices into a private network. The server and the phone app can each join by themselves, so you do not need the Tailscale app.

1. In the operad repository, run this once. It needs Go:

   ```sh
   bash scripts/build-libtailscale.sh
   ```

2. In the desktop app, open **Settings**, turn on **Tailnet node** and press **Log in**. When it is running, its address is shown under the switch.
3. On the phone, turn on **Tailnet node** and log in to the same account.
4. Show the code with that address, and scan it:

   ```sh
   operad pair --url https://<name>.<tailnet>.ts.net
   ```

> **Treat the code like a password.** Whoever scans it can use your operad.

## What you can do from the phone

Read and answer what waits in the **Inbox**, talk to your bots, follow tasks, and accept or close them. The wiki is behind the book button on the **Bots** page.

Making a bot and changing its settings is done on the desktop for now.

## Leave

**Unpair**, in the phone's settings, leaves this server and deletes its key from the phone.

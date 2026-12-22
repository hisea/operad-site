---
description: 装好 iPhone App，和你的服务器配对，在家、在外面都能用。
---
# 手机 {#your-phone}

iPhone App 里看到的 Bot、项目和任务，跟桌面上是同一份。它只连你自己的服务器，不连别的。

## 装 App {#install-the-app}

App Store 里还没有。需要在装了 Xcode 的 Mac 上，用仓库里的 `ios` 文件夹自己打包，步骤在那个文件夹的 README 里。

## 选一种连接方式 {#choose-how-it-connects}

刚装好的服务器只理会本机。要让手机连进来，下面两种选一种。

| | 只在家用 | 在哪都能用 |
|---|---|---|
| 能用的地方 | 自己家的 Wi-Fi | 手机有网就行 |
| 需要 | 电脑在家里的地址 | 一个免费的 [Tailscale](https://tailscale.com) 账号 |
| 传输 | 不加密，只在你信得过的网络里用 | 加密 |

## 只在家用 {#at-home-only}

1. 查一下电脑在家里的地址。Mac 上在「系统设置」的 Wi-Fi 里，点**详细信息**。
2. 写进 `~/.operad/listen.json`：

   ```json
   { "addresses": ["192.168.1.20"] }
   ```

3. 重启服务器，显示二维码：

   ```sh
   operad serve restart
   operad pair
   ```

4. 打开手机上的 App，扫码。

## 在哪都能用 {#from-anywhere}

Tailscale 把你自己的几台设备连成一个私有网络。服务器和手机 App 都能自己加入，不用另外装 Tailscale 的 App。

1. 在 operad 仓库里运行一次，需要装有 Go：

   ```sh
   bash scripts/build-libtailscale.sh
   ```

2. 在桌面 App 的**设置**里打开 **Tailnet 节点**，点**登录**。跑起来以后，开关下面会显示它的地址。
3. 在手机上也打开 **Tailnet 节点**，登录同一个账号。
4. 用那个地址显示二维码，然后扫码：

   ```sh
   operad pair --url https://<name>.<tailnet>.ts.net
   ```

> **二维码要当密码看待。**谁扫了它，谁就能用你的 operad。

## 手机上能做什么 {#what-you-can-do-from-the-phone}

在**收件箱**里看和回复等你处理的事，和 Bot 聊，看任务进展，验收或关闭任务。知识库在 **Bot** 页的书本按钮里。

新建 Bot 和改 Bot 的设置，目前还要在桌面上做。

## 不用了 {#leave}

在手机的设置里点**取消配对**，就离开了这台服务器，手机上存的密钥也会删掉。

---
description: 最常碰到的问题，和每一个该怎么办。
---
# 出问题的时候 {#when-something-goes-wrong}

大多数问题，这两招就能解决：

1. **在终端里运行 `operad doctor`。**它会全部查一遍，哪里不对就标 `FAIL`。
2. **问 Bot**：「这个任务怎么不动？」它看得到你的任务，也知道 operad 是怎么工作的。

## 服务器起不来 {#the-server-does-not-start}

- **说文件夹是旧版 operad 的**：你以前装过旧版。用 `mv ~/.operad ~/.operad.old` 改个名，再启动。
- **8766 端口被别的程序占了**：退出那个程序，或者启动时用 `--port` 换一个端口。
- **点名某个设置文件**：那个文件写错了，提示里会说错在哪。

## 手机连不上 {#the-phone-does-not-connect}

- **在家**：是不是同一个 Wi-Fi？电脑的地址可能变了，和 `~/.operad/listen.json` 里的对一下。
- **在外面**：两边的 **Tailnet 节点**都要开着，地址要以 `.ts.net` 结尾。
- **要求重新配对**：像第一次那样运行 `operad pair`，扫新的二维码。

## 任务不动 {#a-task-does-not-move}

原因就写在它旁边。

- **队列满了**：前面还有别的任务。点**移到最前**，下一个就轮到它。
- **在等别的任务**：那些做完它就开始。要是其中一个被关闭了，在这个任务里写一句，让它不等了直接做。
- **准备失败**：项目的准备命令在全新的仓库副本里跑不通。
- **Worker 节点没有回应**：那台机器关了，或者没连上。

## 我这里测试能过，operad 里不行 {#the-tests-pass-for-me-but-not-in-operad}

operad 是在全新的仓库副本里跑测试的。找找有什么只在你硬盘上：没提交的文件，或者那边没人装的依赖。

## Agent 起不来 {#an-agent-does-not-start}

- **找不到它**：先装上。已经装了的话，在能用这个 Agent 的终端里再运行一次 `operad serve install`。
- **没登录**：在终端里启动它一次，登录好。
- **额度用完了**：菜单栏的 operad 图标里能看到什么时候恢复。

## Bot 和我想的不一样 {#a-bot-does-not-do-what-i-expect}

- **没记住**：它可能问过你要不要记，去**收件箱**里看看。
- **什么都要问**：把它的**权限**调高一档，见 [Bot](bots.md)。
- **在 Telegram 里不说话**：看看你的号码在不在 `~/.operad/telegram.json` 里，然后重启服务器。

## 还是不行 {#still-stuck}

看看 `~/.operad/serve.log` 的末尾，或者到 [GitHub](https://github.com/operad-io/operad/issues) 上提个问题。贴日志之前，先把名字、路径和密钥去掉。

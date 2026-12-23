---
description: 需要准备什么，怎么装服务器和桌面 App，怎么确认装好了。
---
# 安装 operad {#install-operad}

operad 分两部分：干活的服务器，和让你看到进展的 App。两样都跑在你自己的电脑上。Mac App 里带着服务器，所以只要装一样东西。

## 需要准备什么 {#what-you-need}

- 一台 Apple 芯片的 Mac，macOS 14 或更新。没有的话，可以[从源码运行服务器](#from-the-source)。
- git。macOS 在第一次用到它的时候会提示你安装。
- 至少一个编码 Agent：Claude Code、Codex、pi、Grok 或 Antigravity（agy）。operad 用的是你自己的账号，App 会带着你安装和登录。

## 1. 安装 App {#1-install-the-app}

从[最新版本](https://github.com/hisea/operad/releases/latest)下载安装镜像，打开它，把 operad 拖进「应用程序」。也可以用 Homebrew：

```sh
brew install --cask hisea/tap/operad
```

App 已签名，并通过了 Apple 公证。

## 2. 打开它 {#2-open-it}

operad 会问要不要在这台电脑上一直运行。点**是**：窗口关了，任务和 Bot 照样走，下次登录电脑也会自己启动。

**开始使用**这一页列出你的 Agent。按提示装一个或者登录，然后新建第一个 Bot。

## 3. 确认装好了 {#3-check-that-it-works}

App 侧栏最下面写着**这台电脑**，旁边是绿点，就说明好了。不是的话，运行：

```sh
operad doctor
```

用 Homebrew 装的，这个命令已经有了。用安装镜像装的，运行 `/Applications/operad.app/Contents/Resources/bin/operad doctor`。

它会把 operad 需要的东西查一遍，哪里不对就在哪里标 `FAIL`。怎么处理见[出问题的时候](trouble.md)。

## 东西都放在哪 {#where-your-things-are}

都在 `~/.operad` 这一个文件夹里：聊天、任务、Bot 和设置。要备份的话，先运行 `operad serve stop`，复制这个文件夹，再用 `operad serve restart` 启动。

## 更新到新版本 {#take-a-new-version}

App 会自己检查新版本。准备好以后，侧栏里会出现**重启以更新**，服务器也跟着一起更新。

## 从源码运行 {#from-the-source}

适合 Linux，或者想改 operad 本身的人。需要 [Bun](https://bun.com)、git 和一个编码 Agent。

```sh
git clone https://github.com/hisea/operad
cd operad
bun install
bun link
operad serve install
```

服务器这就在后台跑起来了。要更新的话，运行 `git pull`、`bun install` 和 `operad serve restart`。

想自己打包桌面 App，还需要一台装好 [Native Shell](https://nsh.dev)（`nsh`）和 Rust 的 Mac。在同一个文件夹里运行下面这条，再把 `dist/desktop/` 里的 `operad.app` 拖进「应用程序」：

```sh
bun scripts/desktop-package.ts --sign -
```

装好了，接着做[第一个项目和任务](first-task.md)。

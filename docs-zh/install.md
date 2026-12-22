---
description: 需要准备什么，怎么装服务器和桌面 App，怎么确认装好了。
---
# 安装 operad {#install-operad}

operad 分两部分：干活的服务器，和让你看到进展的 App。两样都跑在你自己的电脑上。目前要从源码装，几条命令的事。

## 需要准备什么 {#what-you-need}

- [Bun](https://bun.com) 和 git。
- 至少一个编码 Agent，装好并登录：Claude Code、Codex、pi、Grok 或 Antigravity（agy）。operad 用的是你自己的账号。
- 要用桌面 App 的话：一台 Mac，装好 [Native Shell](https://nsh.dev)（`nsh`）和 Rust。

## 1. 启动服务器 {#1-start-the-server}

```sh
git clone https://github.com/operad-io/operad
cd operad
bun install
bun link
operad serve install
```

服务器这就在后台跑起来了。以后每次登录电脑它会自己启动，App 关着的时候任务也照样走。

## 2. 打包桌面 App {#2-build-the-desktop-app}

还在这个文件夹里：

```sh
bun scripts/desktop-package.ts --sign -
```

把 `dist/desktop/` 里的 `operad.app` 拖进「应用程序」文件夹，打开它。

> `--sign -` 打出来的 App 只能在这台电脑上用。有 Apple 开发者证书的话，换成你的证书名。想让 App 自己更新还要多做一步：等有了 Bot，问它怎么设置，再重新打包一次。

## 3. 确认装好了 {#3-check-that-it-works}

App 侧栏最下面写着**这台电脑**，旁边是绿点，就说明好了。不是的话，运行：

```sh
operad doctor
```

它会把 operad 需要的东西查一遍，哪里不对就在哪里标 `FAIL`。怎么处理见[出问题的时候](trouble.md)。

## 东西都放在哪 {#where-your-things-are}

都在 `~/.operad` 这一个文件夹里：聊天、任务、Bot 和设置。要备份的话，先运行 `operad serve stop`，复制这个文件夹，再用 `operad serve restart` 启动。

## 更新到新版本 {#take-a-new-version}

```sh
git pull
bun install
operad serve restart
```

装好了，接着做[第一个项目和任务](first-task.md)。

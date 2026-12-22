---
description: 让另一台电脑跑测试和 Agent，自己这台就空出来了。
---
# 别的机器 {#other-machines}

测试一跑电脑就卡的话，让另一台来跑。operad 管它叫 Worker 节点：一台 Linux 或者 Mac，从你的服务器那里领活。刚开始用不到这个。

## 那台机器需要什么 {#what-the-other-machine-needs}

- Bun、git，还有你的测试要用到的东西。
- [Tailscale](https://tailscale.com)，和服务器登录同一个账号。服务器的 **Tailnet 节点**要开着，见[手机](phone.md)。
- 一份 operad 仓库，第一条命令要用。

## 接上 {#connect-it}

1. 在服务器那台电脑上要一个配对码。`linux` 是你给那台机器起的名字：

   ```sh
   operad serve join-code --node linux
   ```

2. 它会打印一条命令。10 分钟内，在那台机器的 operad 仓库里运行它。

接好以后，桌面 App 的**设置**里，**Worker 节点**下面会列出这台机器。以后它会自己从你的服务器更新版本。

## 把测试交给它 {#send-your-tests-there}

在仓库的 `.operad/project.json` 里给它加一个队列，再让测试用这个队列：

```json
{
  "checks": [{ "run": "bun test", "queue": "linux" }],
  "queues": {
    "default": { "agents": ["claude"] },
    "linux": { "workerNode": "linux", "places": 2 }
  }
}
```

`places` 是那边同时能跑几个。这个文件已经有了的话，只加缺的部分。这里要你自己写：Bot 可以给你讲，但不能决定你的代码在哪台机器上跑。

## 让 Agent 也在那边跑 {#run-agents-there}

Agent 也可以在那边干活，目前只支持 pi。在那台机器上装好 pi，登录一次，然后给队列同时写上 `"agents": ["pi"]` 和 `"workerNode": "linux"`。技能和工具服务在那边用不了。

## 它关机的时候 {#when-it-is-off}

交给它的活会等它回来，不会悄悄挪到你自己的电脑上。

以后都不用这台机器了，就在**设置**里点它旁边的**移除**。

# Bondage Club Neko Chat Enhancer

简体中文 | [English](README.md)

[![Version](https://img.shields.io/badge/stable-v2.13.15-ff85b3?style=flat-square)](release-fusam.json)
[![Platform](https://img.shields.io/badge/Bondage%20Club-FUSAM%20%7C%20Userscript%20%7C%20Bookmarklet-9bb9aa?style=flat-square)](#安装方式)
[![Mobile](https://img.shields.io/badge/Mobile-iOS%20%26%20Android-69aef7?style=flat-square)](#方式三书签启动电脑--ios--安卓通用)
[![License](https://img.shields.io/badge/license-WTFPL-f2d087?style=flat-square)](bondage-club-neko.user.js)

一个轻量、可高度定制的 **Bondage Club** 猫娘聊天与互动增强插件：支持猫娘语气转换、句中 OOC 保护、关系分层互动爱心特效、7 套猫娘主题、紧凑气泡与字号切换、悬浮动作轮盘 / 编排器与颜文字选择器，支持 **FUSAM、油猴与手机/电脑短书签** 启动。

---

## 核心功能

### 💬 猫娘语气转换与 OOC 保护
- **双端可选转换**：支持发送转换（`convertOutgoing`）与接收显示转换（`convertDisplayed`），语气词概率（`nyanChance`）可自由滑动调节。
- **整句 + 句中局部 OOC 保护**：整句括号以及句中局部中英文括号 `(...)` / `（...）`（含嵌套括号与链接）均自动保持原样不转换，只转换括号外的 RP 文本。
- **梗词替换可控**：提供独立开关（`memeReplace`），可随时关闭网络梗词替换。
- **堵嘴状态联动**：根据当前堵嘴程度自动压缩发言风格，保留猫娘人设味道。

### 💗 互动爱心氛围特效
- 使用游戏原生互动动作（亲吻、法式热吻、贴贴、抚摸敏感部位、轻拍/轻咬等）时，会在角色周围飘起柔和的矢量爱心粒子。
- **按关系分层触发**（仅限与自己有关的互动，陌生人与路人之间不触发）：
  - **主人 / 恋人**：亲密及敏感部位互动**双方**飘起 `💕 / 💖 / 💗`；轻痛/调教类动作（如 `Spank / Pinch / Bite / Slap / Choke`）仅在**被互动者**身上触发。
  - **好友 / 白名单 / 自己**：仅在**被互动者（或自己）**身上触发柔和粉心 `💗 / 💕`。
- **关闭猫娘模式也能触发**：即使关闭语气转换，互动爱心特效依然可用。

### 🎨 7 套主题、紧凑气泡与字号切换
- 内置 **樱粉 / 天空 / 奶油 / 薰衣草 / 白茶 / 樱黑 / 星空蓝** 7 套主题，立即生效并保存。
- 紧凑清爽的聊天室气泡排版，支持在设置页直接切换聊天字号：**`跟随游戏（默认）/ 14px / 16px / 18px`**，兼顾不同屏幕与长文 RP 阅读。
- 支持可选猫爪表情雨（新安装默认关闭，可按需开启）与新消息提醒。

### 🐾 悬浮菜单、动作轮盘与颜文字库
- 右下角可拖动猫猫菜单：单击展开/收起，**长按主猫猫 10 秒**快捷切换猫娘模式。
- **动作快捷轮盘 & 编排器**：内置抱抱、摸头、喂食、贴贴、亲亲等快捷动作，支持自动目标 / 手动选择 / 仅自己；**长按动作按钮 3 秒**打开动作编排器自由组合并收藏。
- **颜文字选择器**：点击快速插入，长按打开分类选择器，自动记录常用频次。
- **游戏原生互动动作**：在原生角色互动菜单中新增 **尾巴互缠（`BCNeko_TailEntwine`）**，未装插件的玩家也能正常看到完整文本。
- **中英文双语独立切换**：设置页支持分别切换 **界面语言（自动 / 中文 / English）** 与 **输出语言（中文 / English）**。

---

## 安装方式

| 方式 | 适用设备 | 自动更新 | 推荐程度 |
| --- | --- | --- | --- |
| **FUSAM 插件管理器** | 电脑 / 支持扩展的浏览器 | 自动拉取最新正式版 | ⭐⭐⭐⭐⭐ 长期使用首选 |
| **油猴（Tampermonkey）** | 电脑 / 安卓扩展浏览器 | 每次刷新自动拉取最新核心 | ⭐⭐⭐⭐ 适合切换测试版/英文版 |
| **短书签启动（无需装扩展）** | **电脑 / iOS / 安卓通用** | 每次点击自动拉取最新正式版 | ⭐⭐⭐⭐ 手机端 & 零安装首选 |

### 方式一：FUSAM 插件管理器（推荐）
1. 打开 FUSAM 插件管理器：https://sidiousious.gitlab.io/bc-addon-loader/
2. 搜索 `BCNeko` 或 `Bondage Club Neko Chat Enhancer` 并启用即可。

### 方式二：油猴（Userscript）安装
安装 Tampermonkey / Violentmonkey 后，点击下方对应版本链接安装：

- **正式版（中文默认）**：https://github.com/QAQMOON/meow-/raw/main/bondage-club-neko.user.js
- **正式版（英文默认）**：https://github.com/QAQMOON/meow-/raw/main/bondage-club-neko.en.user.js
- **测试版（Dev）**：https://github.com/QAQMOON/meow-/raw/main/bondage-club-neko-dev.user.js
- **Bug 版（实验 RP 语气包，不加入 FUSAM）**：https://github.com/QAQMOON/meow-/raw/main/bondage-club-neko-bug.user.js

### 方式三：书签启动（电脑 / iOS / 安卓通用）
无需安装任何浏览器扩展，**仅 198 字符**，手机上也能轻松粘贴，每次点击都会自动拉取最新正式版（含三镜像 CDN 容灾与防重复加载）：

**手动创建书签（推荐，手机电脑通用）**  
新建一个书签，名称随意（例如 `猫娘插件`），把下面整行原样粘贴到书签的 **网址（URL）** 栏（注意保留开头的 `javascript:`）：

```javascript
javascript:(()=>{document.head.appendChild(Object.assign(document.createElement("script"),{src:"https://cdn.jsdelivr.net/gh/QAQMOON/meow-@main/bondage-club-neko.bookmarklet.js?t="+Date.now()}))})();
```

> 如果你的网络环境无法访问 `cdn.jsdelivr.net`，可使用带三镜像兜底的书签版本：
> ```javascript
> javascript:(()=>{var m=["cdn","fastly","gcore"],f=i=>{if(i>2)return alert("Neko load failed");var s=document.createElement("script");s.src="https://"+m[i]+".jsdelivr.net/gh/QAQMOON/meow-@main/bondage-club-neko.bookmarklet.js?t="+Date.now();s.onerror=()=>{s.remove();f(i+1)};document.head.appendChild(s)};f(0)})();
> ```

**或直接导入 HTML 书签文件（适合电脑端）**  
1. 下载 [bondage-club-neko.bookmarks.html](bondage-club-neko.bookmarks.html)（在 GitHub 文件页点击 `Download raw file`）。
2. 在 Chrome / Edge / Firefox 书签管理器中选择“导入书签”。
3. 进入 Bondage Club 游戏页面后，点击“猫娘插件（正式版）”书签即可。

**手机端使用说明**
- **iOS（Safari / Chrome）**：先收藏任意网页 → 编辑该书签 → 将网址替换为上面的 `javascript:...` 代码 → 打开游戏页面后点击书签启动。
- **安卓（Chrome / Edge）**：进入游戏页面后，**在地址栏输入书签名称**（如 `猫娘插件`），点击下拉列表里带星标的书签项即可执行（直接从书签菜单点击会被 Chrome 拦截）；Firefox / Via 等浏览器可直接点击书签。
- **注意**：如果打开的是 `bondageprojects.com/club_game` 外层套壳页，点击书签会自动提示并帮你跳转到游戏实际页面，跳转后再点一次书签即可启动。每次刷新游戏页面后需重新点击一次书签。

可读的书签启动源码见 [bondage-club-neko.bookmarklet.js](bondage-club-neko.bookmarklet.js)。

---

## 游戏内设置与常用指令

- **打开设置页**：进入游戏 **设置（Preferences） → 扩展组件（Extensions） → 猫娘设置**。
- **常用 `/neko` 指令**：
  - `/neko status` — 查看当前版本、开关、主题、钩子与同插件玩家状态
  - `/neko help` — 查看完整命令分类帮助（`rp / action / emoji / mode / theme / status / escape`）
  - `/neko escape status` — 查看单次脱困辅助命令说明

---

## 远程内容库与自定义

<details>
<summary>点击展开：动态更新机制、自定义动作库 / 颜文字库与维护者校验脚本</summary>

### 动态更新机制
正式版 / 测试版 / Bug 版均采用动态加载：刷新或重新进入游戏时会自动拉取最新核心文件，网络异常时自动回退到本地缓存。
- 正式版油猴入口加载 `dist/bondage-club-neko.runtime.full.js`（FUSAM 通过 `dist/bondage-club-neko.runtime.js` 跳板加载同源核心）
- 测试版加载 `dist/bondage-club-neko.dev.runtime.js`
- Bug 版加载 `dist/bondage-club-neko.bug.runtime.js`

### 动作库（`content/zh-CN/actions.json`）
托管地址：[content/zh-CN/actions.json](content/zh-CN/actions.json)（英文版见 [content/en/actions.json](content/en/actions.json)）。在 `actions` 数组中追加一项即可扩展动作轮盘：

```json
{
  "id": "kiss",
  "label": "亲亲",
  "enabled": true,
  "self": [
    "轻轻碰了碰自己的指尖，假装这是一个小小亲亲喵~"
  ],
  "target": [
    "轻轻亲了亲 {target}，然后害羞地别过脸喵~"
  ]
}
```

### 颜文字库（`content/shared/kaomoji.json`）
托管地址：[content/shared/kaomoji.json](content/shared/kaomoji.json)。在 `groups` 数组中追加分类或向 `items` 追加颜文字字符串即可：

```json
{
  "id": "kiss",
  "label": "亲亲",
  "enabled": true,
  "items": [
    "( ˘ ³˘)♥",
    "(๑˘ ³˘๑)"
  ]
}
```

### 维护者一键校验与发版脚本
仓库内置零依赖校验脚本 [scripts/release-stable.mjs](scripts/release-stable.mjs)：

```bash
node scripts/release-stable.mjs --check          # 语法 / JSON / 版本一致性 / 词条同步 / 书签同步 / VM 回归测试
node scripts/release-stable.mjs --bump 2.13.12   # 原子升级全部 5 个正式版文件版本号并跑全套校验
node scripts/release-stable.mjs --purge          # 推送后等待 25 秒清理 jsDelivr 缓存并逐字节核验
```

</details>

---

## 说明
本项目是面向 Bondage Club 的浏览器端增强脚本，并非独立网页应用，采用 WTFPL 许可协议。

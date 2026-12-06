// ==UserScript==
// @name         Bondage Club Neko Chat Enhancer
// @namespace    https://penyo.ru/
// @version      2.13.0-dev.5
// @description  Bondage Club 猫娘消息转换、聊天室美化、猫爪表情雨和动作快捷轮盘
// @author       Penyo (Modified)
// @match        *://www.bondageprojects.com/club_game*
// @match        *://www.bondageprojects.elementfx.com/*
// @match        *://bondageprojects.elementfx.com/*
// @match        *://www.bondageprojects.elementfx.com/R*/BondageClub/*
// @match        *://bondageprojects.elementfx.com/R*/BondageClub/*
// @match        *://www.bondage-europe.com/*
// @match        *://bondage-europe.com/*
// @match        *://www.bondage-europe.com/R*/BondageClub/*
// @match        *://bondage-europe.com/R*/BondageClub/*
// @match        *://www.bondage-asia.com/*
// @match        *://bondage-asia.com/*
// @match        *://www.bondage-asia.com/club/R*/*
// @match        *://bondage-asia.com/club/R*/*
// @include      /^https:\/\/(www\.)?bondage(projects\.elementfx|-(europe|asia))\.com\/.*/
// @downloadURL  https://github.com/QAQMOON/meow-/raw/main/bondage-club-neko.user.js
// @updateURL    https://github.com/QAQMOON/meow-/raw/main/bondage-club-neko.user.js
// @grant        GM_addStyle
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      raw.githubusercontent.com
// @connect      cdn.jsdelivr.net
// @run-at       document-start
// @license      WTFPL
// ==/UserScript==

(function () {
  "use strict";

  const W = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
  if (W.__BCNekoEnhancerRuntimeActive || W.BCNekoEnhancer?.initialized) {
    console.info("[BC 猫娘增强] 检测到插件实例已在运行，跳过重复初始化喵~");
    return;
  }
  W.__BCNekoEnhancerRuntimeActive = true;
  const BOOTSTRAP = W.BCNekoBootstrap && typeof W.BCNekoBootstrap === "object" ? W.BCNekoBootstrap : {};
  const UI_MESSAGES = {"zh-CN":{"locale.name":"简体中文","toast.kaomojiUsageReset":"猫猫颜文字记忆已清空喵~","toast.privateMessage":"悄悄喵~ 有私聊来了！","toast.newMessage":"喵~ 新消息来啦！","toast.chatMissing":"还没找到聊天框，进入聊天室后再点喵~","toast.kaomojiInserted":"猫猫颜文字已插入喵~","toast.modeEnabled":"猫娘模式开启喵~","toast.modeDisabled":"猫娘模式已关闭","toast.actionCopied":"动作已复制，进聊天室后可直接发送喵~","toast.actionUnavailable":"当前姿势暂时做不了这个动作喵~","toast.actionUnavailableReason":"当前无法执行：{reason}","toast.composerUnavailable":"这个动作还没有编排器内容，仍可单击随机发送喵~","toast.composerFavorited":"已收藏这个动作组合喵~","toast.composerUnfavorited":"已取消收藏这个动作组合","toast.actionLibraryManaged":"动作库现在从 GitHub JSON 管理喵~","toast.mainHoldHint":"按住主猫猫 10 秒可切换猫娘模式喵~","toast.actionWheelHint":"点击动作猫猫可展开动作轮盘喵~","toast.themeChanged":"已切换到{theme}主题喵~","ui.mainButton.title":"展开猫猫菜单，按住可拖动，长按 10 秒切换猫娘模式","ui.kaomojiButton.open":"打开猫猫颜文字，长按 2 秒展开","ui.kaomojiButton.close":"收起猫猫颜文字","ui.kaomojiPicker.label":"猫猫颜文字选择器","ui.kaomojiGroup.show":"显示{group}颜文字","ui.kaomojiUsage.count":"{face} · 已使用 {count} 次","ui.mode.enable":"开启猫娘模式","ui.mode.disable":"关闭猫娘模式","ui.wheel.open":"展开动作轮盘","ui.wheel.close":"收起动作轮盘","settings.button":"猫娘设置","settings.back":"返回","settings.header":"猫 娘 聊 天 室 增 强","settings.uiLocale.button":"界面：{locale}","settings.uiLocale.auto":"自动","settings.uiLocale.tooltip":"切换界面语言：自动、简体中文、English","settings.contentLocale.button":"输出：{locale}","settings.contentLocale.zh-CN":"中文","settings.contentLocale.en":"English","settings.contentLocale.tooltip":"切换动作、猫娘语气和颜文字分类语言","toast.contentLocaleChanged":"猫娘输出语言已切换为{locale}喵~","settings.title.tone":"猫娘语气转换","settings.title.chat":"聊天相关","settings.title.notifications":"通知与提醒","settings.title.behavior":"行为设置","settings.title.theme":"主题设置","settings.enabled.title":"猫娘模式（enabled）","settings.enabled.on":"当前会转换语气并启用装饰～","settings.enabled.off":"当前暂停转换，只保留设置入口～","settings.nyanChance.title":"语气词插入概率（nyanChance）","settings.nyanChance.description":"控制句尾语气词出现的概率（0~100%）","settings.nyanChance.preview":"语气词让聊天更可爱哦～","settings.target.title":"互动目标模式","settings.target.description":"自动：优先当前选中角色，其次聊天目标。","settings.target.auto":"自动目标","settings.target.picker":"手动选择","settings.target.self":"仅自己","settings.actions.button":"动作库","settings.actions.source":"从 GitHub 动作库加载；","settings.actions.fallback":"失败时将使用缓存或内置动作。","settings.theme.choose":"选择你喜欢的主题颜色","settings.theme.saved":"主题设置将立即生效并保存","theme.sakura":"樱粉","theme.mint":"薄荷","theme.sky":"天空","theme.cream":"奶油","theme.lavender":"薰衣草","theme.tea":"白茶","settings.convertOutgoing.title":"转换发送语气（convertOutgoing）","settings.convertOutgoing.description":"发送的消息自动转换为猫娘语气～","settings.convertDisplayed.title":"转换显示语气（convertDisplayed）","settings.convertDisplayed.description":"接收的消息也会变成猫娘语气哦～","settings.decorateChat.title":"聊天室美化（decorateChat）","settings.decorateChat.description":"美化聊天界面，添加猫娘风格装饰～","settings.rainOnSend.title":"猫爪表情雨（rainOnSend）","settings.rainOnSend.description":"发送消息时，下起猫爪表情雨～","settings.quickWheel.title":"动作快捷轮盘（quickWheel）","settings.quickWheel.description":"右下角显示抱抱、摸头、喂食动作～","settings.notifyIncoming.title":"新消息通知（notifyIncoming）","settings.notifyIncoming.description":"有新消息时显示通知提醒～","common.none":"无","common.on":"开","common.off":"关","common.enabled":"开启","common.disabled":"关闭","common.yes":"有","common.no":"无","common.registered":"已注册","common.unregistered":"未注册","common.collapsed":"已收起","common.expanded":"已展开","common.armed":"已准备","common.idle":"未启用","speech.normal":"正常","speech.gag.light":"轻堵嘴","speech.gag.medium":"中堵嘴","speech.gag.heavy":"重堵嘴","peer.self":"猫娘插件 v{version}","peer.other":"猫娘 v{version}","status.capability":"手:{hands} | 嘴:{mouth} | 移动:{move} | 够到:{reach} | 姿态:{posture}","status.capability.available":"可用","status.capability.limited":"受限","status.capability.move":"可","status.posture.normal":"正常","status.posture.kneeling":"跪姿","status.posture.lying":"躺下","status.posture.suspended":"悬吊","status.posture.restrained":"束缚","status.posture.helpless":"无助","status.lines":["[猫娘状态] Bondage Club Neko Chat Enhancer v{version}（{channel}）","猫娘模式：{enabled}","发送转换：{outgoing} | 显示转换：{displayed}","聊天装饰：{decorate} | 发送猫爪雨：{rain} | 新消息提醒：{notify}","堵嘴说话：{speech}{gagSuffix}","主题：{theme}","动作目标：{targetMode}","当前选中：{selectedTarget} | 可互动目标：{actionTargetCount}","动作库：{activeActions}/{enabledActions} 当前可用 | 过滤：{filteredActions} | 缓存：{actionCache} | v{actionVersion}","动作能力：{capability}","颜文字：{kaomojiItems} 个 | 分组：{visibleGroups}/{totalGroups} | 缓存：{kaomojiCache}","同插件玩家：{peerCount} | SDK：{sdk} | hooks：{hooks}","命令注册：{commands}","逃脱辅助：pick {pick} | goddess {goddess}（单次生效）","猫猫菜单：{menu} | 快捷动作：{quickWheel}"],"status.command.registered":"已注册（{source}）","channel.stable":"正式版","channel.dev":"测试版","channel.bug":"Bug 版","status.command.fallback":"输入拦截兜底","status.pick.inactive":"未开启","escape.toast.pickTimeout":"猫猫单件移除已超时。","escape.toast.pickArmed":"猫猫单件移除已准备：请点击一个自己的物品栏位。","escape.toast.pickRemoved":"猫猫已移除 {group}。","escape.toast.unlocked":"猫猫已解锁 {count} 件束缚物品。","escape.toast.noLocked":"没有找到已上锁的束缚物品。","escape.toast.boostUnavailable":"当前环境无法启用逃脱技能强化。","escape.toast.boostActive":"逃脱技能强化已启用 1 小时。","escape.toast.leaveUnavailable":"当前环境无法立即离开房间。","escape.toast.goddessEnabled":"猫猫女神庇佑已触发（单次解锁降难 + 1 小时技能强化，非持续免绑）。","escape.toast.goddessDisabled":"猫猫女神状态标记已重置（单次效果不会持续自动解绑）。","escape.toast.easyChanged":"已将 {count} 件束缚物品的难度降低 {amount}。","escape.toast.easyNone":"没有找到可调整难度的束缚物品。","escape.statusLines":["[猫猫逃脱辅助]","女神模式（单次生效）：{goddess}","单件移除：{pick}","说明：goddess on 仅在执行当下立即解锁并降难一次（附带单次 1 小时技能 +10），不会持续自动解绑后续新束缚。","命令：","/neko escape release | unlock | boost | leave | goddess on | goddess off | status","/neko easy 99","/neko pick"],"escape.helpLines":["[猫猫逃脱辅助]","/neko escape release     - 解锁自己当前所有已上锁的束缚物品","/neko escape unlock      - release 的别名","/neko escape boost       - 逃脱相关技能 +5，持续 1 小时","/neko escape leave       - 立即离开当前房间","/neko escape goddess on  - 单次强力脱困（立即解锁并降难当前束缚 + 单次 1 小时技能 +10，非持续免绑）","/neko escape goddess off - 重置女神模式状态标记","/neko escape status      - 查看逃脱辅助状态","/neko easy 99            - 将当前大部分束缚物品难度降低 99","/neko pick               - 进入 5 秒单件物品移除模式"],"help.rp":["[猫娘帮助 / rp]","这一类用于猫娘 RP 语气和输出风格。","正式版暂不提供 /neko rp 切换指令，主要使用普通猫娘转换。","Bug 版提供独立 RP 人设切换，测试版提供状态和灵感系统。","堵嘴状态会在 RP 转换之后再做压制，保留人设味道。"],"help.action":["[猫娘帮助 / action]","右下角动作猫猫可快速发送抱抱、摸头、喂食、贴贴、亲亲。","当前目标模式：{targetMode}","左键优先对当前选中目标生效，菜单展开后可快捷使用。"],"help.emoji":["[猫娘帮助 / emoji]","颜文字猫猫可点击插入，长按打开颜文字选择器。","颜文字库会远程加载，分类更新后刷新即可生效。"],"help.mode":["[猫娘帮助 / mode]","主猫猫长按 10 秒可切换猫娘模式。","堵嘴说话联动会根据当前堵嘴程度自动压缩句子。","发送转换、接收显示转换、聊天室美化都可在猫娘设置页调整。"],"help.theme":["[猫娘帮助 / theme]","当前主题：{theme}","可用主题：{themes}","主题可在扩展组件设置页内切换。"],"help.spark":["[猫娘帮助 / spark]","测试版可用：/neko spark 会根据最近聊天、选中目标和角色状态生成 RP 灵感短句。","正式版当前未启用 spark 生成器，建议在测试版验证稳定后再合入。"],"help.voice":["[猫娘帮助 / voice]","测试版可用：/neko voice <text> 本地触发 NekoVoice，[NekoVoice] <text> 可从聊天内触发。","效果包括 *mew* / *purr* / *nyaa* 视觉声效、粉色闪光、声波圈、弹幕口癖和气息粒子。","正式版当前未启用 NekoVoice，避免视觉干扰过强。"],"help.reactions":["[猫娘帮助 / reactions]","测试版可用：/neko reactions 查看互动功能类目，/neko reactions <keyword> 搜索触发类目。","功能包括敏感部位反应、对方互动反应、角色状态反应和粒子反馈。","正式版当前保留基础动作轮盘，未启用 101 个测试互动类目。"],"help.mood":["[猫娘帮助 / mood]","测试版可用：/neko mood 查看状态，也可手动切换高兴、伤心、高冷、黏人、困困等状态。","状态会影响语气尾巴、粒子和互动反应。","正式版当前未启用状态持续系统。"],"help.systems":["[猫娘帮助 / systems]","测试版可用：/neko systems 或 /neko profile 查看敏感度档案、关系温度计、持续状态和事件计数。","敏感度：ear / tail / nape / chin / belly 会随互动累积。","关系温度：对方和你互动越多，warmth/trust/familiar 越高。","正式版当前未启用这些实验系统。"],"help.status":["[猫娘帮助 / status]","使用 /neko status 可查看插件开关、转换开关、聊天装饰、堵嘴说话档位、主题和动作目标。","还会显示动作库、颜文字库、当前选中目标、同插件玩家、SDK/hooks 和逃脱辅助状态。"],"help.main":["[猫娘命令帮助] /neko help <分类>","正式版可用：rp / action / emoji / mode / theme / status / escape","测试版说明：spark / voice / reactions / mood / systems","快捷例子：/neko help status | /neko help action | /neko status"],"command.description":"Bondage Club 猫娘增强命令。","targetPicker.title":"选择互动对象","targetPicker.self":"自己","wheel.actionTooltip":"{label}\n左键随机动作，右键选择目标","wheel.actionComposerTooltip":"{label}\n单击随机发送，长按 3 秒打开动作编排器，右键选择目标","composer.title":"动作编排器","composer.subtitle":"用受限制的自然片段编排动作；预览确认后才会发送","composer.close":"关闭动作编排器","composer.recent":"最近组合","composer.dice":"随机组合","composer.favorites":"收藏的动作组合","composer.noFavorites":"暂无收藏","composer.loadFavorite":"载入收藏","composer.field.action":"动作","composer.field.mood":"情绪","composer.field.style":"风格","composer.field.target":"目标","composer.field.extra":"附加","composer.target.auto":"自动（当前选中）","composer.target.self":"自己","composer.target.none":"无目标","composer.preview":"预览","composer.previewUnavailable":"当前组合暂时无法生成预览","composer.reroll":"换一句","composer.favorite":"收藏组合","composer.unfavorite":"取消收藏","composer.send":"发送","composer.unavailableTitle":"当前无法执行“{action}”","composer.alternatives":"可改用：{actions}","composer.requirement.hands":"需要可以使用双手","composer.requirement.mouth":"需要嘴部可以自由活动","composer.requirement.reach":"需要能够接近目标","composer.requirement.mobility":"需要能够移动","composer.requirement.gag":"当前堵嘴等级过高","composer.requirement.separator":"、","kaomoji.all":"全部","settings.nyanChance.sample":"喵～","dev.firstHint.title":"可用指令：","dev.firstHint.command":"/neko help 获取猫娘插件说明喵~","dev.suggestions.title":"猫猫回应建议","dev.suggestions.insertTitle":"点一下填入聊天框","dev.suggestions.chatMissing":"还没找到聊天框喵。","dev.suggestions.inserted":"把小回应放进聊天框啦喵。","dev.tailMeter.title":"尾巴心情 {count}/{max} | 习惯尾巴：{tail} | 动作偏好：{style}","dev.tailMeter.burst":"尾巴开心地晃个不停喵~","dev.tailMeter.burstReason":"尾巴开心地晃个不停喵，{reason}~","dev.affectionReactions":["猫耳轻轻抖了抖喵。","尾巴没忍住晃了一下喵。","心口像被轻轻蹭了一下喵。"],"dev.feature.triggered":"{label}：{effect} 喵~","dev.sceneList.header":["[猫娘场景功能包]","总数：{total} | 搜索：{query} | 命中：{matches}","用法：/neko spark <关键词>，例如 link / tail / aftercare / maid / 蒙眼"],"dev.featureList.header":["[猫娘互动功能类目]","总数：{total} | 当前状态：{mood} | 搜索：{query} | 命中：{matches}","用法：/neko mood 高兴 | 伤心 | 高冷 | 黏人 | 困困 | 女仆"],"dev.list.more":"... 还有 {count} 项，请加关键词继续筛选。","dev.mood.status":["[猫娘状态]","当前：{mood}","可用：高兴 / 伤心 / 高冷 / 黏人 / 困困 / 女仆 / 公主 / 护士"],"dev.mood.unknown":["[猫娘状态]","未知状态：{mood}","可用：高兴 / 伤心 / 高冷 / 黏人 / 困困 / 女仆 / 公主 / 护士"],"dev.mood.changed":"猫娘状态已切换：{mood}","dev.spark.disabled":["[猫娘灵感]","场景灵感系统当前关闭。","使用 /neko spark on 开启，/neko spark off 关闭。"],"dev.spark.added":"猫娘灵感已经放到快捷建议里喵~","dev.spark.empty":["[猫娘灵感]","暂时没有可用灵感，先选中一个目标或等聊天内容多一点喵。"],"dev.toggle.replySuggestions":"回应建议","dev.toggle.sceneSpark":"场景灵感","dev.toggle.changed":"{label}已切换为{state}。","dev.toggle.enabled":["[猫娘开关]","{label}：开启","关闭：/neko {command} off"],"dev.toggle.disabled":["[猫娘开关]","{label}：关闭","开启：/neko {command} on"],"dev.toggle.status":["[猫娘开关]","{label}：{state}","用法：/neko {command} on | off | status"],"dev.voice.queued":"NekoVoice 已加入队列。","dev.system.lines":["[Neko systems]","敏感度：ear={ear} tail={tail} nape={nape} chin={chin} belly={belly}","状态：{mood} source={source} 剩余={seconds}s","计数：events={events} reactions={reactions} voice={voice}","关系：{relations}","命令：/neko systems | /neko profile | /neko reactions <keyword> | /neko voice <text>"],"dev.status.experimental":["测试系统：灵感记忆 {memory}/{memoryMax} | 灵感包 {packs} | 互动功能 {features}","回应建议：{suggestions} | 场景灵感：{spark} | 当前状态：{mood}","事件：{events} | 关系：{relations} | NekoVoice 队列：{voiceQueue}/{voiceMax}"],"dev.init.complete":"测试版初始化完成","help.suggest":["[猫娘帮助 / suggest]","回应建议默认关闭。","使用 /neko suggest on 开启自动回应建议。","使用 /neko suggest off 关闭并隐藏建议面板。"],"bug.rp.builtin":"内置语言包","bug.rp.enabled":"Bug RP 已开启：{tone}","bug.rp.disabled":"Bug RP 已关闭。","bug.rp.changed":"Bug RP 人设已切换：{tone}","bug.rp.unknown":["[Bug RP]","未知人设：{tone}","可用 ID：{tones}"],"bug.rp.status":["[Bug RP 状态]","开关：{enabled}","当前人设：{tone}","输出语言：{locale}","词库：{library}","可用 ID：{tones}"],"bug.rp.help":["[猫娘帮助 / rp]","/neko rp on | off | status","/neko rp <人设 ID>，可用：{tones}","界面说明跟随 UI 语言；人设输出、动作和后缀跟随输出语言。","中文输出优先使用远程 RP 词库，英文输出使用内置英文人设。"],"bug.status.rp":["Bug RP：{enabled} | 人设：{tone} | 输出：{locale} | 词库：{library}"],"bug.init.complete":"Bug 版初始化完成","status.goddess.used":"已触发","status.goddess.idle":"未触发","settings.theme.active":"当前使用"},"en":{"locale.name":"English","toast.kaomojiUsageReset":"Kaomoji usage history cleared, meow~","toast.privateMessage":"Psst meow~ Private message incoming!","toast.newMessage":"Meow~ New message arrived!","toast.chatMissing":"Chat box not found. Try again after entering a chat room, meow~","toast.kaomojiInserted":"Catgirl kaomoji inserted, meow~","toast.modeEnabled":"Catgirl mode enabled, meow~","toast.modeDisabled":"Catgirl mode disabled","toast.actionCopied":"Action copied. Enter a chat room to send it directly, meow~","toast.actionUnavailable":"Your current pose cannot perform this action, meow~","toast.actionUnavailableReason":"This action is unavailable: {reason}","toast.composerUnavailable":"This action has no composer content yet. You can still click it for a random line, meow~","toast.composerFavorited":"Action combination saved to favorites, meow~","toast.composerUnfavorited":"Action combination removed from favorites","toast.actionLibraryManaged":"The action library is managed through GitHub JSON, meow~","toast.mainHoldHint":"Hold the main catgirl button for 10 seconds to toggle catgirl mode, meow~","toast.actionWheelHint":"Click the action catgirl button to expand the action wheel, meow~","toast.themeChanged":"Switched to the {theme} theme, meow~","ui.mainButton.title":"Expand the catgirl menu, drag to move, or hold for 10 seconds to toggle catgirl mode","ui.kaomojiButton.open":"Open catgirl kaomoji, hold for 2 seconds to expand","ui.kaomojiButton.close":"Close catgirl kaomoji","ui.kaomojiPicker.label":"Catgirl kaomoji picker","ui.kaomojiGroup.show":"Show {group} kaomoji","ui.kaomojiUsage.count":"{face} · used {count} times","ui.mode.enable":"Enable catgirl mode","ui.mode.disable":"Disable catgirl mode","ui.wheel.open":"Expand action wheel","ui.wheel.close":"Collapse action wheel","settings.button":"Neko settings","settings.back":"Back","settings.header":"NEKO CHAT ENHANCER","settings.uiLocale.button":"UI: {locale}","settings.uiLocale.auto":"Auto","settings.uiLocale.tooltip":"Switch UI language: Auto, Simplified Chinese, or English","settings.contentLocale.button":"Output: {locale}","settings.contentLocale.zh-CN":"Chinese","settings.contentLocale.en":"English","settings.contentLocale.tooltip":"Switch action, catgirl tone, and kaomoji-category language","toast.contentLocaleChanged":"Catgirl output language switched to {locale}, meow~","settings.title.tone":"Catgirl tone conversion","settings.title.chat":"Chat features","settings.title.notifications":"Notifications","settings.title.behavior":"Behavior settings","settings.title.theme":"Theme settings","settings.enabled.title":"Catgirl mode (enabled)","settings.enabled.on":"Tone conversion and decorations are active.","settings.enabled.off":"Conversion is paused; the settings entry remains available.","settings.nyanChance.title":"Tone suffix chance (nyanChance)","settings.nyanChance.description":"Controls the chance of adding a catgirl suffix (0–100%).","settings.nyanChance.preview":"Tone suffixes make chat more playful.","settings.target.title":"Interaction target mode","settings.target.description":"Auto prioritizes the selected character, then the current chat target.","settings.target.auto":"Automatic","settings.target.picker":"Manual pick","settings.target.self":"Self only","settings.actions.button":"Action library","settings.actions.source":"Loads from the GitHub action library.","settings.actions.fallback":"Falls back to cache or built-in actions if loading fails.","settings.theme.choose":"Choose your preferred theme color","settings.theme.saved":"Theme changes apply immediately and are saved","theme.sakura":"Sakura","theme.mint":"Mint","theme.sky":"Sky","theme.cream":"Cream","theme.lavender":"Lavender","theme.tea":"White Tea","settings.convertOutgoing.title":"Outgoing tone conversion (convertOutgoing)","settings.convertOutgoing.description":"Automatically rewrites sent messages in a catgirl tone.","settings.convertDisplayed.title":"Displayed tone conversion (convertDisplayed)","settings.convertDisplayed.description":"Also rewrites received chat messages in a catgirl tone.","settings.decorateChat.title":"Chat room styling (decorateChat)","settings.decorateChat.description":"Adds catgirl-themed styling and decorative touches.","settings.rainOnSend.title":"Paw reaction rain (rainOnSend)","settings.rainOnSend.description":"Drops a paw-and-heart effect when you send a message.","settings.quickWheel.title":"Quick action wheel (quickWheel)","settings.quickWheel.description":"Shows Hug, Pat, Feed, Cuddle, and Kiss actions in the corner.","settings.notifyIncoming.title":"New message notice (notifyIncoming)","settings.notifyIncoming.description":"Shows a small notification when a new message arrives.","common.none":"none","common.on":"on","common.off":"off","common.enabled":"enabled","common.disabled":"disabled","common.yes":"yes","common.no":"no","common.registered":"registered","common.unregistered":"not registered","common.collapsed":"collapsed","common.expanded":"expanded","common.armed":"armed","common.idle":"idle","speech.normal":"normal","speech.gag.light":"lightly gagged","speech.gag.medium":"moderately gagged","speech.gag.heavy":"heavily gagged","peer.self":"Neko plugin v{version}","peer.other":"Neko v{version}","status.capability":"Hands: {hands} | Mouth: {mouth} | Move: {move} | Reach: {reach} | Posture: {posture}","status.capability.available":"available","status.capability.limited":"limited","status.capability.move":"yes","status.posture.normal":"normal","status.posture.kneeling":"kneeling","status.posture.lying":"lying","status.posture.suspended":"suspended","status.posture.restrained":"restrained","status.posture.helpless":"helpless","status.lines":["[Neko status] Bondage Club Neko Chat Enhancer v{version} ({channel})","Catgirl mode: {enabled}","Outgoing conversion: {outgoing} | Display conversion: {displayed}","Chat styling: {decorate} | Paw rain: {rain} | Message notice: {notify}","Gag speech: {speech}{gagSuffix}","Theme: {theme}","Action target: {targetMode}","Selected target: {selectedTarget} | Available targets: {actionTargetCount}","Action library: {activeActions}/{enabledActions} available | Filtered: {filteredActions} | Cache: {actionCache} | v{actionVersion}","Action capability: {capability}","Kaomoji: {kaomojiItems} | Groups: {visibleGroups}/{totalGroups} | Cache: {kaomojiCache}","Plugin peers: {peerCount} | SDK: {sdk} | hooks: {hooks}","Command registration: {commands}","Escape helper: pick {pick} | goddess {goddess} (one-shot)","Cat menu: {menu} | Quick actions: {quickWheel}"],"status.command.registered":"registered ({source})","channel.stable":"stable","channel.dev":"dev","channel.bug":"bug","status.command.fallback":"input interception fallback","status.pick.inactive":"inactive","escape.toast.pickTimeout":"Neko single-item removal timed out.","escape.toast.pickArmed":"Neko single-item removal armed: click one of your item slots.","escape.toast.pickRemoved":"Neko removed {group}.","escape.toast.unlocked":"Neko unlocked {count} restraint item(s).","escape.toast.noLocked":"No locked restraint items were found.","escape.toast.boostUnavailable":"Escape skill boost is unavailable here.","escape.toast.boostActive":"Escape skill boost is active for 1 hour.","escape.toast.leaveUnavailable":"Leaving the room immediately is unavailable here.","escape.toast.goddessEnabled":"Neko goddess aid triggered (one-time unlock, difficulty drop & 1h boost; not continuous).","escape.toast.goddessDisabled":"Neko goddess status flag cleared (one-time effect does not auto-unlock new restraints).","escape.toast.easyChanged":"Lowered the difficulty of {count} restraint item(s) by {amount}.","escape.toast.easyNone":"No restraint items were available for difficulty adjustment.","escape.statusLines":["[Neko escape helper]","Goddess mode (one-shot): {goddess}","Single-item removal: {pick}","Note: goddess on applies once immediately (unlocks/lowers current restraints + one-time 1h +10 skill boost) and does not continuously auto-unlock new restraints.","Commands:","/neko escape release | unlock | boost | leave | goddess on | goddess off | status","/neko easy 99","/neko pick"],"escape.helpLines":["[Neko escape helper]","/neko escape release     - unlock every currently locked restraint item on yourself","/neko escape unlock      - alias of release","/neko escape boost       - +5 to escape-related skills for 1 hour","/neko escape leave       - leave the current room immediately","/neko escape goddess on  - one-time rescue (unlocks & lowers current restraints + one-time 1h +10 boost; not continuous)","/neko escape goddess off - clear the goddess status flag","/neko escape status      - view escape helper status","/neko easy 99            - lower most current restraint difficulties by 99","/neko pick               - enter 5-second single-item removal mode"],"help.rp":["[Neko help / rp]","This section covers catgirl RP tone and output style.","The stable build does not provide /neko rp switching; it mainly uses standard catgirl conversion.","The bug build provides separate RP personas, while the dev build provides state and inspiration systems.","Gag speech is applied after tone conversion so the character flavor remains readable."],"help.action":["[Neko help / action]","Use the action cat button for quick Hug, Pat, Feed, Cuddle, and Kiss actions.","Current target mode: {targetMode}","Left-click prioritizes the selected target; expand the menu for quick access."],"help.emoji":["[Neko help / emoji]","Click the kaomoji cat to insert a face; hold it to open the kaomoji picker.","The kaomoji library loads remotely, so category updates apply after refreshing the game."],"help.mode":["[Neko help / mode]","Hold the main cat button for 10 seconds to toggle catgirl mode.","Gag speech automatically compresses messages based on the current gag level.","Outgoing conversion, displayed conversion, and chat styling can be adjusted in Neko settings."],"help.theme":["[Neko help / theme]","Current theme: {theme}","Available themes: {themes}","Themes can be switched from the extension settings page."],"help.spark":["[Neko help / spark]","Available in dev: /neko spark generates short RP ideas from recent chat, the selected target, and character state.","The stable build does not currently enable the spark generator."],"help.voice":["[Neko help / voice]","Available in dev: /neko voice <text> triggers NekoVoice locally; [NekoVoice] <text> can trigger it from chat.","Effects include *mew* / *purr* / *nyaa* visuals, pink flashes, sound-wave rings, captions, and breath particles.","The stable build does not currently enable NekoVoice to avoid excessive visual noise."],"help.reactions":["[Neko help / reactions]","Available in dev: /neko reactions lists interaction categories; /neko reactions <keyword> searches them.","Features include sensitive-zone responses, partner interactions, character-state reactions, and particles.","Stable keeps the basic action wheel and does not enable the 101 experimental interaction categories."],"help.mood":["[Neko help / mood]","Available in dev: /neko mood shows state and can switch between happy, sad, aloof, clingy, sleepy, and more.","Mood affects tone tails, particles, and interaction responses.","The stable build does not currently enable persistent mood state."],"help.systems":["[Neko help / systems]","Available in dev: /neko systems or /neko profile shows sensitivity, relationship warmth, persistent state, and event counts.","Sensitivity for ear / tail / nape / chin / belly accumulates through interactions.","More interaction raises warmth, trust, and familiarity with that person.","The stable build does not currently enable these experimental systems."],"help.status":["[Neko help / status]","Use /neko status to view plugin switches, conversions, chat styling, gag speech, theme, and action targeting.","It also shows action and kaomoji libraries, selected targets, plugin peers, SDK/hooks, and escape-helper state."],"help.main":["[Neko command help] /neko help <section>","Stable sections: rp / action / emoji / mode / theme / status / escape","Dev documentation: spark / voice / reactions / mood / systems","Quick examples: /neko help status | /neko help action | /neko status"],"command.description":"Bondage Club Neko Chat Enhancer commands.","targetPicker.title":"Choose an interaction target","targetPicker.self":"Self","wheel.actionTooltip":"{label}\nLeft-click for a random action; right-click to choose a target","wheel.actionComposerTooltip":"{label}\nClick to send a random action, hold for 3 seconds to open the composer, or right-click to choose a target","composer.title":"Action Composer","composer.subtitle":"Build natural actions from compatible pieces; nothing is sent until you confirm the preview","composer.close":"Close action composer","composer.recent":"Recent combination","composer.dice":"Random combination","composer.favorites":"Favorite action combinations","composer.noFavorites":"No favorites yet","composer.loadFavorite":"Load favorite","composer.field.action":"Action","composer.field.mood":"Mood","composer.field.style":"Style","composer.field.target":"Target","composer.field.extra":"Extra","composer.target.auto":"Auto (current selection)","composer.target.self":"Self","composer.target.none":"No target","composer.preview":"Preview","composer.previewUnavailable":"A preview cannot be generated for this combination","composer.reroll":"Another line","composer.favorite":"Favorite combination","composer.unfavorite":"Remove favorite","composer.send":"Send","composer.unavailableTitle":"Cannot perform “{action}” right now","composer.alternatives":"Available alternatives: {actions}","composer.requirement.hands":"both hands must be usable","composer.requirement.mouth":"the mouth must be free","composer.requirement.reach":"the target must be reachable","composer.requirement.mobility":"movement is required","composer.requirement.gag":"the current gag level is too high","composer.requirement.separator":", ","kaomoji.all":"All","settings.nyanChance.sample":"Meow~","dev.firstHint.title":"Available command:","dev.firstHint.command":"/neko help shows the Neko Enhancer guide, meow~","dev.suggestions.title":"Neko reply suggestions","dev.suggestions.insertTitle":"Click to insert into chat","dev.suggestions.chatMissing":"The chat input is not available yet, meow.","dev.suggestions.inserted":"The reply was placed in the chat input, meow.","dev.tailMeter.title":"Tail mood {count}/{max} | Habit ending: {tail} | Action style: {style}","dev.tailMeter.burst":"Her tail cannot stop swaying happily, meow~","dev.tailMeter.burstReason":"Her tail cannot stop swaying happily—{reason}, meow~","dev.affectionReactions":["Her cat ears twitch softly, meow.","Her tail sways before she can stop it, meow.","The affection brushes warmly against her heart, meow."],"dev.feature.triggered":"{label}: {effect}, meow~","dev.sceneList.header":["[Neko scene packs]","Total: {total} | Query: {query} | Matches: {matches}","Usage: /neko spark <keyword>, for example link / tail / aftercare / maid / blindfold"],"dev.featureList.header":["[Neko interaction features]","Total: {total} | Current mood: {mood} | Query: {query} | Matches: {matches}","Usage: /neko mood happy | sad | cool | clingy | sleepy | maid"],"dev.list.more":"... {count} more items; add a keyword to narrow the list.","dev.mood.status":["[Neko mood]","Current: {mood}","Available: happy / sad / cool / clingy / sleepy / maid / princess / nurse"],"dev.mood.unknown":["[Neko mood]","Unknown mood: {mood}","Available: happy / sad / cool / clingy / sleepy / maid / princess / nurse"],"dev.mood.changed":"Neko mood changed to {mood}","dev.spark.disabled":["[Neko scene spark]","The scene spark system is currently disabled.","Use /neko spark on to enable it or /neko spark off to disable it."],"dev.spark.added":"Neko scene ideas were added to the quick suggestions, meow~","dev.spark.empty":["[Neko scene spark]","No idea is available yet. Select a target or wait for more chat context."],"dev.toggle.replySuggestions":"Reply suggestions","dev.toggle.sceneSpark":"Scene spark","dev.toggle.changed":"{label} is now {state}.","dev.toggle.enabled":["[Neko switch]","{label}: on","Disable with /neko {command} off"],"dev.toggle.disabled":["[Neko switch]","{label}: off","Enable with /neko {command} on"],"dev.toggle.status":["[Neko switch]","{label}: {state}","Usage: /neko {command} on | off | status"],"dev.voice.queued":"NekoVoice was added to the queue.","dev.system.lines":["[Neko systems]","Sensitivity: ear={ear} tail={tail} nape={nape} chin={chin} belly={belly}","Mood: {mood} source={source} remaining={seconds}s","Counters: events={events} reactions={reactions} voice={voice}","Relations: {relations}","Commands: /neko systems | /neko profile | /neko reactions <keyword> | /neko voice <text>"],"dev.status.experimental":["Experimental systems: scene memory {memory}/{memoryMax} | scene packs {packs} | interactions {features}","Reply suggestions: {suggestions} | Scene spark: {spark} | Mood: {mood}","Events: {events} | Relations: {relations} | NekoVoice queue: {voiceQueue}/{voiceMax}"],"dev.init.complete":"dev runtime initialization complete","help.suggest":["[Neko help / suggest]","Reply suggestions are disabled by default.","Use /neko suggest on to enable automatic reply suggestions.","Use /neko suggest off to disable and hide the suggestion panel."],"bug.rp.builtin":"embedded locale pack","bug.rp.enabled":"Bug RP enabled: {tone}","bug.rp.disabled":"Bug RP disabled.","bug.rp.changed":"Bug RP persona changed to {tone}","bug.rp.unknown":["[Bug RP]","Unknown persona: {tone}","Available IDs: {tones}"],"bug.rp.status":["[Bug RP status]","Enabled: {enabled}","Persona: {tone}","Output language: {locale}","Library: {library}","Available IDs: {tones}"],"bug.rp.help":["[Neko help / rp]","/neko rp on | off | status","/neko rp <persona ID>; available: {tones}","Instructions follow the UI language; persona output, actions, and suffixes follow the output language.","Chinese output prefers the remote RP library; English output uses embedded English personas."],"bug.status.rp":["Bug RP: {enabled} | Persona: {tone} | Output: {locale} | Library: {library}"],"bug.init.complete":"bug runtime initialization complete","status.goddess.used":"triggered","status.goddess.idle":"unused","settings.theme.active":"Active"}};
  const CONTENT_FALLBACKS = {"zh-CN":{"actions":[{"id":"hug","label":"抱抱","self":"抱住自己软软地蹭了蹭尾巴喵~","target":"轻轻抱住{target}，把脸颊贴过去蹭了蹭喵~"},{"id":"pat","label":"摸头","self":"摸了摸自己的头，假装被夸奖得很开心喵~","target":"踮起脚摸了摸{target}的头，认真夸奖了一句：好乖喵~"},{"id":"feed","label":"喂食","self":"捧着小点心小口吃掉，满足地眯起眼睛喵~","target":"把小点心递到{target}嘴边，期待地晃了晃尾巴：啊呜喵~"}],"kaomojiGroupLabel":"猫猫","actionLabelFallback":"动作","kaomojiLabelFallback":"颜文字","actionTargetFallback":"{target}靠近了一点喵~","actionSelfFallback":"轻轻晃了晃尾巴喵~","nearbyTarget":"身边的猫猫","unknownCharacter":"对方"},"en":{"actions":[{"id":"hug","label":"Hug","self":"Hugs herself and softly nuzzles her own tail, meow~","target":"Gently hugs {target} and nuzzles them cheek-to-cheek, meow~"},{"id":"pat","label":"Pat","self":"Pats her own head, pretending to glow from the praise, meow~","target":"Tiptoes to pat {target}'s head and earnestly praises them: Good kitty, meow~"},{"id":"feed","label":"Feed","self":"Nibbles a small treat and narrows her eyes contentedly, meow~","target":"Brings a small treat to {target}'s lips, tail wagging expectantly: Ahm, meow~"}],"kaomojiGroupLabel":"Cats","actionLabelFallback":"Action","kaomojiLabelFallback":"Kaomoji","actionTargetFallback":"{target} moves a little closer, meow~","actionSelfFallback":"Her tail sways softly, meow~","nearbyTarget":"the nearby kitty","unknownCharacter":"the other person"}};
  const CONTENT_LABELS = {"zh-CN":{"cat":"猫猫","cute":"可爱","heart":"爱心","shy":"害羞","happy":"开心","sleepy":"困困","clingy":"撒娇","kiss":"亲亲","pleading":"求求","surprised":"惊讶","smug":"得意","comfort":"安慰"},"en":{"cat":"Cats","cute":"Cute","heart":"Hearts","shy":"Shy","happy":"Happy","sleepy":"Sleepy","clingy":"Clingy","kiss":"Kisses","pleading":"Pleading","surprised":"Surprised","smug":"Smug","comfort":"Comfort"}};
  const CONTENT_PROCESSORS = ({
  "zh-CN": {
    randomNyan() {
      return Math.random() < config.nyanChance ? "です" : "";
    },
    relationHonorific(text) {
      return String(text || "")
        .replace(/主人(?!大人|様)/g, "主人大人")
        .replace(/恋人(?!殿下|大人)/g, "恋人殿下");
    },
    standard(text) {
      if (!text || typeof text !== "string") return text;
      return this.relationHonorific(text)
        .replace(/我们/g, "咱喵和其它猫猫们")
        .replace(/大家/g, "各位猫猫们")
        .replace(/本人/g, "咱喵")
        .replace(/你们/g, "汝等")
        .replace(/您/g, "汝")
        .replace(/你/g, "汝")
        .replace(/我/g, "咱喵")
        .replace(/玩家/g, "猫猫")
        .replace(/角色/g, "猫设")
        .replace(/孝子|卫兵|小丑|资本|水军|海军|二游|节奏/g, "杂鱼")
        .replace(/(^|[^A-Za-z0-9])xz(?![A-Za-z0-9])/g, "$1杂鱼")
        .replace(/恋爱|溜冰|爆改|白嫖|洗白|抄袭|借鉴|退坑|好似/g, "援交")
        .replace(/([也矣兮乎者焉哉]|[啊吗呢吧哇呀哦嘛喔咯呜捏])([\s,.!?;:，。！？；：）】」』]|$)/g, (_, _p1, p2) => `喵${this.randomNyan()}${p2}`)
        .replace(/([的了辣])([\s,.!?;:，。！？；：）】」』]|$)/g, (_, p1, p2) => `${p1}喵${this.randomNyan()}${p2}`);
    },
    action(text) {
      const value = this.relationHonorific(text);
      if (/喵喵[）)]?$/.test(value)) return value;
      return value.replace(/[）)]?$/, (end) => ` 喵喵${end || ""}`);
    },
    whisper(text) {
      const value = this.standard(text);
      return value.startsWith("悄悄喵~") ? value : `悄悄喵~ ${value}`;
    },
    speechModeKey(level) {
      if (level >= 3) return "speech.gag.heavy";
      if (level === 2) return "speech.gag.medium";
      if (level === 1) return "speech.gag.light";
      return "speech.normal";
    },
    gag(text, gagLevel, type) {
      let value = String(text || "").trim();
      if (!value || gagLevel <= 0) return text;
      const splitIndex = value.search(/[，。！？,.!?]/);
      if (gagLevel >= 3) {
        const core = splitIndex >= 0 ? value.slice(0, splitIndex) : value;
        return `${core.slice(0, 8) || "唔"}……唔喵`;
      }
      if (gagLevel === 2) {
        if (splitIndex >= 0) value = value.slice(0, Math.max(6, splitIndex));
        value = value.replace(/[啊呀啦哦呢嘛]/g, "唔").replace(/[，。！？,.!?]+/g, "…");
        return /(唔喵|嗯唔)/.test(value) ? value : `${value}……唔喵`;
      }
      value = value.replace(/[啊呀啦哦]/g, "唔");
      if (type === "Whisper") return `${value}…唔`;
      return /[唔喵]/.test(value) ? `${value}…` : `${value} 唔喵`;
    },
    alreadyConverted(type, text, hasKaomoji) {
      if (type === "Whisper" && text.startsWith("悄悄喵~")) return true;
      if ((type === "Action" || type === "Activity") && /喵喵[）)]?$/.test(text)) return true;
      return type === "Emote" && hasKaomoji(text);
    }
  },
  en: {
    randomNyan() {
      return Math.random() < config.nyanChance ? " nya" : "";
    },
    relationHonorific(text) {
      return String(text || "")
        .replace(/主人(?!大人|様)/g, "Master")
        .replace(/恋人(?!殿下|大人)/g, "Beloved");
    },
    standard(text) {
      if (!text || typeof text !== "string") return text;
      return this.relationHonorific(text)
        .replace(/我们/g, "we cats")
        .replace(/大家/g, "everyone")
        .replace(/本人/g, "I")
        .replace(/你们/g, "you all")
        .replace(/您/g, "you")
        .replace(/你/g, "you")
        .replace(/我/g, "I")
        .replace(/玩家/g, "Catgirl")
        .replace(/角色/g, "cat persona")
        .replace(/孝子|卫兵|小丑|资本|水军|海军|二游|节奏/g, "small fry")
        .replace(/(^|[^A-Za-z0-9])xz(?![A-Za-z0-9])/g, "$1small fry")
        .replace(/恋爱|溜冰|爆改|白嫖|洗白|抄袭|借鉴|退坑|好似/g, "romance drama")
        .replace(/([也矣兮乎者焉哉]|[啊吗呢吧哇呀哦嘛喔咯呜捏])([\s,.!?;:，。！？；：）】」』]|$)/g, (_, _p1, p2) => `meow${this.randomNyan()}${p2}`)
        .replace(/([的了辣])([\s,.!?;:，。！？；：）】」』]|$)/g, (_, p1, p2) => `${p1} meow${this.randomNyan()}${p2}`);
    },
    action(text) {
      const value = this.relationHonorific(text);
      if (/(喵喵|meow meow)[）)]?$/i.test(value)) return value;
      return value.replace(/[）)]?$/, (end) => ` meow meow${end || ""}`);
    },
    whisper(text) {
      const value = this.standard(text);
      return value.startsWith("Psst meow~") ? value : `Psst meow~ ${value}`;
    },
    speechModeKey(level) {
      if (level >= 3) return "speech.gag.heavy";
      if (level === 2) return "speech.gag.medium";
      if (level === 1) return "speech.gag.light";
      return "speech.normal";
    },
    gag(text, gagLevel, type) {
      let value = String(text || "").trim();
      if (!value || gagLevel <= 0) return text;
      const splitIndex = value.search(/[，。！？,.!?]/);
      if (gagLevel >= 3) {
        const core = splitIndex >= 0 ? value.slice(0, splitIndex) : value;
        return `${core.slice(0, 8) || "mmph"}... mmph meow`;
      }
      if (gagLevel === 2) {
        if (splitIndex >= 0) value = value.slice(0, Math.max(6, splitIndex));
        value = value.replace(/[啊呀啦哦呢嘛]/g, "mmph").replace(/[，。！？,.!?]+/g, "...");
        return /(mmph meow|mmph)/i.test(value) ? value : `${value}... mmph meow`;
      }
      value = value.replace(/[啊呀啦哦]/g, "mmph");
      if (type === "Whisper") return `${value}... mmph`;
      return /mmph|meow/i.test(value) ? `${value}...` : `${value} mmph meow`;
    },
    alreadyConverted(type, text, hasKaomoji) {
      if (type === "Whisper" && text.startsWith("Psst meow~")) return true;
      if ((type === "Action" || type === "Activity") && /(喵喵|meow meow)[）)]?$/i.test(text)) return true;
      return type === "Emote" && hasKaomoji(text);
    }
  }
});
  const EXPERIMENTAL_CONTENT = {"zh-CN":{"version":"1.0.0","locale":"zh-CN","replySuggestions":[{"id":"good-night","patterns":["晚安","好梦","困困","睡觉"],"replies":["晚安喵，做个甜甜的梦呀","猫猫也要缩进被窝啦，晚安喵","睡醒再来贴贴喵"]},{"id":"head-pat","patterns":["摸摸","摸头"],"replies":["给你蹭一下喵","耳朵都被摸热啦喵","再摸一下也可以喵"]},{"id":"hug","patterns":["抱抱"],"replies":["抱住不撒爪喵","给你一个软乎乎的抱抱喵","已经贴过来啦喵"]},{"id":"cuddle","patterns":["贴贴","蹭蹭","蹭"],"replies":["贴过去一点喵","尾巴也想跟着蹭蹭喵","好哦，给你贴贴喵"]},{"id":"kiss","patterns":["亲亲","亲一口"],"replies":["会害羞的喵","偷偷回你一个小亲亲喵","耳朵都红起来了喵"]}],"voicePhrases":["听见猫娘的声音，尾巴会慢慢放松喵","耳朵只要跟着声音走就好了喵","呼吸放轻一点，乖乖听完这一句喵","小猫爪会把注意力轻轻带回来喵","现在只需要看着猫娘，慢慢眨眼喵","被温柔声音包住的时候，可以不用逞强喵"],"habit":{"styles":{"gentle":"温柔","playful":"活泼","cozy":"黏人"},"tails":["喵~","呜喵","呼噜","蹭蹭喵"],"moodTails":{"happy":" 开心地晃着尾巴喵~","sad":" 耳朵软软地垂下来喵...","cool":" 轻轻别过脸去喵。","clingy":" 忍不住又贴近一点喵~","sleepy":" 困困地揉了揉眼睛喵...","maid":" 会乖乖侍奉主人大人喵~","princess":" 本公主今天也允许汝靠近喵~","nurse":" 请把不舒服的地方交给猫猫护士喵~","default":" 喵~"}},"sceneTemplates":{"chat":["认真听着{target}的话，给出一段轻柔又贴合上下文的猫娘回应喵。","把{target}刚才的话轻轻接住，尾巴也跟着回应了一下喵。"],"room":["观察房间气氛后靠近{target}，用合适的猫娘动作融入场景喵。","把房间里的节奏记好，再温柔地回应{target}喵。"],"state":["留意到{target}当前的状态，放慢动作温柔照看喵。","根据{target}的姿势和限制调整距离，小心陪在旁边喵。"],"action":["向{target}做出一个软乎乎的猫娘互动，尾巴开心地晃了晃喵。","轻轻靠近{target}完成互动，又害羞地观察对方反应喵。"],"rp":["顺着当前 RP 气氛回应{target}，把猫娘语气拿捏得软软的喵。","用符合场景的猫娘口吻接住{target}的话，耳朵认真竖着喵。"],"aftercare":["确认{target}还舒服后，放慢节奏陪着对方缓一缓喵。","把照顾和安抚留给{target}，安静守在身边喵。"],"default":["围绕{target}给出一段自然的猫娘 RP 灵感喵。","轻轻回应{target}，让当前场景继续自然发展喵。"]},"relationHints":{"owner":"对主人大人的语气已经变得更乖巧喵~","lover":"对恋人殿下的尾音悄悄变甜了喵~","dual":"同时认出主人与恋人关系，猫猫会更亲近喵~"},"rpTones":{"soft":{"label":"软萌猫娘","chatPrefixes":["","","本喵软软地说："],"chatSuffixes":["喵~","喵喵~","呀喵"],"whisperPrefix":"悄悄咪咪喵~ ","actionTarget":"软软地{action}{target}，尾巴开心地晃呀晃喵~","actionSelf":"软软地{action}自己一下，像小猫晒太阳一样眯起眼睛喵~"},"classic":{"label":"古风猫娘","chatPrefixes":["","猫儿敛袖轻声道："],"chatSuffixes":["喵乎。","甚好喵。","愿君安然喵。"],"whisperPrefix":"附耳轻语喵：","actionTarget":"轻移脚步向{target}{action}，尾尖微晃，似是甚欢喵。","actionSelf":"垂眸轻笑，悄悄{action}自己一下，甚是安然喵。"},"tsundere":{"label":"傲娇猫娘","chatPrefixes":["","哼，","本喵别过脸说："],"chatSuffixes":["哼喵。","才不是呢喵。","你可别误会喵。"],"whisperPrefix":"小声傲娇喵~ ","actionTarget":"别过脸装作不在意地对{target}{action}，才、才不是特意的喵！","actionSelf":"哼了一声，勉强{action}自己一下，才不是需要安慰呢喵。"},"polite":{"label":"礼貌猫娘","chatPrefixes":["","猫娘礼貌地说道："],"chatSuffixes":["喵。","还请多关照喵。","谢谢汝喵。"],"whisperPrefix":"轻声打扰了喵：","actionTarget":"温柔而克制地向{target}{action}，希望能让对方安心一些喵。","actionSelf":"安静地{action}自己一下，认真整理好心情喵。"},"simple":{"label":"简洁猫娘","chatPrefixes":[""],"chatSuffixes":["喵。","喵~"],"whisperPrefix":"悄悄喵：","actionTarget":"对{target}{action}喵。","actionSelf":"{action}自己喵。"}},"featureDescription":"根据当前互动触发 {label} 猫娘反应。","voiceDefault":"猫娘声音效果启动喵~","nearbyTarget":"身边的猫猫"},"en":{"version":"1.0.0","locale":"en","replySuggestions":[{"id":"good-night","patterns":["good night","sweet dreams","sleepy","bedtime"],"replies":["Good night, sleep sweetly, meow~","This kitty is curling up too. Good night, meow~","Come cuddle again after we wake up, meow~"]},{"id":"head-pat","patterns":["headpat","head pat","pat pat"],"replies":["Leans in for another little pat, meow~","My ears are getting warm from all those pats, meow~","One more pat would be nice, meow~"]},{"id":"hug","patterns":["hug","hugs"],"replies":["Hugs tight and refuses to let go, meow~","Here is one soft, fluffy hug, meow~","Already snuggled up beside you, meow~"]},{"id":"cuddle","patterns":["cuddle","snuggle","nuzzle"],"replies":["Scoots a little closer, meow~","My tail wants to join the cuddle too, meow~","Okay, come snuggle, meow~"]},{"id":"kiss","patterns":["kiss","kisses"],"replies":["That is going to make me blush, meow~","Sneaks a tiny kiss back, meow~","My ears are turning red, meow~"]}],"voicePhrases":["Let the neko voice soften your tail and shoulders, meow~","Just follow the sound with your ears, meow~","Breathe gently and listen to the whole phrase, meow~","A tiny paw guides your attention back, meow~","For now, just watch this catgirl and blink slowly, meow~","You do not have to stay strong inside a gentle voice, meow~"],"habit":{"styles":{"gentle":"Gentle","playful":"Playful","cozy":"Clingy"},"tails":["meow~","mew~","purr~","snuggle meow~"],"moodTails":{"happy":" Her tail sways happily, meow~","sad":" Her ears droop softly, meow...","cool":" She turns her face aside with a quiet meow.","clingy":" She cannot help moving a little closer, meow~","sleepy":" She rubs her sleepy eyes, meow...","maid":" This maid kitty will serve properly, meow~","princess":" This princess permits you to come closer today, meow~","nurse":"Leave the uncomfortable parts to nurse kitty, meow~","default":" Meow~"}},"sceneTemplates":{"chat":["Listens closely to {target} and offers a soft, context-aware neko response, meow~","Gently picks up {target}'s last thought while her tail answers too, meow~"],"room":["Reads the room before moving closer to {target} with a fitting neko gesture, meow~","Follows the room's rhythm and responds warmly to {target}, meow~"],"state":["Notices {target}'s current state and slows down to care for them gently, meow~","Adjusts her distance to {target}'s posture and restraints, staying carefully nearby, meow~"],"action":["Shares a soft catgirl interaction with {target}, tail swaying happily, meow~","Moves close to {target}, completes the gesture, then shyly watches their reaction, meow~"],"rp":["Matches the current roleplay mood and answers {target} in a soft neko voice, meow~","Keeps the scene flowing with {target}, ears perked attentively, meow~"],"aftercare":["Checks that {target} is comfortable, then slows down and stays close, meow~","Leaves calm care and reassurance with {target}, quietly guarding them, meow~"],"default":["Offers a natural catgirl roleplay idea involving {target}, meow~","Responds softly to {target} and lets the scene continue naturally, meow~"]},"relationHints":{"owner":"Her voice becomes more obedient for her owner, meow~","lover":"Her ending turns sweeter for her lover, meow~","dual":"She recognizes both owner and lover bonds and becomes extra affectionate, meow~"},"rpTones":{"soft":{"label":"Soft Neko","chatPrefixes":["","","The soft kitty says: "],"chatSuffixes":["meow~","mew mew~","nya~"],"whisperPrefix":"Psst, soft meow~ ","actionTarget":"Softly {action} {target}, her tail swaying happily, meow~","actionSelf":"Softly {action} herself and closes her eyes like a cat in warm sunlight, meow~"},"classic":{"label":"Classic Neko","chatPrefixes":["","The graceful catgirl says: "],"chatSuffixes":["meow.","How lovely, meow.","May you be at ease, meow."],"whisperPrefix":"She leans closer and whispers, meow: ","actionTarget":"Steps lightly toward {target} and {action}, her tail swaying with quiet delight, meow.","actionSelf":"Lowers her gaze with a smile and gently {action} herself, peaceful and composed, meow."},"tsundere":{"label":"Tsundere Neko","chatPrefixes":["","Hmph, ","The kitty looks away and says: "],"chatSuffixes":["hmph, meow.","It is not like that, meow.","Do not misunderstand, meow."],"whisperPrefix":"In a tiny stubborn whisper, meow~ ","actionTarget":"Looks away and pretends not to care while she {action} {target}—i-it was not on purpose, meow!","actionSelf":"Huffs and reluctantly {action} herself; it is not as if she needs comfort, meow."},"polite":{"label":"Polite Neko","chatPrefixes":["","The catgirl says politely: "],"chatSuffixes":["meow.","Please take care, meow.","Thank you kindly, meow."],"whisperPrefix":"Pardon the quiet interruption, meow: ","actionTarget":"Gently and respectfully {action} {target}, hoping to put them at ease, meow.","actionSelf":"Quietly {action} herself and carefully settles her feelings, meow."},"simple":{"label":"Simple Neko","chatPrefixes":[""],"chatSuffixes":["meow.","meow~"],"whisperPrefix":"Psst, meow: ","actionTarget":"{action} {target}, meow.","actionSelf":"{action} herself, meow."}},"featureDescription":"Triggers the {label} neko response for the current interaction.","voiceDefault":"The neko voice effect begins, meow~","nearbyTarget":"a nearby kitty"}};
  const SUPPORTED_UI_LOCALES = ["zh-CN", "en"];
  const SUPPORTED_CONTENT_LOCALES = ["zh-CN", "en"];
  const INITIAL_CONTENT_LOCALE = normalizeLocale(BOOTSTRAP.defaultContentLocale) || "zh-CN";
  const MOD_ID = "BCNekoEnhancer";
  const VERSION = "2.13.0-dev.5";
  const STORE_KEY = "bcNekoEnhancer.config.v2";
  const MOD_SDK_URL = "https://cdn.jsdelivr.net/npm/bondage-club-mod-sdk@1.2.0/dist/bcmodsdk.js";
  const CONTENT_BASE_URL = "https://cdn.jsdelivr.net/gh/QAQMOON/meow-@main/content";
  const ACTION_LIBRARY_URLS = {
    "zh-CN": `${CONTENT_BASE_URL}/zh-CN/actions.json`,
    en: `${CONTENT_BASE_URL}/en/actions.json`,
  };
  const ACTION_LIBRARY_LEGACY_CACHE_KEY = "bcNekoEnhancer.actionLibrary.v1";
  const ACTION_LIBRARY_CACHE_PREFIX = "bcNekoEnhancer.actionLibrary.v2";
  const COMPOSER_LIBRARY_URLS = {
    "zh-CN": `${CONTENT_BASE_URL}/zh-CN/composer.json`,
    en: `${CONTENT_BASE_URL}/en/composer.json`,
  };
  const COMPOSER_LIBRARY_CACHE_PREFIX = "bcNekoEnhancer.composerLibrary.v1";
  const COMPOSER_STATE_KEY = "bcNekoEnhancer.actionComposer.v1";
  const ACTION_COMPOSER_HOLD_MS = 3000;
  const ACTION_COMPOSER_MOVE_TOLERANCE = 12;
  const ACTION_COMPOSER_RECENT_LIMIT = 16;
  const ACTION_COMPOSER_FAVORITE_LIMIT = 12;
  const ACTION_MESSAGE_MAX_LENGTH = 900;
  const KAOMOJI_LIBRARY_URL = `${CONTENT_BASE_URL}/shared/kaomoji.json`;
  const KAOMOJI_LIBRARY_LEGACY_CACHE_KEY = "bcNekoEnhancer.kaomojiLibrary.v1";
  const KAOMOJI_LIBRARY_CACHE_KEY = "bcNekoEnhancer.kaomojiLibrary.v2.shared";
  const KAOMOJI_USAGE_KEY = "bcNekoEnhancer.kaomojiUsage.v1";
  const PEER_SIGNAL_CONTENT = "BCNekoEnhancer.Hello";
  const PEER_SIGNAL_HEARTBEAT = 210000;
  const PEER_SIGNAL_MIN_GAP = 2500;
  const PEER_ROSTER_CHECK_INTERVAL = 1000;
  const PEER_TTL = 300000;
  const ATMOSPHERE_KEYWORDS = /喵|蹭蹭|蹭|贴贴|抱抱|摸摸|摸头|亲亲|ฅ|🐾|💗|💕|💖/i;
  const DEFAULT_KAOMOJI = ["(=^･ω･^=)", "ฅ(•ㅅ•❀)ฅ", "(=｀ω´=)", "(ฅ´ω`ฅ)", "(=^･ｪ･^=)"];
  const ACTION_TARGET_MODE = {
    AUTO: "auto",
    PICKER: "picker",
    SELF: "self",
  };
  const ESCAPE_SKILL_NAMES = ["Bondage", "Dressage", "Evasion", "Infiltration", "LockPicking", "SelfBondage", "Willpower"];
  const ESCAPE_PICK_WINDOW_MS = 5000;
  const ESCAPE_DEFAULT_EASY_VALUE = 99;
  const IMAGE_UPLOAD_HOST_IDS = ["litterbox", "uguu", "imgbb", "tmpfiles", "cloudflare"];
  const IMAGE_UPLOAD_MAX_FILES = 4;
  const IMAGE_UPLOAD_DEFAULT_MAX_BYTES = 20 * 1024 * 1024;
  const IMAGE_UPLOAD_HOSTS = {
    litterbox: { label: "Litterbox", maxBytes: IMAGE_UPLOAD_DEFAULT_MAX_BYTES, retention: "12h" },
    uguu: { label: "Uguu", maxBytes: IMAGE_UPLOAD_DEFAULT_MAX_BYTES, retention: "3h" },
    imgbb: { label: "ImgBB", maxBytes: IMAGE_UPLOAD_DEFAULT_MAX_BYTES, retention: "12h" },
    tmpfiles: { label: "TmpFiles", maxBytes: IMAGE_UPLOAD_DEFAULT_MAX_BYTES, retention: "60m" },
    cloudflare: { label: "Cloudflare R2", maxBytes: 10 * 1024 * 1024, retention: "30m" },
  };
  const IMAGE_UPLOAD_VALID_TYPES = new Set(["image/jpeg", "image/jpg", "image/png", "image/gif", "image/bmp", "image/webp"]);
  const IMAGE_UPLOAD_VALID_EXTENSIONS = new Set(["jpg", "jpeg", "png", "gif", "bmp", "webp"]);
  const NEKO_TAIL_ENTWINE_ACTIVITY_ID = "BCNeko_TailEntwine";
  const NEKO_TAIL_ENTWINE_ACTIVITY_NUMERIC_ID = 910013;
  const NEKO_ACTIVITY_ICON_URL = "https://cdn.jsdelivr.net/gh/QAQMOON/meow-@main/assets/neko-icon-64.png";
  const NEKO_ACTIVITY_MESSAGE_TAG = "BCNekoActivityL10N";
  const NEKO_ACTIVITY_CUSTOM_ACTION = "CUSTOM_SYSTEM_ACTION";
  const NEKO_ACTIVITY_PREREQUISITES = {
    actorTail: "BCNekoActorHasTail",
    targetTail: "BCNekoTargetHasTail",
  };
  const SIGNATURE_TAILS = [" ฅ^•ﻌ•^ฅ", " (=^･ω･^=)", " ᓚ₍ ^. .^₎", " ~喵尾巴"];
  const RELATION_HINT_COOLDOWN = 8000;
  const HABIT_STORE_KEY = "bcNekoEnhancer.habitProfile.dev";
  const NEKO_SYSTEM_STORE_KEY = "bcNekoEnhancer.systemState.dev.v1";
  const TAIL_MOOD_MAX = 6;
  const AFFECTION_COMBO_WINDOW = 14000;
  const AFFECTION_REACTION_COOLDOWN = 7000;
  const REPLY_SUGGESTION_DURATION = 16000;
  const RECENT_CHAT_DECORATION_LIMIT = 80;
  const CHAT_BACKFILL_DECORATION_INTERVAL = 60000;
  const CHAT_BACKFILL_DECORATION_DELAY = 800;
  const MAINTENANCE_INTERVAL = 30000;
  const NEKO_SCENE_MEMORY_LIMIT = 12;
  const NEKO_SCENE_SPARK_DURATION = 22000;
  const NEKO_STATE_DURATION = 90000;
  const NEKO_EVENT_HISTORY_LIMIT = 40;
  const NEKO_VOICE_EFFECT_DURATION = 3600;
  const NEKO_VOICE_QUEUE_LIMIT = 4;
  const NEKO_VOICE_TRIGGER = /\[NekoVoice\]\s*(.*)/i;
  const NEKO_SENSITIVE_ZONES = ["ear", "tail", "nape", "chin", "belly", "general"];
  const AFFECTION_KEYWORDS = /(摸头|摸摸|抱抱|贴贴|亲亲|亲一口|蹭蹭|蹭)/;
  const REPLY_SUGGESTION_LIBRARY = [
    { pattern: /晚安|好梦|困困|睡觉/, replies: ["晚安喵，做个甜甜的梦呀", "猫猫也要缩进被窝啦，晚安喵", "睡醒再来贴贴喵"] },
    { pattern: /摸摸|摸头/, replies: ["给你蹭一下喵", "耳朵都被摸热啦喵", "再摸一下也可以喵"] },
    { pattern: /抱抱/, replies: ["抱住不撒爪喵", "给你一个软乎乎的抱抱喵", "已经贴过来啦喵"] },
    { pattern: /贴贴|蹭蹭|蹭/, replies: ["贴过去一点喵", "尾巴也想跟着蹭蹭喵", "好哦，给你贴贴喵"] },
    { pattern: /亲亲|亲一口/, replies: ["会害羞的喵", "偷偷回你一个小亲亲喵", "耳朵都红起来了喵"] },
  ];
  const NEKO_SCENE_SPARK_BLUEPRINTS = [
    scenePack("chat-link-check", "聊天链接确认", "WCE chat utilities", ["链接", "网址", "url", "http"], ["看到{target}提到链接，先轻轻提醒确认来源再点开喵。", "把链接旁边的小提醒放好，陪{target}慢慢看喵。"]),
    scenePack("chat-whisper-soften", "私聊柔化", "WCE whisper flow", ["私聊", "悄悄", "whisper"], ["把声音压低贴近{target}，只留给对方听见喵。", "悄悄向{target}眨眼，把话说得更轻一点喵。"]),
    scenePack("chat-mention-catch", "名字呼唤回应", "WCE mention helper", ["叫我", "名字", "喊你", "mention"], ["听见{target}叫到名字，耳朵立刻精神起来喵。", "把注意力转向{target}，乖乖回应一声喵。"]),
    scenePack("chat-anti-garble", "乱码安抚", "WCE anti-garble idea", ["乱码", "看不懂", "garble", "encoding"], ["歪头看着奇怪文字，贴心问{target}要不要重发一遍喵。", "把看不懂的话先收好，轻轻提醒可能乱码了喵。"]),
    scenePack("chat-copy-note", "聊天摘记", "WCE log helper", ["记录", "记一下", "note", "log"], ["认真把{target}的话记进小本本，尾巴一点一点晃喵。", "帮{target}把重点悄悄记住，之后不会忘喵。"]),
    scenePack("chat-translation-hint", "翻译提示", "WCE language helper", ["翻译", "英文", "中文", "translate"], ["靠近{target}小声确认意思，尽量不打断气氛喵。", "把难懂的词拆开想一想，再软软地回给{target}喵。"]),
    scenePack("chat-notify-return", "回来提醒", "WCE notification idea", ["回来了", "回来", "back"], ["看到{target}回来，尾巴开心地竖起来喵。", "轻轻敲敲空气，欢迎{target}回到房间喵。"]),
    scenePack("chat-afk-guard", "离开守候", "WCE AFK helper", ["afk", "离开", "等我", "挂机"], ["乖乖守在{target}旁边，等对方回来再继续喵。", "把位置暖好，等{target}回来时刚好能贴贴喵。"]),
    scenePack("chat-reply-thread", "上下文接话", "WCE reply helper", ["刚才", "上一句", "继续说", "thread"], ["把刚才的话题轻轻接住，等{target}继续讲喵。", "没有抢话，只把尾巴绕成一个认真听的弧度喵。"]),
    scenePack("chat-quiet-mode", "安静模式", "WCE quiet UX", ["安静", "小声", "quiet", "轻点"], ["把动作放慢，陪{target}进入安静一点的节奏喵。", "轻轻点头，把声音收成软软的一小团喵。"]),
    scenePack("room-owner-greet", "房主问候", "BC room context", ["房主", "owner", "主人开房"], ["向{target}礼貌点头，先把房间气氛闻一闻喵。", "乖巧问候{target}，等房间规则慢慢展开喵。"]),
    scenePack("room-entry-curtsy", "入房招呼", "BC room flow", ["进房", "刚来", "hello", "hi"], ["刚进房就轻轻挥爪，对{target}露出乖巧笑容喵。", "把尾巴收好，礼貌地向{target}打招呼喵。"]),
    scenePack("room-exit-soft", "离房告别", "BC room flow", ["再见", "走了", "bye", "下线"], ["轻轻向{target}挥爪告别，尾巴还舍不得地晃了晃喵。", "离开前把一句晚点见留给{target}喵。"]),
    scenePack("room-rule-check", "房规确认", "BC roleplay etiquette", ["规则", "房规", "rule"], ["认真读完规则，再乖乖向{target}确认可以这样玩喵。", "把房规记住，免得不小心踩到{target}的边界喵。"]),
    scenePack("room-theme-notice", "房间主题观察", "BC room background", ["主题", "背景", "场景", "background"], ["观察了一圈房间主题，悄悄把尾巴摆成合适的气氛喵。", "根据房间氛围靠近{target}，动作也变得更入戏喵。"]),
    scenePack("room-crowd-shy", "人多害羞", "BC room social", ["人好多", "热闹", "crowd"], ["看到房间变热闹，先贴近{target}身边躲一小下喵。", "耳朵因为人多抖了抖，但还是乖乖陪着{target}喵。"]),
    scenePack("room-empty-cozy", "空房陪伴", "BC room social", ["没人", "空房", "安静房"], ["房间安静下来，就把陪伴都留给{target}喵。", "趁着空房轻轻贴近，让气氛慢慢变暖喵。"]),
    scenePack("room-friend-spot", "好友发现", "BCTweaks friend-room idea", ["好友", "朋友", "friend"], ["发现熟悉的{target}，尾巴一下子开心地晃起来喵。", "向{target}靠近一点，像找到熟人一样安心喵。"]),
    scenePack("room-focus-target", "目标聚焦", "BC focus idea", ["看这里", "过来", "focus", "target"], ["把注意力认真交给{target}，眼神不乱飘喵。", "顺着{target}的示意靠过去，乖乖等下一步喵。"]),
    scenePack("room-activity-watch", "房间活动观察", "BC activity flow", ["活动", "动作", "activity"], ["看到动作开始，耳朵微微一动，认真观察{target}的反应喵。", "把房间里的动作节奏记下来，等适合的时候接话喵。"]),
    scenePack("state-gag-light", "轻堵嘴回应", "BC character state", ["轻堵", "gaglight", "含糊"], ["听见{target}有点含糊，马上把回应放慢一点喵。", "靠近{target}确认意思，眼神软软地等着喵。"]),
    scenePack("state-gag-heavy", "重堵嘴安抚", "BC character state", ["重堵", "gagheavy", "说不了"], ["见{target}说不清，就改用点头和蹭蹭来回应喵。", "用手势陪{target}慢慢表达，不急不催喵。"]),
    scenePack("state-hands-bound", "双手受限照看", "BC item state", ["手绑", "hands", "手动不了"], ["注意到{target}手不方便，主动把小事接过来喵。", "绕到{target}身边帮忙看着手腕位置喵。"]),
    scenePack("state-feet-bound", "脚步受限照看", "BC item state", ["脚绑", "走不了", "feet"], ["看到{target}走不稳，就放慢脚步陪在旁边喵。", "用尾巴轻轻比划，提醒{target}别急着移动喵。"]),
    scenePack("state-blindfold", "蒙眼引导", "BC item state", ["蒙眼", "看不见", "blindfold"], ["轻轻报出自己的位置，让{target}不用慌喵。", "靠近{target}手边，小声引导下一步喵。"]),
    scenePack("state-kneeling", "跪姿互动", "BC pose state", ["跪", "kneel", "跪下"], ["蹲到{target}面前，视线放平再温柔开口喵。", "看见{target}跪着，动作也跟着放得更轻喵。"]),
    scenePack("state-lying", "躺姿守护", "BC pose state", ["躺", "lying", "趴"], ["在{target}旁边蹲下，确认对方姿势还舒服喵。", "把声音放低，不让躺着的{target}费力抬头喵。"]),
    scenePack("state-suspended", "悬吊观察", "BC effect state", ["悬吊", "吊起", "suspended"], ["抬头认真看着{target}，先确认状态稳定喵。", "围着{target}轻轻转半圈，留意绳索和表情喵。"]),
    scenePack("state-arousal-shy", "害羞气氛", "BC immersion", ["害羞", "脸红", "shy"], ["看到{target}害羞，自己也把耳朵压低了一点喵。", "把玩笑收轻，给{target}留一点躲闪的余地喵。"]),
    scenePack("state-tired-care", "疲惫照顾", "BC needs cue", ["累", "困", "tired"], ["把节奏放慢，陪{target}慢慢缓一口气喵。", "轻轻守在{target}旁边，不让疲惫被忽略喵。"]),
    scenePack("state-cold-warm", "怕冷取暖", "RP comfort trigger", ["冷", "发抖", "cold"], ["把温暖一点点蹭给{target}，尾巴也盖过去喵。", "靠近{target}轻轻取暖，像小火炉一样陪着喵。"]),
    scenePack("state-hot-fan", "太热扇风", "RP comfort trigger", ["热", "出汗", "hot"], ["用小爪子给{target}扇扇风，认真得像在做任务喵。", "递给{target}一点清凉，尾巴也不乱缠了喵。"]),
    scenePack("state-nervous-ground", "紧张落地", "BC care cue", ["紧张", "怕", "nervous"], ["先陪{target}数一口气，再轻轻点头说我在喵。", "靠近但不压迫，给{target}一个可以退后的距离喵。"]),
    scenePack("state-brat-tease", "调皮接招", "RP brat cue", ["不服", "才不", "brat"], ["听见{target}嘴硬，尾巴坏心眼地晃了一下喵。", "歪头看着{target}，像是在等下一句逞强喵。"]),
    scenePack("action-hug-soft", "软软抱抱", "LSCG auto interaction", ["抱抱", "hug"], ["张开手臂向{target}讨一个软软的抱抱喵。", "把脸轻轻贴到{target}肩边，安静抱住喵。"]),
    scenePack("action-pat-head", "摸头反馈", "LSCG auto interaction", ["摸头", "pat"], ["被{target}摸头时耳朵轻轻一抖，眼睛都眯起来喵。", "主动把脑袋递过去，等{target}再摸一下喵。"]),
    scenePack("action-cuddle", "贴贴靠近", "LSCG auto interaction", ["贴贴", "cuddle"], ["慢慢贴到{target}身边，把距离缩成一小团喵。", "用肩膀轻轻碰{target}，像在问能不能贴贴喵。"]),
    scenePack("action-kiss-shy", "害羞亲亲", "LSCG auto interaction", ["亲亲", "kiss"], ["轻轻靠近{target}，亲完又马上躲开视线喵。", "把一个很轻的亲亲放到{target}身边，脸红地装作没事喵。"]),
    scenePack("action-feed-snack", "递小点心", "LSCG auto interaction", ["喂食", "点心", "snack"], ["捧着小点心递给{target}，期待地眨了眨眼喵。", "认真等{target}吃下去，尾巴已经开心起来喵。"]),
    scenePack("action-milk-offer", "递牛奶", "Catgirl theme", ["牛奶", "milk"], ["把温牛奶推到{target}面前，小声说喝一点会舒服喵。", "守着{target}慢慢喝完，像完成照顾任务喵。"]),
    scenePack("action-tail-wrap", "尾巴环绕", "BCTweaks tail idea", ["尾巴", "tail"], ["尾巴绕到{target}身边轻轻晃，像在悄悄打招呼喵。", "用尾巴尖碰了碰{target}，马上又害羞收回喵。"]),
    scenePack("action-ear-flick", "耳朵反应", "Catgirl theme", ["耳朵", "ear"], ["耳朵因为{target}的话抖了一下，完全藏不住反应喵。", "把耳朵压低一点，乖乖听{target}继续说喵。"]),
    scenePack("action-purr", "呼噜回应", "Catgirl theme", ["呼噜", "purr"], ["靠近{target}发出很轻的呼噜声，像是安心了喵。", "被气氛哄软后，忍不住对{target}呼噜起来喵。"]),
    scenePack("action-paw-tap", "爪爪轻碰", "Catgirl theme", ["爪", "paw"], ["用小爪子轻轻碰了碰{target}，确认对方注意到了喵。", "把爪爪收在胸前，等{target}允许再靠近喵。"]),
    scenePack("action-bow-polite", "礼貌鞠躬", "RP etiquette", ["谢谢", "感谢", "thank"], ["向{target}认真鞠了一小躬，声音甜甜地道谢喵。", "把感谢说得很轻，却认真看着{target}喵。"]),
    scenePack("action-apology", "软声道歉", "RP etiquette", ["抱歉", "对不起", "sorry"], ["耳朵垂下来，认真向{target}道歉喵。", "轻轻拉近一点距离，小声说下次会注意喵。"]),
    scenePack("action-praise", "夸夸回应", "RP positive feedback", ["好乖", "厉害", "棒", "good"], ["听见{target}夸奖，尾巴立刻开心得藏不住喵。", "把夸奖收进心里，眼睛亮亮地看着{target}喵。"]),
    scenePack("action-tease-light", "轻微逗弄", "RP playful cue", ["逗", "坏", "tease"], ["坏心眼地绕着{target}转半步，又乖乖停下喵。", "尾巴尖晃了晃，像是在等{target}发现小恶作剧喵。"]),
    scenePack("action-comfort-hold", "安慰抱住", "LSCG comfort trigger", ["安慰", "难过", "comfort"], ["不说太多，只轻轻抱住{target}陪着喵。", "把额头靠近{target}，用很慢的呼吸陪对方稳定下来喵。"]),
    scenePack("rp-soft-tone", "软萌语气", "Bug RP tone", ["软萌", "soft"], ["用最软的声音回应{target}，每个字都像踩在棉花上喵。", "把尾音拖得甜一点，乖乖等{target}接话喵。"]),
    scenePack("rp-classic-tone", "古风语气", "Bug RP tone", ["古风", "classic"], ["敛袖向{target}轻轻一礼，尾音仍藏着猫儿的软喵。", "以温雅的语气回应{target}，像把月色也带进房间喵。"]),
    scenePack("rp-tsundere-tone", "傲娇语气", "Bug RP tone", ["傲娇", "tsundere"], ["别过脸看着{target}，小声说才不是特意等你喵。", "嘴上不肯承认，尾巴却已经向{target}靠过去了喵。"]),
    scenePack("rp-polite-tone", "礼貌语气", "Bug RP tone", ["礼貌", "polite"], ["礼貌地向{target}点头，把回应说得稳稳当当喵。", "认真确认{target}的意思，再温柔接上话喵。"]),
    scenePack("rp-simple-tone", "简洁语气", "Bug RP tone", ["简洁", "simple"], ["点点头，对{target}短短回应一声喵。", "靠近一点，用简单的话把心意交给{target}喵。"]),
    scenePack("rp-maid-tone", "女仆猫娘", "RP preset idea", ["女仆", "maid"], ["提起裙摆向{target}问候，今天也会认真服务喵。", "把小任务记好，乖乖等{target}吩咐喵。"]),
    scenePack("rp-princess-tone", "公主猫娘", "RP preset idea", ["公主", "princess"], ["矜持地看向{target}，却还是忍不住晃了晃尾巴喵。", "把骄傲收成甜甜的笑，允许{target}靠近一点喵。"]),
    scenePack("rp-stray-tone", "流浪猫娘", "RP preset idea", ["流浪", "野猫", "stray"], ["先警惕地看着{target}，确认安全后才靠近半步喵。", "像流浪猫一样绕着{target}观察，尾巴慢慢放松喵。"]),
    scenePack("rp-sleepy-tone", "睡迷糊猫娘", "RP preset idea", ["困困", "sleepy"], ["揉揉眼睛靠近{target}，声音还带着一点睡意喵。", "迷迷糊糊地贴到{target}旁边，像要睡着喵。"]),
    scenePack("rp-senpai-tone", "前辈猫娘", "RP preset idea", ["前辈", "senpai"], ["装作成熟地提醒{target}，尾巴却暴露了开心喵。", "认真带着{target}进入节奏，偶尔也会偷笑喵。"]),
    scenePack("rp-student-tone", "学生猫娘", "RP preset idea", ["学生", "student"], ["抱着小本本看向{target}，认真等下一句指导喵。", "像上课一样乖乖记住{target}说的重点喵。"]),
    scenePack("rp-nurse-tone", "护士猫娘", "RP preset idea", ["护士", "nurse"], ["检查了一下{target}的状态，温柔提醒要慢慢来喵。", "把照顾做得很认真，连尾巴都放轻了喵。"]),
    scenePack("rp-knight-tone", "骑士猫娘", "RP preset idea", ["骑士", "knight"], ["站到{target}身侧，认真守护这段气氛喵。", "用小小骑士的姿态护着{target}，眼神很坚定喵。"]),
    scenePack("rp-witch-tone", "魔女猫娘", "RP preset idea", ["魔女", "witch"], ["像施了小魔法一样绕着{target}轻笑一声喵。", "把神秘感藏进尾巴尖，等{target}靠近发现喵。"]),
    scenePack("rp-idol-tone", "偶像猫娘", "RP preset idea", ["偶像", "idol"], ["向{target}比了一个小小的心，笑容亮晶晶喵。", "像舞台谢幕一样向{target}眨眼喵。"]),
    scenePack("rp-yandere-soft", "黏人占有", "RP drama cue", ["只看我", "占有", "yandere"], ["贴近{target}小声说，今天的视线也想多分我一点喵。", "尾巴轻轻圈住距离，不凶，只是很黏{target}喵。"]),
    scenePack("rp-rival-spark", "竞争火花", "RP drama cue", ["比赛", "赢", "rival"], ["被{target}激起胜负心，耳朵一下子竖起来喵。", "认真看着{target}，小声说这次不会输喵。"]),
    scenePack("ux-notification-soft", "柔和提醒", "WCE notification idea", ["提醒", "通知", "notify"], ["用不吵闹的小提醒让{target}注意到重点喵。", "把提醒藏在轻轻的爪印里，不打断气氛喵。"]),
    scenePack("ux-command-help", "命令提示", "BCX command idea", ["/neko", "命令", "command"], ["悄悄把猫娘命令提示递给{target}，需要时就能打开喵。", "像小助手一样等着{target}输入下一条命令喵。"]),
    scenePack("ux-settings-guide", "设置引导", "BC addon settings", ["设置", "setting", "配置"], ["带{target}找到猫娘设置，把开关一个个讲清楚喵。", "把设置页当作小窝整理好，方便{target}以后再调喵。"]),
    scenePack("ux-theme-switch", "主题切换", "UI theme idea", ["樱粉", "薄荷", "主题", "theme"], ["根据{target}喜欢的颜色，把猫娘主题换得更合拍喵。", "主题颜色一变，尾巴也像换了心情一样喵。"]),
    scenePack("ux-wheel-tip", "轮盘提示", "Quick action wheel", ["轮盘", "快捷", "wheel"], ["指了指右下角小猫轮盘，告诉{target}那里有快捷动作喵。", "把常用动作收进轮盘，等{target}需要时一点就好喵。"]),
    scenePack("ux-kaomoji-tip", "颜文字提示", "Kaomoji picker", ["颜文字", "kaomoji", "表情"], ["打开颜文字小盒子，挑一个最像现在心情的给{target}喵。", "把可爱的表情放进聊天框，让{target}一眼看懂喵。"]),
    scenePack("ux-diagnostic", "诊断提示", "Plugin diagnostics", ["诊断", "debug", "状态"], ["认真检查插件状态，再把结果乖乖告诉{target}喵。", "像小维修员一样确认每个猫娘开关都还在喵。"]),
    scenePack("ux-cache-refresh", "缓存刷新", "Loader/cache idea", ["刷新", "缓存", "reload"], ["提醒{target}刷新缓存，新的猫娘内容才会跳出来喵。", "把旧缓存轻轻拍掉，等新内容重新加载喵。"]),
    scenePack("ux-local-only", "本地模式提醒", "Local testing guard", ["本地", "local", "不上传"], ["把改动乖乖留在本地，不让它偷偷跑去远程喵。", "提醒{target}现在只是本地测试，放心慢慢试喵。"]),
    scenePack("ux-version-note", "版本记录", "Addon versioning", ["版本", "version"], ["把当前版本号记好，方便{target}之后对比喵。", "像贴标签一样给这次猫娘变化做个小记录喵。"]),
    scenePack("safety-consent-check", "边界确认", "BC consent culture", ["可以吗", "边界", "consent"], ["先停一下确认{target}愿意，再继续靠近喵。", "把边界问清楚，猫娘才会安心继续喵。"]),
    scenePack("safety-stop-word", "停止词响应", "BC consent culture", ["停止", "停下", "stop"], ["立刻停住动作，认真确认{target}的状态喵。", "把尾巴收回，给{target}留出清楚的空间喵。"]),
    scenePack("safety-slow-down", "放慢节奏", "BC consent culture", ["慢点", "太快", "slow"], ["马上把节奏放慢，跟着{target}的呼吸走喵。", "轻轻点头，告诉{target}可以慢慢来喵。"]),
    scenePack("safety-check-in", "状态询问", "BC consent culture", ["还好吗", "ok?", "状态怎么样"], ["靠近一点小声问{target}还好吗，眼神很认真喵。", "暂停半拍，等{target}给出清楚回应喵。"]),
    scenePack("safety-aftercare", "事后照顾", "BC aftercare", ["事后", "aftercare", "休息"], ["把毯子和温柔都留给{target}，陪着慢慢回神喵。", "不急着离开，安静守着{target}恢复喵。"]),
    scenePack("safety-hydrate", "递水提醒", "Aftercare helper", ["喝水", "水", "hydrate"], ["把水递到{target}面前，认真提醒喝一口喵。", "守着{target}补水，尾巴满意地晃了晃喵。"]),
    scenePack("safety-comfort-distance", "保留距离", "Comfort helper", ["别靠太近", "距离", "space"], ["听见{target}需要距离，就乖乖退后半步喵。", "把关心留在原地，不越过{target}的边界喵。"]),
    scenePack("safety-unlock-hint", "解锁提醒", "BC restraint helper", ["解锁", "钥匙", "unlock"], ["提醒{target}确认锁具状态，别把小麻烦留到最后喵。", "绕着锁具看了一眼，小声问要不要帮忙检查喵。"]),
    scenePack("safety-activity-safe", "动作安全", "BC activity helper", ["安全", "safe", "检查"], ["先确认{target}姿势稳定，再继续下一步喵。", "认真看过状态后，才放心地向{target}点头喵。"]),
    scenePack("safety-room-rule", "规则边界", "Room rule helper", ["禁止", "不要", "rule"], ["听见规则就乖乖记住，不让{target}为难喵。", "把不能做的事收起来，专心做可以做的可爱事喵。"]),
    scenePack("mood-happy-burst", "开心爆发", "Tail mood idea", ["开心", "高兴", "happy"], ["开心得围着{target}小小转了一圈喵。", "尾巴像小旗子一样晃起来，完全藏不住开心喵。"]),
    scenePack("mood-sad-curl", "难过蜷起", "Mood trigger", ["难过", "伤心", "sad"], ["把自己蜷成小小一团，等{target}轻声靠近喵。", "耳朵垂下来，但还是愿意听{target}说话喵。"]),
    scenePack("mood-jealous-tail", "吃醋尾巴", "RP mood trigger", ["吃醋", "嫉妒", "jealous"], ["尾巴不高兴地甩了一下，又假装没在意{target}喵。", "小声嘀咕只是一点点吃醋，才没有很多喵。"]),
    scenePack("mood-curious-sniff", "好奇嗅嗅", "Catgirl mood", ["好奇", "什么", "curious"], ["好奇地凑近{target}嗅了嗅，眼睛亮起来喵。", "歪头等{target}解释，耳朵已经认真竖好喵。"]),
    scenePack("mood-bored-play", "无聊求玩", "Catgirl mood", ["无聊", "bored"], ["无聊地用尾巴尖点点地面，偷偷看向{target}喵。", "轻轻扯了扯{target}的注意力，像是在说陪我玩喵。"]),
    scenePack("mood-proud-preen", "得意整理", "Catgirl mood", ["得意", "骄傲", "proud"], ["得意地抬起下巴，尾巴尖却开心到乱晃喵。", "听见{target}认可后，认真把耳朵理得更漂亮喵。"]),
    scenePack("mood-embarrassed-hide", "害羞躲藏", "Catgirl mood", ["害羞", "不好意思", "embarrassed"], ["脸颊发热地躲到{target}旁边，只露出一点耳朵喵。", "把害羞藏进尾巴里，却还是偷偷看{target}喵。"]),
    scenePack("mood-calm-breath", "平静呼吸", "Mood grounding", ["冷静", "平静", "calm"], ["陪{target}慢慢呼吸，把房间节奏放稳喵。", "安静坐在{target}身边，让气氛轻轻落地喵。"]),
    scenePack("mood-excited-hop", "兴奋小跳", "Mood trigger", ["兴奋", "期待", "excited"], ["兴奋得小小跳了一下，又努力在{target}面前站好喵。", "眼睛亮亮地看着{target}，已经等不及下一步喵。"]),
    scenePack("mood-lonely-seek", "孤单贴近", "Mood comfort", ["孤单", "寂寞", "lonely"], ["慢慢靠近{target}，小声问能不能待在旁边喵。", "把孤单收成轻轻的贴近，希望{target}能注意到喵。"]),
    scenePack("atmo-rain-window", "雨天窗边", "Atmosphere trigger", ["下雨", "雨", "rain"], ["听着雨声靠近{target}，房间也变得软软的喵。", "把尾巴搭在窗边，陪{target}看雨慢慢落下喵。"]),
    scenePack("atmo-night-lamp", "夜灯氛围", "Atmosphere trigger", ["夜", "灯", "night"], ["在小夜灯旁看向{target}，声音也跟着变温柔喵。", "把夜色折成安静的陪伴，轻轻递给{target}喵。"]),
    scenePack("atmo-music-sway", "音乐摇摆", "Atmosphere trigger", ["音乐", "唱歌", "music"], ["跟着音乐轻轻晃尾巴，邀请{target}一起进入节奏喵。", "哼了一小段旋律给{target}，声音软得像糖喵。"]),
    scenePack("atmo-cafe", "咖啡馆场景", "Atmosphere trigger", ["咖啡", "茶", "cafe"], ["把热饮推给{target}，在杯沿后面偷偷笑喵。", "咖啡香里靠近{target}，尾巴慢慢安静下来喵。"]),
    scenePack("atmo-library", "图书馆场景", "Atmosphere trigger", ["图书馆", "书", "library"], ["在书页后面看了{target}一眼，轻轻比了个安静喵。", "把书递给{target}，指尖碰到时耳朵抖了一下喵。"]),
    scenePack("atmo-garden", "花园场景", "Atmosphere trigger", ["花园", "花", "garden"], ["从花丛边向{target}探出头，笑得像藏了小秘密喵。", "把一朵小花别到{target}身边，满意地点点头喵。"]),
    scenePack("atmo-bath", "浴室雾气", "Atmosphere trigger", ["浴室", "洗澡", "bath"], ["在雾气里小声确认{target}还好吗，尾巴乖乖收好喵。", "递出毛巾给{target}，自己也被热气熏得脸红喵。"]),
    scenePack("atmo-bedroom", "卧室放松", "Atmosphere trigger", ["卧室", "床", "bed"], ["在床边乖乖坐好，等{target}允许再靠近喵。", "把枕头拍软，给{target}留出最舒服的位置喵。"]),
    scenePack("atmo-stage", "舞台表现", "Atmosphere trigger", ["舞台", "表演", "stage"], ["向{target}行了一个小小谢幕礼，尾巴像聚光灯一样晃喵。", "站到舞台边看向{target}，等一个开场信号喵。"]),
    scenePack("atmo-cage", "笼边互动", "Atmosphere trigger", ["笼", "cage"], ["在笼边蹲下看着{target}，声音放得格外轻喵。", "用爪尖轻轻碰了碰边缘，确认{target}的反应喵。"]),
    scenePack("atmo-mirror", "镜前整理", "Atmosphere trigger", ["镜子", "mirror"], ["站在镜前帮{target}整理细节，耳朵认真地竖着喵。", "从镜子里偷偷看{target}，被发现后立刻脸红喵。"]),
    scenePack("atmo-fireplace", "壁炉取暖", "Atmosphere trigger", ["壁炉", "火炉", "fireplace"], ["靠着壁炉陪{target}取暖，尾巴懒懒地圈起来喵。", "火光映在{target}脸上，猫娘的声音也软下来喵。"]),
    scenePack("atmo-snow", "雪天陪伴", "Atmosphere trigger", ["雪", "snow"], ["把爪爪缩进袖口，还是想陪{target}看雪喵。", "雪落下来时靠近{target}一点，分享一点暖意喵。"]),
    scenePack("atmo-summer", "夏日清凉", "Atmosphere trigger", ["夏天", "summer"], ["递给{target}一口清凉，尾巴也懒洋洋地晃喵。", "在夏日空气里冲{target}笑，声音亮亮的喵。"]),
    scenePack("atmo-festival", "祭典夜游", "Atmosphere trigger", ["祭典", "烟花", "festival"], ["烟花亮起时看向{target}，眼睛也跟着亮了喵。", "拉近一点距离，怕在人群里和{target}走散喵。"]),
    scenePack("atmo-train", "列车旅途", "Atmosphere trigger", ["列车", "火车", "train"], ["靠着窗边陪{target}看风景，尾巴轻轻扫过座位喵。", "列车晃动时扶住{target}，小声说没事喵。"]),
    scenePack("atmo-clinic", "医务室照看", "Atmosphere trigger", ["医务室", "检查", "clinic"], ["认真检查{target}状态，语气温柔但不含糊喵。", "把记录板抱在怀里，等{target}说哪里不舒服喵。"]),
  ];
  const NEKO_SCENE_SPARK_PACKS = NEKO_SCENE_SPARK_BLUEPRINTS.map((pack) => ({
    ...pack,
    pattern: new RegExp(pack.triggers.map(escapeScenePattern).join("|"), "i"),
  }));
  const NEKO_SCENE_SPARK_ANY_PATTERN = new RegExp(NEKO_SCENE_SPARK_BLUEPRINTS.flatMap((pack) => pack.triggers || []).map(escapeScenePattern).join("|"), "i");
  const NEKO_INTERACTION_FEATURES = [
    nekoFeature("touch-head-hearts", "被摸头冒爱心猫爪", "Voice Effect touch reaction", ["摸头", "摸摸头", "pat head"], "self", "happy", "heart", "nya", "被摸头时会在自己附近冒出爱心和小猫爪。"),
    nekoFeature("touch-ear-meow", "耳朵敏感叫声", "Voice Effect sensitive part", ["摸耳朵", "耳朵", "ear"], "self", "shy", "sparkle", "mew", "被碰到耳朵时会触发害羞叫声和闪光。"),
    nekoFeature("touch-tail-twitch", "尾巴被碰反应", "Voice Effect sensitive part", ["摸尾巴", "抓尾巴", "tail"], "self", "nervous", "paw", "nyaa", "尾巴被碰时切到紧张猫猫并冒爪印。"),
    nekoFeature("touch-neck-shiver", "后颈敏感颤声", "Voice Effect sensitive part", ["后颈", "脖子", "neck"], "self", "shy", "heart", "hnn", "后颈触碰会触发轻颤拟声。"),
    nekoFeature("touch-belly-curl", "肚子被摸蜷缩", "Voice Effect sensitive part", ["肚子", "belly"], "self", "embarrassed", "sparkle", "mrr", "肚子被碰时进入害羞蜷缩反应。"),
    nekoFeature("touch-back-arch", "背部弓起", "Voice Effect sensitive part", ["后背", "背", "back"], "self", "alert", "paw", "mya", "背部触碰时显示警觉猫猫反应。"),
    nekoFeature("touch-hand-hold", "牵手安心", "LSCG interaction", ["牵手", "握手", "hand"], "both", "calm", "heart", "purr", "牵手时双方附近出现安心爱心。"),
    nekoFeature("touch-cheek-blush", "摸脸脸红", "Voice Effect sensitive part", ["摸脸", "脸颊", "cheek"], "self", "shy", "heart", "mew", "脸颊被摸时进入脸红猫猫。"),
    nekoFeature("touch-chin-purr", "挠下巴呼噜", "Voice Effect touch reaction", ["下巴", "挠下巴", "chin"], "self", "happy", "heart", "purr", "被挠下巴时出现呼噜提示。"),
    nekoFeature("touch-hair-smooth", "顺毛放松", "Touch reaction", ["顺毛", "摸毛", "hair"], "self", "calm", "sparkle", "purrr", "顺毛时降低紧张状态。"),
    nekoFeature("voice-soft-meow", "软萌叫声", "Voice Effect", ["喵", "喵喵", "meow"], "self", "happy", "paw", "meow", "说出喵相关内容时强化猫叫反应。"),
    nekoFeature("voice-surprised-nyah", "惊讶叫声", "Voice Effect", ["吓", "突然", "surprise"], "self", "alert", "sparkle", "nyah", "惊讶时显示弹跳猫爪。"),
    nekoFeature("voice-sleepy-murr", "困困鼻音", "Voice Effect", ["困", "睡", "sleepy"], "self", "sleepy", "heart", "murr", "困倦语境触发困困猫猫状态。"),
    nekoFeature("voice-pleased-purr", "开心呼噜", "Voice Effect", ["开心", "舒服", "good"], "self", "happy", "heart", "purr", "开心或舒服时触发呼噜。"),
    nekoFeature("voice-embarrassed-kuu", "害羞小声", "Voice Effect", ["害羞", "脸红", "embarrassed"], "self", "shy", "sparkle", "kuu", "害羞时生成小声拟声。"),
    nekoFeature("voice-sad-mew", "伤心低鸣", "Voice Effect", ["难过", "伤心", "sad"], "self", "sad", "paw", "mew...", "伤心时进入伤心猫猫状态。"),
    nekoFeature("voice-angry-hiss", "炸毛哈气", "Voice Effect", ["生气", "不许", "angry"], "self", "angry", "sparkle", "hiss", "生气时触发炸毛哈气提示。"),
    nekoFeature("voice-brat-hmph", "傲娇哼声", "Voice Effect", ["才不", "哼", "hmph"], "self", "tsundere", "paw", "hmph", "傲娇语境进入高冷/傲娇猫猫。"),
    nekoFeature("voice-curious-mya", "好奇尾音", "Voice Effect", ["为什么", "好奇", "curious"], "self", "curious", "sparkle", "mya?", "提问时生成好奇猫猫反应。"),
    nekoFeature("voice-lonely-mew", "孤单轻叫", "Voice Effect", ["孤单", "陪我", "lonely"], "self", "clingy", "heart", "mew", "孤单时进入黏人猫猫状态。"),
    nekoFeature("state-happy-cat", "高兴猫猫状态", "Custom neko state", ["高兴猫猫", "开心猫猫"], "self", "happy", "heart", "purr", "可用关键词切换高兴猫猫状态并影响后续语气。"),
    nekoFeature("state-sad-cat", "伤心猫猫状态", "Custom neko state", ["伤心猫猫", "难过猫猫"], "self", "sad", "paw", "mew", "可切换伤心猫猫状态。"),
    nekoFeature("state-cool-cat", "高冷猫猫状态", "Custom neko state", ["高冷猫猫", "冷淡猫猫"], "self", "cool", "sparkle", "hm", "可切换高冷猫猫状态。"),
    nekoFeature("state-clingy-cat", "黏人猫猫状态", "Custom neko state", ["黏人猫猫", "粘人猫猫"], "self", "clingy", "heart", "mew", "可切换黏人猫猫状态。"),
    nekoFeature("state-sleepy-cat", "困困猫猫状态", "Custom neko state", ["困困猫猫", "睡猫猫"], "self", "sleepy", "heart", "murr", "可切换困困猫猫状态。"),
    nekoFeature("state-alert-cat", "警觉猫猫状态", "Custom neko state", ["警觉猫猫", "炸毛猫猫"], "self", "alert", "sparkle", "nyah", "可切换警觉猫猫状态。"),
    nekoFeature("state-brave-cat", "勇敢猫猫状态", "Custom neko state", ["勇敢猫猫", "护卫猫猫"], "self", "brave", "sparkle", "nya", "可切换勇敢猫猫状态。"),
    nekoFeature("state-maid-cat", "女仆猫猫状态", "Custom neko state", ["女仆猫猫", "女仆模式"], "self", "maid", "heart", "yes nya", "可切换女仆猫娘语气。"),
    nekoFeature("state-princess-cat", "公主猫猫状态", "Custom neko state", ["公主猫猫", "公主模式"], "self", "princess", "sparkle", "hmph", "可切换公主猫娘语气。"),
    nekoFeature("state-nurse-cat", "护士猫猫状态", "Custom neko state", ["护士猫猫", "照顾模式"], "self", "nurse", "heart", "mew", "可切换照顾型猫娘语气。"),
    nekoFeature("target-pat-reaction", "摸别人对方冒心", "Interaction reaction", ["摸了", "摸摸"], "target", "friendly", "heart", "purr", "你摸别人时对方附近出现爱心。"),
    nekoFeature("target-hug-reaction", "拥抱对方暖光", "Interaction reaction", ["抱住", "拥抱", "hug"], "target", "warm", "heart", "mrr", "拥抱别人时对方附近出现暖光爱心。"),
    nekoFeature("target-kiss-reaction", "亲吻对方害羞光", "Interaction reaction", ["亲了", "亲亲", "kiss"], "target", "shy", "heart", "chu", "亲吻互动时对方附近出现害羞爱心。"),
    nekoFeature("target-feed-reaction", "喂食对方满足", "Interaction reaction", ["喂", "喂食", "feed"], "target", "happy", "sparkle", "nom", "喂食互动时对方出现满足闪光。"),
    nekoFeature("target-tease-reaction", "逗弄对方火花", "Interaction reaction", ["逗", "捉弄", "tease"], "target", "playful", "sparkle", "nya", "逗弄互动时对方出现小火花。"),
    nekoFeature("target-comfort-reaction", "安慰对方爱心", "Interaction reaction", ["安慰", "comfort"], "target", "calm", "heart", "purr", "安慰别人时对方附近出现安抚爱心。"),
    nekoFeature("target-praise-reaction", "夸奖对方星光", "Interaction reaction", ["夸", "好棒", "praise"], "target", "happy", "sparkle", "mew", "夸奖别人时对方出现星光。"),
    nekoFeature("target-apology-reaction", "道歉柔光", "Interaction reaction", ["抱歉", "对不起", "sorry"], "target", "soft", "heart", "mew", "道歉时目标附近出现柔和粒子。"),
    nekoFeature("target-thanks-reaction", "感谢小心心", "Interaction reaction", ["谢谢", "感谢", "thank"], "target", "happy", "heart", "purr", "感谢时目标附近出现小心心。"),
    nekoFeature("target-call-reaction", "呼唤对方回应", "Interaction reaction", ["过来", "看我", "come"], "target", "alert", "paw", "nya?", "呼唤目标时目标附近出现爪印提示。"),
    nekoFeature("body-mouth-sensitive", "嘴唇敏感声音", "Voice Effect sensitive zone", ["嘴唇", "亲嘴", "唇"], "self", "shy", "heart", "mmh", "嘴唇相关互动触发敏感拟声。"),
    nekoFeature("body-throat-sensitive", "喉咙轻颤", "Voice Effect sensitive zone", ["喉咙", "throat"], "self", "nervous", "sparkle", "hnn", "喉咙相关互动触发轻颤。"),
    nekoFeature("body-wrist-sensitive", "手腕被握", "Sensitive zone", ["手腕", "wrist"], "self", "shy", "paw", "mew", "手腕被握时冒爪印。"),
    nekoFeature("body-ankle-sensitive", "脚踝被碰", "Sensitive zone", ["脚踝", "ankle"], "self", "nervous", "paw", "nya", "脚踝触碰触发紧张猫猫。"),
    nekoFeature("body-thigh-sensitive", "大腿敏感", "Sensitive zone", ["大腿", "thigh"], "self", "shy", "heart", "nn", "大腿被碰时触发害羞心心。"),
    nekoFeature("body-waist-sensitive", "腰侧敏感", "Sensitive zone", ["腰", "waist"], "self", "shy", "sparkle", "mya", "腰侧触碰触发闪光反应。"),
    nekoFeature("body-shoulder-relax", "肩膀放松", "Touch comfort", ["肩", "shoulder"], "self", "calm", "heart", "purr", "肩膀被轻碰时放松。"),
    nekoFeature("body-knee-shy", "膝盖害羞", "Sensitive zone", ["膝盖", "knee"], "self", "embarrassed", "paw", "mew", "膝盖触碰时害羞。"),
    nekoFeature("body-foot-paw", "脚心猫爪", "Sensitive zone", ["脚心", "foot"], "self", "nervous", "paw", "nyaa", "脚心触发猫爪粒子。"),
    nekoFeature("body-tailbase-sensitive", "尾根敏感", "Sensitive zone", ["尾根", "tailbase"], "self", "shy", "heart", "nyan", "尾根触碰触发强害羞反应。"),
    nekoFeature("restraint-gag-reaction", "堵嘴语音变化", "BC state reaction", ["堵嘴", "口塞", "gag"], "self", "muffled", "sparkle", "mmph", "堵嘴内容触发含糊声音。"),
    nekoFeature("restraint-blind-reaction", "蒙眼耳朵警觉", "BC state reaction", ["蒙眼", "blind"], "self", "alert", "paw", "mya?", "蒙眼时进入听觉警觉状态。"),
    nekoFeature("restraint-bound-reaction", "被绑挣扎爪印", "BC state reaction", ["被绑", "绑住", "bound"], "self", "nervous", "paw", "nya", "被绑时出现挣扎爪印。"),
    nekoFeature("restraint-leash-reaction", "牵引绳反应", "BC state reaction", ["牵引", "leash"], "self", "clingy", "heart", "mew", "牵引互动触发黏人状态。"),
    nekoFeature("restraint-collar-reaction", "项圈反应", "BC state reaction", ["项圈", "collar"], "self", "shy", "heart", "mrr", "项圈被提及时出现害羞反应。"),
    nekoFeature("restraint-cage-reaction", "笼内猫爪", "BC state reaction", ["笼子", "笼", "cage"], "self", "lonely", "paw", "mew", "笼子场景触发孤单爪印。"),
    nekoFeature("restraint-kneel-reaction", "跪姿乖巧", "BC pose reaction", ["跪下", "跪着", "kneel"], "self", "obedient", "heart", "nya", "跪姿相关语境触发乖巧状态。"),
    nekoFeature("restraint-suspension-reaction", "悬吊紧张", "BC state reaction", ["悬吊", "吊起", "suspension"], "self", "nervous", "sparkle", "hnn", "悬吊语境触发紧张反应。"),
    nekoFeature("restraint-mittens-reaction", "猫爪手套", "BC item reaction", ["手套", "mittens"], "self", "playful", "paw", "paw", "手套语境强化猫爪粒子。"),
    nekoFeature("restraint-petplay-reaction", "宠物玩法状态", "BC petplay reaction", ["宠物", "petplay"], "self", "pet", "heart", "nya", "宠物玩法时切换宠物猫猫状态。"),
    nekoFeature("auto-goodnight", "晚安自动软化", "Auto reply suggestion", ["晚安", "好梦", "good night"], "both", "sleepy", "heart", "murr", "晚安语境自动给出陪睡感反应。"),
    nekoFeature("auto-goodmorning", "早安伸懒腰", "Auto reply suggestion", ["早安", "早上好", "morning"], "self", "happy", "sparkle", "nya", "早安时触发伸懒腰猫猫。"),
    nekoFeature("auto-welcome", "欢迎回房", "Auto room helper", ["欢迎", "welcome"], "target", "happy", "heart", "mew", "欢迎时目标附近出现爱心。"),
    nekoFeature("auto-bye", "离别挥爪", "Auto room helper", ["再见", "拜拜", "bye"], "self", "sad", "paw", "mew", "离别时触发挥爪伤心反应。"),
    nekoFeature("auto-thanks", "感谢呼噜", "Auto reply suggestion", ["谢谢", "thanks"], "self", "happy", "heart", "purr", "感谢语境触发呼噜。"),
    nekoFeature("auto-sorry", "道歉垂耳", "Auto reply suggestion", ["对不起", "sorry"], "self", "sad", "paw", "mew", "道歉时垂耳提示。"),
    nekoFeature("auto-help", "求助警觉", "Auto help cue", ["帮我", "救", "help"], "self", "alert", "sparkle", "nya!", "求助语境触发警觉状态。"),
    nekoFeature("auto-wait", "等待趴窝", "Auto AFK cue", ["等我", "稍等", "wait"], "self", "calm", "heart", "mrr", "等待时进入趴窝状态。"),
    nekoFeature("auto-focus", "专注凝视", "Auto focus cue", ["看着我", "专心", "focus"], "self", "obedient", "sparkle", "nya", "专注命令触发凝视反应。"),
    nekoFeature("auto-quiet", "安静收声", "Auto quiet cue", ["安静", "小声", "quiet"], "self", "calm", "sparkle", "mew", "安静语境降低提示强度。"),
    nekoFeature("mood-meter-purr", "心情满格呼噜", "Tail mood extension", ["心情满", "开心满格"], "self", "happy", "heart", "purrr", "尾巴心情满格时可触发更强呼噜。"),
    nekoFeature("mood-jealous", "吃醋猫猫", "Mood system", ["吃醋", "jealous"], "self", "jealous", "sparkle", "hmph", "吃醋语境切换吃醋猫猫。"),
    nekoFeature("mood-scared", "害怕猫猫", "Mood system", ["害怕", "怕怕", "scared"], "self", "scared", "paw", "mew", "害怕语境切换害怕猫猫。"),
    nekoFeature("mood-proud", "得意猫猫", "Mood system", ["得意", "proud"], "self", "proud", "sparkle", "nya", "得意语境切换得意猫猫。"),
    nekoFeature("mood-curious", "好奇猫猫", "Mood system", ["好奇", "curious"], "self", "curious", "sparkle", "mya?", "好奇语境切换好奇猫猫。"),
    nekoFeature("mood-bored", "无聊猫猫", "Mood system", ["无聊", "bored"], "self", "bored", "paw", "mew", "无聊语境切换无聊猫猫。"),
    nekoFeature("mood-calm", "平静猫猫", "Mood system", ["平静", "冷静", "calm"], "self", "calm", "heart", "mrr", "平静语境切换平静猫猫。"),
    nekoFeature("mood-playful", "调皮猫猫", "Mood system", ["调皮", "playful"], "self", "playful", "paw", "nya", "调皮语境切换调皮猫猫。"),
    nekoFeature("mood-obedient", "乖巧猫猫", "Mood system", ["乖", "obedient"], "self", "obedient", "heart", "nya", "乖巧语境切换乖巧猫猫。"),
    nekoFeature("mood-protective", "护主猫猫", "Mood system", ["保护", "护着", "protect"], "self", "protective", "sparkle", "nya!", "保护语境切换护主猫猫。"),
    nekoFeature("visual-self-hearts", "自己爱心粒子", "Visual effect", ["爱心", "heart"], "self", "happy", "heart", "purr", "自己周围冒爱心。"),
    nekoFeature("visual-self-paws", "自己猫爪粒子", "Visual effect", ["猫爪", "paw"], "self", "playful", "paw", "nya", "自己周围冒猫爪。"),
    nekoFeature("visual-self-sparkles", "自己闪光粒子", "Visual effect", ["闪光", "sparkle"], "self", "excited", "sparkle", "mya", "自己周围冒闪光。"),
    nekoFeature("visual-target-hearts", "目标爱心粒子", "Visual effect", ["给你爱心", "heart you"], "target", "warm", "heart", "purr", "目标周围冒爱心。"),
    nekoFeature("visual-target-paws", "目标猫爪粒子", "Visual effect", ["给你猫爪", "paw you"], "target", "playful", "paw", "nya", "目标周围冒猫爪。"),
    nekoFeature("visual-both-hearts", "双方爱心粒子", "Visual effect", ["一起爱心", "双向爱心"], "both", "warm", "heart", "purr", "双方附近冒爱心。"),
    nekoFeature("visual-both-paws", "双方猫爪粒子", "Visual effect", ["一起猫爪", "双向猫爪"], "both", "playful", "paw", "nya", "双方附近冒猫爪。"),
    nekoFeature("visual-shy-blush", "害羞粉光", "Visual effect", ["粉光", "blush"], "self", "shy", "heart", "mew", "害羞时出现粉色爱心。"),
    nekoFeature("visual-alert-pop", "警觉弹跳", "Visual effect", ["警觉", "alert"], "self", "alert", "sparkle", "nyah", "警觉时出现弹跳闪光。"),
    nekoFeature("visual-sleep-z", "困困气泡", "Visual effect", ["zzz", "困泡泡"], "self", "sleepy", "sparkle", "murr", "困困时出现睡意提示。"),
    nekoFeature("tone-happy-suffix", "高兴语气尾巴", "Tone modifier", ["高兴语气", "happy tone"], "self", "happy", "heart", "purr", "高兴状态影响后续语气。"),
    nekoFeature("tone-sad-suffix", "伤心语气尾巴", "Tone modifier", ["伤心语气", "sad tone"], "self", "sad", "paw", "mew", "伤心状态影响后续语气。"),
    nekoFeature("tone-cool-suffix", "高冷语气尾巴", "Tone modifier", ["高冷语气", "cool tone"], "self", "cool", "sparkle", "hm", "高冷状态影响后续语气。"),
    nekoFeature("tone-clingy-suffix", "黏人语气尾巴", "Tone modifier", ["黏人语气", "clingy tone"], "self", "clingy", "heart", "mew", "黏人状态影响后续语气。"),
    nekoFeature("tone-sleepy-suffix", "困困语气尾巴", "Tone modifier", ["困困语气", "sleepy tone"], "self", "sleepy", "heart", "murr", "困困状态影响后续语气。"),
    nekoFeature("tone-angry-suffix", "炸毛语气尾巴", "Tone modifier", ["炸毛语气", "angry tone"], "self", "angry", "sparkle", "hiss", "炸毛状态影响后续语气。"),
    nekoFeature("tone-maid-suffix", "女仆语气尾巴", "Tone modifier", ["女仆语气", "maid tone"], "self", "maid", "heart", "yes nya", "女仆状态影响后续语气。"),
    nekoFeature("tone-princess-suffix", "公主语气尾巴", "Tone modifier", ["公主语气", "princess tone"], "self", "princess", "sparkle", "hmph", "公主状态影响后续语气。"),
    nekoFeature("tone-nurse-suffix", "护士语气尾巴", "Tone modifier", ["护士语气", "nurse tone"], "self", "nurse", "heart", "mew", "护士状态影响后续语气。"),
    nekoFeature("tone-pet-suffix", "宠物语气尾巴", "Tone modifier", ["宠物语气", "pet tone"], "self", "pet", "paw", "nya", "宠物状态影响后续语气。"),
  ];
  const NEKO_INTERACTION_ANY_PATTERN = new RegExp(NEKO_INTERACTION_FEATURES.flatMap((feature) => feature.triggers || []).map(escapeScenePattern).join("|"), "i");
  const THEME_PRESETS = {
    sakura: {
      label: "樱粉",
      soft: "#fff5f7",
      panel: "#ffffff",
      accent: "#e98aa4",
      border: "#f9d9e1",
      text: "#7b4a58",
      muted: "#92767f",
      icon: "#f3a9bb",
      glow: "rgba(233, 138, 164, 0.20)",
    },
    mint: {
      label: "薄荷",
      soft: "#f1faf6",
      panel: "#ffffff",
      accent: "#79bfa9",
      border: "#cde9df",
      text: "#3b5f55",
      muted: "#687f78",
      icon: "#a3d6c5",
      glow: "rgba(121, 191, 169, 0.18)",
    },
    sky: {
      label: "天空",
      soft: "#f1f7fc",
      panel: "#ffffff",
      accent: "#82b2d6",
      border: "#cfe2f1",
      text: "#3e5a70",
      muted: "#6a7d8c",
      icon: "#a8cde6",
      glow: "rgba(130, 178, 214, 0.18)",
    },
    cream: {
      label: "奶油",
      soft: "#fdf8ed",
      panel: "#ffffff",
      accent: "#d9a970",
      border: "#f1e3c9",
      text: "#6a563a",
      muted: "#857a66",
      icon: "#ebc79a",
      glow: "rgba(217, 169, 112, 0.18)",
    },
    lavender: {
      label: "薰衣草",
      soft: "#f7f4fc",
      panel: "#ffffff",
      accent: "#a898d0",
      border: "#ddd5ee",
      text: "#554a70",
      muted: "#79718a",
      icon: "#c4b7e1",
      glow: "rgba(168, 152, 208, 0.18)",
    },
    tea: {
      label: "白茶",
      soft: "#f3f8f4",
      panel: "#ffffff",
      accent: "#9bb9aa",
      border: "#d4e2d9",
      text: "#43564f",
      muted: "#6d7a75",
      icon: "#c7d7bf",
      glow: "rgba(155, 185, 170, 0.18)",
    },
  };
  const THEME_ORDER = ["sakura", "mint", "sky", "cream", "lavender", "tea"];

  const defaults = {
    uiLocale: BOOTSTRAP.defaultUiLocale || "auto",
    contentLocale: INITIAL_CONTENT_LOCALE,
    enabled: true,
    convertOutgoing: true,
    convertDisplayed: true,
    decorateChat: true,
    rainOnSend: true,
    quickWheel: true,
    notifyIncoming: true,
    replySuggestionsEnabled: false,
    sceneSparkEnabled: false,
    imageUploadEnabled: false,
    imagePasteEnabled: true,
    imageUploadHost: "litterbox",
    imageUploadPrivacyAcknowledged: false,
    nyanChance: 0.55,
    menuCollapsed: true,
    wheelCollapsed: true,
    wheelX: null,
    wheelY: null,
    actionTargetMode: ACTION_TARGET_MODE.AUTO,
    theme: "sakura",
    actions: CONTENT_FALLBACKS[INITIAL_CONTENT_LOCALE].actions.map((action) => ({
      label: action.label,
      text: action.target,
      selfText: action.self,
    })),
  };

  const config = loadConfig();
  let DEFAULT_ACTION_LIBRARY = createDefaultActionLibrary(config.contentLocale);
  let DEFAULT_KAOMOJI_LIBRARY = createDefaultKaomojiLibrary(config.contentLocale);
  let actionLibrary = loadCachedActionLibrary() || normalizeActionLibrary(DEFAULT_ACTION_LIBRARY);
  let composerLibrary = loadCachedComposerLibrary();
  let kaomojiLibrary = loadCachedKaomojiLibrary() || normalizeKaomojiLibrary(DEFAULT_KAOMOJI_LIBRARY);
  let activeKaomojiCache = null;
  let visibleKaomojiGroupsCache = null;
  let knownKaomojiPattern = null;
  let kaomojiUsage = loadKaomojiUsage();
  let composerState = loadComposerState();
  let activeComposerSession = null;
  let lastAppliedTheme = "";
  let lastWheelSignature = "";
  let lastWheelElement = null;
  let lastWheelActions = [];
  let replySuggestionLibrarySource = null;
  let replySuggestionLibraryCache = [];
  let lastReplyElement = null;
  let lastReplySignature = "";
  let lastPeerCleanupAt = -Infinity;
  let playerRelationsCache = { playerNumber: 0, time: 0, owners: new Set(), lovers: new Set() };
  let habitSaveTimer = 0;
  let kaomojiUsageSaveTimer = 0;
  let nekoSystemSaveTimer = 0;
  const processedMessages = new WeakSet();
  const atmosphereMessages = new WeakSet();
  let patched = false;
  let statusBadgePatched = false;
  let roomEffectsPatched = false;
  let bcModApi = null;
  let sdkLoadingPromise = null;
  let settingsRegistered = false;
  let imageUploadSettingsRegistered = false;
  let imageUploadEventsBound = false;
  let imageUploadBusy = false;
  let imageDragTimer = 0;
  let runtimeInitialized = false;
  let nekoActivityInitializationAttempted = false;
  let nekoActivityInitRetries = 0;
  let nekoActivityHooksPatched = false;
  let nekoActivityButtonHookAttempted = false;
  let nekoActivityDictionaryInstalled = false;
  let nekoActivityTextCache = null;
  let nekoCommandsRegistered = false;
  let nekoCommandRegistrationSource = "";
  let toastTimer = 0;
  let activeKaomojiGroup = "all";
  let lastPeerSignalAt = 0;
  let lastPeerRoom = "";
  let peerSignalTimer = 0;
  let lastPeerRosterCheckAt = 0;
  let escapePickExpiresAt = 0;
  let escapePickTimer = 0;
  let escapeGoddessMode = false;
  let escapeGoddessBoostGranted = false;
  let tailMoodCount = 0;
  let affectionReactionAt = 0;
  let replySuggestionTimer = 0;
  let activeReplySuggestions = [];
  let chatObserver = null;
  let observerRoot = null;
  let maintenanceTimer = 0;
  let patchTimer = 0;
  let decorateTimer = 0;
  let lastDecorateFullScanAt = 0;
  let kaomojiPickerDirty = true;
  let visibilityBound = false;
  let firstChatroomHelpShown = false;
  let firstChatroomHelpTimer = 0;
  let lastKnownScreen = "";
  let nekoFeatureMood = "default";
  let nekoFeatureMoodAt = 0;
  let nekoVoicePlaying = false;
  let nekoExpressionRestoreTimer = 0;
  let nekoVoiceLastTriggerAt = 0;
  let nekoVoiceLastTriggerKey = "";
  const intimacyCombo = { count: 0, lastAt: 0, sender: 0 };
  const relationshipHintTimes = new Map();
  const activePawDrops = new Set();
  const nekoFeatureCooldowns = new Map();
  const nekoEventSubscribers = new Map();
  const nekoEventHistory = [];
  const nekoVoiceQueue = [];
  const nekoPeers = new Map();
  const knownRoomMembers = new Set();
  const badgeHitboxes = new Map();
  const characterAnchors = new Map();
  const canvasSpriteCache = new Map();
  const atmosphereParticles = [];
  const sceneMemory = [];
  const habitProfile = loadHabitProfile();
  const nekoSystemState = loadNekoSystemState();

  console.log(`[BC 猫娘增强] v${VERSION} userscript injected:`, location.href);
  W.BCNekoEnhancer = {
    initialized: true,
    channel: "dev",
    config,
    t,
    uiLocale: () => resolveUiLocale(),
    setUiLocale,
    contentLocale: () => config.contentLocale,
    setContentLocale,
    actionLibrary: () => actionLibrary,
    composerLibrary: () => composerLibrary,
    kaomojiLibrary: () => kaomojiLibrary,
    version: VERSION,
    insertFace,
    insertKaomoji,
    toggleKaomojiPicker,
    toggle: toggleNekoMode,
    rain: pawRain,
    sendAction: sendQuickAction,
    spark: showSceneSparkSuggestions,
    sceneMemory: () => sceneMemory.slice(),
    sceneSparkPacks: () => NEKO_SCENE_SPARK_BLUEPRINTS.slice(),
    interactionFeatures: () => NEKO_INTERACTION_FEATURES.slice(),
    nekoSystems: summarizeNekoSystems,
    events: {
      emit: emitNekoEvent,
      history: () => nekoEventHistory.slice(),
      on: onNekoEvent,
    },
    voice: triggerNekoVoiceEffect,
    voiceQueue: () => nekoVoiceQueue.slice(),
    reloadActions: loadRemoteActionLibrary,
    openActionComposer,
    reloadComposer: loadRemoteComposerLibrary,
    reloadKaomoji: loadRemoteKaomojiLibrary,
    diagnostic,
    status: () => ({
      patched,
      sdk: !!bcModApi,
      enabled: config.enabled,
      screen: W.CurrentScreen,
      url: location.href,
      escapePickActive: isEscapePickActive(),
      escapeGoddessMode,
      commandRegistered: nekoCommandsRegistered,
      commandRegistrationSource: nekoCommandRegistrationSource,
    }),
  };

  function diagnostic() {
    cleanupNekoPeers();
    const activeActions = (actionLibrary.actions || []).filter((action) => action.enabled !== false);
    const activeKaomojiGroups = getVisibleKaomojiGroups();
    const activeKaomojiItems = getActiveKaomojiItems();
    let actionCache = false;
    let kaomojiCache = false;
    try {
      actionCache = !!localStorage.getItem(actionLibraryCacheKey());
      kaomojiCache = !!localStorage.getItem(KAOMOJI_LIBRARY_CACHE_KEY);
    } catch {
      // Storage may be unavailable in some browser modes.
    }
    return {
      mod: MOD_ID,
      version: VERSION,
      url: String(location.href),
      screen: W.CurrentScreen || "",
      player: W.Player?.MemberNumber || null,
      runtime: {
        sdkRegistered: !!bcModApi,
        chatHooks: patched,
        commandRegistered: nekoCommandsRegistered,
        commandRegistrationSource: nekoCommandRegistrationSource,
        statusBadgeHook: statusBadgePatched,
        roomEffectsHook: roomEffectsPatched,
        settingsRegistered,
      },
      config: {
        uiLocale: config.uiLocale,
        resolvedUiLocale: resolveUiLocale(),
        contentLocale: config.contentLocale,
        enabled: !!config.enabled,
        convertOutgoing: !!config.convertOutgoing,
        convertDisplayed: !!config.convertDisplayed,
        decorateChat: !!config.decorateChat,
        rainOnSend: !!config.rainOnSend,
        quickWheel: !!config.quickWheel,
        notifyIncoming: !!config.notifyIncoming,
        theme: config.theme,
        actionTargetMode: config.actionTargetMode,
        nyanChance: config.nyanChance,
      },
      libraries: {
        actions: {
          version: actionLibrary.version || "unknown",
          total: (actionLibrary.actions || []).length,
          enabled: activeActions.length,
          cached: actionCache,
          locale: config.contentLocale,
          url: actionLibraryUrl(),
        },
        kaomoji: {
          version: kaomojiLibrary.version || "unknown",
          groups: (kaomojiLibrary.groups || []).length,
          enabledGroups: activeKaomojiGroups.length,
          items: activeKaomojiItems.length,
          cached: kaomojiCache,
          locale: config.contentLocale,
          url: KAOMOJI_LIBRARY_URL,
        },
      },
      peers: {
        count: nekoPeers.size,
        members: Array.from(nekoPeers, ([memberNumber, peer]) => ({
          memberNumber,
          version: peer.version || "unknown",
          seenSecondsAgo: Math.round((Date.now() - peer.time) / 1000),
        })),
      },
      scene: {
        remembered: sceneMemory.length,
        featurePacks: NEKO_SCENE_SPARK_BLUEPRINTS.length,
        interactionFeatures: NEKO_INTERACTION_FEATURES.length,
        mood: nekoFeatureMood,
        latest: sceneMemory.slice(-3),
      },
      generatedAt: new Date().toISOString(),
    };
  }

  function loadConfig() {
    try {
      return normalizeConfig({ ...defaults, ...JSON.parse(localStorage.getItem(STORE_KEY) || "{}") });
    } catch {
      return normalizeConfig({ ...defaults });
    }
  }

  function normalizeConfig(next) {
    const normalizedUiLocale = normalizeLocale(next.uiLocale);
    next.uiLocale = String(next.uiLocale || "").toLowerCase() === "auto"
      ? "auto"
      : SUPPORTED_UI_LOCALES.includes(normalizedUiLocale)
        ? normalizedUiLocale
        : defaults.uiLocale;
    const normalizedContentLocale = normalizeLocale(next.contentLocale);
    next.contentLocale = SUPPORTED_CONTENT_LOCALES.includes(normalizedContentLocale)
      ? normalizedContentLocale
      : normalizeLocale(defaults.contentLocale) || "zh-CN";
    next.nyanChance = clamp(Number(next.nyanChance ?? defaults.nyanChance), 0, 1);
    if (!Object.values(ACTION_TARGET_MODE).includes(next.actionTargetMode)) {
      next.actionTargetMode = ACTION_TARGET_MODE.AUTO;
    }
    if (!THEME_PRESETS[next.theme]) {
      next.theme = defaults.theme;
    }
    next.menuCollapsed = next.menuCollapsed !== false;
    next.wheelCollapsed = next.wheelCollapsed !== false;
    next.replySuggestionsEnabled = next.replySuggestionsEnabled === true;
    next.sceneSparkEnabled = next.sceneSparkEnabled === true;
    next.imageUploadEnabled = next.imageUploadEnabled === true;
    next.imagePasteEnabled = next.imagePasteEnabled !== false;
    if (!IMAGE_UPLOAD_HOST_IDS.includes(next.imageUploadHost)) next.imageUploadHost = defaults.imageUploadHost;
    next.imageUploadPrivacyAcknowledged = next.imageUploadPrivacyAcknowledged === true;
    next.wheelX = next.wheelX != null && next.wheelX !== "" && Number.isFinite(Number(next.wheelX)) ? Number(next.wheelX) : null;
    next.wheelY = next.wheelY != null && next.wheelY !== "" && Number.isFinite(Number(next.wheelY)) ? Number(next.wheelY) : null;
    const fallbackPack = contentFallback(next.contentLocale);
    const fallbackActions = fallbackPack.actions.map((action) => ({
      label: action.label,
      text: action.target,
      selfText: action.self,
    }));
    next.actions = (Array.isArray(next.actions) && next.actions.length ? next.actions : fallbackActions)
      .map((action, index) => ({
        label: String(action.label || fallbackActions[index]?.label || fallbackPack.actionLabelFallback).slice(0, 12),
        text: String(action.text || fallbackActions[index]?.text || fallbackPack.actionTargetFallback),
        selfText: String(action.selfText || fallbackActions[index]?.selfText || fallbackPack.actionSelfFallback),
      }))
      .slice(0, 6);
    return next;
  }

  function saveConfig() {
    normalizeConfig(config);
    localStorage.setItem(STORE_KEY, JSON.stringify(config));
  }

  function normalizeLocale(value) {
    const locale = String(value || "").trim().toLowerCase().replace(/_/g, "-");
    if (!locale) return "";
    if (locale === "cn" || locale === "chinese" || locale.startsWith("zh")) return "zh-CN";
    if (locale === "english" || locale.startsWith("en")) return "en";
    return "";
  }

  function resolveUiLocale() {
    if (config.uiLocale !== "auto") return normalizeLocale(config.uiLocale) || "en";
    const candidates = [
      W.TranslationLanguage,
      W.Player?.Language,
      W.Player?.OnlineSettings?.Language,
      ...(globalThis.navigator?.languages || []),
      globalThis.navigator?.language,
    ];
    for (const candidate of candidates) {
      const locale = normalizeLocale(candidate);
      if (SUPPORTED_UI_LOCALES.includes(locale)) return locale;
    }
    return "en";
  }

  function translateValue(key) {
    const locale = resolveUiLocale();
    return UI_MESSAGES[locale]?.[key] ?? UI_MESSAGES.en?.[key] ?? UI_MESSAGES["zh-CN"]?.[key] ?? key;
  }

  function formatTemplate(template, params = {}) {
    return String(template).replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g, (match, name) => (
      Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match
    ));
  }

  function t(key, params = {}) {
    const value = translateValue(key);
    return formatTemplate(Array.isArray(value) ? value[0] : value, params);
  }

  function tLines(key, params = {}) {
    const value = translateValue(key);
    const lines = Array.isArray(value) ? value : [value];
    return lines.map((line) => formatTemplate(line, params));
  }

  function setUiLocale(locale) {
    const value = String(locale || "").toLowerCase() === "auto" ? "auto" : normalizeLocale(locale);
    if (value !== "auto" && !SUPPORTED_UI_LOCALES.includes(value)) return false;
    const pickerOpen = isKaomojiPickerOpen();
    config.uiLocale = value;
    saveConfig();
    syncBodyState();
    markKaomojiPickerDirty();
    syncKaomojiPickerState(pickerOpen);
    if (shouldRenderWheel()) renderWheel();
    if (activeComposerSession) renderActionComposer();
    if (nekoActivityDictionaryInstalled || nekoActivityInitializationAttempted) injectNekoActivityDictionary();
    return true;
  }

  function contentFallback(locale = config.contentLocale) {
    return CONTENT_FALLBACKS[normalizeLocale(locale)] || CONTENT_FALLBACKS["zh-CN"];
  }

  function contentLabels(locale = config.contentLocale) {
    return CONTENT_LABELS[normalizeLocale(locale)] || CONTENT_LABELS["zh-CN"];
  }

  function contentProcessor(locale = config.contentLocale) {
    return CONTENT_PROCESSORS[normalizeLocale(locale)] || CONTENT_PROCESSORS["zh-CN"];
  }

  function experimentalContent(locale = config.contentLocale) {
    return EXPERIMENTAL_CONTENT[normalizeLocale(locale)] || EXPERIMENTAL_CONTENT["zh-CN"];
  }

  function humanizeExperimentalId(id) {
    return String(id || "feature")
      .split("-")
      .slice(1)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ") || "Neko Feature";
  }

  function localizedScenePack(pack) {
    if (config.contentLocale !== "en") return pack;
    const group = String(pack?.id || "").split("-")[0];
    const templates = experimentalContent().sceneTemplates[group]
      || experimentalContent().sceneTemplates.default;
    return {
      ...pack,
      label: humanizeExperimentalId(pack?.id),
      lines: templates,
    };
  }

  function localizedNekoFeature(feature) {
    if (config.contentLocale !== "en") return feature;
    const label = humanizeExperimentalId(feature?.id);
    return {
      ...feature,
      label,
      description: formatTemplate(experimentalContent().featureDescription, { label }),
    };
  }

  function experimentalReplySuggestionLibrary() {
    const source = experimentalContent().replySuggestions;
    if (source !== replySuggestionLibrarySource) {
      replySuggestionLibrarySource = source;
      replySuggestionLibraryCache = (source || []).map((entry) => ({
        ...entry,
        pattern: new RegExp((entry.patterns || []).map(escapeScenePattern).join("|"), "i"),
      }));
    }
    return replySuggestionLibraryCache;
  }

  function actionLibraryUrl(locale = config.contentLocale) {
    return ACTION_LIBRARY_URLS[normalizeLocale(locale)] || ACTION_LIBRARY_URLS["zh-CN"];
  }

  function actionLibraryCacheKey(locale = config.contentLocale) {
    return `${ACTION_LIBRARY_CACHE_PREFIX}.${normalizeLocale(locale) || "zh-CN"}`;
  }

  function composerLibraryUrl(locale = config.contentLocale) {
    return COMPOSER_LIBRARY_URLS[normalizeLocale(locale)] || COMPOSER_LIBRARY_URLS["zh-CN"];
  }

  function composerLibraryCacheKey(locale = config.contentLocale) {
    return `${COMPOSER_LIBRARY_CACHE_PREFIX}.${normalizeLocale(locale) || "zh-CN"}`;
  }

  function createDefaultActionLibrary(locale) {
    const fallback = contentFallback(locale);
    return {
      version: "builtin",
      locale: normalizeLocale(locale) || "zh-CN",
      actions: fallback.actions.map((action) => ({
        id: action.id,
        label: action.label,
        enabled: true,
        self: [action.self],
        target: [action.target],
      })),
    };
  }

  function createDefaultKaomojiLibrary(locale) {
    return {
      version: "builtin",
      groups: [{
        id: "cat",
        label: contentFallback(locale).kaomojiGroupLabel,
        enabled: true,
        items: DEFAULT_KAOMOJI,
      }],
    };
  }

  async function setContentLocale(locale) {
    const value = normalizeLocale(locale);
    if (!SUPPORTED_CONTENT_LOCALES.includes(value)) return false;
    if (config.contentLocale === value) return true;
    config.contentLocale = value;
    saveConfig();
    DEFAULT_ACTION_LIBRARY = createDefaultActionLibrary(value);
    DEFAULT_KAOMOJI_LIBRARY = createDefaultKaomojiLibrary(value);
    actionLibrary = loadCachedActionLibrary() || normalizeActionLibrary(DEFAULT_ACTION_LIBRARY);
    composerLibrary = loadCachedComposerLibrary();
    kaomojiLibrary = loadCachedKaomojiLibrary() || normalizeKaomojiLibrary(DEFAULT_KAOMOJI_LIBRARY);
    invalidateKaomojiCache();
    Object.assign(habitProfile, normalizeHabitProfile(habitProfile));
    hideActionComposer();
    markKaomojiPickerDirty();
    renderReplySuggestions();
    updateTailMoodUi();
    lastWheelSignature = "";
    if (shouldRenderWheel()) renderWheel();
    await Promise.all([loadRemoteActionLibrary(), loadRemoteComposerLibrary(), loadRemoteKaomojiLibrary()]);
    return true;
  }

  function currentTheme() {
    return THEME_PRESETS[config.theme] || THEME_PRESETS.sakura;
  }

  function hexToRgb(hex) {
    const value = String(hex || "").replace("#", "").trim();
    if (!/^[0-9a-f]{6}$/i.test(value)) return { r: 255, g: 255, b: 255 };
    return {
      r: parseInt(value.slice(0, 2), 16),
      g: parseInt(value.slice(2, 4), 16),
      b: parseInt(value.slice(4, 6), 16),
    };
  }

  function withAlpha(hex, alpha) {
    const rgb = hexToRgb(hex);
    return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${clamp(Number(alpha), 0, 1)})`;
  }

  function lighten(hex, amount) {
    const rgb = hexToRgb(hex);
    const ratio = clamp(Number(amount), 0, 1);
    const mix = (channel) => Math.round(channel + (255 - channel) * ratio);
    return `rgb(${mix(rgb.r)}, ${mix(rgb.g)}, ${mix(rgb.b)})`;
  }

  function applyTheme() {
    if (!document.body) return;
    if (lastAppliedTheme === config.theme && document.body.dataset.bcnTheme === config.theme) return;
    const theme = currentTheme();
    lastAppliedTheme = config.theme;
    document.body.dataset.bcnTheme = config.theme;
    document.body.style.setProperty("--bcn-soft", theme.soft);
    document.body.style.setProperty("--bcn-panel", theme.panel);
    document.body.style.setProperty("--bcn-accent", theme.accent);
    document.body.style.setProperty("--bcn-border", theme.border);
    document.body.style.setProperty("--bcn-text", theme.text);
    document.body.style.setProperty("--bcn-muted", theme.muted);
    document.body.style.setProperty("--bcn-icon", theme.icon);
    document.body.style.setProperty("--bcn-glow", theme.glow);
  }

  function normalizeActionLibrary(source) {
    const actions = Array.isArray(source?.actions) ? source.actions : [];
    const normalized = actions
      .map((action, index) => {
        const self = Array.isArray(action.self) ? action.self.map(cleanActionLine).filter(Boolean) : [];
        const target = Array.isArray(action.target) ? action.target.map(cleanActionLine).filter(Boolean) : [];
        const variants = normalizeActionVariantMap(action.variants);
        if (!self.length && !target.length) return null;
        return {
          id: String(action.id || `action-${index}`).trim() || `action-${index}`,
          label: String(action.label || action.id || contentFallback().actionLabelFallback).trim().slice(0, 12),
          enabled: action.enabled !== false,
          composer: action.composer === true || (action.composer && typeof action.composer === "object")
            ? action.composer
            : undefined,
          self,
          target,
          requirements: normalizeActionRequirements(action.requirements),
          variants,
        };
      })
      .filter(Boolean);
    return {
      version: String(source?.version || "unknown"),
      updatedAt: source?.updatedAt || "",
      locale: normalizeLocale(source?.locale) || config.contentLocale,
      actions: normalized.length ? normalized : DEFAULT_ACTION_LIBRARY.actions,
    };
  }

  function cleanActionLine(line) {
    return String(line || "").replace(/\{user\}\s*/g, "").trim();
  }

  function normalizeActionVariantMap(variants) {
    if (!variants || typeof variants !== "object") return undefined;
    const result = {};
    for (const [key, value] of Object.entries(variants)) {
      const self = Array.isArray(value?.self) ? value.self.map(cleanActionLine).filter(Boolean) : [];
      const target = Array.isArray(value?.target) ? value.target.map(cleanActionLine).filter(Boolean) : [];
      if (!self.length && !target.length) continue;
      result[key] = { self, target };
    }
    return Object.keys(result).length ? result : undefined;
  }

  function normalizeActionRequirements(requirements) {
    if (!requirements || typeof requirements !== "object") return undefined;
    return {
      needHands: requirements.needHands === true,
      needMouth: requirements.needMouth === true,
      needReach: requirements.needReach === true,
      needMobility: requirements.needMobility === true,
      maxGagLevel: Number.isFinite(Number(requirements.maxGagLevel))
        ? clamp(Number(requirements.maxGagLevel), 0, 3)
        : undefined,
    };
  }

  function loadCachedActionLibrary() {
    try {
      const current = localStorage.getItem(actionLibraryCacheKey());
      if (current) return normalizeActionLibrary(JSON.parse(current));
      const legacy = localStorage.getItem(ACTION_LIBRARY_LEGACY_CACHE_KEY);
      if (!legacy) return null;
      const parsed = JSON.parse(legacy);
      const rawText = JSON.stringify(parsed.actions || parsed);
      const guessedLocale = /[\u3400-\u9fff]/u.test(rawText) ? "zh-CN" : "en";
      return guessedLocale === config.contentLocale ? normalizeActionLibrary(parsed) : null;
    } catch {
      return null;
    }
  }

  function cacheActionLibrary(library) {
    try {
      localStorage.setItem(actionLibraryCacheKey(), JSON.stringify({ ...library, locale: config.contentLocale }));
    } catch {
      // Ignore storage failures; the builtin action library still works.
    }
  }

  function loadRemoteActionLibrary() {
    const requestedLocale = config.contentLocale;
    return requestText(actionLibraryUrl(requestedLocale))
      .then((text) => {
        if (requestedLocale !== config.contentLocale) return actionLibrary;
        const library = normalizeActionLibrary({ ...JSON.parse(text), locale: requestedLocale });
        actionLibrary = library;
        cacheActionLibrary(library);
        renderWheel();
        console.log(`[BC 猫娘增强] 动作库已加载: ${library.version}, ${library.actions.length} 个主题`);
        return library;
      })
      .catch((error) => {
        console.warn("[BC 猫娘增强] 远程动作库加载失败，使用缓存/内置库:", error);
        return actionLibrary;
      });
  }

  function normalizeKaomojiLibrary(source) {
    const groups = Array.isArray(source?.groups) ? source.groups : [];
    const normalized = groups
      .map((group, index) => {
        const items = Array.isArray(group.items)
          ? group.items.map((item) => String(item || "").trim()).filter(Boolean)
          : [];
        if (!items.length) return null;
        return {
          id: String(group.id || `group-${index}`).trim() || `group-${index}`,
          label: String(contentLabels()[group.id] || group.label || group.id || contentFallback().kaomojiLabelFallback).trim().slice(0, 20),
          enabled: group.enabled !== false,
          items,
        };
      })
      .filter(Boolean);
    return {
      version: String(source?.version || "unknown"),
      updatedAt: source?.updatedAt || "",
      groups: normalized.length ? normalized : DEFAULT_KAOMOJI_LIBRARY.groups,
    };
  }

  function invalidateKaomojiCache() {
    activeKaomojiCache = null;
    visibleKaomojiGroupsCache = null;
    knownKaomojiPattern = null;
  }

  function getActiveKaomojiItems() {
    if (activeKaomojiCache) return activeKaomojiCache;
    const items = kaomojiLibrary.groups
      .filter((group) => group.enabled !== false)
      .flatMap((group) => group.items)
      .filter(Boolean);
    activeKaomojiCache = items.length ? items : DEFAULT_KAOMOJI;
    return activeKaomojiCache;
  }

  function getVisibleKaomojiGroups() {
    if (!visibleKaomojiGroupsCache) {
      visibleKaomojiGroupsCache = kaomojiLibrary.groups.filter((group) => group.enabled !== false && group.items.length);
    }
    return visibleKaomojiGroupsCache;
  }

  function loadKaomojiUsage() {
    try {
      const raw = localStorage.getItem(KAOMOJI_USAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
      return Object.fromEntries(
        Object.entries(parsed)
          .map(([face, count]) => [String(face), Math.max(0, Number(count) || 0)])
          .filter(([face, count]) => face && count > 0)
      );
    } catch {
      return {};
    }
  }

  function flushKaomojiUsage() {
    clearTimeout(kaomojiUsageSaveTimer);
    kaomojiUsageSaveTimer = 0;
    try {
      localStorage.setItem(KAOMOJI_USAGE_KEY, JSON.stringify(kaomojiUsage));
    } catch {
      // Ignore storage failures; kaomoji insertion still works without ranking.
    }
  }

  function saveKaomojiUsage() {
    if (kaomojiUsageSaveTimer) return;
    kaomojiUsageSaveTimer = setTimeout(flushKaomojiUsage, 300);
  }

  function getKaomojiUsage(face) {
    return Math.max(0, Number(kaomojiUsage[String(face)] || 0));
  }

  function sortKaomojiByUsage(items) {
    return items
      .map((face, index) => ({ face, index, count: getKaomojiUsage(face) }))
      .sort((a, b) => b.count - a.count || a.index - b.index)
      .map((item) => item.face);
  }

  function getKaomojiItemsForGroup(groupId) {
    if (groupId === "all") return sortKaomojiByUsage(getActiveKaomojiItems());
    const group = getVisibleKaomojiGroups().find((item) => item.id === groupId);
    return sortKaomojiByUsage(group?.items?.length ? group.items : getActiveKaomojiItems());
  }

  function createHabitProfile() {
    const tails = experimentalContent().habit.tails;
    const styles = ["gentle", "playful", "cozy"];
    const groups = getVisibleKaomojiGroups();
    return normalizeHabitProfile({
      tail: tails[Math.floor(Math.random() * tails.length)],
      kaomojiBias: groups[Math.floor(Math.random() * Math.max(groups.length, 1))]?.id || "all",
      actionStyle: styles[Math.floor(Math.random() * styles.length)],
    });
  }

  function normalizeHabitProfile(source = {}) {
    const tails = experimentalContent().habit.tails;
    const styles = ["gentle", "playful", "cozy"];
    const validGroups = new Set(["all", ...getVisibleKaomojiGroups().map((group) => group.id)]);
    return {
      tail: tails.includes(source?.tail) ? source.tail : tails[0],
      kaomojiBias: validGroups.has(source?.kaomojiBias) ? source.kaomojiBias : "all",
      actionStyle: styles.includes(source?.actionStyle) ? source.actionStyle : "gentle",
    };
  }

  function loadHabitProfile() {
    try {
      const raw = localStorage.getItem(HABIT_STORE_KEY);
      return raw ? normalizeHabitProfile(JSON.parse(raw)) : createHabitProfile();
    } catch {
      return createHabitProfile();
    }
  }

  function flushHabitProfile() {
    clearTimeout(habitSaveTimer);
    habitSaveTimer = 0;
    try {
      localStorage.setItem(HABIT_STORE_KEY, JSON.stringify(normalizeHabitProfile(habitProfile)));
    } catch {
      // Ignore storage failure; this is only local flavor state.
    }
  }

  function saveHabitProfile() {
    if (habitSaveTimer) return;
    habitSaveTimer = setTimeout(flushHabitProfile, 400);
  }

  function flushPendingStorageWrites() {
    if (habitSaveTimer) flushHabitProfile();
    if (kaomojiUsageSaveTimer) flushKaomojiUsage();
    if (nekoSystemSaveTimer) flushNekoSystemState();
  }

  function createNekoSystemState() {
    return {
      sensitivity: Object.fromEntries(NEKO_SENSITIVE_ZONES.map((zone) => [zone, 0])),
      relations: {},
      mood: { value: "default", until: 0, source: "" },
      counters: { events: 0, voice: 0, reactions: 0 },
    };
  }

  function normalizeNekoSystemState(source = {}) {
    const base = createNekoSystemState();
    const sensitivity = { ...base.sensitivity };
    for (const zone of NEKO_SENSITIVE_ZONES) {
      sensitivity[zone] = clamp(Number(source?.sensitivity?.[zone] || 0), 0, 10);
    }
    const relations = {};
    for (const [key, value] of Object.entries(source?.relations || {})) {
      const memberNumber = Number(key);
      if (!Number.isFinite(memberNumber) || memberNumber <= 0) continue;
      relations[String(memberNumber)] = {
        warmth: clamp(Number(value?.warmth || 0), -20, 100),
        trust: clamp(Number(value?.trust || 0), -20, 100),
        familiar: clamp(Number(value?.familiar || 0), 0, 100),
        touches: Math.max(0, Number(value?.touches || 0)),
        reactions: Math.max(0, Number(value?.reactions || 0)),
        lastAt: Math.max(0, Number(value?.lastAt || 0)),
      };
    }
    return {
      sensitivity,
      relations,
      mood: {
        value: String(source?.mood?.value || "default"),
        until: Math.max(0, Number(source?.mood?.until || 0)),
        source: String(source?.mood?.source || ""),
      },
      counters: {
        events: Math.max(0, Number(source?.counters?.events || 0)),
        voice: Math.max(0, Number(source?.counters?.voice || 0)),
        reactions: Math.max(0, Number(source?.counters?.reactions || 0)),
      },
    };
  }

  function loadNekoSystemState() {
    try {
      const raw = localStorage.getItem(NEKO_SYSTEM_STORE_KEY);
      return raw ? normalizeNekoSystemState(JSON.parse(raw)) : createNekoSystemState();
    } catch {
      return createNekoSystemState();
    }
  }
  function recordKaomojiUsage(face) {
    const key = String(face || "").trim();
    if (!key) return;
    kaomojiUsage[key] = getKaomojiUsage(key) + 1;
    saveKaomojiUsage();
    kaomojiPickerDirty = true;
  }

  function normalizeComposerTextList(value) {
    if (!Array.isArray(value)) return [];
    return value
      .map((item, index) => {
        if (typeof item === "string") return { id: `line-${index}`, text: item, weight: 1 };
        if (!item || typeof item !== "object") return null;
        const text = String(item.text || "");
        return {
          id: String(item.id || `line-${index}`),
          text,
          weight: Math.max(0.01, Number(item.weight) || 1),
          compatibleActions: Array.isArray(item.compatibleActions) ? item.compatibleActions.map(String) : undefined,
        };
      })
      .filter(Boolean);
  }

  function normalizeComposerModeLines(value) {
    return {
      target: normalizeComposerTextList(value?.target),
      self: normalizeComposerTextList(value?.self),
      none: normalizeComposerTextList(value?.none),
    };
  }

  function normalizeComposerLibrary(source) {
    if (!source || typeof source !== "object") return null;
    const moods = (Array.isArray(source.moods) ? source.moods : []).map((item) => ({
      id: String(item?.id || ""),
      label: String(item?.label || item?.id || ""),
      compatibleActions: Array.isArray(item?.compatibleActions) ? item.compatibleActions.map(String) : [],
      leads: normalizeComposerTextList(item?.leads),
    })).filter((item) => item.id && item.label && item.leads.length);
    const styles = (Array.isArray(source.styles) ? source.styles : []).map((item) => ({
      id: String(item?.id || ""),
      label: String(item?.label || item?.id || ""),
    })).filter((item) => item.id && item.label);
    const extras = (Array.isArray(source.extras) ? source.extras : []).map((item) => ({
      id: String(item?.id || ""),
      label: String(item?.label || item?.id || ""),
      kind: item?.kind === "kaomoji" || item?.kind === "none" ? item.kind : "text",
      compatibleActions: Array.isArray(item?.compatibleActions) ? item.compatibleActions.map(String) : [],
      requirements: normalizeActionRequirements(item?.requirements),
      trails: normalizeComposerTextList(item?.trails),
    })).filter((item) => item.id && item.label && item.trails.length);
    const actions = {};
    for (const [actionId, definition] of Object.entries(source.actions || {})) {
      const stylesById = {};
      for (const [styleId, lines] of Object.entries(definition?.styles || {})) {
        const normalized = normalizeComposerModeLines(lines);
        if (normalized.target.length || normalized.self.length || normalized.none.length) stylesById[styleId] = normalized;
      }
      if (!Object.keys(stylesById).length) continue;
      actions[actionId] = {
        styles: stylesById,
        incompatiblePairs: (Array.isArray(definition?.incompatiblePairs) ? definition.incompatiblePairs : [])
          .map((pair) => ({ mood: String(pair?.mood || ""), style: String(pair?.style || "") }))
          .filter((pair) => pair.mood && pair.style),
      };
    }
    if (!moods.length || !styles.length || !extras.length || !Object.keys(actions).length) return null;
    return {
      version: String(source.version || "unknown"),
      locale: normalizeLocale(source.locale) || config.contentLocale,
      moods,
      styles,
      extras,
      templates: normalizeComposerModeLines(source.templates),
      endings: normalizeComposerModeLines(source.endings),
      actions,
    };
  }

  function loadCachedComposerLibrary() {
    try {
      const cached = localStorage.getItem(composerLibraryCacheKey());
      return cached ? normalizeComposerLibrary(JSON.parse(cached)) : null;
    } catch {
      return null;
    }
  }

  function cacheComposerLibrary(library) {
    try {
      localStorage.setItem(composerLibraryCacheKey(), JSON.stringify({ ...library, locale: config.contentLocale }));
    } catch {
      // The composer remains available for this page even when storage is unavailable.
    }
  }

  function loadRemoteComposerLibrary() {
    const requestedLocale = config.contentLocale;
    return requestText(composerLibraryUrl(requestedLocale))
      .then((text) => {
        if (requestedLocale !== config.contentLocale) return composerLibrary;
        const library = normalizeComposerLibrary({ ...JSON.parse(text), locale: requestedLocale });
        if (!library) throw new Error("invalid composer library");
        composerLibrary = library;
        cacheComposerLibrary(library);
        if (activeComposerSession) openActionComposer(activeComposerSession.action);
        console.log(`[BC 猫娘增强] 动作编排器内容已加载: ${library.version}`);
        return library;
      })
      .catch((error) => {
        console.warn("[BC 猫娘增强] 动作编排器内容加载失败，使用缓存:", error);
        return composerLibrary;
      });
  }

  function flushNekoSystemState() {
    clearTimeout(nekoSystemSaveTimer);
    nekoSystemSaveTimer = 0;
    try {
      localStorage.setItem(NEKO_SYSTEM_STORE_KEY, JSON.stringify(normalizeNekoSystemState(nekoSystemState)));
    } catch {
      // Local memory is best-effort only.
    }
  }

  function saveNekoSystemState() {
    if (nekoSystemSaveTimer) return;
    nekoSystemSaveTimer = setTimeout(flushNekoSystemState, 350);
  }

  function onNekoEvent(type, handler) {
    if (typeof handler !== "function") return () => {};
    const key = String(type || "*");
    if (!nekoEventSubscribers.has(key)) nekoEventSubscribers.set(key, new Set());
    const bucket = nekoEventSubscribers.get(key);
    bucket.add(handler);
    return () => bucket.delete(handler);
  }

  function emitNekoEvent(type, payload = {}) {
    const event = { type: String(type || "event"), payload, time: Date.now() };
    nekoEventHistory.push(event);
    if (nekoEventHistory.length > NEKO_EVENT_HISTORY_LIMIT) {
      nekoEventHistory.splice(0, nekoEventHistory.length - NEKO_EVENT_HISTORY_LIMIT);
    }
    nekoSystemState.counters.events += 1;
    for (const key of [event.type, "*"]) {
      const bucket = nekoEventSubscribers.get(key);
      if (!bucket) continue;
      for (const handler of Array.from(bucket)) {
        try {
          handler(event);
        } catch (error) {
          console.warn("[BC Neko Enhancer] event handler failed", error);
        }
      }
    }
    return event;
  }

  function detectNekoSensitiveZone(feature, text = "") {
    const value = `${feature?.id || ""} ${feature?.label || ""} ${feature?.description || ""} ${text || ""}`.toLowerCase();
    if (/ear|耳/.test(value)) return "ear";
    if (/tail|尾/.test(value)) return "tail";
    if (/nape|neck|后颈|脖子|颈/.test(value)) return "nape";
    if (/chin|下巴/.test(value)) return "chin";
    if (/belly|肚子|腹/.test(value)) return "belly";
    return "general";
  }

  function touchNekoSensitivity(zone, amount = 1) {
    const key = NEKO_SENSITIVE_ZONES.includes(zone) ? zone : "general";
    const next = clamp(Number(nekoSystemState.sensitivity[key] || 0) + Number(amount || 1), 0, 10);
    nekoSystemState.sensitivity[key] = next;
    emitNekoEvent("sensitivity", { zone: key, value: next });
    saveNekoSystemState();
    return next;
  }

  function getNekoRelationProfile(memberNumber) {
    const member = Number(memberNumber);
    if (!Number.isFinite(member) || member <= 0) return null;
    const key = String(member);
    if (!nekoSystemState.relations[key]) {
      nekoSystemState.relations[key] = { warmth: 0, trust: 0, familiar: 0, touches: 0, reactions: 0, lastAt: 0 };
    }
    return nekoSystemState.relations[key];
  }

  function warmNekoRelationship(memberNumber, options = {}) {
    const member = Number(memberNumber);
    if (!member || isOwnSender(member)) return null;
    const profile = getNekoRelationProfile(member);
    if (!profile) return null;
    const relation = getRelationshipStatus(member);
    const relationBoost = relation === "dual" ? 3 : relation === "owner" || relation === "lover" ? 2 : 0;
    const touch = options.touch ? 1 : 0;
    profile.warmth = clamp(profile.warmth + 1 + relationBoost + touch, -20, 100);
    profile.trust = clamp(profile.trust + (options.gentle ? 2 : 1) + relationBoost, -20, 100);
    profile.familiar = clamp(profile.familiar + 2, 0, 100);
    profile.reactions += 1;
    profile.touches += touch;
    profile.lastAt = Date.now();
    emitNekoEvent("relationship", { memberNumber: member, relation, profile: { ...profile } });
    saveNekoSystemState();
    return profile;
  }

  function nekoRelationTier(profile) {
    const warmth = Number(profile?.warmth || 0);
    if (warmth >= 80) return "bonded";
    if (warmth >= 55) return "trusted";
    if (warmth >= 30) return "warm";
    if (warmth >= 12) return "familiar";
    return "new";
  }

  function setNekoPersistentMood(mood, duration = NEKO_STATE_DURATION, source = "system") {
    if (!mood) return;
    nekoFeatureMood = mood;
    nekoFeatureMoodAt = Date.now();
    nekoSystemState.mood = {
      value: mood,
      until: Date.now() + Math.max(15000, Number(duration || NEKO_STATE_DURATION)),
      source,
    };
    emitNekoEvent("mood", { mood, source, until: nekoSystemState.mood.until });
    saveNekoSystemState();
  }

  function voiceStrengthForContext({ zone = "general", memberNumber = 0, mood = "default", requested = 0 } = {}) {
    const sensitivity = Number(nekoSystemState.sensitivity[zone] || 0);
    const relation = memberNumber && !isOwnSender(memberNumber) ? getNekoRelationProfile(memberNumber) : null;
    const warmth = Number(relation?.warmth || 0);
    let strength = Number(requested || 0) || 1;
    if (sensitivity >= 7) strength += 2;
    else if (sensitivity >= 3) strength += 1;
    if (warmth >= 55) strength += 1;
    if (["shy", "alert", "angry", "nervous", "embarrassed"].includes(mood)) strength += 1;
    return Math.max(1, Math.min(3, strength));
  }

  function voiceSoundForStrength(base, strength, mood = "default") {
    const value = String(base || "").replace(/\*/g, "").trim();
    if (strength <= 1) return value || "mew";
    if (mood === "angry" || mood === "alert" || mood === "nervous") return strength >= 3 ? "hiss!" : "nyah";
    if (mood === "happy" || mood === "calm") return strength >= 3 ? "purrr" : "purr";
    if (mood === "sleepy") return strength >= 3 ? "mrrr" : "murr";
    return strength >= 3 ? "nyaaa" : (value || "nyaa");
  }

  function simulateNekoTargetReaction(feature, memberNumber, strength = 1) {
    const member = Number(memberNumber);
    if (!member || isOwnSender(member)) return;
    const profile = warmNekoRelationship(member, { touch: feature?.scope === "target" || feature?.scope === "both", gentle: feature?.particle !== "sparkle" });
    const tier = nekoRelationTier(profile);
    const combo = tier === "bonded" ? 4 : tier === "trusted" ? 3 : Math.max(1, strength);
    spawnAtmosphereForMember(member, nekoFeatureParticleText(feature), getRelationshipStatus(member), combo);
    emitNekoEvent("target-reaction", { memberNumber: member, feature: feature?.id, tier, strength });
  }

  function summarizeNekoSystems() {
    const relations = Object.entries(nekoSystemState.relations)
      .sort((a, b) => Number(b[1]?.lastAt || 0) - Number(a[1]?.lastAt || 0))
      .slice(0, 8)
      .map(([memberNumber, profile]) => ({ memberNumber: Number(memberNumber), tier: nekoRelationTier(profile), ...profile }));
    return {
      sensitivity: { ...nekoSystemState.sensitivity },
      mood: { current: currentNekoFeatureMood(), ...nekoSystemState.mood },
      relations,
      counters: { ...nekoSystemState.counters },
      recentEvents: nekoEventHistory.slice(-10),
    };
  }

  function habitStyleLabel() {
    return experimentalContent().habit.styles[habitProfile.actionStyle]
      || experimentalContent().habit.styles.gentle;
  }

  function preferredKaomojiItems() {
    const preferred = getKaomojiItemsForGroup(habitProfile.kaomojiBias);
    return preferred.length ? preferred : getActiveKaomojiItems();
  }

  function pickRandomKaomoji() {
    const items = Math.random() < 0.68 ? preferredKaomojiItems() : getActiveKaomojiItems();
    return items[Math.floor(Math.random() * items.length)] || DEFAULT_KAOMOJI[0];
  }
  function resetKaomojiUsage() {
    kaomojiUsage = {};
    try {
      localStorage.removeItem(KAOMOJI_USAGE_KEY);
    } catch {
      // Ignore storage failures; the in-memory ranking has already been reset.
    }
    markKaomojiPickerDirty();
    showToast(t("toast.kaomojiUsageReset"));
  }

  function hasKnownKaomoji(text) {
    if (!text) return false;
    if (!knownKaomojiPattern) {
      const escaped = getActiveKaomojiItems()
        .filter(Boolean)
        .sort((a, b) => b.length - a.length)
        .map(escapeScenePattern);
      knownKaomojiPattern = escaped.length ? new RegExp(escaped.join("|")) : null;
    }
    return knownKaomojiPattern ? knownKaomojiPattern.test(text) : false;
  }

  function loadCachedKaomojiLibrary() {
    try {
      const raw = localStorage.getItem(KAOMOJI_LIBRARY_CACHE_KEY)
        || localStorage.getItem(KAOMOJI_LIBRARY_LEGACY_CACHE_KEY);
      return raw ? normalizeKaomojiLibrary(JSON.parse(raw)) : null;
    } catch {
      return null;
    }
  }

  function cacheKaomojiLibrary(library) {
    try {
      localStorage.setItem(KAOMOJI_LIBRARY_CACHE_KEY, JSON.stringify(library));
    } catch {
      // Ignore storage failures; the builtin kaomoji library still works.
    }
  }

  function loadRemoteKaomojiLibrary() {
    const requestedLocale = config.contentLocale;
    return requestText(KAOMOJI_LIBRARY_URL)
      .then((text) => {
        if (requestedLocale !== config.contentLocale) return kaomojiLibrary;
        const library = normalizeKaomojiLibrary(JSON.parse(text));
        kaomojiLibrary = library;
        invalidateKaomojiCache();
        cacheKaomojiLibrary(library);
        markKaomojiPickerDirty();
        console.log(`[BC 猫娘增强] 颜文字库已加载: ${library.version}, ${getActiveKaomojiItems().length} 个颜文字`);
        return library;
      })
      .catch((error) => {
        console.warn("[BC 猫娘增强] 远程颜文字库加载失败，使用缓存/内置库:", error);
        return kaomojiLibrary;
      });
  }

  function requestText(url) {
    if (typeof GM_xmlhttpRequest === "function") {
      return new Promise((resolve, reject) => {
        GM_xmlhttpRequest({
          method: "GET",
          url,
          timeout: 10000,
          onload: (response) => {
            if (response.status >= 200 && response.status < 300) resolve(response.responseText);
            else reject(new Error(`HTTP ${response.status}`));
          },
          onerror: () => reject(new Error("network error")),
          ontimeout: () => reject(new Error("timeout")),
        });
      });
    }
    return fetch(url, { cache: "no-cache" }).then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.text();
    });
  }

  function loadModSdk() {
    if (W.bcModSdk?.registerMod) {
      return Promise.resolve(W.bcModSdk);
    }
    if (sdkLoadingPromise) return sdkLoadingPromise;
    sdkLoadingPromise = requestText(MOD_SDK_URL).then((code) => new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.textContent = `${code}\n//# sourceURL=${MOD_SDK_URL}`;
      script.onload = () => script.remove();
      (document.head || document.documentElement).appendChild(script);
      setTimeout(() => {
        script.remove();
        if (W.bcModSdk?.registerMod) resolve(W.bcModSdk);
        else reject(new Error("BC mod SDK loaded without bcModSdk"));
      }, 0);
    }));
    return sdkLoadingPromise;
  }

  function registerModSdk() {
    return loadModSdk()
      .then((sdk) => {
        if (bcModApi) return bcModApi;
        bcModApi = sdk.registerMod({
          name: MOD_ID,
          fullName: "Bondage Club Neko Chat Enhancer",
          version: VERSION,
          repository: "https://github.com/QAQMOON/bondage-club-neko-chat-enhancer",
        }, { allowReplace: true });
        console.log("[BC 猫娘增强] BC Mod SDK 已注册喵~");
        return bcModApi;
      })
      .catch((error) => {
        console.warn("[BC 猫娘增强] BC Mod SDK 加载失败，稍后重试:", error);
        return null;
      });
  }

  function clamp(value, min, max) {
    if (!Number.isFinite(value)) return min;
    return Math.min(max, Math.max(min, value));
  }

  function toggleConfig(key) {
    config[key] = !config[key];
    saveConfig();
    syncBodyState();
  }

  function syncBodyState() {
    if (!document.body) return;
    applyTheme();
    document.body.classList.toggle("bcn-enabled", config.enabled);
    document.body.classList.toggle("bcn-decorate-chat", !!config.decorateChat);
    document.body.classList.toggle("bcn-wheel-on", config.quickWheel);
    document.body.classList.toggle("bcn-menu-collapsed", config.menuCollapsed);
    document.body.classList.toggle("bcn-wheel-collapsed", config.wheelCollapsed);
    const mainButton = document.getElementById("bcn-main-cat");
    if (mainButton) {
      mainButton.title = t("ui.mainButton.title");
    }
    const handleButton = document.getElementById("bcn-wheel-handle");
    if (handleButton) {
      handleButton.textContent = config.wheelCollapsed ? "🐱" : "🐱";
      handleButton.title = t(config.wheelCollapsed ? "ui.wheel.open" : "ui.wheel.close");
    }
  }

  function syncKaomojiPickerState(open) {
    document.body?.classList.toggle("bcn-kaomoji-open", !!open);
    const picker = document.getElementById("bcn-kaomoji-picker");
    const button = document.getElementById("bcn-face");
    picker?.classList.toggle("is-open", !!open);
    if (open && picker) positionPanelPopover(picker);
    button?.classList.toggle("is-active", !!open);
    if (button) {
      button.title = t(open ? "ui.kaomojiButton.close" : "ui.kaomojiButton.open");
    }
  }

  function isKaomojiPickerOpen() {
    return document.getElementById("bcn-kaomoji-picker")?.classList.contains("is-open");
  }

  function markKaomojiPickerDirty() {
    kaomojiPickerDirty = true;
    if (isKaomojiPickerOpen()) renderKaomojiPicker(true);
  }

  function shouldRenderWheel() {
    return !!config.quickWheel && !config.menuCollapsed && !config.wheelCollapsed;
  }

  function addStyle(css) {
    if (typeof GM_addStyle === "function") {
      GM_addStyle(css);
      return;
    }
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
  }

  function ensureFirstChatroomHelpHintStyle() {
    if (document.getElementById("bcn-first-chatroom-help-style")) return;
    const style = document.createElement("style");
    style.id = "bcn-first-chatroom-help-style";
    style.textContent = `
      #bcn-first-chatroom-help {
        position: fixed;
        left: 24px;
        top: 24px;
        z-index: 2147483646;
        max-width: min(460px, calc(100vw - 40px));
        padding: 14px 18px;
        border-radius: 16px;
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.97), var(--bcn-soft, #fff5f7));
        border: 1.5px solid var(--bcn-border, #f9d9e1);
        box-shadow: 0 10px 24px var(--bcn-glow, rgba(233, 138, 164, 0.2));
        color: var(--bcn-text, #7b4a58);
        font-family: "Segoe UI", "Microsoft YaHei", sans-serif;
        line-height: 1.35;
        pointer-events: none;
        opacity: 0;
        transform: translateY(-6px);
        animation: bcnFirstChatroomHelpIn 220ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      #bcn-first-chatroom-help .bcn-help-title {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 6px;
        font-size: 15px;
        font-weight: 800;
        color: var(--bcn-accent, #e98aa4);
      }
      #bcn-first-chatroom-help .bcn-help-icon {
        font-size: 18px;
        line-height: 1;
      }
      #bcn-first-chatroom-help .bcn-help-line {
        font-size: 14px;
        font-weight: 600;
        word-break: break-word;
      }
      @keyframes bcnFirstChatroomHelpIn {
        from {
          opacity: 0;
          transform: translateY(-6px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `;
    document.head.appendChild(style);
  }

  function showFirstChatroomHelpHint() {
    if (!document.body || W.CurrentScreen !== "ChatRoom") return;
    ensureFirstChatroomHelpHintStyle();
    clearTimeout(firstChatroomHelpTimer);
    document.getElementById("bcn-first-chatroom-help")?.remove();
    const hint = document.createElement("div");
    hint.id = "bcn-first-chatroom-help";
    hint.innerHTML = `
      <div class="bcn-help-title">
        <span class="bcn-help-icon" aria-hidden="true">📝</span>
        <span>${t("dev.firstHint.title")}</span>
      </div>
      <div class="bcn-help-line">${t("dev.firstHint.command")}</div>
    `;
    document.body.appendChild(hint);
    firstChatroomHelpTimer = setTimeout(() => {
      hint.remove();
      firstChatroomHelpTimer = 0;
    }, 5000);
  }

  function relationHonorific(text) {
    return contentProcessor().relationHonorific(text);
  }

  function standardNeko(text) {
    return contentProcessor().standard(text);
  }

  function actionNeko(text) {
    return contentProcessor().action(text);
  }

  function emoteNeko(text) {
    text = relationHonorific(standardNeko(text || ""));
    if (hasKnownKaomoji(text)) return text;
    return `${text} ${pickRandomKaomoji()}`;
  }

  function whisperNeko(text) {
    return contentProcessor().whisper(text);
  }

  function normalizeStateToken(value) {
    return String(value || "").trim().toLowerCase();
  }

  function getCharacterEffects(character) {
    if (!character) return [];
    if (Array.isArray(character.Effect)) return character.Effect.filter(Boolean);
    try {
      const effects = typeof W.CharacterGetEffects === "function" ? W.CharacterGetEffects(character) : [];
      return Array.isArray(effects) ? effects.filter(Boolean) : [];
    } catch {
      return [];
    }
  }

  function getCharacterPoses(character) {
    return Array.isArray(character?.Pose) ? character.Pose.filter(Boolean) : [];
  }

  function hasTokenMatch(source, names) {
    const tokens = source.map(normalizeStateToken).filter(Boolean);
    const patterns = (names || []).map(normalizeStateToken).filter(Boolean);
    return patterns.some((pattern) => tokens.some((token) => token === pattern || token.includes(pattern) || pattern.includes(token)));
  }

  function hasAnyEffect(character, names) {
    return hasTokenMatch(getCharacterEffects(character), names);
  }

  function hasAnyPose(character, names) {
    return hasTokenMatch(getCharacterPoses(character), names);
  }

  function readCharacterMethod(character, methodName, fallback) {
    try {
      const value = character?.[methodName]?.();
      return typeof value === "boolean" ? value : fallback;
    } catch {
      return fallback;
    }
  }

  function isUltraBcLoaded() {
    try {
      if (W.Player?.UBC) return true;
      if (typeof W.UBCver === "string" && W.UBCver) return true;
      const mods = W.bcModSdk?.getModsInfo?.();
      if (!mods || typeof mods[Symbol.iterator] !== "function") return false;
      for (const mod of mods) {
        const name = String(mod?.name || "");
        const fullName = String(mod?.fullName || "");
        const repository = String(mod?.repository || "");
        if (/ULTRAbc/i.test(name) || /Ultra Bondage Club/i.test(fullName) || /tetris245\/ULTRAbc/i.test(repository)) return true;
      }
    } catch {}
    return false;
  }

  function detectPlayerGagState() {
    const character = W.Player || null;
    const cannotTalk = (() => {
      try {
        return character?.CanTalk?.() === false;
      } catch {
        return false;
      }
    })();
    const gagLevel = hasAnyEffect(character, ["gagveryheavy", "gagheavy", "gagtotal", "gaggedheavy"])
        ? 3
        : hasAnyEffect(character, ["gagmedium", "gag", "gagged"])
          ? 2
          : hasAnyEffect(character, ["gaglight"])
            ? 1
            : 0;
    const gagged = gagLevel > 0 || cannotTalk;
    return { gagged, gagLevel };
  }

  function detectCharacterState(character) {
    const cannotTalk = readCharacterMethod(character, "CanTalk", true) === false;
    const gagLevel = hasAnyEffect(character, ["gagveryheavy", "gagheavy", "gagtotal", "gaggedheavy"])
        ? 3
        : hasAnyEffect(character, ["gagmedium", "gag", "gagged"])
          ? 2
          : hasAnyEffect(character, ["gaglight"])
            ? 1
            : 0;
    const kneeling = readCharacterMethod(character, "IsKneeling", undefined);
    const lying = hasAnyPose(character, ["lying", "prone", "supine"]) || hasAnyEffect(character, ["prone"]);
    const suspended = hasAnyEffect(character, ["suspended"]);
    const handsFree = readCharacterMethod(character, "CanInteract", !hasAnyEffect(character, ["block", "freeze", "restrain", "bound", "cuffed"]));
    const canMove = readCharacterMethod(character, "CanWalk", !hasAnyEffect(character, ["freeze", "tethered", "mounted", "suspended", "prone"]));
    const gagged = gagLevel > 0 || cannotTalk;
    const restrained = !handsFree || !canMove || hasAnyEffect(character, ["block", "freeze", "restrain", "bound", "cuffed", "tethered"]);
    const resolvedKneeling = typeof kneeling === "boolean" ? kneeling : hasAnyPose(character, ["kneel", "kneeling"]);
    const helpless = restrained && (lying || suspended || !canMove);
    return {
      gagLevel,
      gagged,
      mouthFree: gagLevel <= 1,
      handsFree,
      canMove,
      kneeling: resolvedKneeling,
      lying,
      suspended,
      restrained,
      helpless,
      canReach: handsFree && !lying && !suspended && (canMove || resolvedKneeling),
    };
  }

  function detectPlayerActionCapability() {
    return detectCharacterState(W.Player || null);
  }

  function getSpeechModeLabel(speechState) {
    const gagLevel = typeof speechState === "object" ? Number(speechState?.gagLevel || 0) : Number(speechState || 0);
    return t(contentProcessor().speechModeKey(gagLevel));
  }

  function applyGagSpeech(text, speechState, type = "Chat") {
    const gagLevel = typeof speechState === "object" ? Number(speechState?.gagLevel || 0) : Number(speechState || 0);
    return contentProcessor().gag(text, gagLevel, type);
  }

  function applyLocalStateSpeechEffects(type, text) {
    if (!["Chat", "Whisper", "Emote"].includes(type)) return text;
    if (isUltraBcLoaded()) return text;
    const state = detectPlayerActionCapability();
    if (!state.gagged) return text;
    return applyGagSpeech(text, state, type);
  }

  function applySignatureTail(type, text) {
    if (!["Chat", "Whisper"].includes(type)) return text;
    const value = String(text || "").trim();
    if (!value || value.length > 90) return text;
    if (hasKnownKaomoji(value)) return text;
    if (/(\u0e45|=\)|\^\)|\u55b5\u5c3e\u5df4)\s*$/.test(value)) return text;
    const chance = type === "Whisper" ? 0.78 : 0.48;
    if (Math.random() > chance) return text;
    const tails = config.contentLocale === "en" ? SIGNATURE_TAILS.slice(0, 3) : SIGNATURE_TAILS;
    return `${value}${tails[Math.floor(Math.random() * tails.length)]}`;
  }

  function applyHabitTail(type, text) {
    if (!["Chat", "Whisper"].includes(type)) return text;
    const value = String(text || "").trim();
    if (!value || hasKnownKaomoji(value)) return text;
    const escapedTail = habitProfile.tail.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (new RegExp(`${escapedTail}$`).test(value)) return text;
    if (Math.random() > 0.26) return text;
    return `${value} ${habitProfile.tail}`;
  }

  function randomizeOriginalZayu(text) {
    if (typeof text !== "string" || !text.includes("杂鱼")) return text;
    const variants = ["杂鱼～♡", "笨蛋杂鱼♡", "笨蛋", "杂鱼"];
    return text.replace(/杂鱼/g, () => variants[Math.floor(Math.random() * variants.length)]);
  }

  function replaceOriginalPhrases(text) {
    if (typeof text !== "string") return text;
    return text
      .replace(/早上好/g, "早安喵")
      .replace(/晚上好/g, "晚上好喵")
      .replace(/晚安/g, "晚安喵")
      .replace(/好的/g, "好哒喵")
      .replace(/明白了/g, "明白啦喵")
      .replace(/等一下/g, "稍等一下喵")
      .replace(/欢迎回来/g, "欢迎回来喵")
      .replace(/好饿/g, "肚子开始咕噜叫了喵")
      .replace(/(嗯|哼|嘿嘿|嘻嘻|啦|呗|呐|欸|嗷|叭|惹)(?=[\s,.!?;:，。！？；：）】」』]|$)/g, "$1喵");
  }

  const URL_SEGMENT_PATTERN = /\(\s*https?:\/\/[^\s)]+\s*\)|（\s*https?:\/\/[^\s）]+\s*）|https?:\/\/\S+/gi;
  const TRAILING_PAREN_URL_PATTERN = /(?:\(\s*https?:\/\/[^\s)]+\s*\)|（\s*https?:\/\/[^\s）]+\s*）)\s*$/i;

  function isPureUrlMessage(text) {
    const trimmed = String(text || "").trim();
    if (!trimmed) return false;
    return trimmed.replace(URL_SEGMENT_PATTERN, "").trim() === "";
  }

  function isWholeOocMessage(text) {
    const trimmed = String(text || "").trim();
    if (trimmed.length < 2) return false;
    const first = trimmed[0];
    const last = trimmed[trimmed.length - 1];
    if ((first !== "(" && first !== "（") || (last !== ")" && last !== "）")) return false;
    let depth = 0;
    for (let i = 0; i < trimmed.length; i++) {
      const ch = trimmed[i];
      if (ch === "(" || ch === "（") {
        depth += 1;
      } else if (ch === ")" || ch === "）") {
        depth -= 1;
        if (depth < 0) return false;
      } else if (depth === 0 && !/\s/.test(ch)) {
        return false;
      }
    }
    return depth === 0;
  }

  function protectMessageUrls(text) {
    const urls = [];
    const masked = String(text || "").replace(URL_SEGMENT_PATTERN, (match) => {
      const index = urls.length;
      urls.push(match);
      return `\uE000${index}\uE001`;
    });
    return { masked, urls };
  }

  function restoreMessageUrls(text, urls) {
    if (!urls.length) return text;
    return String(text || "")
      .replace(/\uE000(\d+)\uE001/g, (match, idx) => {
        const index = Number(idx);
        return index >= 0 && index < urls.length ? urls[index] : match;
      })
      .replace(/\uE000\d*\uE001?/g, "");
  }

  function convertByType(type, text, options = {}) {
    if (!config.enabled || !text || typeof text !== "string") return text;
    if (["Chat", "Whisper", "Emote"].includes(type) && isPureUrlMessage(text)) return text;
    if (["Chat", "Whisper"].includes(type) && isWholeOocMessage(text)) return text;

    const endsWithParenUrl = TRAILING_PAREN_URL_PATTERN.test(text);
    const { masked, urls } = protectMessageUrls(text);
    let working = masked;

    // Process original outgoing text before the normal word mappings.
    if (options.outgoing && ["Chat", "Whisper", "Emote"].includes(type)) {
      working = randomizeOriginalZayu(working);
      working = replaceOriginalPhrases(working);
    }
    let value = working;
    if (type === "Whisper") value = whisperNeko(working);
    else if (type === "Emote") value = emoteNeko(working);
    else if (type === "Action" || type === "Activity") value = actionNeko(working);
    else if (type === "Chat") value = standardNeko(working);
    if (options.applyGag) value = applyLocalStateSpeechEffects(type, value);
    if (!endsWithParenUrl) {
      if (options.habitTail) value = applyHabitTail(type, value);
      if (options.signatureTail) value = applySignatureTail(type, value);
      if (options.featureMood !== false) value = applyNekoFeatureMood(value);
    }
    return restoreMessageUrls(value, urls);
  }

  function shouldConvertDisplay(data, msg) {
    if (!config.enabled || !config.convertDisplayed || !msg) return false;
    if (isBugPeerSender(data?.Sender)) return false;
    const type = data?.Type;
    const text = String(msg);
    if (["Chat", "Whisper", "Emote"].includes(type) && isPureUrlMessage(text)) return false;
    if (["Chat", "Whisper"].includes(type) && isWholeOocMessage(text)) return false;
    if (contentProcessor().alreadyConverted(type, text, hasKnownKaomoji)) return false;
    return ["Chat", "Whisper", "Emote", "Action", "Activity"].includes(type);
  }

  function isOwnSender(sender) {
    return Number(sender) === Number(W.Player?.MemberNumber);
  }

  function getCharacterByMemberNumber(memberNumber) {
    const value = memberNumberOf(memberNumber);
    if (!value) return null;
    if (memberNumberOf(W.Player) === value) return W.Player || null;
    return W.ChatRoomCharacter?.find?.((character) => memberNumberOf(character) === value) || null;
  }

  function collectRelationshipNumbers(target, value, keys, depth = 0) {
    if (!target || value == null || depth > 3) return;
    const direct = memberNumberOf(value);
    if (direct) {
      target.add(direct);
      return;
    }
    if (Array.isArray(value)) {
      for (const entry of value) collectRelationshipNumbers(target, entry, keys, depth + 1);
      return;
    }
    if (typeof value !== "object") return;
    for (const key of keys) {
      if (key in value) collectRelationshipNumbers(target, value[key], keys, depth + 1);
    }
  }

  function collectOwnerNumbers(source) {
    const values = new Set();
    if (!source) return values;
    collectRelationshipNumbers(values, source.Owner, ["MemberNumber", "Owner", "OwnerNumber", "OwnerMemberNumber"]);
    collectRelationshipNumbers(values, source.OwnerNumber, ["MemberNumber", "Owner", "OwnerNumber", "OwnerMemberNumber"]);
    collectRelationshipNumbers(values, source.Ownership, ["MemberNumber", "Owner", "OwnerNumber", "OwnerMemberNumber"]);
    return values;
  }

  function collectLoverNumbers(source) {
    const values = new Set();
    if (!source) return values;
    collectRelationshipNumbers(values, source.Lovership, ["MemberNumber", "Lover", "LoverMemberNumber", "MemberNumber1", "MemberNumber2"]);
    collectRelationshipNumbers(values, source.Lover, ["MemberNumber", "Lover", "LoverMemberNumber", "MemberNumber1", "MemberNumber2"]);
    collectRelationshipNumbers(values, source.LoverMemberNumber, ["MemberNumber", "Lover", "LoverMemberNumber", "MemberNumber1", "MemberNumber2"]);
    collectRelationshipNumbers(values, source.Lovers, ["MemberNumber", "Lover", "LoverMemberNumber", "MemberNumber1", "MemberNumber2"]);
    return values;
  }

  function hasOwnerRelationship(character, senderNumber) {
    const playerOwners = getPlayerRelations().owners;
    if (playerOwners.has(senderNumber)) return true;
    const characterOwners = collectOwnerNumbers(character);
    return characterOwners.has(memberNumberOf(W.Player));
  }

  function hasLoverRelationship(character, senderNumber) {
    const playerLovers = getPlayerRelations().lovers;
    if (playerLovers.has(senderNumber)) return true;
    const characterLovers = collectLoverNumbers(character);
    return characterLovers.has(memberNumberOf(W.Player));
  }

  function getPlayerRelations() {
    const player = W.Player;
    const playerNumber = memberNumberOf(player);
    const now = Date.now();
    const sources = [player?.Owner, player?.OwnerNumber, player?.Ownership,
      player?.Lovership, player?.Lover, player?.LoverMemberNumber, player?.Lovers];
    if (playerRelationsCache.player !== player || playerRelationsCache.playerNumber !== playerNumber
      || now - playerRelationsCache.time >= 500
      || sources.some((source, index) => source !== playerRelationsCache.sources?.[index])) {
      playerRelationsCache = {
        player, playerNumber, sources, time: now,
        owners: collectOwnerNumbers(player), lovers: collectLoverNumbers(player),
      };
    }
    return playerRelationsCache;
  }

  function getRelationshipStatus(sender) {
    const character = getCharacterByMemberNumber(sender);
    const senderNumber = memberNumberOf(sender);
    if (!character || !senderNumber || senderNumber === memberNumberOf(W.Player)) return null;
    const owner = hasOwnerRelationship(character, senderNumber);
    const lover = hasLoverRelationship(character, senderNumber);
    if (owner && lover) return "dual";
    if (owner) return "owner";
    if (lover) return "lover";
    return null;
  }

  function relationshipHintText(relation, type) {
    return experimentalContent().relationHints[relation] || experimentalContent().relationHints.dual;
  }

  function maybeShowRelationshipHint(data) {
    const sender = data?.Sender;
    const relation = getRelationshipStatus(sender);
    if (!relation) return;
    if (isOwnSender(sender)) return;
    const type = data?.Type;
    if (!["Chat", "Whisper", "Emote", "Action"].includes(type)) return;
    const senderNumber = memberNumberOf(sender);
    if (!senderNumber) return;
    const key = `${senderNumber}:${relation}:${type === "Whisper" ? "chat" : type === "Chat" ? "chat" : "action"}`;
    const now = Date.now();
    if (now - (relationshipHintTimes.get(key) || 0) < RELATION_HINT_COOLDOWN) return;
    relationshipHintTimes.set(key, now);
    showToast(relationshipHintText(relation, type));
  }

  function applyRelationshipBadge(div, relation) {
    const nameEl = div?.querySelector?.(".ChatMessageName");
    if (!nameEl) return;
    const existing = nameEl.querySelector(".bcn-relation-badge");
    const tail = nameEl.querySelector(".bcn-relation-tail");
    if (relation && nameEl.dataset.bcnRelationBadge === relation && existing && tail) return;
    if (!relation) {
      existing?.remove();
      tail?.remove();
      delete nameEl.dataset.bcnRelationBadge;
      return;
    }
    const icon = existing || document.createElement("span");
    icon.className = `bcn-relation-badge bcn-relation-badge-${relation}`;
    icon.textContent = relation === "owner" ? "🐾" : relation === "lover" ? "❤" : "❤🐾";
    icon.setAttribute("aria-hidden", "true");
    if (!existing) nameEl.prepend(icon);
    const suffix = tail || document.createElement("span");
    suffix.className = `bcn-relation-tail bcn-relation-tail-${relation}`;
    suffix.textContent = relation === "owner" ? " ✦" : relation === "lover" ? " ❤" : " ❤✦";
    suffix.setAttribute("aria-hidden", "true");
    if (!tail) nameEl.append(suffix);
    nameEl.dataset.bcnRelationBadge = relation;
  }

  function syncRelationshipDecoration(div, sender) {
    if (!div) return;
    const relation = getRelationshipStatus(sender);
    const relationKey = relation || "";
    if (div.dataset.bcnRelation !== relationKey) {
      div.classList.remove("bcn-related-message", "bcn-related-owner", "bcn-related-lover", "bcn-related-dual");
      div.dataset.bcnRelation = relationKey;
      if (relation) div.classList.add("bcn-related-message", `bcn-related-${relation}`);
    }
    applyRelationshipBadge(div, relation);
  }

  function isBugPeerSender(sender) {
    const memberNumber = memberNumberOf(sender);
    if (!memberNumber) return false;
    const peer = nekoPeers.get(memberNumber);
    return !!peer && peer.channel === "bug" && peer.noDisplayConvert === true;
  }

  function decorateMessage(div, data) {
    if (!div) return div;
    if (!processedMessages.has(div)) {
      processedMessages.add(div);
      const type = data?.Type || [...div.classList].find((name) => name.startsWith("ChatMessage"))?.replace("ChatMessage", "");
      div.dataset.bcnType = type || "Unknown";

      if (isOwnSender(data?.Sender || div.dataset.sender)) {
        div.classList.add("bcn-own-message");
      }

      if (config.decorateChat) {
        div.classList.add("bcn-card-message");
      }
    }
    syncRelationshipDecoration(div, data?.Sender || div.dataset.sender);
    return div;
  }

  function patchBC() {
    if (patched) return true;
    if (!bcModApi || !W.ChatRoomGenerateChatRoomChatMessage || !W.ChatRoomMessageDisplay || !W.ServerSend) return false;
    patched = true;

    if (typeof W.ChatRoomSendChat === "function") {
      bcModApi.hookFunction("ChatRoomSendChat", 10000, (args, next) => {
        const input = getChatInput();
        const text = input?.value || "";
        if (runNekoCommand(text)) return undefined;
        return next(args);
      });
    }

    if (typeof W.ChatRoomClick === "function") {
      bcModApi.hookFunction("ChatRoomClick", 10, (args, next) => {
        const result = next(args);
        if (isEscapePickActive()) setTimeout(() => tryConsumeEscapePick(), 0);
        return result;
      });
    }

    if (typeof W.DialogClick === "function") {
      bcModApi.hookFunction("DialogClick", 10, (args, next) => {
        const result = next(args);
        if (isEscapePickActive()) setTimeout(() => tryConsumeEscapePick(), 0);
        return result;
      });
    }

    if (typeof W.CommandParse === "function") {
      bcModApi.hookFunction("CommandParse", 10000, (args, next) => {
        const text = String(args?.[0] || "");
        if (runNekoCommand(text)) return true;
        return next(args);
      });
    }

    bcModApi.hookFunction("ChatRoomGenerateChatRoomChatMessage", 0, (args, next) => {
      const [type, msg, replyId] = args;
      const nextMsg = config.convertOutgoing ? convertByType(type, msg, { outgoing: true, applyGag: true, habitTail: true, signatureTail: true }) : msg;
      return next([type, nextMsg, replyId]);
    });

    bcModApi.hookFunction("ChatRoomMessageDisplay", 0, (args, next) => {
      const [data, msg, senderCharacter, metadata] = args;
      rewriteNekoActivityMessage(data);
      handleNekoPeerSignal(data);
      if (config.sceneSparkEnabled) recordSceneMemory(data, msg);
      maybeTriggerNekoVoiceFromText(data, msg, isOwnSender(data?.Sender) ? "own-display" : "incoming");
      handleNekoInteractionFeatures(data, msg, isOwnSender(data?.Sender) ? "own-display" : "incoming");
      maybeSpawnAtmosphere(data, msg);
      maybeShowRelationshipHint(data);
      maybeReactToIncomingAffection(data, msg);
      if (!isOwnSender(data?.Sender)) {
        const suggestions = [];
        if (config.replySuggestionsEnabled) suggestions.push(...collectReplySuggestions(msg));
        if (config.sceneSparkEnabled) suggestions.push(...collectSceneSparkSuggestions(data, msg, { fallback: false }));
        if (suggestions.length) showReplySuggestions(suggestions);
      }
      const nextMsg = shouldConvertDisplay(data, msg)
        ? convertByType(data?.Type, msg, { applyGag: isOwnSender(data?.Sender), featureMood: false })
        : msg;
      const div = next([data, nextMsg, senderCharacter, metadata]);
      decorateMessage(div, data);
      if (config.notifyIncoming && data?.Sender && !isOwnSender(data.Sender) && ["Chat", "Whisper"].includes(data.Type)) {
        showToast(t(data.Type === "Whisper" ? "toast.privateMessage" : "toast.newMessage"));
      }
      return div;
    });

    bcModApi.hookFunction("ServerSend", 0, (args, next) => {
      const message = args[0];
      let payload = args[1];
      const nekoActivityName = outgoingNekoActivityName(message, payload);
      const rewrittenActivity = rewriteOutgoingNekoActivity(message, payload);
      if (nekoActivityName === NEKO_TAIL_ENTWINE_ACTIVITY_ID && !rewrittenActivity) {
        showToast(nekoActivityText("unavailable"));
        return undefined;
      }
      if (rewrittenActivity) {
        args[1] = rewrittenActivity;
        payload = rewrittenActivity;
      }
      if (message === "ChatRoomChat" && handleNekoCommand(payload?.Content)) {
        return undefined;
      }
      if (message === "ChatRoomChat") {
        maybeTriggerNekoVoiceFromText(payload, payload?.Content, "outgoing");
      }
      if (message === "ChatRoomChat" && config.enabled && config.rainOnSend) {
        const type = payload?.Type;
        if (["Chat", "Whisper", "Emote", "Action"].includes(type)) pawRain(type);
      }
      if (message === "ChatRoomChat" && config.enabled && ["Chat", "Whisper", "Emote", "Action"].includes(payload?.Type)) {
        handleNekoInteractionFeatures(payload, payload?.Content, "outgoing");
        incrementTailMood(payload?.Type);
      }
      return next(args);
    });

    if (typeof W.ChatRoomMessage === "function") {
      bcModApi.hookFunction("ChatRoomMessage", 0, (args, next) => {
        const [data] = args;
        rewriteNekoActivityMessage(data);
        handleNekoPeerSignal(data);
        return next(args);
      });
    }

    console.log("[BC 猫娘增强] 已通过 BC Mod SDK 接入聊天函数喵~");
    return true;
  }

  function patchStatusBadge() {
    if (statusBadgePatched) return true;
    if (!bcModApi || typeof W.ChatRoomDrawCharacterStatusIcons !== "function") return false;
    statusBadgePatched = true;

    bcModApi.hookFunction("ChatRoomDrawCharacterStatusIcons", 10, (args, next) => {
      const result = next(args);
      rememberCharacterAnchorFromDraw(args);
      drawOwnCharacterBadge(args);
      return result;
    });

    console.log("[BC Neko Enhancer] character cat badge hooked");
    return true;
  }

  function patchRoomEffects() {
    if (roomEffectsPatched) return true;
    if (!bcModApi || typeof W.ChatRoomRun !== "function") return false;
    roomEffectsPatched = true;

    bcModApi.hookFunction("ChatRoomRun", 10, (args, next) => {
      const result = next(args);
      syncRoomPeerRoster();
      drawAtmosphereParticles();
      drawNekoBadgeTooltip();
      return result;
    });

    console.log("[BC Neko Enhancer] room neko effects hooked");
    return true;
  }

  function drawVectorHeart(ctx, cx, cy, radius, topColor, bottomColor, strokeColor) {
    ctx.save();
    ctx.beginPath();
    const topY = cy - radius * 0.34;
    const bottomY = cy + radius * 0.78;
    ctx.moveTo(cx, bottomY);
    ctx.bezierCurveTo(cx - radius * 1.18, cy + radius * 0.16, cx - radius * 1.08, cy - radius * 0.86, cx - radius * 0.48, cy - radius * 0.86);
    ctx.bezierCurveTo(cx - radius * 0.16, cy - radius * 0.86, cx, cy - radius * 0.56, cx, topY);
    ctx.bezierCurveTo(cx, cy - radius * 0.56, cx + radius * 0.16, cy - radius * 0.86, cx + radius * 0.48, cy - radius * 0.86);
    ctx.bezierCurveTo(cx + radius * 1.08, cy - radius * 0.86, cx + radius * 1.18, cy + radius * 0.16, cx, bottomY);
    ctx.closePath();
    const grad = ctx.createLinearGradient(cx, cy - radius, cx, bottomY);
    grad.addColorStop(0, topColor);
    grad.addColorStop(1, bottomColor);
    ctx.fillStyle = grad;
    ctx.fill();
    if (strokeColor) {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = Math.max(1.2, radius * 0.1);
      ctx.stroke();
    }
    // Soft glossy specular highlight on upper-left lobe
    ctx.beginPath();
    ctx.ellipse(cx - radius * 0.42, cy - radius * 0.44, radius * 0.22, radius * 0.12, -0.48, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.68)";
    ctx.fill();
    ctx.restore();
  }

  function getCanvasParticleSprite(icon, rawSize, glowColor = "rgba(255, 162, 198, 0.42)") {
    if (typeof document === "undefined" || typeof document.createElement !== "function") return null;
    const bucket = Math.max(14, Math.min(72, Math.round(Number(rawSize || 24) / 2) * 2));
    const key = `${icon}|${bucket}|${glowColor}`;
    if (canvasSpriteCache.has(key)) return canvasSpriteCache.get(key);
    const pad = Math.ceil(bucket * 0.48);
    const dim = bucket + pad * 2;
    const sprite = document.createElement("canvas");
    sprite.width = dim;
    sprite.height = dim;
    const ctx = sprite.getContext?.("2d");
    if (!ctx || typeof ctx.save !== "function") return null;

    const center = dim / 2;
    ctx.save();
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = Math.max(4, bucket * 0.24);
    if (icon === "💗") {
      drawVectorHeart(ctx, center, center, bucket * 0.46, "#ffd6e7", "#f07ca8", "rgba(255, 255, 255, 0.88)");
    } else if (icon === "💕") {
      drawVectorHeart(ctx, center - bucket * 0.14, center + bucket * 0.06, bucket * 0.36, "#ffdbe9", "#f285b0", "rgba(255, 255, 255, 0.86)");
      drawVectorHeart(ctx, center + bucket * 0.24, center - bucket * 0.18, bucket * 0.24, "#ffe6f1", "#f69ec1", "rgba(255, 255, 255, 0.9)");
    } else if (icon === "💖") {
      drawVectorHeart(ctx, center, center, bucket * 0.46, "#ffc8e1", "#eb5f97", "rgba(255, 255, 255, 0.92)");
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#fff9d6";
      ctx.beginPath();
      const sx = center + bucket * 0.34;
      const sy = center - bucket * 0.32;
      const sr = Math.max(3, bucket * 0.15);
      ctx.moveTo(sx, sy - sr);
      ctx.quadraticCurveTo(sx, sy, sx + sr, sy);
      ctx.quadraticCurveTo(sx, sy, sx, sy + sr);
      ctx.quadraticCurveTo(sx, sy, sx - sr, sy);
      ctx.quadraticCurveTo(sx, sy, sx, sy - sr);
      ctx.closePath();
      ctx.fill();
    } else if (icon === "💛") {
      drawVectorHeart(ctx, center, center, bucket * 0.45, "#fff0b3", "#f0b43e", "rgba(255, 255, 255, 0.9)");
    } else {
      ctx.font = `${bucket}px "Segoe UI Emoji", "Noto Color Emoji", "Apple Color Emoji", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(icon, center, center);
    }
    ctx.restore();

    if (canvasSpriteCache.size >= 72) {
      const oldest = canvasSpriteCache.keys().next().value;
      if (oldest !== undefined) canvasSpriteCache.delete(oldest);
    }
    const entry = { canvas: sprite, dim, bucket };
    canvasSpriteCache.set(key, entry);
    return entry;
  }

  function drawOwnCharacterBadge(drawArgs) {
    const character = drawArgs?.[0];
    if (!character || W.CurrentScreen !== "ChatRoom") return;
    if (!shouldShowNekoBadge(character)) return;

    const charX = Number(drawArgs?.[1]);
    const charY = Number(drawArgs?.[2]);
    const zoom = Number(drawArgs?.[3]) || 1;
    if (!Number.isFinite(charX) || !Number.isFinite(charY)) return;

    const size = 35 * zoom;
    const badgeX = charX + 477.5 * zoom;
    const badgeY = charY + 22.5 * zoom;
    rememberCharacterAnchor(character, charX, charY, zoom);
    rememberBadgeHitbox(character, badgeX, badgeY, size);
    drawCatBadge(badgeX, badgeY, size);
  }

  function drawCatBadge(x, y, size) {
    const canvas = getDrawCanvas();
    if (canvas && typeof canvas.drawImage === "function") {
      const sprite = getCanvasParticleSprite("\uD83D\uDC31", size, "rgba(255, 201, 40, 0.46)");
      if (sprite) {
        const scale = size / sprite.bucket;
        const drawDim = sprite.dim * scale;
        canvas.drawImage(sprite.canvas, x - drawDim / 2, y - drawDim / 2, drawDim, drawDim);
        return;
      }
    }
    if (typeof W.DrawTextFit === "function") {
      W.DrawTextFit("\uD83D\uDC31", x, y, size, "#ffc928", "#7a5600");
      return;
    }
    if (!canvas || typeof canvas.save !== "function") return;
    canvas.save();
    canvas.font = `${Math.round(size)}px "Segoe UI Emoji", "Noto Color Emoji", "Apple Color Emoji", sans-serif`;
    canvas.textAlign = "center";
    canvas.textBaseline = "middle";
    canvas.fillText("\uD83D\uDC31", x, y);
    canvas.restore();
  }

  function memberNumberOf(characterOrNumber) {
    const memberNumber = typeof characterOrNumber === "object" ? characterOrNumber?.MemberNumber : characterOrNumber;
    const value = Number(memberNumber);
    return Number.isFinite(value) ? value : null;
  }

  function shouldShowNekoBadge(character) {
    const memberNumber = memberNumberOf(character);
    if (!memberNumber) return false;
    if (memberNumber === memberNumberOf(W.Player)) return true;
    cleanupNekoPeers();
    const peer = nekoPeers.get(memberNumber);
    return !!peer && Date.now() - peer.time <= PEER_TTL;
  }

  function rememberCharacterAnchorFromDraw(drawArgs) {
    const character = drawArgs?.[0];
    const charX = Number(drawArgs?.[1]);
    const charY = Number(drawArgs?.[2]);
    const zoom = Number(drawArgs?.[3]) || 1;
    if (!character || !Number.isFinite(charX) || !Number.isFinite(charY)) return;
    rememberCharacterAnchor(character, charX, charY, zoom);
  }

  function rememberCharacterAnchor(character, charX, charY, zoom) {
    const memberNumber = memberNumberOf(character);
    if (!memberNumber) return;
    characterAnchors.set(memberNumber, {
      x: charX + 250 * zoom,
      y: charY + 65 * zoom,
      charX,
      charY,
      zoom,
      time: Date.now(),
    });
  }

  function rememberBadgeHitbox(character, x, y, size) {
    const memberNumber = memberNumberOf(character);
    if (!memberNumber) return;
    badgeHitboxes.set(memberNumber, {
      x: x - size / 2,
      y: y - size / 2,
      w: size,
      h: size,
      cx: x,
      cy: y,
      time: Date.now(),
    });
  }

  function currentRoomKey() {
    return String(W.ChatRoomData?.Name || W.ChatRoomData?.Background || W.CurrentScreen || "ChatRoom");
  }

  function resetPeerRoomState(nextRoom = "") {
    clearTimeout(peerSignalTimer);
    peerSignalTimer = 0;
    lastPeerRoom = nextRoom;
    lastPeerSignalAt = 0;
    lastPeerRosterCheckAt = 0;
    knownRoomMembers.clear();
    nekoPeers.clear();
    badgeHitboxes.clear();
    characterAnchors.clear();
  }

  function recordKnownRoomMembers() {
    const selfNumber = memberNumberOf(W.Player);
    if (selfNumber) knownRoomMembers.add(selfNumber);
    if (!Array.isArray(W.ChatRoomCharacter)) return;
    for (const character of W.ChatRoomCharacter) {
      const num = memberNumberOf(character);
      if (num) knownRoomMembers.add(num);
    }
  }

  function scheduleNekoPeerSignal(delay = 360) {
    if (W.CurrentScreen !== "ChatRoom" || typeof W.ServerSend !== "function" || !W.Player?.MemberNumber) return;
    const now = Date.now();
    const elapsed = now - lastPeerSignalAt;
    if (!peerSignalTimer && elapsed >= PEER_SIGNAL_MIN_GAP && delay <= 0) {
      sendNekoPeerSignal(false);
      return;
    }
    if (peerSignalTimer) return;
    const waitMs = Math.max(delay, PEER_SIGNAL_MIN_GAP - elapsed, 80);
    peerSignalTimer = setTimeout(() => {
      peerSignalTimer = 0;
      if (!document.hidden) sendNekoPeerSignal(false);
    }, waitMs);
  }

  function syncRoomPeerRoster() {
    if (W.CurrentScreen !== "ChatRoom" || typeof W.ServerSend !== "function" || !W.Player?.MemberNumber) {
      if (lastPeerRoom) resetPeerRoomState("");
      return;
    }
    const now = Date.now();
    const roomKey = currentRoomKey();
    if (roomKey !== lastPeerRoom) {
      resetPeerRoomState(roomKey);
      sendNekoPeerSignal(true);
      return;
    }
    if (lastPeerSignalAt === 0 || now - lastPeerSignalAt >= PEER_SIGNAL_HEARTBEAT) {
      sendNekoPeerSignal(false);
      return;
    }
    if (now - lastPeerRosterCheckAt < PEER_ROSTER_CHECK_INTERVAL) return;
    lastPeerRosterCheckAt = now;
    if (!Array.isArray(W.ChatRoomCharacter) || !W.ChatRoomCharacter.length) return;

    const selfNumber = memberNumberOf(W.Player);
    const present = new Set();
    let hasNewMember = false;
    for (const character of W.ChatRoomCharacter) {
      const num = memberNumberOf(character);
      if (!num) continue;
      present.add(num);
      if (num !== selfNumber && !knownRoomMembers.has(num)) {
        hasNewMember = true;
      }
    }
    for (const num of knownRoomMembers) {
      if (!present.has(num)) {
        knownRoomMembers.delete(num);
        nekoPeers.delete(num);
        badgeHitboxes.delete(num);
        characterAnchors.delete(num);
      }
    }
    if (hasNewMember) {
      scheduleNekoPeerSignal(380);
    }
  }

  function handleNekoPeerSignal(data) {
    if (!data || data.Type !== "Hidden" || data.Content !== PEER_SIGNAL_CONTENT) return;
    const selfNumber = memberNumberOf(W.Player);
    const memberNumber = memberNumberOf(data.Sender);
    if (!memberNumber || memberNumber === selfNumber) return;
    const now = Date.now();
    const prev = nekoPeers.get(memberNumber);
    const wasActivePeer = !!prev && now - prev.time <= PEER_TTL;
    const info = Array.isArray(data.Dictionary) ? data.Dictionary[0] || {} : {};
    nekoPeers.set(memberNumber, {
      version: String(info.version || "unknown"),
      channel: String(info.channel || "dev"),
      tonePreset: String(info.tonePreset || ""),
      toneLabel: String(info.toneLabel || ""),
      noDisplayConvert: info.noDisplayConvert === true,
      time: now,
    });
    const senderPeers = Array.isArray(info.peers) ? info.peers.map(Number) : null;
    const senderKnowsSelf = senderPeers
      ? Boolean(selfNumber && senderPeers.includes(selfNumber))
      : (wasActivePeer && knownRoomMembers.has(memberNumber));
    if (!senderKnowsSelf) {
      if (now - lastPeerSignalAt >= PEER_SIGNAL_MIN_GAP) sendNekoPeerSignal(false);
      else scheduleNekoPeerSignal(360);
    }
  }

  function sendNekoPeerSignal(force) {
    if (W.CurrentScreen !== "ChatRoom" || typeof W.ServerSend !== "function" || !W.Player?.MemberNumber) return;
    const roomKey = currentRoomKey();
    const now = Date.now();
    if (roomKey !== lastPeerRoom) {
      resetPeerRoomState(roomKey);
    }
    if (!force && lastPeerSignalAt > 0 && now - lastPeerSignalAt < PEER_SIGNAL_MIN_GAP) return;
    clearTimeout(peerSignalTimer);
    peerSignalTimer = 0;
    lastPeerSignalAt = now;
    recordKnownRoomMembers();
    try {
      W.ServerSend("ChatRoomChat", {
        Type: "Hidden",
        Content: PEER_SIGNAL_CONTENT,
        Sender: W.Player.MemberNumber,
        Dictionary: [{
          mod: MOD_ID,
          version: VERSION,
          channel: "dev",
          noDisplayConvert: false,
          peers: Array.from(nekoPeers.keys()).slice(0, 24),
        }],
      });
    } catch (error) {
      console.warn("[BC Neko Enhancer] failed to send peer signal", error);
    }
  }

  function cleanupNekoPeers() {
    const now = Date.now();
    if (now - lastPeerCleanupAt < 1000) return;
    lastPeerCleanupAt = now;
    for (const [memberNumber, peer] of nekoPeers) {
      if (now - peer.time > PEER_TTL) nekoPeers.delete(memberNumber);
    }
    for (const [memberNumber, hitbox] of badgeHitboxes) {
      const active = memberNumber === memberNumberOf(W.Player) || nekoPeers.has(memberNumber);
      if (now - hitbox.time > 1200 || !active) badgeHitboxes.delete(memberNumber);
    }
    for (const [memberNumber, anchor] of characterAnchors) {
      if (now - anchor.time > 3000) characterAnchors.delete(memberNumber);
    }
  }

  function maybeSpawnAtmosphere(data, message) {
    if (!data || data.Type === "Hidden" || atmosphereMessages.has(data)) return;
    const type = data.Type;
    if (!["Chat", "Whisper", "Emote", "Action", "Activity"].includes(type)) return;
    const text = String(message || data.Content || "");
    if (!ATMOSPHERE_KEYWORDS.test(text)) return;
    atmosphereMessages.add(data);
    const combo = registerAffectionCombo(data.Sender, text);
    spawnAtmosphereForMember(data.Sender, text, getRelationshipStatus(data.Sender), combo);
  }

  function getAtmosphereProfile(text, relation) {
    const value = String(text || "");
    if (/(晚安|困困|睡觉|好梦|梦里)/.test(value)) {
      return { icons: ["💤", "🌙", "💗", "🐾"], countMin: 2, countMax: 4, lifeMin: 1850, lifeMax: 2450, glow: "rgba(181, 158, 240, 0.38)" };
    }
    if (/(贴贴|蹭蹭|抱抱|亲亲|亲一口)/.test(value)) {
      return relation === "owner"
        ? { icons: ["💛", "💗", "✨", "🐾"], countMin: 3, countMax: 5, lifeMin: 1750, lifeMax: 2350, glow: "rgba(245, 194, 88, 0.42)" }
        : { icons: ["💗", "💕", "💖", "🐾"], countMin: 3, countMax: 5, lifeMin: 1750, lifeMax: 2350, glow: "rgba(244, 134, 178, 0.44)" };
    }
    if (/(欢迎|你好呀|早安|安安|欢迎回来)/.test(value)) {
      return { icons: ["🌸", "💗", "✨", "🐾"], countMin: 2, countMax: 4, lifeMin: 1650, lifeMax: 2200, glow: "rgba(244, 155, 190, 0.38)" };
    }
    if (relation === "owner") {
      return { icons: ["💛", "🐾", "✨"], countMin: 2, countMax: 4, lifeMin: 1750, lifeMax: 2300, glow: "rgba(245, 194, 88, 0.42)" };
    }
    if (relation === "lover") {
      return { icons: ["💗", "💕", "💖"], countMin: 2, countMax: 4, lifeMin: 1750, lifeMax: 2350, glow: "rgba(244, 134, 178, 0.44)" };
    }
    if (relation === "dual") {
      return { icons: ["💖", "💛", "💕", "✨"], countMin: 3, countMax: 5, lifeMin: 1850, lifeMax: 2450, glow: "rgba(242, 158, 138, 0.44)" };
    }
    return { icons: ["💗", "💕", "🐾"], countMin: 2, countMax: 3, lifeMin: 1650, lifeMax: 2200, glow: "rgba(238, 146, 182, 0.38)" };
  }

  function spawnAtmosphereForMember(sender, text = "", relation = null, comboLevel = 1) {
    if (document.hidden) return;
    const memberNumber = memberNumberOf(sender);
    const now = Date.now();
    const currentAnchor = characterAnchors.get(memberNumber);
    const anchor = currentAnchor && now - currentAnchor.time <= 3000
      ? currentAnchor : characterAnchors.get(memberNumberOf(W.Player));
    if (!anchor || now - anchor.time > 3000) return;

    const zoom = clamp(Number(anchor.zoom) || 1, 0.35, 1.5);
    const baseCharX = Number.isFinite(anchor.charX) ? anchor.charX : anchor.x - 250 * zoom;
    const baseCharY = Number.isFinite(anchor.charY) ? anchor.charY : anchor.y - 65 * zoom;
    const centerX = baseCharX + 250 * zoom;
    const profile = getAtmosphereProfile(text, relation);
    const icons = profile.icons;
    const extra = Math.max(0, Math.min(2, Number(comboLevel || 1) - 1));
    const count = profile.countMin + Math.floor(Math.random() * (profile.countMax - profile.countMin + 1)) + extra;

    for (let i = 0; i < count; i++) {
      // Frame the character's cheeks/shoulders symmetrically instead of covering eyes or shooting off top edge
      const side = (i % 2 === 0 ? -1 : 1) * (Math.random() < 0.18 ? -1 : 1);
      const offsetX = side * (68 + Math.random() * 58) * zoom + (Math.random() - 0.5) * 18 * zoom;
      const startX = clamp(centerX + offsetX, 34, 1966);
      const startY = clamp(baseCharY + (190 + Math.random() * 78) * zoom, 152, 930);
      atmosphereParticles.push({
        text: icons[Math.floor(Math.random() * icons.length)],
        x: startX,
        y: startY,
        driftX: side * (8 + Math.random() * 14) * zoom,
        sway: (7 + Math.random() * 10) * zoom,
        phase: Math.random() * Math.PI * 2,
        rise: (92 + Math.random() * 48) * zoom,
        size: (21 + Math.random() * 11) * zoom,
        glow: profile.glow,
        born: now + (i === 0 ? 0 : i * (85 + Math.floor(Math.random() * 40))),
        life: profile.lifeMin + Math.random() * (profile.lifeMax - profile.lifeMin),
      });
    }
    if (atmosphereParticles.length > 48) {
      atmosphereParticles.splice(0, atmosphereParticles.length - 48);
    }
  }

  function drawAtmosphereParticles() {
    if (!atmosphereParticles.length) return;
    const canvas = getDrawCanvas() || W.MainCanvas;
    if (!canvas || typeof canvas.save !== "function") return;
    const now = Date.now();
    const canBlit = typeof canvas.drawImage === "function";

    canvas.save();
    for (let i = atmosphereParticles.length - 1; i >= 0; i--) {
      const particle = atmosphereParticles[i];
      const age = now - particle.born;
      if (age < 0) continue;
      if (age >= particle.life) {
        atmosphereParticles.splice(i, 1);
        continue;
      }
      const progress = age / particle.life;
      const easedRise = 1 - Math.pow(1 - progress, 1.65);
      const drawX = particle.x + (particle.driftX || 0) * progress
        + Math.sin(progress * Math.PI * 2.1 + (particle.phase || 0)) * (particle.sway || 0);
      const drawY = particle.y - (particle.rise || 110) * easedRise;
      const alpha = progress < 0.16
        ? (progress / 0.16) * 0.94
        : progress > 0.62
          ? Math.max(0, ((1 - progress) / 0.38) * 0.94)
          : 0.94;
      const scale = progress < 0.18
        ? 0.54 + (progress / 0.18) * 0.52
        : 1.06 - ((progress - 0.18) / 0.82) * 0.16;
      const size = Math.max(12, particle.size * scale);

      canvas.globalAlpha = alpha;
      const sprite = canBlit ? getCanvasParticleSprite(particle.text, size, particle.glow) : null;
      if (sprite) {
        const drawDim = sprite.dim * (size / sprite.bucket);
        canvas.drawImage(sprite.canvas, drawX - drawDim / 2, drawY - drawDim / 2, drawDim, drawDim);
      } else {
        canvas.font = `${Math.round(size)}px "Segoe UI Emoji", "Noto Color Emoji", "Apple Color Emoji", sans-serif`;
        canvas.textAlign = "center";
        canvas.textBaseline = "middle";
        canvas.fillText(particle.text, drawX, drawY);
      }
    }
    canvas.restore();
  }

  function drawNekoBadgeTooltip() {
    if (W.CurrentScreen !== "ChatRoom" || typeof W.MouseIn !== "function") return;
    cleanupNekoPeers();
    const now = Date.now();
    for (const [memberNumber, hitbox] of badgeHitboxes) {
      if (now - hitbox.time > 1200) continue;
      const peer = nekoPeers.get(memberNumber);
      const isSelf = memberNumber === memberNumberOf(W.Player);
      if (!isSelf && (!peer || now - peer.time > PEER_TTL)) continue;
      if (!W.MouseIn(hitbox.x, hitbox.y, hitbox.w, hitbox.h)) continue;
      const version = isSelf ? VERSION : peer?.version || "unknown";
      const label = `🐾 ${t(isSelf ? "peer.self" : "peer.other", { version })}`;
      const width = Math.max(204, label.length * 17 + 28);
      const height = 42;
      const x = Math.max(12, Math.min(2000 - width - 12, hitbox.cx - width / 2));
      const y = Math.max(12, hitbox.cy + hitbox.h + 8);
      const ctx = getDrawCanvas();
      const theme = currentTheme();
      if (ctx && typeof ctx.quadraticCurveTo === "function") {
        ctx.save();
        ctx.shadowColor = theme.glow;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        const r = height / 2;
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + width - r, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + r);
        ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
        ctx.lineTo(x + r, y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
        ctx.fillStyle = "rgba(255, 252, 254, 0.96)";
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = theme.accent;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.font = `700 20px Arial, "Microsoft YaHei", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = theme.text;
        ctx.fillText(label, x + width / 2, y + height / 2 + 1, width - 22);
        ctx.restore();
      } else {
        if (typeof W.DrawRect === "function") W.DrawRect(x, y, width, height, theme.soft);
        if (typeof W.DrawTextFit === "function") W.DrawTextFit(label, x + width / 2, y + height / 2, width - 16, theme.text, theme.soft);
      }
      break;
    }
  }

  function scheduleDecorateChat(delay = CHAT_BACKFILL_DECORATION_DELAY, force = false) {
    const now = Date.now();
    if (!force && now - lastDecorateFullScanAt < CHAT_BACKFILL_DECORATION_INTERVAL) return;
    if (!force && decorateTimer) return;
    clearTimeout(decorateTimer);
    decorateTimer = setTimeout(() => {
      decorateTimer = 0;
      if (document.hidden) return;
      if (!force && Date.now() - lastDecorateFullScanAt < CHAT_BACKFILL_DECORATION_INTERVAL) return;
      lastDecorateFullScanAt = Date.now();
      decorateExistingChat();
    }, delay);
  }

  function collectChatMessageNodes(root = null) {
    if (!root) {
      const log = document.getElementById("TextAreaChatLog");
      if (!log) return [];
      // Walk backwards so a long chat log only visits the most recent messages.
      const recent = [];
      const walker = document.createTreeWalker(log, NodeFilter.SHOW_ELEMENT);
      while (walker.lastChild()) { /* Find the last descendant. */ }
      for (let node = walker.currentNode; node && node !== log; node = walker.previousNode()) {
        if (node.classList.contains("ChatMessage")) recent.push(node);
        if (recent.length >= RECENT_CHAT_DECORATION_LIMIT) break;
      }
      return recent.reverse();
    }
    const nodes = [];
    if (root instanceof Element && root.classList?.contains("ChatMessage")) nodes.push(root);
    if (root.querySelectorAll) nodes.push(...root.querySelectorAll(".ChatMessage"));
    return nodes;
  }

  function decorateExistingChat(root = null, nodes = collectChatMessageNodes(root)) {
    nodes.forEach((div) => {
      decorateMessage(div, {
        Type: div.className.match(/ChatMessage(Chat|Whisper|Emote|Action|Activity|ServerMessage|LocalMessage)/)?.[1],
        Sender: Number(div.dataset.sender),
      });
    });
  }

  function decorateAddedChatNode(node) {
    if (!(node instanceof Element)) return false;
    const nodes = collectChatMessageNodes(node);
    if (!nodes.length) return false;
    decorateExistingChat(node, nodes);
    return true;
  }

  function pawRain(type = "Chat") {
    if (document.hidden) return;
    const icons = type === "Whisper" ? ["💗", "🐾", "💌"] : type === "Emote" ? ["🐾", "💕", "ฅ"] : ["🐾", "💗", "💖"];
    const count = Math.min(type === "Action" ? 12 : 20, 60 - activePawDrops.size);
    if (count <= 0) return;
    const fragment = document.createDocumentFragment();
    const drops = [];
    for (let i = 0; i < count; i++) {
      const drop = document.createElement("span");
      drop.className = "bcn-rain-drop";
      drop.textContent = icons[Math.floor(Math.random() * icons.length)];
      drop.style.left = `${Math.random() * 96 + 2}vw`;
      drop.style.animationDuration = `${2.8 + Math.random() * 2.8}s`;
      drop.style.animationDelay = `${Math.random() * 0.45}s`;
      drop.style.fontSize = `${18 + Math.random() * 24}px`;
      fragment.appendChild(drop);
      activePawDrops.add(drop);
      drops.push(drop);
    }
    document.body.appendChild(fragment);
    setTimeout(() => {
      for (const drop of drops) {
        drop.remove();
        activePawDrops.delete(drop);
      }
    }, 6500);
  }

  function showToast(text) {
    let toast = document.getElementById("bcn-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "bcn-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = `♪ ${text}`;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function getChatInput() {
    return document.getElementById("InputChat")
      || document.querySelector("textarea[name='InputChat']")
      || document.querySelector("textarea")
      || document.querySelector("input[type='text']");
  }

  const IMAGE_UPLOAD_I18N = {
    "zh-CN": {
      enabled: "图片拖放上传已开启喵~",
      disabled: "图片拖放上传已关闭。",
      enableFirst: "请先使用 /neko image on 开启图片上传。",
      pasteEnabled: "剪贴板图片上传已开启喵~",
      pasteDisabled: "剪贴板图片上传已关闭。",
      busy: "上一批图片还在上传，请稍等喵。",
      chatOnly: "请进入聊天室后再上传图片喵。",
      noInput: "没有找到聊天输入框喵。",
      invalidType: "{name} 不是支持的图片格式。",
      tooLarge: "{name} 超过 {limit} 的大小限制。",
      tooMany: "一次最多上传 {count} 张图片，已忽略其余文件。",
      uploading: "正在通过 {host} 上传第 {index}/{total} 张：{name}",
      failed: "{name} 上传失败：{error}",
      allFailed: "这批图片都没有上传成功。",
      inserted: "已把 {count} 个图片链接追加到聊天输入框，请确认后手动发送喵~",
      hostChanged: "图片图床已切换为 {host}（预计保存 {retention}）。",
      unknownHost: "未知图床：{host}。可用：{hosts}",
      pickerOpened: "请选择要上传的图片喵~",
      privacy: "图片会原样上传到第三方图床，可能包含 EXIF 等元数据；获得链接的人均可访问。",
      status: [
        "[猫娘图片上传]",
        "拖放上传：{enabled}",
        "剪贴板上传：{paste}",
        "当前图床：{host} | 预计保存：{retention}",
        "限制：每次最多 {maxFiles} 张；单张最大 {maxSize}",
        "图片上传成功后只会写入聊天框，不会自动发送。",
      ],
      help: [
        "[猫娘帮助 / image]",
        "/neko image on|off|status",
        "/neko image host litterbox|uguu|imgbb|tmpfiles|cloudflare",
        "/neko image paste on|off",
        "/neko image pick  - 打开文件选择器",
        "启用后可把桌面图片拖到聊天输入框，也可在输入框聚焦时粘贴图片。",
      ],
      mainHint: "图片上传：/neko image help",
      settingsButton: "猫娘图片与互动",
      settingsTitle: "猫 娘 图 片 与 互 动",
      settingsEnabled: "拖放上传",
      settingsPaste: "剪贴板上传",
      settingsHost: "当前图床：{host}",
      settingsPick: "选择图片",
      settingsOn: "开启",
      settingsOff: "关闭",
      settingsBack: "返回",
      settingsHint: "拖放到聊天输入框，上传完成后由你确认并手动发送。",
      settingsPrivacy: "隐私提醒：原图会发送给第三方图床，可能包含图片元数据。",
    },
    en: {
      enabled: "Image drag-and-drop upload enabled, meow~",
      disabled: "Image drag-and-drop upload disabled.",
      enableFirst: "Enable image upload first with /neko image on.",
      pasteEnabled: "Clipboard image upload enabled, meow~",
      pasteDisabled: "Clipboard image upload disabled.",
      busy: "The previous image batch is still uploading. Please wait, meow.",
      chatOnly: "Enter a chat room before uploading images, meow.",
      noInput: "The chat input is not available, meow.",
      invalidType: "{name} is not a supported image format.",
      tooLarge: "{name} exceeds the {limit} size limit.",
      tooMany: "At most {count} images can be uploaded at once; the rest were ignored.",
      uploading: "Uploading image {index}/{total} through {host}: {name}",
      failed: "Upload failed for {name}: {error}",
      allFailed: "None of the images in this batch uploaded successfully.",
      inserted: "Added {count} image link(s) to the chat input. Review them before sending, meow~",
      hostChanged: "Image host changed to {host} (expected retention: {retention}).",
      unknownHost: "Unknown image host: {host}. Available: {hosts}",
      pickerOpened: "Choose images to upload, meow~",
      privacy: "Images are uploaded unchanged to a third-party host and may contain EXIF metadata. Anyone with the link can access them.",
      status: [
        "[Neko image upload]",
        "Drag-and-drop upload: {enabled}",
        "Clipboard upload: {paste}",
        "Current host: {host} | Expected retention: {retention}",
        "Limits: {maxFiles} images per batch; {maxSize} per image",
        "Successful uploads are inserted into chat and are never sent automatically.",
      ],
      help: [
        "[Neko help / image]",
        "/neko image on|off|status",
        "/neko image host litterbox|uguu|imgbb|tmpfiles|cloudflare",
        "/neko image paste on|off",
        "/neko image pick  - open the file picker",
        "When enabled, drop desktop images onto the chat input or paste while the chat input is focused.",
      ],
      mainHint: "Image upload: /neko image help",
      settingsButton: "Neko image & activities",
      settingsTitle: "N E K O   I M A G E   &   A C T I V I T I E S",
      settingsEnabled: "Drag-and-drop upload",
      settingsPaste: "Clipboard upload",
      settingsHost: "Current host: {host}",
      settingsPick: "Choose images",
      settingsOn: "On",
      settingsOff: "Off",
      settingsBack: "Back",
      settingsHint: "Drop onto the chat input. You review and send the uploaded links yourself.",
      settingsPrivacy: "Privacy: original files go to a third-party host and may contain image metadata.",
    },
  };

  function imageUploadText(key, params = {}) {
    const locale = resolveUiLocale() === "zh-CN" ? "zh-CN" : "en";
    const value = IMAGE_UPLOAD_I18N[locale]?.[key] ?? IMAGE_UPLOAD_I18N.en[key] ?? key;
    return Array.isArray(value)
      ? value.map((line) => formatTemplate(line, params))
      : formatTemplate(value, params);
  }

  const NEKO_ACTIVITY_I18N = {
    "zh-CN": {
      button: "用尾巴缠住对方",
      action: "用尾巴缠住对方的尾巴",
      message: "{actor}轻轻探出尾巴，用尾巴紧紧缠住了{target}的尾巴，尾巴尖还满足地蹭了蹭喵~",
      unavailable: "当前无法执行尾巴互缠动作，请确认双方都装备了尾巴。",
      help: [
        "[猫娘帮助 / activity]",
        "动作会在插件启动完成后尝试注册一次，不提供运行时开关或自动重试。",
        "在目标的臀部/尾巴区域打开互动动作，可看到“用尾巴缠住对方”。",
        "双方都需要装备可识别的尾巴；动作只发送叙述，不改变角色物品。",
      ],
      mainHint: "游戏互动动作：/neko activity help",
    },
    en: {
      button: "Entwine tails",
      action: "Entwine their tail with yours",
      message: "{actor} gently reaches out with their tail and winds it tightly around {target}'s tail, the tip giving a satisfied little nuzzle, meow~",
      unavailable: "Tail entwining is unavailable. Make sure both characters have a recognized tail.",
      help: [
        "[Neko help / activity]",
        "The activity is registered once after startup, with no runtime toggle or automatic retry.",
        "Open activities on the target's butt/tail area to find “Entwine tails”.",
        "Both characters need a recognized tail. The activity sends narration only and changes no items.",
      ],
      mainHint: "Game activities: /neko activity help",
    },
  };

  function nekoActivityText(key, params = {}) {
    const locale = resolveUiLocale() === "zh-CN" ? "zh-CN" : "en";
    const value = NEKO_ACTIVITY_I18N[locale]?.[key] ?? NEKO_ACTIVITY_I18N.en[key] ?? key;
    return Array.isArray(value)
      ? value.map((line) => formatTemplate(line, params))
      : formatTemplate(value, params);
  }

  function characterHasRecognizedTail(character) {
    return Array.isArray(character?.Appearance) && character.Appearance.some((item) => {
      const group = String(item?.Asset?.Group?.Name || "");
      const asset = String(item?.Asset?.Name || "");
      if (/hair|ponytail/i.test(group)) return false;
      if (/tail|尾巴|尾飾|尾饰/i.test(group)) return true;
      return /^(ItemButt|ItemPelvis)$/i.test(group) && /tail|尾巴|尾飾|尾饰/i.test(asset);
    });
  }

  function findChatRoomCharacter(memberNumber) {
    const numeric = Number(memberNumber);
    return Array.isArray(W.ChatRoomCharacter)
      ? W.ChatRoomCharacter.find((character) => Number(character?.MemberNumber) === numeric) || null
      : null;
  }

  function makeTailEntwineActionPayload(target) {
    const actorName = getCharacterName(W.Player);
    const targetName = getCharacterName(target);
    const fallback = nekoActivityText("message", { actor: actorName, target: targetName });
    return {
      Type: "Action",
      Content: NEKO_ACTIVITY_CUSTOM_ACTION,
      Dictionary: [
        { Tag: `MISSING TEXT IN "Interface.csv": ${NEKO_ACTIVITY_CUSTOM_ACTION}`, Text: fallback },
        {
          Tag: NEKO_ACTIVITY_MESSAGE_TAG,
          data: JSON.stringify({
            id: NEKO_TAIL_ENTWINE_ACTIVITY_ID,
            actor: actorName,
            target: targetName,
          }),
        },
      ],
    };
  }

  function rewriteNekoActivityMessage(data) {
    const dictionary = Array.isArray(data?.Dictionary) ? data.Dictionary : null;
    if (!dictionary) return false;
    const marker = dictionary.find((entry) => entry?.Tag === NEKO_ACTIVITY_MESSAGE_TAG && typeof entry.data === "string");
    if (!marker || marker.data.length > 1200) return false;
    try {
      const payload = JSON.parse(marker.data);
      if (payload?.id !== NEKO_TAIL_ENTWINE_ACTIVITY_ID) return false;
      const actor = String(payload.actor || "").slice(0, 80);
      const target = String(payload.target || "").slice(0, 80);
      if (!actor || !target) return false;
      const localized = nekoActivityText("message", { actor, target });
      const custom = dictionary.find((entry) => String(entry?.Tag || "").includes(NEKO_ACTIVITY_CUSTOM_ACTION));
      if (custom) custom.Text = localized;
      else data.Content = localized;
      return true;
    } catch {
      return false;
    }
  }

  function outgoingNekoActivityName(message, payload) {
    if (message !== "ChatRoomChat" || payload?.Type !== "Activity") return "";
    return String(payload.Dictionary?.find((entry) => entry?.ActivityName)?.ActivityName || "");
  }

  function rewriteOutgoingNekoActivity(message, payload) {
    const activityName = outgoingNekoActivityName(message, payload);
    if (activityName !== NEKO_TAIL_ENTWINE_ACTIVITY_ID) return null;
    const targetMemberNumber = payload.Dictionary?.find((entry) => entry?.TargetCharacter)?.TargetCharacter;
    const target = findChatRoomCharacter(targetMemberNumber);
    if (!target || Number(target.MemberNumber) === Number(W.Player?.MemberNumber)) return null;
    if (!characterHasRecognizedTail(W.Player) || !characterHasRecognizedTail(target)) return null;
    return makeTailEntwineActionPayload(target);
  }

  function nekoActivityDictionaryEntries() {
    return new Map([
      [`Activity${NEKO_TAIL_ENTWINE_ACTIVITY_ID}`, nekoActivityText("button")],
      [`Label-ChatOther-ItemButt-${NEKO_TAIL_ENTWINE_ACTIVITY_ID}`, nekoActivityText("button")],
      [`ChatOther-ItemButt-${NEKO_TAIL_ENTWINE_ACTIVITY_ID}`, nekoActivityText("action")],
    ]);
  }

  function injectNekoActivityDictionary() {
    const entries = nekoActivityDictionaryEntries();
    try {
      if (typeof ActivityDictionary !== "undefined" && Array.isArray(ActivityDictionary)) {
        for (const [key, value] of entries) {
          const existing = ActivityDictionary.find((entry) => Array.isArray(entry) && entry[0] === key);
          if (existing) existing[1] = value;
          else ActivityDictionary.push([key, value]);
        }
      }
    } catch {}
    if (nekoActivityTextCache?.cache) {
      for (const [key, value] of entries) nekoActivityTextCache.cache[key] = value;
    }
  }

  function installNekoActivityDictionary() {
    injectNekoActivityDictionary();
    if (nekoActivityDictionaryInstalled) return true;
    try {
      if (typeof TextPrefetchFile !== "function" || typeof ScreenFileGetPath !== "function") return true;
      nekoActivityTextCache = TextPrefetchFile(ScreenFileGetPath("ActivityDictionary.csv", "Character", "Preference"));
      if (!nekoActivityTextCache) return true;
      const inject = () => injectNekoActivityDictionary();
      if (typeof nekoActivityTextCache.onRebuild === "function") nekoActivityTextCache.onRebuild(inject, true);
      else inject();
      nekoActivityDictionaryInstalled = true;
      return true;
    } catch {
      return true;
    }
  }

  function getNekoActivityList() {
    try {
      if (typeof ActivityFemale3DCG !== "undefined" && Array.isArray(ActivityFemale3DCG)) return ActivityFemale3DCG;
    } catch {}
    return Array.isArray(W.ActivityFemale3DCG) ? W.ActivityFemale3DCG : null;
  }

  function registerNekoGameActivities() {
    const activities = getNekoActivityList();
    if (!activities) return false;
    const existingIndex = activities.findIndex((activity) => activity?.Name === NEKO_TAIL_ENTWINE_ACTIVITY_ID);
    installNekoActivityDictionary();
    if (existingIndex >= 0) return true;
    activities.push({
      Name: NEKO_TAIL_ENTWINE_ACTIVITY_ID,
      ActivityID: NEKO_TAIL_ENTWINE_ACTIVITY_NUMERIC_ID,
      MaxProgress: 30,
      MaxProgressSelf: 0,
      Prerequisite: Object.values(NEKO_ACTIVITY_PREREQUISITES),
      Target: ["ItemButt"],
    });
    console.log("[BC 猫娘增强] 尾巴互缠动作已注册");
    return true;
  }

  function patchNekoActivityHooks() {
    if (!bcModApi) return false;
    if (!nekoActivityHooksPatched) {
      try {
        bcModApi.hookFunction("ActivityCheckPrerequisite", 4, (args, next) => {
          const prerequisite = args[0];
          if (prerequisite === NEKO_ACTIVITY_PREREQUISITES.actorTail) return characterHasRecognizedTail(args[1]);
          if (prerequisite === NEKO_ACTIVITY_PREREQUISITES.targetTail) return characterHasRecognizedTail(args[2]);
          return next(args);
        });
        nekoActivityHooksPatched = true;
      } catch (error) {
        console.warn("[BC 猫娘增强] 互动动作前置条件 hook 尚未就绪:", error);
        return false;
      }
    }

    if (!nekoActivityButtonHookAttempted) {
      nekoActivityButtonHookAttempted = true;
      try {
        bcModApi.hookFunction("ElementButton.CreateForActivity", 4, (args, next) => {
          if (args[1]?.Activity?.Name === NEKO_TAIL_ENTWINE_ACTIVITY_ID) {
            args[4] = args[4] || {};
            args[4].image = NEKO_ACTIVITY_ICON_URL;
          }
          return next(args);
        });
      } catch (error) {
        console.warn("[BC 猫娘增强] 互动动作图标 hook 不可用，继续使用游戏默认按钮:", error);
      }
    }
    return true;
  }

  function initializeNekoGameActivityOnce() {
    if (nekoActivityInitializationAttempted) return true;
    if (!bcModApi || !getNekoActivityList()) return false;
    if (nekoActivityInitRetries >= 20) {
      nekoActivityInitializationAttempted = true;
      console.warn("[BC 猫娘增强] 尾巴互缠动作多次等待后仍未就绪，本次页面停止重试");
      return false;
    }
    nekoActivityInitRetries += 1;
    if (!patchNekoActivityHooks() || !registerNekoGameActivities()) {
      return false;
    }
    nekoActivityInitializationAttempted = true;
    return true;
  }

  function handleNekoGameActivityCommand() {
    sendNekoCommandNotice(nekoActivityText("help"));
    return true;
  }

  function currentImageUploadHost() {
    return IMAGE_UPLOAD_HOSTS[config.imageUploadHost] || IMAGE_UPLOAD_HOSTS.litterbox;
  }

  function formatImageUploadBytes(bytes) {
    const megabytes = Number(bytes || 0) / (1024 * 1024);
    return `${Number.isInteger(megabytes) ? megabytes : megabytes.toFixed(1)}MB`;
  }

  function isSupportedImageFile(file) {
    if (!file) return false;
    const type = String(file.type || "").toLowerCase();
    if (type && IMAGE_UPLOAD_VALID_TYPES.has(type)) return true;
    const extension = String(file.name || "").split(".").pop()?.toLowerCase() || "";
    return IMAGE_UPLOAD_VALID_EXTENSIONS.has(extension);
  }

  function normalizeImageUploadUrl(value) {
    const url = String(value || "").trim();
    if (!/^https:\/\//i.test(url)) throw new Error("upload service returned an invalid URL");
    return url;
  }

  function insertImageUploadUrls(urls) {
    const input = getChatInput();
    if (!input) {
      sendNekoCommandNotice(imageUploadText("noInput"));
      return false;
    }
    const payload = urls.map((url) => `(${url})`).join(" ");
    const oldValue = input.value || "";
    const start = Number.isFinite(input.selectionStart) ? input.selectionStart : oldValue.length;
    const end = Number.isFinite(input.selectionEnd) ? input.selectionEnd : oldValue.length;
    const before = oldValue.slice(0, start);
    const after = oldValue.slice(end);
    const prefix = before && !/\s$/.test(before) ? " " : "";
    const suffix = after && !/^\s/.test(after) ? " " : "";
    input.value = `${before}${prefix}${payload}${suffix}${after}`;
    input.dispatchEvent(new InputEvent("input", { bubbles: true }));
    input.focus();
    const cursor = before.length + prefix.length + payload.length;
    input.setSelectionRange?.(cursor, cursor);
    return true;
  }

  async function imageUploadFetch(url, options = {}) {
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const timeout = controller ? setTimeout(() => controller.abort(), 120000) : 0;
    try {
      return await fetch(url, { ...options, signal: controller?.signal });
    } catch (error) {
      if (error?.name === "AbortError") throw new Error("upload timed out");
      throw error;
    } finally {
      if (timeout) clearTimeout(timeout);
    }
  }

  async function uploadImageToLitterbox(file) {
    const form = new FormData();
    form.append("reqtype", "fileupload");
    form.append("time", "12h");
    form.append("fileToUpload", file);
    const response = await imageUploadFetch("https://litterbox.catbox.moe/resources/internals/api.php", {
      method: "POST",
      body: form,
    });
    const text = (await response.text()).trim();
    if (!response.ok) throw new Error(`HTTP ${response.status}${text ? `: ${text.slice(0, 120)}` : ""}`);
    return normalizeImageUploadUrl(text);
  }

  async function uploadImageToUguu(file) {
    const form = new FormData();
    form.append("files[]", file);
    const response = await imageUploadFetch("https://bc-img-upload-uguu.awdrrawd1.workers.dev/", {
      method: "POST",
      body: form,
    });
    const json = await response.json().catch(() => null);
    if (!response.ok) throw new Error(json?.description || `HTTP ${response.status}`);
    if (!json?.success || !json.files?.[0]?.url) throw new Error(json?.description || "Uguu returned no URL");
    return normalizeImageUploadUrl(json.files[0].url);
  }

  async function uploadImageToImgBB(file) {
    const form = new FormData();
    form.append("file", file);
    form.append("expiration", "43200");
    const response = await imageUploadFetch("https://bc-img-upload-imgbb.awdrrawd1.workers.dev/", {
      method: "POST",
      body: form,
    });
    const text = await response.text();
    const json = JSON.parse(text);
    if (!response.ok) throw new Error(json?.error || `HTTP ${response.status}`);
    if (!json?.success || !json.link) throw new Error(json?.error || "ImgBB returned no URL");
    return normalizeImageUploadUrl(json.link);
  }

  async function uploadImageToTmpFiles(file) {
    const form = new FormData();
    form.append("file", file);
    const response = await imageUploadFetch("https://tmpfiles.org/api/v1/upload", {
      method: "POST",
      body: form,
    });
    const json = await response.json().catch(() => null);
    if (!response.ok) throw new Error(json?.message || `HTTP ${response.status}`);
    const url = json?.data?.url;
    if (!url) throw new Error("TmpFiles returned no URL");
    return normalizeImageUploadUrl(String(url).replace("tmpfiles.org/", "tmpfiles.org/dl/"));
  }

  async function uploadImageToCloudflare(file) {
    const form = new FormData();
    form.append("file", file);
    const response = await imageUploadFetch("https://liko-image-upload-cloudflare.awdrrawd1.workers.dev", {
      method: "POST",
      body: form,
    });
    const json = await response.json().catch(() => null);
    if (!response.ok) throw new Error(json?.error || `HTTP ${response.status}`);
    if (!json?.success || !json.url) throw new Error(json?.error || "Cloudflare R2 returned no URL");
    return normalizeImageUploadUrl(json.url);
  }

  async function uploadImageFile(file, hostId = config.imageUploadHost) {
    if (hostId === "uguu") return uploadImageToUguu(file);
    if (hostId === "imgbb") return uploadImageToImgBB(file);
    if (hostId === "tmpfiles") return uploadImageToTmpFiles(file);
    if (hostId === "cloudflare") return uploadImageToCloudflare(file);
    return uploadImageToLitterbox(file);
  }

  function ensureImageUploadPrivacyNotice() {
    if (config.imageUploadPrivacyAcknowledged) return;
    config.imageUploadPrivacyAcknowledged = true;
    saveConfig();
    sendNekoCommandNotice(imageUploadText("privacy"), 30000);
  }

  async function uploadImageFiles(files) {
    if (W.CurrentScreen !== "ChatRoom") {
      sendNekoCommandNotice(imageUploadText("chatOnly"));
      return false;
    }
    if (!getChatInput()) {
      sendNekoCommandNotice(imageUploadText("noInput"));
      return false;
    }
    if (imageUploadBusy) {
      showToast(imageUploadText("busy"));
      return false;
    }

    const sourceFiles = Array.from(files || []);
    if (sourceFiles.length > IMAGE_UPLOAD_MAX_FILES) {
      sendNekoCommandNotice(imageUploadText("tooMany", { count: IMAGE_UPLOAD_MAX_FILES }));
    }
    const hostId = config.imageUploadHost;
    const host = IMAGE_UPLOAD_HOSTS[hostId] || IMAGE_UPLOAD_HOSTS.litterbox;
    const accepted = [];
    for (const file of sourceFiles.slice(0, IMAGE_UPLOAD_MAX_FILES)) {
      if (!isSupportedImageFile(file)) {
        sendNekoCommandNotice(imageUploadText("invalidType", { name: file?.name || "image" }));
        continue;
      }
      if (Number(file.size || 0) > host.maxBytes) {
        sendNekoCommandNotice(imageUploadText("tooLarge", {
          name: file.name || "image",
          limit: formatImageUploadBytes(host.maxBytes),
        }));
        continue;
      }
      accepted.push(file);
    }
    if (!accepted.length) return false;

    ensureImageUploadPrivacyNotice();
    imageUploadBusy = true;
    const urls = [];
    try {
      for (let index = 0; index < accepted.length; index++) {
        const file = accepted[index];
        showToast(imageUploadText("uploading", {
          host: host.label,
          index: index + 1,
          total: accepted.length,
          name: file.name || "image",
        }));
        try {
          urls.push(await uploadImageFile(file, hostId));
        } catch (error) {
          sendNekoCommandNotice(imageUploadText("failed", {
            name: file.name || "image",
            error: String(error?.message || error || "unknown error").slice(0, 180),
          }));
        }
      }
    } finally {
      imageUploadBusy = false;
    }

    if (!urls.length) {
      sendNekoCommandNotice(imageUploadText("allFailed"));
      return false;
    }
    if (!insertImageUploadUrls(urls)) return false;
    sendNekoCommandNotice(imageUploadText("inserted", { count: urls.length }));
    return true;
  }

  function imageUploadHasFiles(event) {
    return Array.from(event?.dataTransfer?.types || []).includes("Files");
  }

  function isImageUploadDropTarget(target) {
    const input = getChatInput();
    if (input && (target === input || input.contains?.(target))) return true;
    const chatLog = document.getElementById("TextAreaChatLog");
    return !!(chatLog && target instanceof Node && chatLog.contains(target));
  }

  function markImageUploadDragActive() {
    document.body?.classList.add("bcn-image-drag-active");
    clearTimeout(imageDragTimer);
    imageDragTimer = setTimeout(() => document.body?.classList.remove("bcn-image-drag-active"), 180);
  }

  function clearImageUploadDragActive() {
    clearTimeout(imageDragTimer);
    imageDragTimer = 0;
    document.body?.classList.remove("bcn-image-drag-active");
  }

  function createImageUploadFileInput() {
    let input = document.getElementById("bcn-image-upload-input");
    if (input) return input;
    input = document.createElement("input");
    input.id = "bcn-image-upload-input";
    input.type = "file";
    input.accept = "image/jpeg,image/png,image/gif,image/bmp,image/webp";
    input.multiple = true;
    input.hidden = true;
    input.addEventListener("change", () => {
      const files = Array.from(input.files || []);
      input.value = "";
      if (files.length) void uploadImageFiles(files);
    });
    document.body.appendChild(input);
    return input;
  }

  function openImageUploadFilePicker() {
    if (!config.imageUploadEnabled) {
      showToast(imageUploadText("enableFirst"));
      return false;
    }
    if (W.CurrentScreen !== "ChatRoom") {
      showToast(imageUploadText("chatOnly"));
      return false;
    }
    showToast(imageUploadText("pickerOpened"));
    createImageUploadFileInput().click();
    return true;
  }

  function bindImageUploadEvents() {
    if (imageUploadEventsBound) return;
    imageUploadEventsBound = true;

    document.addEventListener("dragover", (event) => {
      if (!config.imageUploadEnabled || W.CurrentScreen !== "ChatRoom") return;
      if (!imageUploadHasFiles(event) || !isImageUploadDropTarget(event.target)) return;
      event.preventDefault();
      event.stopPropagation();
      if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
      markImageUploadDragActive();
    });

    document.addEventListener("drop", (event) => {
      if (!config.imageUploadEnabled || W.CurrentScreen !== "ChatRoom") return;
      if (!event.dataTransfer?.files?.length || !isImageUploadDropTarget(event.target)) return;
      event.preventDefault();
      event.stopPropagation();
      clearImageUploadDragActive();
      void uploadImageFiles(event.dataTransfer.files);
    });

    document.addEventListener("paste", (event) => {
      if (!config.imageUploadEnabled || !config.imagePasteEnabled || W.CurrentScreen !== "ChatRoom") return;
      const input = getChatInput();
      if (!input || document.activeElement !== input || !event.clipboardData) return;
      const files = Array.from(event.clipboardData.items || [])
        .filter((item) => String(item.type || "").startsWith("image/"))
        .map((item) => item.getAsFile())
        .filter(Boolean);
      if (!files.length) return;
      event.preventDefault();
      event.stopPropagation();
      void uploadImageFiles(files);
    });
  }

  function setImageUploadEnabled(enabled) {
    config.imageUploadEnabled = !!enabled;
    saveConfig();
    if (enabled) ensureImageUploadPrivacyNotice();
    else clearImageUploadDragActive();
    showToast(imageUploadText(enabled ? "enabled" : "disabled"));
    return true;
  }

  function setImagePasteEnabled(enabled) {
    config.imagePasteEnabled = !!enabled;
    saveConfig();
    showToast(imageUploadText(enabled ? "pasteEnabled" : "pasteDisabled"));
    return true;
  }

  function setImageUploadHost(hostId) {
    const normalized = String(hostId || "").trim().toLowerCase();
    if (!IMAGE_UPLOAD_HOST_IDS.includes(normalized)) {
      sendNekoCommandNotice(imageUploadText("unknownHost", {
        host: normalized || "-",
        hosts: IMAGE_UPLOAD_HOST_IDS.join(" / "),
      }));
      return false;
    }
    config.imageUploadHost = normalized;
    saveConfig();
    const host = currentImageUploadHost();
    showToast(imageUploadText("hostChanged", { host: host.label, retention: host.retention }));
    return true;
  }

  function getImageUploadStatusLines() {
    const host = currentImageUploadHost();
    return imageUploadText("status", {
      enabled: imageUploadText(config.imageUploadEnabled ? "settingsOn" : "settingsOff"),
      paste: imageUploadText(config.imagePasteEnabled ? "settingsOn" : "settingsOff"),
      host: host.label,
      retention: host.retention,
      maxFiles: IMAGE_UPLOAD_MAX_FILES,
      maxSize: formatImageUploadBytes(host.maxBytes),
    });
  }

  function handleImageUploadCommand(args = []) {
    const action = String(args[0] || "help").trim().toLowerCase();
    if (["on", "open", "enable", "开启", "开"].includes(action)) return setImageUploadEnabled(true);
    if (["off", "close", "disable", "关闭", "关"].includes(action)) return setImageUploadEnabled(false);
    if (action === "status" || action === "状态") {
      sendNekoCommandNotice(getImageUploadStatusLines());
      return true;
    }
    if (action === "host" || action === "web" || action === "图床") {
      if (!args[1]) {
        sendNekoCommandNotice(getImageUploadStatusLines());
        return true;
      }
      return setImageUploadHost(args[1]);
    }
    if (action === "paste" || action === "粘贴" || action === "貼上") {
      const value = String(args[1] || "status").toLowerCase();
      if (["on", "open", "enable", "开启", "开"].includes(value)) return setImagePasteEnabled(true);
      if (["off", "close", "disable", "关闭", "关"].includes(value)) return setImagePasteEnabled(false);
      sendNekoCommandNotice(getImageUploadStatusLines());
      return true;
    }
    if (action === "pick" || action === "upload" || action === "选择" || action === "上传") {
      return openImageUploadFilePicker();
    }
    sendNekoCommandNotice(imageUploadText("help"));
    return true;
  }

  function updateTailMoodUi() {
    const badge = document.getElementById("bcn-tail-meter");
    if (!badge) return;
    badge.textContent = `${tailMoodCount}/${TAIL_MOOD_MAX}`;
    badge.dataset.full = tailMoodCount >= TAIL_MOOD_MAX ? "1" : "0";
    badge.title = t("dev.tailMeter.title", {
      count: tailMoodCount,
      max: TAIL_MOOD_MAX,
      tail: habitProfile.tail,
      style: habitStyleLabel(),
    });
  }

  function triggerTailMoodBurst(reason = "") {
    tailMoodCount = 0;
    updateTailMoodUi();
    pawRain("Chat");
    spawnAtmosphereForMember(W.Player, "抱抱 贴贴 亲亲", null, 3);
    showToast(reason ? t("dev.tailMeter.burstReason", { reason }) : t("dev.tailMeter.burst"));
  }

  function incrementTailMood(reason = "") {
    tailMoodCount = Math.min(TAIL_MOOD_MAX, tailMoodCount + 1);
    updateTailMoodUi();
    if (tailMoodCount >= TAIL_MOOD_MAX) triggerTailMoodBurst(reason);
  }

  function registerAffectionCombo(sender, text) {
    if (!AFFECTION_KEYWORDS.test(String(text || ""))) return 0;
    const now = Date.now();
    const senderNumber = memberNumberOf(sender) || 0;
    if (senderNumber && intimacyCombo.sender === senderNumber && now - intimacyCombo.lastAt <= AFFECTION_COMBO_WINDOW) {
      intimacyCombo.count = Math.min(3, intimacyCombo.count + 1);
    } else if (!senderNumber && now - intimacyCombo.lastAt <= AFFECTION_COMBO_WINDOW) {
      intimacyCombo.count = Math.min(3, intimacyCombo.count + 1);
    } else {
      intimacyCombo.count = 1;
    }
    intimacyCombo.lastAt = now;
    intimacyCombo.sender = senderNumber;
    return intimacyCombo.count;
  }

  function maybeReactToIncomingAffection(data, text) {
    if (!data || isOwnSender(data?.Sender) || !AFFECTION_KEYWORDS.test(String(text || ""))) return;
    const now = Date.now();
    if (now - affectionReactionAt < AFFECTION_REACTION_COOLDOWN) return;
    affectionReactionAt = now;
    const lines = tLines("dev.affectionReactions");
    showToast(lines[Math.floor(Math.random() * lines.length)]);
    spawnAtmosphereForMember(W.Player, "贴贴 抱抱", getRelationshipStatus(data.Sender), 2);
  }

  function collectReplySuggestions(text) {
    const value = String(text || "");
    const suggestions = [];
    for (const entry of experimentalReplySuggestionLibrary()) {
      if (!entry?.pattern?.test?.(value)) continue;
      for (const reply of entry.replies || []) {
        if (reply && !suggestions.includes(reply)) suggestions.push(reply);
      }
    }
    return suggestions.slice(0, 4);
  }

  function renderReplySuggestions() {
    const panel = document.getElementById("bcn-panel");
    const wrap = document.getElementById("bcn-reply-suggestions");
    if (!panel || !wrap) return;
    const signature = JSON.stringify([resolveUiLocale(), activeReplySuggestions]);
    if (lastReplyElement === wrap && lastReplySignature === signature) return;
    lastReplyElement = wrap;
    lastReplySignature = signature;
    wrap.innerHTML = "";
    panel.classList.toggle("has-replies", activeReplySuggestions.length > 0);
    if (!activeReplySuggestions.length) return;
    const title = document.createElement("div");
    title.className = "bcn-reply-title";
    title.textContent = t("dev.suggestions.title");
    wrap.appendChild(title);
    activeReplySuggestions.forEach((reply) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "bcn-reply-chip";
      button.textContent = reply;
      button.title = t("dev.suggestions.insertTitle");
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        insertReplySuggestion(reply);
      });
      wrap.appendChild(button);
    });
  }

  function hideReplySuggestions() {
    activeReplySuggestions = [];
    clearTimeout(replySuggestionTimer);
    replySuggestionTimer = 0;
    renderReplySuggestions();
  }

  function showReplySuggestions(suggestions, duration = REPLY_SUGGESTION_DURATION) {
    activeReplySuggestions = Array.from(new Set((suggestions || []).filter(Boolean))).slice(0, 4);
    renderReplySuggestions();
    clearTimeout(replySuggestionTimer);
    if (!activeReplySuggestions.length) return;
    replySuggestionTimer = setTimeout(() => hideReplySuggestions(), duration);
  }

  function insertReplySuggestion(text) {
    const input = getChatInput();
    if (!input) {
      showToast(t("dev.suggestions.chatMissing"));
      return;
    }
    const oldValue = input.value || "";
    const glue = oldValue && !/\s$/.test(oldValue) ? " " : "";
    input.value = `${oldValue}${glue}${text}`;
    input.dispatchEvent(new InputEvent("input", { bubbles: true }));
    input.focus();
    if (typeof input.setSelectionRange === "function") {
      const pos = input.value.length;
      input.setSelectionRange(pos, pos);
    }
    showToast(t("dev.suggestions.inserted"));
    hideReplySuggestions();
  }

  function scenePack(id, label, source, triggers, lines) {
    return { id, label, source, triggers, lines };
  }

  function escapeScenePattern(value) {
    return String(value || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function cleanSceneText(value) {
    return String(value || "")
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 180);
  }

  function nekoFeature(id, label, source, triggers, scope, mood, particle, sound, description) {
    return {
      id,
      label,
      source,
      triggers,
      scope,
      mood,
      particle,
      sound,
      description,
      pattern: new RegExp((triggers || []).map(escapeScenePattern).join("|"), "i"),
    };
  }

  function currentNekoFeatureMood() {
    const persisted = nekoSystemState?.mood;
    if (persisted?.value && persisted.value !== "default" && Date.now() < Number(persisted.until || 0)) return persisted.value;
    if (!nekoFeatureMoodAt || Date.now() - nekoFeatureMoodAt > NEKO_STATE_DURATION) return "default";
    return nekoFeatureMood || "default";
  }

  function setNekoFeatureMood(mood) {
    if (!mood) return;
    setNekoPersistentMood(mood, NEKO_STATE_DURATION, "feature");
  }

  function nekoFeatureTargetMember(data, scope) {
    if (scope === "self") return W.Player?.MemberNumber || Number(data?.Sender) || 0;
    const sender = Number(data?.Sender) || 0;
    if (sender && !isOwnSender(sender)) return sender;
    const selected = getSelectedTarget();
    return selected?.MemberNumber || sender || W.Player?.MemberNumber || 0;
  }

  function nekoFeatureParticleText(feature) {
    if (feature.particle === "heart") return "贴贴 抱抱 亲亲";
    if (feature.particle === "sparkle") return "开心 闪闪 发光";
    if (feature.particle === "paw") return "猫爪 爪爪 喵";
    return "喵 贴贴";
  }

  function pruneNekoFeatureCooldowns(now = Date.now()) {
    if (nekoFeatureCooldowns.size < 360) return;
    for (const [key, time] of nekoFeatureCooldowns) {
      if (now - Number(time || 0) > 60000) nekoFeatureCooldowns.delete(key);
    }
    if (nekoFeatureCooldowns.size > 520) nekoFeatureCooldowns.clear();
  }

  function runNekoFeatureEffect(feature, data, text, direction = "incoming") {
    if (!config.enabled || !feature) return false;
    const now = Date.now();
    pruneNekoFeatureCooldowns(now);
    const key = `${feature.id}:${direction}`;
    const dedupeKey = `${feature.id}:${Number(data?.Sender) || 0}:${cleanSceneText(text || data?.Content).slice(0, 90)}`;
    if (now - (nekoFeatureCooldowns.get(dedupeKey) || 0) < 1200) return false;
    if (now - (nekoFeatureCooldowns.get(key) || 0) < 4500) return false;
    nekoFeatureCooldowns.set(dedupeKey, now);
    nekoFeatureCooldowns.set(key, now);
    const zone = detectNekoSensitiveZone(feature, text);
    const member = nekoFeatureTargetMember(data, feature.scope);
    const sensitivity = touchNekoSensitivity(zone, feature.scope === "self" ? 1.2 : 0.7);
    const strength = voiceStrengthForContext({ zone, memberNumber: member, mood: feature.mood });
    nekoSystemState.counters.reactions += 1;
    setNekoFeatureMood(feature.mood);
    emitNekoEvent("feature", { feature: feature.id, direction, zone, sensitivity, strength, memberNumber: member });
    if (feature.scope === "both") {
      spawnAtmosphereForMember(W.Player, nekoFeatureParticleText(feature), null, strength);
      if (member) spawnAtmosphereForMember(member, nekoFeatureParticleText(feature), getRelationshipStatus(member), strength);
    } else if (member) {
      spawnAtmosphereForMember(member, nekoFeatureParticleText(feature), getRelationshipStatus(member), strength);
    }
    if (member) simulateNekoTargetReaction(feature, member, strength);
    const localizedFeature = localizedNekoFeature(feature);
    if (feature.sound) {
      triggerNekoVoiceEffect(localizedFeature.label, {
        memberNumber: feature.scope === "target" ? member : W.Player?.MemberNumber,
        mood: feature.mood,
        sound: feature.sound,
        zone,
        strength,
      });
    }
    const target = sceneSparkTargetName(data);
    const sound = feature.sound ? `*${feature.sound}* ` : "";
    const reply = `${sound}${localizedFeature.label}: ${localizedFeature.description}`.replace(/\{target\}/g, target);
    if (config.replySuggestionsEnabled || config.sceneSparkEnabled) {
      const suggestions = [];
      if (config.replySuggestionsEnabled) suggestions.push(reply);
      if (config.sceneSparkEnabled) suggestions.push(...collectSceneSparkSuggestions(data, text, { fallback: false }));
      if (suggestions.length) showReplySuggestions(suggestions.slice(0, 4), NEKO_SCENE_SPARK_DURATION);
    }
    showToast(t("dev.feature.triggered", { label: localizedFeature.label, effect: feature.sound || feature.mood }));
    return true;
  }

  function getNekoVoiceOverlay() {
    let overlay = document.getElementById("bcn-voice-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "bcn-voice-overlay";
      document.body?.appendChild(overlay);
    }
    return overlay;
  }

  function bcPointToViewport(x, y) {
    const canvas = document.getElementById("MainCanvas");
    const rect = canvas?.getBoundingClientRect?.();
    if (!rect) return { x: window.innerWidth * 0.25, y: window.innerHeight * 0.35 };
    return {
      x: rect.left + (Number(x) / 2000) * rect.width,
      y: rect.top + (Number(y) / 1000) * rect.height,
    };
  }

  function nekoVoiceAnchor(memberNumber = 0, body = false) {
    const member = memberNumberOf(memberNumber) || memberNumberOf(W.Player);
    const anchor = characterAnchors.get(member) || characterAnchors.get(memberNumberOf(W.Player));
    if (!anchor) return { x: window.innerWidth * 0.25, y: window.innerHeight * (body ? 0.55 : 0.25) };
    return bcPointToViewport(anchor.x, anchor.y + (body ? 360 * anchor.zoom : 0));
  }

  function saveNekoExpression() {
    const groups = ["Eyebrows", "Eyes", "Mouth", "Blush"];
    const saved = {};
    for (const group of groups) {
      const item = W.Player?.Appearance?.find?.((entry) => entry?.Asset?.Group?.Name === group);
      saved[group] = item?.Property?.Expression ?? null;
    }
    return saved;
  }

  function applyNekoExpression(values) {
    if (typeof W.CharacterSetFacialExpression !== "function" || !W.Player) return;
    for (const [group, value] of Object.entries(values || {})) {
      try {
        W.CharacterSetFacialExpression(W.Player, group, value);
      } catch {}
    }
  }

  function nekoExpressionForMood(mood) {
    const map = {
      happy: { Eyebrows: "Soft", Eyes: "Happy", Mouth: "Smile", Blush: "Medium" },
      shy: { Eyebrows: "Soft", Eyes: "LewdHeartPink", Mouth: "Moan", Blush: "High" },
      sad: { Eyebrows: "Sad", Eyes: "Dazed", Mouth: "Frown", Blush: "Low" },
      sleepy: { Eyebrows: "Soft", Eyes: "Closed", Mouth: "Open", Blush: "Low" },
      alert: { Eyebrows: "Raised", Eyes: "Surprised", Mouth: "Open", Blush: "Medium" },
      angry: { Eyebrows: "Angry", Eyes: "Dazed", Mouth: "Frown", Blush: "Medium" },
      cool: { Eyebrows: "Lowered", Eyes: "Dazed", Mouth: "Frown", Blush: "Low" },
    };
    return map[mood] || map.shy;
  }

  function triggerNekoVoiceFlash() {
    if (document.hidden) return;
    const overlay = getNekoVoiceOverlay();
    const flash = document.createElement("div");
    flash.className = "bcn-voice-flash";
    overlay.appendChild(flash);
    setTimeout(() => flash.remove(), NEKO_VOICE_EFFECT_DURATION + 200);
  }

  function triggerNekoVoiceWaves(memberNumber) {
    if (document.hidden) return;
    const overlay = getNekoVoiceOverlay();
    const pos = nekoVoiceAnchor(memberNumber, false);
    const wrap = document.createElement("div");
    wrap.className = "bcn-voice-waves";
    wrap.style.left = `${pos.x + (Math.random() - 0.5) * 80}px`;
    wrap.style.top = `${pos.y + (Math.random() - 0.5) * 60}px`;
    for (let i = 0; i < 5; i++) {
      const ring = document.createElement("span");
      ring.style.animationDelay = `${i * 280}ms`;
      wrap.appendChild(ring);
    }
    overlay.appendChild(wrap);
    setTimeout(() => wrap.remove(), NEKO_VOICE_EFFECT_DURATION + 1300);
  }

  function triggerNekoVoiceDanmaku(text) {
    if (document.hidden) return;
    const overlay = getNekoVoiceOverlay();
    const pool = [text].concat(experimentalContent().voicePhrases || []).filter(Boolean);
    const fragment = document.createDocumentFragment();
    const lines = [];
    for (let i = 0; i < 4; i++) {
      const line = document.createElement("div");
      line.className = "bcn-voice-danmaku";
      line.textContent = pool[Math.floor(Math.random() * pool.length)];
      line.style.left = `${40 + Math.random() * Math.min(680, window.innerWidth * 0.45)}px`;
      line.style.top = `${60 + Math.random() * Math.min(620, window.innerHeight * 0.72)}px`;
      line.style.animationDelay = `${i * 170}ms`;
      fragment.appendChild(line);
      lines.push(line);
    }
    overlay.appendChild(fragment);
    setTimeout(() => lines.forEach((line) => line.remove()), NEKO_VOICE_EFFECT_DURATION + 900);
  }

  function triggerNekoVoiceSteam(memberNumber) {
    if (document.hidden) return;
    const overlay = getNekoVoiceOverlay();
    const pos = nekoVoiceAnchor(memberNumber, true);
    const fragment = document.createDocumentFragment();
    const dots = [];
    for (let i = 0; i < 14; i++) {
      const dot = document.createElement("span");
      dot.className = "bcn-voice-steam";
      const size = 4 + Math.random() * 8;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${pos.x + (Math.random() - 0.5) * 130}px`;
      dot.style.top = `${pos.y + (Math.random() - 0.5) * 40}px`;
      dot.style.animationDelay = `${Math.random() * 900}ms`;
      dot.style.animationDuration = `${1400 + Math.random() * 1400}ms`;
      fragment.appendChild(dot);
      dots.push(dot);
    }
    overlay.appendChild(fragment);
    setTimeout(() => dots.forEach((dot) => dot.remove()), 3400);
  }

  async function runNekoVoiceEffect(entry) {
    const text = cleanSceneText(entry?.text || "");
    const member = memberNumberOf(entry?.memberNumber) || memberNumberOf(W.Player);
    const mood = entry?.mood || currentNekoFeatureMood();
    const zone = entry?.zone || "general";
    const strength = voiceStrengthForContext({ zone, memberNumber: member, mood, requested: entry?.strength });
    const sound = voiceSoundForStrength(entry?.sound, strength, mood);
    setNekoPersistentMood(mood === "default" ? "shy" : mood, NEKO_STATE_DURATION, "voice");
    nekoSystemState.counters.voice += 1;
    emitNekoEvent("voice", { text, memberNumber: member, mood, zone, strength, sound });
    saveNekoSystemState();
    const saved = saveNekoExpression();
    clearTimeout(nekoExpressionRestoreTimer);
    applyNekoExpression(nekoExpressionForMood(currentNekoFeatureMood()));
    triggerNekoVoiceFlash();
    for (let i = 0; i < strength; i++) triggerNekoVoiceWaves(member);
    triggerNekoVoiceDanmaku(text || "NekoVoice");
    triggerNekoVoiceSteam(member);
    spawnAtmosphereForMember(member || W.Player, "贴贴 抱抱 亲亲 猫爪", null, 3);
    if (config.replySuggestionsEnabled) {
      showReplySuggestions([`*${entry?.sound || "mew"}* ${text || experimentalContent().voiceDefault}`], NEKO_SCENE_SPARK_DURATION);
    }
    await new Promise((resolve) => setTimeout(resolve, NEKO_VOICE_EFFECT_DURATION));
    nekoExpressionRestoreTimer = setTimeout(() => applyNekoExpression(saved), 60);
  }

  async function processNekoVoiceQueue() {
    if (nekoVoicePlaying || !nekoVoiceQueue.length) return;
    nekoVoicePlaying = true;
    try {
      await runNekoVoiceEffect(nekoVoiceQueue.shift());
    } catch (error) {
      console.warn("[BC Neko Enhancer] NekoVoice effect failed", error);
    } finally {
      nekoVoicePlaying = false;
      if (nekoVoiceQueue.length) setTimeout(processNekoVoiceQueue, 180);
    }
  }

  function triggerNekoVoiceEffect(text = "", options = {}) {
    const zone = options.zone || "general";
    const memberNumber = options.memberNumber || W.Player?.MemberNumber;
    const mood = options.mood || currentNekoFeatureMood();
    const strength = voiceStrengthForContext({ zone, memberNumber, mood, requested: options.strength });
    const entry = {
      text: cleanSceneText(text || options.text || "NekoVoice"),
      memberNumber,
      mood,
      zone,
      strength,
      sound: voiceSoundForStrength(options.sound || "mew", strength, mood),
    };
    if (nekoVoiceQueue.length >= NEKO_VOICE_QUEUE_LIMIT) nekoVoiceQueue.shift();
    nekoVoiceQueue.push(entry);
    processNekoVoiceQueue();
    return true;
  }

  function maybeTriggerNekoVoiceFromText(data, text, direction = "incoming") {
    const value = String(text || data?.Content || "");
    const match = value.match(NEKO_VOICE_TRIGGER);
    if (!match) return false;
    const key = `${Number(data?.Sender) || 0}:${match[1] || value}`;
    const now = Date.now();
    if (key === nekoVoiceLastTriggerKey && now - nekoVoiceLastTriggerAt < 1200) return true;
    nekoVoiceLastTriggerKey = key;
    nekoVoiceLastTriggerAt = now;
    triggerNekoVoiceEffect(match[1] || value, {
      memberNumber: nekoFeatureTargetMember(data, isOwnSender(data?.Sender) ? "self" : "target"),
      mood: currentNekoFeatureMood(),
      sound: "nyaa",
      zone: detectNekoSensitiveZone(null, match[1] || value),
      direction,
    });
    return true;
  }

  function handleNekoInteractionFeatures(data, text, direction = "incoming") {
    if (!config.enabled) return null;
    const value = cleanSceneText(text || data?.Content);
    if (!value || value === PEER_SIGNAL_CONTENT || isNekoCommandText(value)) return null;
    if (!NEKO_INTERACTION_ANY_PATTERN.test(value)) return null;
    for (const feature of NEKO_INTERACTION_FEATURES) {
      if (!feature.pattern.test(value)) continue;
      runNekoFeatureEffect(feature, data, value, direction);
      return feature;
    }
    return null;
  }

  function applyNekoFeatureMood(text) {
    const mood = currentNekoFeatureMood();
    if (mood === "default" || !text || /[。.!?！？]$/.test(text)) return text;
    const tails = experimentalContent().habit.moodTails;
    const suffix = String(tails[mood] || tails.default || "");
    if (!suffix) return text;
    return `${text}${/^\s/.test(suffix) || /\s$/.test(text) ? "" : " "}${suffix}`;
  }

  function recordSceneMemory(data, msg) {
    const type = String(data?.Type || "");
    if (!["Chat", "Whisper", "Emote", "Action"].includes(type)) return;
    const text = cleanSceneText(msg || data?.Content);
    if (!text || text === PEER_SIGNAL_CONTENT || isNekoCommandText(text)) return;
    const sender = Number(data?.Sender) || 0;
    const now = Date.now();
    const last = sceneMemory[sceneMemory.length - 1];
    if (last && last.sender === sender && last.type === type && last.text === text && now - last.time < 2500) return;
    sceneMemory.push({
      sender,
      type,
      text,
      own: isOwnSender(sender),
      time: now,
    });
    if (sceneMemory.length > NEKO_SCENE_MEMORY_LIMIT) {
      sceneMemory.splice(0, sceneMemory.length - NEKO_SCENE_MEMORY_LIMIT);
    }
  }

  function sceneSparkTargetName(data = {}) {
    const senderNumber = Number(data?.Sender) || 0;
    if (senderNumber && !isOwnSender(senderNumber)) {
      return getCharacterName(getCharacterByMemberNumber(senderNumber)) || experimentalContent().nearbyTarget;
    }
    const selected = getSelectedTarget();
    return selected ? getCharacterName(selected) : experimentalContent().nearbyTarget;
  }

  function sceneSparkCharacter(data = {}) {
    const senderNumber = Number(data?.Sender) || 0;
    if (senderNumber && !isOwnSender(senderNumber)) return getCharacterByMemberNumber(senderNumber);
    return getSelectedTarget() || W.Player || null;
  }

  function pushSceneSpark(out, lines, target) {
    for (const line of lines || []) {
      const value = String(line || "").replace(/\{target\}/g, target);
      if (value && !out.includes(value)) out.push(value);
      if (out.length >= 4) return;
    }
  }

  function addStateSceneSparks(out, target, character) {
    if (!character || out.length >= 4) return;
    if (config.contentLocale === "en") {
      pushSceneSpark(out, experimentalContent().sceneTemplates.state, target);
      return;
    }
    const state = detectCharacterState(character);
    if (state.gagged) {
      pushSceneSpark(out, [
        "靠近{target}听了听含糊的声音，温柔地替对方整理呼吸喵。",
        "用指尖在{target}掌心写下“慢慢来”，然后乖乖蹭了蹭喵。",
      ], target);
    }
    if (state.restrained) {
      pushSceneSpark(out, [
        "绕到{target}身边检查了一圈，尾巴轻轻扫过绳结喵。",
        "贴近{target}小声确认状态，像守着宝物一样守在旁边喵。",
      ], target);
    }
    if (state.kneeling) {
      pushSceneSpark(out, ["蹲到{target}面前歪头看着，轻轻递出一个乖巧的笑喵。"], target);
    }
  }

  function scenePackMatchesQuery(pack, query) {
    const value = `${pack.id} ${pack.label} ${pack.source} ${(pack.triggers || []).join(" ")}`.toLowerCase();
    return value.includes(String(query || "").toLowerCase());
  }

  function collectSceneSparkSuggestions(data = {}, msg = "", options = {}) {
    const target = sceneSparkTargetName(data);
    const latest = sceneMemory[sceneMemory.length - 1]?.text || "";
    const text = cleanSceneText(msg || data?.Content || latest);
    const recent = sceneMemory.slice(-4).map((item) => item.text).join(" ");
    const value = `${text} ${recent}`;
    const query = cleanSceneText(options.query || "");
    const searchValue = `${query} ${value}`;
    const out = [];
    const packs = config.contentLocale === "en" ? [] : [
      {
        pattern: /晚安|睡|困|累|good\s*night|sleep/i,
        lines: ["把尾巴轻轻搭在{target}身边，小声说晚安喵。", "替{target}把空气都放轻一点，乖乖陪到睡着喵。"],
      },
      {
        pattern: /摸头|摸摸|pat|head/i,
        lines: ["耳朵被摸得轻轻一抖，忍不住往{target}手心里蹭了蹭喵。", "仰起头等着{target}再摸一下，尾巴已经藏不住开心了喵。"],
      },
      {
        pattern: /抱|贴贴|靠近|hug|cuddle/i,
        lines: ["慢慢贴到{target}身边，把温度一点点蹭过去喵。", "张开手臂向{target}讨一个很软的抱抱喵。"],
      },
      {
        pattern: /亲|吻|喜欢|害羞|脸红|kiss|love/i,
        lines: ["轻轻碰了碰{target}的指尖，脸颊热起来也不肯躲喵。", "把视线挪开又偷偷看回{target}，小声说只是有点开心喵。"],
      },
      {
        pattern: /饿|吃|点心|牛奶|喂|food|milk/i,
        lines: ["捧着小点心递到{target}面前，尾巴期待地晃了晃喵。", "认真把好吃的分给{target}，像完成一件大事一样点点头喵。"],
      },
      {
        pattern: /疼|怕|哭|委屈|难过|安慰|hurt|sad|comfort/i,
        lines: ["靠近{target}轻轻陪着，不催也不闹，只把尾巴搭过去喵。", "小心守在{target}旁边，声音放得很软很软喵。"],
      },
    ];
    for (const pack of packs) {
      if (pack.pattern.test(searchValue)) pushSceneSpark(out, pack.lines, target);
      if (out.length >= 4) break;
    }
    if (out.length >= 4) return out.slice(0, 4);
    const featurePacks = query
      ? NEKO_SCENE_SPARK_PACKS.filter((pack) => scenePackMatchesQuery(pack, query))
      : NEKO_SCENE_SPARK_ANY_PATTERN.test(searchValue) ? NEKO_SCENE_SPARK_PACKS : [];
    for (const pack of featurePacks) {
      if (query || pack.pattern.test(searchValue)) pushSceneSpark(out, localizedScenePack(pack).lines, target);
      if (out.length >= 4) break;
    }
    addStateSceneSparks(out, target, sceneSparkCharacter(data));
    if (!out.length && options.fallback !== false) {
      pushSceneSpark(out, experimentalContent().sceneTemplates.default, target);
    }
    return out.slice(0, 4);
  }

  function getSceneFeatureLines(query = "") {
    const key = cleanSceneText(query);
    const packs = key ? NEKO_SCENE_SPARK_BLUEPRINTS.filter((pack) => scenePackMatchesQuery(pack, key)) : NEKO_SCENE_SPARK_BLUEPRINTS;
    const lines = tLines("dev.sceneList.header", {
      total: NEKO_SCENE_SPARK_BLUEPRINTS.length,
      query: key || t("common.none"),
      matches: packs.length,
    });
    for (const pack of packs.slice(0, 12)) {
      const localized = localizedScenePack(pack);
      lines.push("- " + pack.id + " | " + localized.label + " | " + pack.source);
    }
    if (packs.length > 12) lines.push(t("dev.list.more", { count: packs.length - 12 }));
    return lines;
  }

  function getNekoInteractionFeatureLines(query = "") {
    const key = cleanSceneText(query);
    const features = key
      ? NEKO_INTERACTION_FEATURES.filter((feature) => scenePackMatchesQuery(feature, key))
      : NEKO_INTERACTION_FEATURES;
    const lines = tLines("dev.featureList.header", {
      total: NEKO_INTERACTION_FEATURES.length,
      mood: currentNekoFeatureMood(),
      query: key || t("common.none"),
      matches: features.length,
    });
    for (const feature of features.slice(0, 12)) {
      const localized = localizedNekoFeature(feature);
      lines.push("- " + feature.id + " | " + localized.label + " | " + feature.source);
    }
    if (features.length > 12) lines.push(t("dev.list.more", { count: features.length - 12 }));
    return lines;
  }

  function handleNekoMoodCommand(parts) {
    const raw = String(parts?.[0] || "status").toLowerCase();
    const moods = {
      "\u9ad8\u5174": "happy",
      "\u5f00\u5fc3": "happy",
      "\u4f24\u5fc3": "sad",
      "\u96be\u8fc7": "sad",
      "\u9ad8\u51b7": "cool",
      "\u9ecf\u4eba": "clingy",
      "\u7c98\u4eba": "clingy",
      "\u56f0\u56f0": "sleepy",
      "\u5973\u4ec6": "maid",
      "\u516c\u4e3b": "princess",
      "\u62a4\u58eb": "nurse",
      happy: "happy",
      sad: "sad",
      cool: "cool",
      clingy: "clingy",
      sleepy: "sleepy",
      maid: "maid",
      princess: "princess",
      nurse: "nurse",
      default: "default",
      off: "default",
    };
    if (raw === "status" || raw === "\u72b6\u6001") {
      sendNekoCommandNotice(tLines("dev.mood.status", { mood: currentNekoFeatureMood() }));
      return true;
    }
    const next = moods[raw] || moods[String(parts?.join("") || "").toLowerCase()];
    if (!next) {
      sendNekoCommandNotice(tLines("dev.mood.unknown", { mood: raw }));
      return true;
    }
    setNekoFeatureMood(next);
    showToast(t("dev.mood.changed", { mood: next }));
    return true;
  }

  function showSceneSparkSuggestions(context = {}) {
    if (!config.sceneSparkEnabled) {
      sendNekoCommandNotice(tLines("dev.spark.disabled"));
      return true;
    }
    const suggestions = collectSceneSparkSuggestions(context.data || {}, context.msg || "", { query: context.query || "" });
    showReplySuggestions(suggestions, NEKO_SCENE_SPARK_DURATION);
    if (suggestions.length) {
      showToast(t("dev.spark.added"));
      return true;
    }
    sendNekoCommandNotice(tLines("dev.spark.empty"));
    return true;
  }

  function handleNekoToggleCommand(key, parts, label) {
    const action = String(parts?.[0] || "status").toLowerCase();
    const command = key === "sceneSparkEnabled" ? "spark" : "suggest";
    if (action === "on" || action === "open" || action === "enable" || action === "开启" || action === "开") {
      config[key] = true;
      saveConfig();
      showToast(t("dev.toggle.changed", { label, state: t("common.on") }));
      sendNekoCommandNotice(tLines("dev.toggle.enabled", { label, command }));
      return true;
    }
    if (action === "off" || action === "close" || action === "disable" || action === "关闭" || action === "关") {
      config[key] = false;
      saveConfig();
      hideReplySuggestions();
      showToast(t("dev.toggle.changed", { label, state: t("common.off") }));
      sendNekoCommandNotice(tLines("dev.toggle.disabled", { label, command }));
      return true;
    }
    sendNekoCommandNotice(tLines("dev.toggle.status", {
      label,
      state: t(config[key] ? "common.on" : "common.off"),
      command,
    }));
    return true;
  }

  function sendNekoCommandNotice(lines, duration = 20000) {
    const text = Array.isArray(lines) ? lines.join("\n") : String(lines || "");
    if (!text) return false;
    try {
      if (typeof W.ChatRoomSendLocal === "function" && W.CurrentScreen === "ChatRoom") {
        W.ChatRoomSendLocal(text, duration);
        return true;
      }
    } catch {}
    showToast(text.split(/\n+/)[0]);
    return false;
  }

  function normalizeNekoHelpSection(section) {
    const raw = String(section || "").trim();
    const key = raw.toLowerCase();
    const aliases = {
      "": "main",
      help: "main",
      "\u5e2e\u52a9": "main",
      rp: "rp",
      "\u732b\u5a18rp": "rp",
      action: "action",
      "\u52a8\u4f5c": "action",
      image: "image",
      img: "image",
      upload: "image",
      "\u56fe\u7247": "image",
      "\u4e0a\u4f20": "image",
      activity: "gameactivity",
      activities: "gameactivity",
      gameactivity: "gameactivity",
      "\u4e92\u52a8\u52a8\u4f5c": "gameactivity",
      emoji: "emoji",
      kaomoji: "emoji",
      "\u989c\u6587\u5b57": "emoji",
      mode: "mode",
      "\u6a21\u5f0f": "mode",
      theme: "theme",
      "\u4e3b\u9898": "theme",
      spark: "spark",
      "\u7075\u611f": "spark",
      "\u706b\u82b1": "spark",
      suggest: "suggest",
      suggestion: "suggest",
      suggestions: "suggest",
      reply: "suggest",
      replies: "suggest",
      voice: "voice",
      sound: "voice",
      "\u58f0\u97f3": "voice",
      effect: "voice",
      effects: "voice",
      reactions: "reactions",
      reaction: "reactions",
      interaction: "reactions",
      interactions: "reactions",
      "\u4e92\u52a8": "reactions",
      mood: "mood",
      state: "mood",
      "\u5fc3\u60c5": "mood",
      systems: "systems",
      system: "systems",
      profile: "systems",
      sensitivity: "systems",
      relation: "systems",
      status: "status",
      "\u72b6\u6001": "status",
    };
    return aliases[key] || aliases[raw] || "main";
  }

  function getNekoLibraryStatusLines() {
    cleanupNekoPeers();
    const enabledActions = (actionLibrary.actions || []).filter((action) => action.enabled !== false);
    const activeActions = getActiveActions();
    const visibleKaomojiGroups = getVisibleKaomojiGroups();
    const activeKaomojiItems = getActiveKaomojiItems();
    const selectedTarget = getSelectedTarget();
    const actionTargets = getActionTargets();
    const playerActionState = detectPlayerActionCapability();
    const cached = { actions: false, kaomoji: false };
    try {
      cached.actions = !!localStorage.getItem(actionLibraryCacheKey());
      cached.kaomoji = !!localStorage.getItem(KAOMOJI_LIBRARY_CACHE_KEY);
    } catch {
      // Ignore storage read failures; status should still be usable.
    }
    return {
      enabledActions,
      activeActions,
      visibleKaomojiGroups,
      activeKaomojiItems,
      selectedTarget,
      actionTargets,
      playerActionState,
      cached,
    };
  }

  function formatSelectedTargetStatus(target) {
    if (!target) return t("common.none");
    const number = target.MemberNumber ? "#" + target.MemberNumber : "";
    return getCharacterName(target) + (number ? " " + number : "");
  }

  function formatActionCapabilityStatus(state) {
    const posture = [];
    if (state?.kneeling) posture.push(t("status.posture.kneeling"));
    if (state?.lying) posture.push(t("status.posture.lying"));
    if (state?.suspended) posture.push(t("status.posture.suspended"));
    if (state?.restrained) posture.push(t("status.posture.restrained"));
    if (state?.helpless) posture.push(t("status.posture.helpless"));
    return t("status.capability", {
      hands: t(state?.handsFree ? "status.capability.available" : "status.capability.limited"),
      mouth: t(state?.mouthFree ? "status.capability.available" : "status.capability.limited"),
      move: t(state?.canMove ? "status.capability.move" : "status.capability.limited"),
      reach: t(state?.canReach ? "status.capability.move" : "status.capability.limited"),
      posture: posture.length ? posture.join("/") : t("status.posture.normal"),
    });
  }

  function getActionTargetModeLabel() {
    if (config.actionTargetMode === ACTION_TARGET_MODE.PICKER) return t("settings.target.picker");
    if (config.actionTargetMode === ACTION_TARGET_MODE.SELF) return t("settings.target.self");
    return t("settings.target.auto");
  }

  function isPlayerCharacter(character) {
    return !!character && !!W.Player && character.MemberNumber === W.Player.MemberNumber;
  }

  function isRestraintAppearanceItem(item) {
    const groupName = item?.Asset?.Group?.Name;
    return typeof groupName === "string" && groupName.startsWith("Item");
  }

  function getPlayerRestraintItems() {
    return (W.Player?.Appearance || []).filter(isRestraintAppearanceItem);
  }

  function refreshPlayerAppearance() {
    if (!W.Player) return;
    if (typeof W.CharacterRefresh === "function") W.CharacterRefresh(W.Player);
    if (W.CurrentScreen === "ChatRoom" && typeof W.ChatRoomCharacterUpdate === "function") {
      W.ChatRoomCharacterUpdate(W.Player);
    }
  }

  function refreshPlayerItemGroup(groupName) {
    if (!W.Player || !groupName) return;
    if (W.CurrentScreen === "ChatRoom" && typeof W.ChatRoomCharacterItemUpdate === "function") {
      W.ChatRoomCharacterItemUpdate(W.Player, groupName);
      return;
    }
    refreshPlayerAppearance();
  }

  function setEscapeSkillModifier(amount, durationMs) {
    if (!W.Player || typeof W.SkillSetModifier !== "function") return false;
    for (const skill of ESCAPE_SKILL_NAMES) {
      W.SkillSetModifier(W.Player, skill, amount, durationMs);
    }
    return true;
  }

  function unlockPlayerRestraints() {
    if (!W.Player || typeof W.InventoryUnlock !== "function") return 0;
    let unlocked = 0;
    for (const item of getPlayerRestraintItems()) {
      if (!item?.Asset?.AllowLock) continue;
      if (!item?.Property?.LockedBy) continue;
      try {
        W.InventoryUnlock(W.Player, item);
        unlocked += 1;
      } catch {}
    }
    if (unlocked > 0) refreshPlayerAppearance();
    return unlocked;
  }

  function lowerPlayerRestraintDifficulty(amount) {
    if (!W.Player) return 0;
    const value = Math.max(0, Math.min(99, Number(amount) || ESCAPE_DEFAULT_EASY_VALUE));
    let changed = 0;
    for (const item of getPlayerRestraintItems()) {
      const currentDifficulty = Number.isFinite(Number(item?.Difficulty))
        ? Number(item.Difficulty)
        : Number.isFinite(Number(item?.Property?.Difficulty))
          ? Number(item.Property.Difficulty)
          : 99;
      const nextDifficulty = Math.max(0, currentDifficulty - value);
      if (Number(item?.Difficulty) !== nextDifficulty) {
        item.Difficulty = nextDifficulty;
        changed += 1;
      }
      if (item?.Property && typeof item.Property === "object") {
        item.Property.Difficulty = nextDifficulty;
      }
    }
    if (changed > 0) refreshPlayerAppearance();
    return changed;
  }

  function leaveCurrentRoomNow() {
    let left = false;
    if (typeof W.ChatRoomLeave === "function") {
      W.ChatRoomLeave();
      left = true;
    }
    if (typeof W.CommonSetScreen === "function") {
      W.CommonSetScreen("Online", "ChatSearch");
      left = true;
    }
    return left;
  }

  function isEscapePickActive() {
    return escapePickExpiresAt > Date.now();
  }

  function clearEscapePickMode(message = "") {
    escapePickExpiresAt = 0;
    clearTimeout(escapePickTimer);
    escapePickTimer = 0;
    if (message) showToast(message);
  }

  function armEscapePickMode() {
    clearEscapePickMode();
    escapePickExpiresAt = Date.now() + ESCAPE_PICK_WINDOW_MS;
    escapePickTimer = setTimeout(() => {
      clearEscapePickMode(t("escape.toast.pickTimeout"));
    }, ESCAPE_PICK_WINDOW_MS + 80);
    showToast(t("escape.toast.pickArmed"));
  }

  function tryConsumeEscapePick() {
    if (!isEscapePickActive()) return false;
    const currentCharacter = W.CurrentCharacter;
    if (!isPlayerCharacter(currentCharacter)) return false;
    const groupName = currentCharacter?.FocusGroup?.Name || W.Player?.FocusGroup?.Name || W.DialogFocusItem?.Asset?.Group?.Name;
    if (!groupName || typeof W.InventoryGet !== "function" || typeof W.InventoryRemove !== "function") return false;
    const item = W.InventoryGet(W.Player, groupName);
    if (!item || !isRestraintAppearanceItem(item)) return false;
    W.InventoryRemove(W.Player, groupName);
    refreshPlayerItemGroup(groupName);
    if (typeof W.DialogLeave === "function") {
      try {
        W.DialogLeave();
      } catch {}
    }
    clearEscapePickMode();
    showToast(t("escape.toast.pickRemoved", { group: groupName }));
    return true;
  }

  function getEscapeStatusLines() {
    return tLines("escape.statusLines", {
      goddess: t(escapeGoddessMode ? "status.goddess.used" : "status.goddess.idle"),
      pick: t(isEscapePickActive() ? "common.armed" : "common.idle"),
    });
  }

  function getEscapeHelpLines() {
    return tLines("escape.helpLines");
  }

  function handleEscapeSubcommand(parts) {
    const action = String(parts?.[0] || "status").toLowerCase();
    if (action === "release" || action === "unlock") {
      const unlocked = unlockPlayerRestraints();
      showToast(t(unlocked > 0 ? "escape.toast.unlocked" : "escape.toast.noLocked", { count: unlocked }));
      return true;
    }
    if (action === "boost") {
      if (!setEscapeSkillModifier(5, 3600000)) {
        showToast(t("escape.toast.boostUnavailable"));
        return true;
      }
      showToast(t("escape.toast.boostActive"));
      return true;
    }
    if (action === "leave") {
      if (!leaveCurrentRoomNow()) {
        showToast(t("escape.toast.leaveUnavailable"));
        return true;
      }
      return true;
    }
    if (action === "goddess") {
      const mode = String(parts?.[1] || "status").toLowerCase();
      if (mode === "on") {
        escapeGoddessMode = true;
        unlockPlayerRestraints();
        lowerPlayerRestraintDifficulty(99);
        if (!escapeGoddessBoostGranted) {
          escapeGoddessBoostGranted = setEscapeSkillModifier(10, 3600000);
        }
        showToast(t("escape.toast.goddessEnabled"));
        return true;
      }
      if (mode === "off") {
        escapeGoddessMode = false;
        showToast(t("escape.toast.goddessDisabled"));
        return true;
      }
      sendNekoCommandNotice(getEscapeStatusLines());
      return true;
    }
    if (action === "status") {
      sendNekoCommandNotice(getEscapeStatusLines());
      return true;
    }
    sendNekoCommandNotice(getEscapeHelpLines());
    return true;
  }

  function handleEasySubcommand(parts) {
    const amount = Math.max(0, Math.min(99, Number(parts?.[0]) || ESCAPE_DEFAULT_EASY_VALUE));
    const changed = lowerPlayerRestraintDifficulty(amount);
    showToast(t(changed > 0 ? "escape.toast.easyChanged" : "escape.toast.easyNone", { count: changed, amount }));
    return true;
  }

  function handlePickSubcommand() {
    armEscapePickMode();
    return true;
  }

  function getNekoSystemLines() {
    const systems = summarizeNekoSystems();
    const sensitivity = systems.sensitivity || {};
    const relationLines = systems.relations.length
      ? systems.relations.slice(0, 5).map((item) => `#${item.memberNumber} ${item.tier} warmth=${Math.round(item.warmth)} trust=${Math.round(item.trust)}`)
      : ["none"];
    return tLines("dev.system.lines", {
      ear: sensitivity.ear || 0,
      tail: sensitivity.tail || 0,
      nape: sensitivity.nape || 0,
      chin: sensitivity.chin || 0,
      belly: sensitivity.belly || 0,
      mood: systems.mood.current || "default",
      source: systems.mood.source || t("common.none"),
      seconds: Math.max(0, Math.ceil((Number(systems.mood.until || 0) - Date.now()) / 1000)),
      events: systems.counters.events,
      reactions: systems.counters.reactions,
      voice: systems.counters.voice,
      relations: relationLines.join(" | "),
    });
  }

  function getLegacyNekoStatusLines() {
    const speechState = detectPlayerGagState();
    const gagSuffix = speechState.gagged ? " (Lv." + speechState.gagLevel + ")" : "";
    return [
      "[\u732b\u5a18\u72b6\u6001] Bondage Club Neko Chat Enhancer v" + VERSION + " (\u6d4b\u8bd5\u7248)",
      "\u732b\u5a18\u6a21\u5f0f\uff1a" + (config.enabled ? "\u5f00\u542f" : "\u5173\u95ed"),
      "\u53d1\u9001\u8f6c\u6362\uff1a" + (config.convertOutgoing ? "\u5f00" : "\u5173") + " | \u663e\u793a\u8f6c\u6362\uff1a" + (config.convertDisplayed ? "\u5f00" : "\u5173"),
      "\u5835\u5634\u8bf4\u8bdd\uff1a" + getSpeechModeLabel(speechState) + gagSuffix,
      "\u4e3b\u9898\uff1a" + (currentTheme().label || config.theme),
      "\u52a8\u4f5c\u76ee\u6807\uff1a" + getActionTargetModeLabel(),
      "\u7075\u611f\u8bb0\u5fc6\uff1a" + sceneMemory.length + "/" + NEKO_SCENE_MEMORY_LIMIT + " | \u7075\u611f\u5305\uff1a" + NEKO_SCENE_SPARK_BLUEPRINTS.length + " | \u4e92\u52a8\u529f\u80fd\uff1a" + NEKO_INTERACTION_FEATURES.length,
      "Reply suggestions: " + (config.replySuggestionsEnabled ? "ON" : "OFF") + " | Scene spark: " + (config.sceneSparkEnabled ? "ON" : "OFF"),
      "\u732b\u5a18\u72b6\u6001\uff1a" + currentNekoFeatureMood() + " | /neko mood \u9ad8\u5174 | /neko reactions",
      "Neko systems\uff1aevents " + nekoSystemState.counters.events + " | relations " + Object.keys(nekoSystemState.relations).length + " | /neko systems",
      "NekoVoice\uff1aqueue " + nekoVoiceQueue.length + "/" + NEKO_VOICE_QUEUE_LIMIT + " | /neko voice nyaa | [NekoVoice] purr",
      "\u547d\u4ee4\u6ce8\u518c\uff1a" + (nekoCommandsRegistered ? "\u5df2\u6ce8\u518c (" + (nekoCommandRegistrationSource || "unknown") + ")" : "\u8f93\u5165\u62e6\u622a\u515c\u5e95"),
      "\u732b\u732b\u83dc\u5355\uff1a" + (config.menuCollapsed ? "\u5df2\u6536\u8d77" : "\u5df2\u5c55\u5f00") + " | \u5feb\u6377\u52a8\u4f5c\uff1a" + (config.quickWheel ? "\u5f00" : "\u5173"),
    ];
  }

  function getLegacyNekoHelpLines(section = "main") {
    switch (normalizeNekoHelpSection(section)) {
      case "rp":
        return [
          "[\u732b\u5a18\u5e2e\u52a9 / rp]",
          "\u8fd9\u4e00\u7c7b\u7528\u4e8e\u732b\u5a18 RP \u8bed\u6c14\u548c\u8f93\u51fa\u98ce\u683c\u3002",
          "Bug \u7248\u53ef\u7528\uff1a/neko rp \u5f00 | \u5173 | \u72b6\u6001 | \u8f6f\u840c | \u53e4\u98ce | \u50b2\u5a07 | \u793c\u8c8c | \u7b80\u6d01",
          "\u5835\u5634\u72b6\u6001\u4f1a\u5728 RP \u8f6c\u6362\u4e4b\u540e\u518d\u505a\u538b\u5236\uff0c\u4fdd\u7559\u4eba\u8bbe\u5473\u9053\u3002",
        ];
      case "action":
        return [
          "[\u732b\u5a18\u5e2e\u52a9 / action]",
          "\u53f3\u4e0b\u89d2\u52a8\u4f5c\u732b\u732b\u53ef\u5feb\u901f\u53d1\u9001\u62b1\u62b1\u3001\u6478\u5934\u3001\u5582\u98df\u3001\u8d34\u8d34\u3001\u4eb2\u4eb2\u3002",
          "\u5f53\u524d\u76ee\u6807\u6a21\u5f0f\uff1a" + getActionTargetModeLabel(),
          "\u5de6\u952e\u4f18\u5148\u5bf9\u5f53\u524d\u9009\u4e2d\u76ee\u6807\u751f\u6548\uff0c\u83dc\u5355\u5c55\u5f00\u540e\u53ef\u5feb\u6377\u4f7f\u7528\u3002",
        ];
      case "emoji":
        return [
          "[\u732b\u5a18\u5e2e\u52a9 / emoji]",
          "\u989c\u6587\u5b57\u732b\u732b\u53ef\u70b9\u51fb\u63d2\u5165\uff0c\u957f\u6309\u6253\u5f00\u989c\u6587\u5b57\u9009\u62e9\u5668\u3002",
          "\u989c\u6587\u5b57\u5e93\u4f1a\u8fdc\u7a0b\u52a0\u8f7d\uff0c\u5206\u7c7b\u66f4\u65b0\u540e\u5237\u65b0\u5373\u53ef\u751f\u6548\u3002",
        ];
      case "mode":
        return [
          "[\u732b\u5a18\u5e2e\u52a9 / mode]",
          "\u4e3b\u732b\u732b\u957f\u6309 10 \u79d2\u53ef\u5207\u6362\u732b\u5a18\u6a21\u5f0f\u3002",
          "\u5835\u5634\u8bf4\u8bdd\u8054\u52a8\u4f1a\u6839\u636e\u5f53\u524d\u5835\u5634\u7a0b\u5ea6\u81ea\u52a8\u538b\u7f29\u53e5\u5b50\u3002",
          "\u53d1\u9001\u8f6c\u6362\u3001\u63a5\u6536\u663e\u793a\u8f6c\u6362\u3001\u804a\u5929\u5ba4\u7f8e\u5316\u90fd\u53ef\u5728\u732b\u5a18\u8bbe\u7f6e\u9875\u8c03\u6574\u3002",
        ];
      case "theme":
        return [
          "[\u732b\u5a18\u5e2e\u52a9 / theme]",
          "\u5f53\u524d\u4e3b\u9898\uff1a" + (currentTheme().label || config.theme),
          "\u53ef\u7528\u4e3b\u9898\uff1a\u6a31\u7c89 / \u8584\u8377 / \u5929\u7a7a / \u5976\u6cb9 / \u858b\u8863\u8349 / \u767d\u8336\u3002",
          "\u4e3b\u9898\u53ef\u5728\u6269\u5c55\u7ec4\u4ef6\u8bbe\u7f6e\u9875\u5185\u5207\u6362\u3002",
        ];
      case "spark":
        return [
          "[\u732b\u5a18\u5e2e\u52a9 / spark]",
          "Switch: /neko spark on | off | status. Default: off.",
          "\u4f7f\u7528 /neko spark \u53ef\u6839\u636e\u6700\u8fd1\u804a\u5929\u3001\u9009\u4e2d\u76ee\u6807\u548c\u89d2\u8272\u72b6\u6001\u751f\u6210 RP \u7075\u611f\u77ed\u53e5\u3002\u5f53\u524d\u529f\u80fd\u5305\uff1a" + NEKO_SCENE_SPARK_BLUEPRINTS.length,
          "\u4f7f\u7528 /neko spark <\u5173\u952e\u8bcd> \u53ef\u641c\u7d22\u529f\u80fd\u5305\uff0c\u4f8b\u5982 link / tail / aftercare / \u5973\u4ec6\u3002",
          "\u7075\u611f\u4f1a\u653e\u5230\u53f3\u4e0b\u89d2\u5feb\u6377\u56de\u5e94\u91cc\uff0c\u70b9\u51fb\u5373\u53ef\u586b\u5165\u804a\u5929\u6846\u3002",
        ];
      case "suggest":
        return [
          "[\u732b\u5a18\u5e2e\u52a9 / suggest]",
          "Reply suggestions are disabled by default.",
          "Use /neko suggest on to enable automatic reply suggestions.",
          "Use /neko suggest off to disable and hide the suggestion panel.",
        ];
      case "voice":
        return [
          "[\u732b\u5a18\u5e2e\u52a9 / voice]",
          "/neko voice <text>\uff1a\u672c\u5730\u89e6\u53d1 NekoVoice\uff0c\u4e0d\u628a\u547d\u4ee4\u53d1\u5230\u804a\u5929\u3002",
          "[NekoVoice] <text>\uff1a\u5728\u804a\u5929\u5185\u89e6\u53d1\uff0c\u540c\u4e00\u6761\u6d88\u606f\u4f1a\u505a\u77ed\u65f6\u53bb\u91cd\u3002",
          "\u6548\u679c\uff1a*mew* / *purr* / *nyaa* \u89c6\u89c9\u58f0\u6548\u3001\u7c89\u8272\u95ea\u5149\u3001\u58f0\u6ce2\u5708\u3001\u5f39\u5e55\u53e3\u7656\u548c\u6c14\u606f\u7c92\u5b50\u3002",
          "\u961f\u5217\uff1a\u8fde\u7eed\u89e6\u53d1\u65f6\u6392\u961f\u64ad\u653e\uff0c\u6700\u591a " + NEKO_VOICE_QUEUE_LIMIT + " \u4e2a\uff1b\u5f53\u524d " + nekoVoiceQueue.length + "\u3002",
          "\u8868\u60c5\uff1a\u4f1a\u4e34\u65f6\u5207\u5230\u5bb3\u7f9e/\u5f00\u5fc3/\u60ca\u8bb6/\u56f0\u56f0/\u70b8\u6bdb\u7c7b\u578b\uff0c\u7ed3\u675f\u540e\u5c1d\u8bd5\u6062\u590d\u539f\u8868\u60c5\u3002",
        ];
      case "reactions":
        return [
          "[\u732b\u5a18\u5e2e\u52a9 / reactions]",
          "/neko reactions\uff1a\u67e5\u770b\u5df2\u52a0\u5165\u7684\u4e92\u52a8\u529f\u80fd\u7c7b\u76ee\uff0c\u5f53\u524d " + NEKO_INTERACTION_FEATURES.length + " \u4e2a\u3002",
          "/neko reactions <keyword>\uff1a\u641c\u7d22\u89e6\u53d1\u7c7b\u76ee\uff0c\u4f8b\u5982 ear / tail / belly / purr / shy\u3002",
          "\u654f\u611f\u90e8\u4f4d\uff1a\u8033\u6735\u3001\u5c3e\u5df4\u3001\u540e\u9888\u3001\u4e0b\u5df4\u3001\u809a\u5b50\u4f1a\u89e6\u53d1\u4e0d\u540c\u72b6\u6001\u548c\u7c92\u5b50\u3002",
          "\u89d2\u8272\u53cd\u5e94\uff1a\u81ea\u5df1\u6216\u5bf9\u65b9\u88ab\u6478\u5934\u3001\u62b1\u62b1\u3001\u8d34\u8d34\u3001\u79f0\u8d5e\u7b49\u4f1a\u51fa\u73b0\u7231\u5fc3\u3001\u732b\u722a\u3001\u95ea\u5149\u7b49\u6c14\u6c1b\u3002",
        ];
      case "mood":
        return [
          "[\u732b\u5a18\u5e2e\u52a9 / mood]",
          "/neko mood\uff1a\u67e5\u770b\u5f53\u524d\u732b\u5a18\u72b6\u6001\u3002",
          "/neko mood \u9ad8\u5174 | \u4f24\u5fc3 | \u9ad8\u51b7 | \u9ecf\u4eba | \u56f0\u56f0 | \u5973\u4ec6 | \u516c\u4e3b | \u62a4\u58eb\uff1a\u624b\u52a8\u5207\u6362\u72b6\u6001\u3002",
          "\u72b6\u6001\u4f1a\u5f71\u54cd\u53d1\u51fa\u53bb\u7684\u8bed\u6c14\u5c3e\u5df4\uff0c\u4e5f\u4f1a\u88ab\u654f\u611f\u90e8\u4f4d\u548c NekoVoice \u89e6\u53d1\u4e34\u65f6\u6539\u53d8\u3002",
          "\u4e0d\u60f3\u624b\u52a8\u9009\u65f6\uff0c\u63d2\u4ef6\u4f1a\u6839\u636e\u804a\u5929\u548c\u4e92\u52a8\u81ea\u52a8\u8fdb\u5165\u5bb3\u7f9e\u3001\u5f00\u5fc3\u3001\u56f0\u56f0\u3001\u70b8\u6bdb\u7b49\u72b6\u6001\u3002",
        ];
      case "systems":
        return [
          "[\u732b\u5a18\u5e2e\u52a9 / systems]",
          "/neko systems \u6216 /neko profile\uff1a\u67e5\u770b\u732b\u5a18\u654f\u611f\u5ea6\u6863\u6848\u3001\u5173\u7cfb\u6e29\u5ea6\u8ba1\u3001\u6301\u7eed\u72b6\u6001\u548c\u4e8b\u4ef6\u8ba1\u6570\u3002",
          "\u654f\u611f\u5ea6\uff1aear / tail / nape / chin / belly \u4f1a\u968f\u4e92\u52a8\u7d2f\u79ef\uff0c\u5f71\u54cd\u7c92\u5b50\u548c NekoVoice \u5f3a\u5ea6\u3002",
          "\u5173\u7cfb\u6e29\u5ea6\uff1a\u5bf9\u65b9\u548c\u4f60\u4e92\u52a8\u8d8a\u591a\uff0cwarmth/trust/familiar \u8d8a\u9ad8\uff0c\u5bf9\u65b9\u53cd\u5e94\u4f1a\u66f4\u5f3a\u3002",
          "\u4e8b\u4ef6\u603b\u7ebf\uff1aBCNekoEnhancer.events.history() \u53ef\u67e5\u770b\u6700\u8fd1\u7684 feature / voice / mood / relationship \u4e8b\u4ef6\u3002",
        ];
      case "status":
        return [
          "[\u732b\u5a18\u5e2e\u52a9 / status]",
          "\u4f7f\u7528 /neko status \u53ef\u67e5\u770b\u5f53\u524d\u63d2\u4ef6\u72b6\u6001\u3001\u5835\u5634\u8bf4\u8bdd\u6863\u4f4d\u3001\u4e3b\u9898\u3001\u52a8\u4f5c\u76ee\u6807\u3001\u4e92\u52a8\u529f\u80fd\u6570\u548c NekoVoice \u961f\u5217\u3002",
        ];
      default:
        return [
          "[\u732b\u5a18\u547d\u4ee4\u5e2e\u52a9] /neko help <\u5206\u7c7b>",
          "\u6838\u5fc3\uff1avoice / reactions / mood / systems / spark / suggest / status",
          "\u57fa\u7840\uff1arp / action / emoji / mode / theme",
          "\u5feb\u6377\u4f8b\u5b50\uff1a/neko help systems | /neko help reactions | /neko voice nyaa | /neko mood \u9ad8\u5174",
        ];
    }
  }

  function getNekoStatusLines() {
    const speechState = detectPlayerGagState();
    const gagSuffix = speechState.gagged ? ` (Lv.${speechState.gagLevel})` : "";
    const status = getNekoLibraryStatusLines();
    const pickLeft = isEscapePickActive()
      ? `${Math.max(0, Math.ceil((escapePickExpiresAt - Date.now()) / 1000))}s`
      : t("status.pick.inactive");
    return tLines("status.lines", {
      version: VERSION,
      channel: t("channel.dev"),
      enabled: t(config.enabled ? "common.enabled" : "common.disabled"),
      outgoing: t(config.convertOutgoing ? "common.on" : "common.off"),
      displayed: t(config.convertDisplayed ? "common.on" : "common.off"),
      decorate: t(config.decorateChat ? "common.on" : "common.off"),
      rain: t(config.rainOnSend ? "common.on" : "common.off"),
      notify: t(config.notifyIncoming ? "common.on" : "common.off"),
      speech: getSpeechModeLabel(speechState),
      gagSuffix,
      theme: t(`theme.${config.theme}`),
      targetMode: getActionTargetModeLabel(),
      selectedTarget: formatSelectedTargetStatus(status.selectedTarget),
      actionTargetCount: status.actionTargets.length,
      activeActions: status.activeActions.length,
      enabledActions: status.enabledActions.length,
      filteredActions: Math.max(0, status.enabledActions.length - status.activeActions.length),
      actionCache: t(status.cached.actions ? "common.yes" : "common.no"),
      actionVersion: actionLibrary.version || "unknown",
      capability: formatActionCapabilityStatus(status.playerActionState),
      kaomojiItems: status.activeKaomojiItems.length,
      visibleGroups: status.visibleKaomojiGroups.length,
      totalGroups: (kaomojiLibrary.groups || []).length,
      kaomojiCache: t(status.cached.kaomoji ? "common.yes" : "common.no"),
      peerCount: nekoPeers.size,
      sdk: t(bcModApi ? "common.registered" : "common.unregistered"),
      hooks: t(patched ? "common.registered" : "common.unregistered"),
      commands: nekoCommandsRegistered
        ? t("status.command.registered", { source: nekoCommandRegistrationSource || "unknown" })
        : t("status.command.fallback"),
      pick: pickLeft,
      goddess: t(escapeGoddessMode ? "status.goddess.used" : "status.goddess.idle"),
      menu: t(config.menuCollapsed ? "common.collapsed" : "common.expanded"),
      quickWheel: t(config.quickWheel ? "common.on" : "common.off"),
    }).concat(tLines("dev.status.experimental", {
      memory: sceneMemory.length,
      memoryMax: NEKO_SCENE_MEMORY_LIMIT,
      packs: NEKO_SCENE_SPARK_BLUEPRINTS.length,
      features: NEKO_INTERACTION_FEATURES.length,
      suggestions: t(config.replySuggestionsEnabled ? "common.on" : "common.off"),
      spark: t(config.sceneSparkEnabled ? "common.on" : "common.off"),
      mood: currentNekoFeatureMood(),
      events: nekoSystemState.counters.events,
      relations: Object.keys(nekoSystemState.relations).length,
      voiceQueue: nekoVoiceQueue.length,
      voiceMax: NEKO_VOICE_QUEUE_LIMIT,
    }));
  }

  function getNekoHelpLines(section = "main") {
    const group = normalizeNekoHelpSection(section);
    if (group === "escape") return getEscapeHelpLines();
    if (group === "image") return imageUploadText("help");
    if (group === "gameactivity") return nekoActivityText("help");
    if (group === "action") {
      return tLines("help.action", { targetMode: getActionTargetModeLabel() });
    }
    if (group === "theme") {
      const themes = THEME_ORDER.map((id) => t(`theme.${id}`)).join(" / ");
      return tLines("help.theme", { theme: t(`theme.${config.theme}`), themes });
    }
    const key = ["rp", "emoji", "mode", "spark", "suggest", "voice", "reactions", "mood", "systems", "status"]
      .includes(group) ? `help.${group}` : "help.main";
    const lines = tLines(key);
    return group === "main"
      ? lines.concat(imageUploadText("mainHint"), nekoActivityText("mainHint"))
      : lines;
  }

  function isNekoCommandText(text) {
    return typeof text === "string" && /^\/(?:neko|noke|bug)(?:\s|$)/i.test(text.trim());
  }

  function clearNekoCommandInput(text) {
    const input = getChatInput();
    if (input && input.value && input.value.trim() === String(text || "").trim()) {
      input.value = "";
      input.dispatchEvent(new InputEvent("input", { bubbles: true }));
    }
  }

  function handleNekoCommand(text) {
    if (!isNekoCommandText(text)) return false;
    const parts = String(text || "").trim().split(/\s+/).filter(Boolean);
    const subcommand = String(parts[1] || "").toLowerCase();
    if (subcommand === "image" || subcommand === "img" || subcommand === "upload" || subcommand === "\u56fe\u7247" || subcommand === "\u4e0a\u4f20") {
      return handleImageUploadCommand(parts.slice(2));
    }
    if (subcommand === "activity" || subcommand === "activities" || subcommand === "gameactivity" || subcommand === "\u4e92\u52a8\u52a8\u4f5c") {
      return handleNekoGameActivityCommand(parts.slice(2));
    }
    if (subcommand === "escape") return handleEscapeSubcommand(parts.slice(2));
    if (subcommand === "easy") return handleEasySubcommand(parts.slice(2));
    if (subcommand === "pick") return handlePickSubcommand();
    if (subcommand === "systems" || subcommand === "system" || subcommand === "profile" || subcommand === "sensitivity" || subcommand === "relation") {
      sendNekoCommandNotice(getNekoSystemLines());
      return true;
    }
    if (subcommand === "voice" || subcommand === "sound" || subcommand === "\u58f0\u97f3") {
      triggerNekoVoiceEffect(parts.slice(2).join(" ") || "nyaa", {
        memberNumber: W.Player?.MemberNumber,
        mood: currentNekoFeatureMood(),
        sound: "nyaa",
      });
      showToast(t("dev.voice.queued"));
      return true;
    }
    if (subcommand === "suggest" || subcommand === "suggestions" || subcommand === "reply" || subcommand === "replies") {
      return handleNekoToggleCommand("replySuggestionsEnabled", parts.slice(2), t("dev.toggle.replySuggestions"));
    }
    if (subcommand === "spark" || subcommand === "灵感" || subcommand === "火花") {
      const sparkAction = String(parts[2] || "").toLowerCase();
      if (!sparkAction || ["on", "off", "open", "close", "enable", "disable", "status", "开启", "开", "关闭", "关"].includes(sparkAction)) {
        return handleNekoToggleCommand("sceneSparkEnabled", parts.slice(2), t("dev.toggle.sceneSpark"));
      }
      return showSceneSparkSuggestions({ query: parts.slice(2).join(" ") });
    }
    if (subcommand === "features" || subcommand === "feature" || subcommand === "功能") {
      sendNekoCommandNotice(getSceneFeatureLines(parts.slice(2).join(" ")));
      return true;
    }
    if (subcommand === "reactions" || subcommand === "reaction" || subcommand === "互动") {
      sendNekoCommandNotice(getNekoInteractionFeatureLines(parts.slice(2).join(" ")));
      return true;
    }
    if (subcommand === "mood" || subcommand === "state" || subcommand === "状态") {
      return handleNekoMoodCommand(parts.slice(2));
    }
    const group = normalizeNekoHelpSection(parts[1] || "help");
    if (group === "main") {
      sendNekoCommandNotice(getNekoHelpLines(parts[2] || "main"));
      return true;
    }
    if (group === "status") {
      sendNekoCommandNotice(getNekoStatusLines());
      return true;
    }
    sendNekoCommandNotice(getNekoHelpLines(group));
    return true;
  }

  function runNekoCommand(text) {
    if (!handleNekoCommand(text)) return false;
    clearNekoCommandInput(text);
    return true;
  }

  function getNekoCommandDefinitions() {
    const createAction = (prefix) => (argumentsString = "", message = "", args = []) => {
      const argv = Array.isArray(args) ? args : String(argumentsString || "").trim().split(/\s+/).filter(Boolean);
      runNekoCommand(`/${prefix} ${argv.join(" ")}`.trim());
    };
    return [
      {
        Tag: "neko",
        Description: t("command.description"),
        Action: createAction("neko"),
      },
      {
        Tag: "bug",
        Description: t("command.description"),
        Action: createAction("bug"),
      },
      {
        Tag: "noke",
        Description: t("command.description"),
        Action: createAction("noke"),
      },
    ];
  }

  function markNekoCommandsRegistered(source) {
    nekoCommandsRegistered = true;
    nekoCommandRegistrationSource = source;
    console.log(`[BC 猫娘增强] /neko 命令已注册喵~ (${source})`);
    return true;
  }

  function tryRegisterCommandsWithHost(host, hostName, commands) {
    if (!host || typeof host !== "object") return false;
    if (typeof host.registerCommand === "function") {
      for (const command of commands) host.registerCommand(command);
      return markNekoCommandsRegistered(`${hostName}.registerCommand`);
    }
    if (typeof host.addCommand === "function") {
      for (const command of commands) host.addCommand(command);
      return markNekoCommandsRegistered(`${hostName}.addCommand`);
    }
    if (typeof host.registerCommands === "function") {
      host.registerCommands(commands);
      return markNekoCommandsRegistered(`${hostName}.registerCommands`);
    }
    if (typeof host.addCommands === "function") {
      host.addCommands(commands);
      return markNekoCommandsRegistered(`${hostName}.addCommands`);
    }
    return false;
  }

  function tryRegisterExternalNekoCommands(commands) {
    const hosts = [
      ["BCX", W.BCX],
      ["BCX.commands", W.BCX?.commands],
      ["BCX.Command", W.BCX?.Command],
      ["bcx", W.bcx],
      ["bcx.commands", W.bcx?.commands],
      ["bcx.Command", W.bcx?.Command],
      ["EBCH", W.EBCH],
      ["EBCH.commands", W.EBCH?.commands],
      ["EBCH.Command", W.EBCH?.Command],
      ["ebch", W.ebch],
      ["ebch.commands", W.ebch?.commands],
      ["ebch.Command", W.ebch?.Command],
    ];
    for (const [hostName, host] of hosts) {
      try {
        if (tryRegisterCommandsWithHost(host, hostName, commands)) return true;
      } catch (error) {
        console.warn(`[BC 猫娘增强] ${hostName} 命令注册失败，继续尝试其它入口:`, error);
      }
    }
    return false;
  }

  function registerNekoCommands() {
    if (nekoCommandsRegistered) return true;
    const commands = getNekoCommandDefinitions();
    try {
      if (tryRegisterExternalNekoCommands(commands)) return true;
      if (typeof W.CommandCombine !== "function") return false;
      W.CommandCombine(commands);
      return markNekoCommandsRegistered("CommandCombine");
    } catch (error) {
      console.warn("[BC 猫娘增强] /neko 命令注册失败，保留输入拦截兜底:", error);
      return false;
    }
  }

  function insertKaomoji(face) {
    const input = getChatInput();
    if (!input) {
      showToast(t("toast.chatMissing"));
      return;
    }

    const oldValue = input.value || "";
    const start = Number.isFinite(input.selectionStart) ? input.selectionStart : oldValue.length;
    const end = Number.isFinite(input.selectionEnd) ? input.selectionEnd : oldValue.length;
    const insert = `${oldValue && !/\s$/.test(oldValue.slice(0, start)) ? " " : ""}${face}`;
    input.value = `${oldValue.slice(0, start)}${insert}${oldValue.slice(end)}`;
    input.dispatchEvent(new InputEvent("input", { bubbles: true }));
    input.focus();
    if (typeof input.setSelectionRange === "function") {
      const pos = start + insert.length;
      input.setSelectionRange(pos, pos);
    }
    recordKaomojiUsage(face);
    showToast(t("toast.kaomojiInserted"));
  }

  function insertFace() {
    insertKaomoji(pickRandomKaomoji());
  }

  function toggleNekoMode(button) {
    config.enabled = !config.enabled;
    saveConfig();
    syncBodyState();
    const toggleButton = button || document.getElementById("bcn-toggle");
    if (toggleButton) {
      toggleButton.textContent = config.enabled ? "😺" : "😿";
      toggleButton.title = t(config.enabled ? "ui.mode.disable" : "ui.mode.enable");
    }
    showToast(t(config.enabled ? "toast.modeEnabled" : "toast.modeDisabled"));
  }

  function getCharacterName(character) {
    return W.CharacterNickname?.(character) || character?.Nickname || character?.Name || contentFallback().unknownCharacter;
  }

  function getSelectedTarget() {
    const current = W.CurrentCharacter;
    if (current && !current.IsPlayer?.()) return current;
    const target = W.ChatRoomCharacter?.find?.((c) => c.MemberNumber === W.ChatRoomTargetMemberNumber);
    return target || null;
  }

  function getActionTargets() {
    return (W.ChatRoomCharacter || [])
      .filter((c) => c && c.MemberNumber !== W.Player?.MemberNumber)
      .map((character) => ({
        character,
        name: getCharacterName(character),
        memberNumber: character.MemberNumber,
      }));
  }

  function normalizeStateToken(value) {
    return String(value || "").trim().toLowerCase();
  }

  function getCharacterEffects(character) {
    if (!character) return [];
    if (Array.isArray(character.Effect)) return character.Effect.filter(Boolean);
    try {
      const effects = typeof W.CharacterGetEffects === "function" ? W.CharacterGetEffects(character) : [];
      return Array.isArray(effects) ? effects.filter(Boolean) : [];
    } catch {
      return [];
    }
  }

  function getCharacterPoses(character) {
    return Array.isArray(character?.Pose) ? character.Pose.filter(Boolean) : [];
  }

  function hasTokenMatch(source, names) {
    const tokens = source.map(normalizeStateToken).filter(Boolean);
    const patterns = (names || []).map(normalizeStateToken).filter(Boolean);
    return patterns.some((pattern) => tokens.some((token) => token === pattern || token.includes(pattern) || pattern.includes(token)));
  }

  function hasAnyEffect(character, names) {
    return hasTokenMatch(getCharacterEffects(character), names);
  }

  function isUltraBcLoaded() {
    try {
      if (W.Player?.UBC) return true;
      if (typeof W.UBCver === "string" && W.UBCver) return true;
      const mods = W.bcModSdk?.getModsInfo?.();
      if (!mods || typeof mods[Symbol.iterator] !== "function") return false;
      for (const mod of mods) {
        const name = String(mod?.name || "");
        const fullName = String(mod?.fullName || "");
        const repository = String(mod?.repository || "");
        if (/ULTRAbc/i.test(name) || /Ultra Bondage Club/i.test(fullName) || /tetris245\/ULTRAbc/i.test(repository)) return true;
      }
    } catch {}
    return false;
  }

  function hasAnyPose(character, names) {
    return hasTokenMatch(getCharacterPoses(character), names);
  }

  function readCharacterMethod(character, methodName, fallback) {
    try {
      const value = character?.[methodName]?.();
      return typeof value === "boolean" ? value : fallback;
    } catch {
      return fallback;
    }
  }

  function detectCharacterState(character) {
    const cannotTalk = readCharacterMethod(character, "CanTalk", true) === false;
    const gagLevel = hasAnyEffect(character, ["gagveryheavy", "gagheavy", "gagtotal", "gaggedheavy"])
        ? 3
        : hasAnyEffect(character, ["gagmedium", "gag", "gagged"])
          ? 2
          : hasAnyEffect(character, ["gaglight"])
            ? 1
            : 0;
    const kneeling = readCharacterMethod(character, "IsKneeling", undefined);
    const lying = hasAnyPose(character, ["lying", "prone", "supine"]) || hasAnyEffect(character, ["prone"]);
    const suspended = hasAnyEffect(character, ["suspended"]);
    const handsFree = readCharacterMethod(character, "CanInteract", !hasAnyEffect(character, ["block", "freeze", "restrain", "bound", "cuffed"]));
    const canMove = readCharacterMethod(character, "CanWalk", !hasAnyEffect(character, ["freeze", "tethered", "mounted", "suspended", "prone"]));
    const gagged = gagLevel > 0 || cannotTalk;
    const restrained = !handsFree || !canMove || hasAnyEffect(character, ["block", "freeze", "restrain", "bound", "cuffed", "tethered"]);
    const resolvedKneeling = typeof kneeling === "boolean" ? kneeling : hasAnyPose(character, ["kneel", "kneeling"]);
    const helpless = restrained && (lying || suspended || !canMove);
    return {
      gagLevel,
      gagged,
      mouthFree: gagLevel <= 1,
      handsFree,
      canMove,
      kneeling: resolvedKneeling,
      lying,
      suspended,
      restrained,
      helpless,
      canReach: handsFree && !lying && !suspended && (canMove || resolvedKneeling),
    };
  }

  function detectPlayerActionCapability() {
    return detectCharacterState(W.Player || null);
  }

  function inferActionRequirements(action) {
    const value = `${action?.id || ""} ${action?.label || ""}`.toLowerCase();
    if (/kiss|亲亲/.test(value)) return { needMouth: true, needReach: true, maxGagLevel: 1 };
    if (/cuddle|贴贴/.test(value)) return { needReach: true, needMobility: true };
    if (/hug|抱抱|pat|摸头|feed|喂食/.test(value)) return { needHands: true, needReach: true };
    return {};
  }

  function getActionRequirements(action) {
    const inferred = inferActionRequirements(action);
    const explicit = action?.requirements || {};
    return {
      needHands: "needHands" in explicit ? explicit.needHands === true : inferred.needHands === true,
      needMouth: "needMouth" in explicit ? explicit.needMouth === true : inferred.needMouth === true,
      needReach: "needReach" in explicit ? explicit.needReach === true : inferred.needReach === true,
      needMobility: "needMobility" in explicit ? explicit.needMobility === true : inferred.needMobility === true,
      maxGagLevel: Number.isFinite(Number(explicit.maxGagLevel)) ? Number(explicit.maxGagLevel) : inferred.maxGagLevel,
    };
  }

  function actionMeetsRequirements(action, state) {
    const requirements = getActionRequirements(action);
    if (requirements.needHands && !state.handsFree) return false;
    if (requirements.needMouth && !state.mouthFree) return false;
    if (requirements.needReach && !state.canReach) return false;
    if (requirements.needMobility && !state.canMove) return false;
    if (Number.isFinite(requirements.maxGagLevel) && state.gagLevel > requirements.maxGagLevel) return false;
    return true;
  }

  function chooseActionVariant(action, state, hasTarget) {
    const variants = action?.variants;
    if (!variants || !state) return null;
    const priority = ["helpless", "lying", "kneeling", "restrained", "gagged"];
    for (const key of priority) {
      if (!state[key]) continue;
      const variant = variants[key];
      if (!variant) continue;
      const lines = hasTarget ? variant.target : variant.self;
      if (Array.isArray(lines) && lines.some(Boolean)) return { key, lines };
    }
    return null;
  }

  function selectActionLine(action, target) {
    const hasTarget = !!target;
    const state = hasTarget ? detectCharacterState(target) : detectPlayerActionCapability();
    const variant = chooseActionVariant(action, state, hasTarget);
    if (variant) {
      return {
        line: pickRandomLine(
          variant.lines,
          hasTarget
            ? pickRandomLine(action.target, pickRandomLine(action.self, contentFallback().actionTargetFallback))
            : pickRandomLine(action.self, pickRandomLine(action.target, contentFallback().actionSelfFallback)),
        ),
        variantKey: variant.key,
      };
    }
    return {
      line: hasTarget
        ? pickRandomLine(action.target, pickRandomLine(action.self, contentFallback().actionTargetFallback))
        : pickRandomLine(action.self, pickRandomLine(action.target, contentFallback().actionSelfFallback)),
      variantKey: "",
    };
  }

  function getActiveActions() {
    const state = detectPlayerActionCapability();
    return (actionLibrary.actions || []).filter((action) => action.enabled !== false && actionMeetsRequirements(action, state));
  }

  function pickRandomLine(lines, fallback = "") {
    const cleanLines = Array.isArray(lines) ? lines.filter(Boolean) : [];
    if (!cleanLines.length) return fallback;
    return cleanLines[Math.floor(Math.random() * cleanLines.length)];
  }

  function pickHabitActionLine(lines, fallback = "") {
    const cleanLines = Array.isArray(lines) ? lines.filter(Boolean) : [];
    if (!cleanLines.length) return fallback;
    if (cleanLines.length === 1) return cleanLines[0];
    if (habitProfile.actionStyle === "cozy") return cleanLines[cleanLines.length - 1];
    if (habitProfile.actionStyle === "playful") return cleanLines[Math.min(cleanLines.length - 1, Math.floor(cleanLines.length / 2))];
    return cleanLines[0];
  }

  function formatActionText(action, target) {
    const hasTarget = !!target;
    const state = target ? detectCharacterState(target) : detectPlayerActionCapability();
    const variant = chooseActionVariant(action, state, !!target);
    const pool = variant?.lines
      || (target ? action?.target : action?.self)
      || (target ? action?.self : action?.target)
      || [];
    const fallback = hasTarget ? contentFallback().actionTargetFallback : contentFallback().actionSelfFallback;
    const line = pickHabitActionLine(pool, fallback);
    return line.replace(/\{target\}/g, hasTarget ? getCharacterName(target) : contentFallback().nearbyTarget);
  }

  function loadComposerState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(COMPOSER_STATE_KEY) || "{}");
      return {
        last: parsed?.last && typeof parsed.last === "object" ? parsed.last : null,
        favorites: (Array.isArray(parsed?.favorites) ? parsed.favorites : []).slice(0, ACTION_COMPOSER_FAVORITE_LIMIT),
        recentHashes: (Array.isArray(parsed?.recentHashes) ? parsed.recentHashes : [])
          .map(String)
          .slice(0, ACTION_COMPOSER_RECENT_LIMIT),
      };
    } catch {
      return { last: null, favorites: [], recentHashes: [] };
    }
  }

  function saveComposerState() {
    try {
      localStorage.setItem(COMPOSER_STATE_KEY, JSON.stringify(composerState));
    } catch {
      // Composer choices still work for this page when persistent storage is unavailable.
    }
  }

  function composerComboKey(combo) {
    return [combo?.action, combo?.mood, combo?.style, combo?.target, combo?.extra].map((value) => String(value || "")).join("|");
  }

  function simpleHash(value) {
    let hash = 5381;
    for (const char of String(value)) hash = ((hash << 5) + hash) ^ char.codePointAt(0);
    return (hash >>> 0).toString(36);
  }

  function weightedPick(items) {
    const candidates = (Array.isArray(items) ? items : []).filter((item) => item && Number(item.weight || 1) > 0);
    if (!candidates.length) return null;
    const total = candidates.reduce((sum, item) => sum + Number(item.weight || 1), 0);
    let cursor = Math.random() * total;
    for (const item of candidates) {
      cursor -= Number(item.weight || 1);
      if (cursor <= 0) return item;
    }
    return candidates.at(-1);
  }

  function getComposerDefinition(action) {
    if (!action?.composer || !composerLibrary) return null;
    if (action.composer === true) return composerLibrary.actions?.[action.id] || null;
    if (typeof action.composer !== "object") return null;
    const styles = {};
    for (const [styleId, lines] of Object.entries(action.composer.styles || {})) {
      styles[styleId] = normalizeComposerModeLines(lines);
    }
    return {
      styles,
      incompatiblePairs: Array.isArray(action.composer.incompatiblePairs) ? action.composer.incompatiblePairs : [],
    };
  }

  function getComposerActions() {
    return (actionLibrary.actions || []).filter((action) => action.enabled !== false && getComposerDefinition(action));
  }

  function isComposerPairCompatible(definition, moodId, styleId) {
    return !(definition?.incompatiblePairs || []).some((pair) => pair.mood === moodId && pair.style === styleId);
  }

  function getCompatibleComposerMoods(action) {
    return (composerLibrary?.moods || []).filter((mood) => (
      !mood.compatibleActions.length || mood.compatibleActions.includes(action.id)
    ));
  }

  function getCompatibleComposerStyles(action, moodId) {
    const definition = getComposerDefinition(action);
    return (composerLibrary?.styles || []).filter((style) => (
      definition?.styles?.[style.id] && isComposerPairCompatible(definition, moodId, style.id)
    ));
  }

  function getCompatibleComposerExtras(action) {
    const state = detectPlayerActionCapability();
    return (composerLibrary?.extras || []).filter((extra) => (
      (!extra.compatibleActions.length || extra.compatibleActions.includes(action.id))
      && actionMeetsRequirements({ requirements: extra.requirements }, state)
    ));
  }

  function normalizeComposerSelection(action, selection = {}) {
    const moods = getCompatibleComposerMoods(action);
    const mood = moods.some((item) => item.id === selection.mood) ? selection.mood : moods[0]?.id;
    const styles = getCompatibleComposerStyles(action, mood);
    const style = styles.some((item) => item.id === selection.style) ? selection.style : styles[0]?.id;
    const extras = getCompatibleComposerExtras(action);
    const extra = extras.some((item) => item.id === selection.extra) ? selection.extra : extras.at(-1)?.id;
    const knownTarget = ["auto", "self", "none"].includes(selection.target)
      || /^member:\d+$/.test(String(selection.target || ""));
    return {
      action: action.id,
      mood,
      style,
      target: knownTarget ? selection.target : config.actionTargetMode === ACTION_TARGET_MODE.SELF ? "self" : "auto",
      extra,
    };
  }

  function resolveComposerTarget(targetId) {
    if (targetId === "self") return { mode: "self", target: null };
    if (targetId === "none") return { mode: "none", target: null };
    if (String(targetId).startsWith("member:")) {
      const memberNumber = Number(String(targetId).slice(7));
      const target = (W.ChatRoomCharacter || []).find((character) => Number(character?.MemberNumber) === memberNumber) || null;
      if (target) return { mode: "target", target };
    }
    const selected = getSelectedTarget();
    return selected ? { mode: "target", target: selected } : { mode: "none", target: null };
  }

  function normalizeComposedActionText(value) {
    return String(value || "")
      .replace(/\s+/g, " ")
      .replace(/\s+([,.;!?，。！？])/g, "$1")
      .replace(/([,，]){2,}/g, "$1")
      .replace(/([。！？.!?])\1+/g, "$1")
      .trim();
  }

  function generateComposerPreview(action, selection, rememberHash = true) {
    const definition = getComposerDefinition(action);
    if (!definition || !composerLibrary) return null;
    const normalized = normalizeComposerSelection(action, selection);
    const mood = getCompatibleComposerMoods(action).find((item) => item.id === normalized.mood);
    const styleLines = definition.styles?.[normalized.style];
    const extra = getCompatibleComposerExtras(action).find((item) => item.id === normalized.extra);
    const resolvedTarget = resolveComposerTarget(normalized.target);
    const mode = resolvedTarget.mode;
    if (!mood || !styleLines || !extra) return null;

    let generated = null;
    for (let attempt = 0; attempt < 24; attempt += 1) {
      const moodLead = weightedPick(mood.leads);
      const actionCore = weightedPick(styleLines[mode]);
      const extraTrail = extra.kind === "kaomoji"
        ? { id: `kaomoji-${attempt}`, text: ` ${pickRandomKaomoji()}`, weight: 1 }
        : weightedPick(extra.trails);
      const ending = weightedPick(composerLibrary.endings?.[mode]);
      const template = weightedPick(composerLibrary.templates?.[mode]);
      if (!moodLead || !actionCore || !extraTrail || !ending || !template) continue;
      const targetName = resolvedTarget.target ? getCharacterName(resolvedTarget.target) : "";
      const coreText = formatTemplate(actionCore.text, { target: targetName });
      const text = normalizeComposedActionText(formatTemplate(template.text, {
        moodLead: moodLead.text,
        actionCore: coreText,
        extraTrail: extraTrail.text,
        ending: ending.text,
      }));
      const hash = simpleHash([
        composerComboKey(normalized), mode, moodLead.id, actionCore.id, extraTrail.id, ending.id, template.id, text,
      ].join("|"));
      generated = { text, hash, selection: normalized, target: resolvedTarget.target, mode };
      if (!composerState.recentHashes.includes(hash)) break;
    }
    if (!generated) return null;
    if (generated.text.length > ACTION_MESSAGE_MAX_LENGTH) {
      generated.text = `${generated.text.slice(0, ACTION_MESSAGE_MAX_LENGTH - 1).trimEnd()}…`;
      generated.hash = simpleHash(generated.text);
    }
    if (rememberHash) {
      composerState.recentHashes = [generated.hash, ...composerState.recentHashes.filter((hash) => hash !== generated.hash)]
        .slice(0, ACTION_COMPOSER_RECENT_LIMIT);
      saveComposerState();
    }
    return generated;
  }

  function sendEmote(text) {
    const input = getChatInput();
    if (input && typeof W.ChatRoomSendChat === "function") {
      input.value = `*${text}*`;
      input.dispatchEvent(new InputEvent("input", { bubbles: true }));
      W.ChatRoomSendChat();
      input.focus();
      return true;
    }
    navigator.clipboard?.writeText(`*${text}*`);
    showToast(t("toast.actionCopied"));
    return false;
  }

  function getComposerFavoriteLabel(combo) {
    const action = (actionLibrary.actions || []).find((item) => item.id === combo.action);
    const mood = composerLibrary?.moods?.find((item) => item.id === combo.mood);
    const style = composerLibrary?.styles?.find((item) => item.id === combo.style);
    return [action?.label || combo.action, mood?.label || combo.mood, style?.label || combo.style].filter(Boolean).join(" · ");
  }

  function getComposerAlternativeLabels(action) {
    const state = detectPlayerActionCapability();
    const actions = getComposerActions()
      .filter((candidate) => candidate.id !== action.id && actionMeetsRequirements(candidate, state))
      .slice(0, 3)
      .map((candidate) => candidate.label);
    if (actions.length) return actions;
    return (composerLibrary?.extras || [])
      .filter((extra) => ["tail", "ears", "purr", "eyes"].includes(extra.id))
      .slice(0, 3)
      .map((extra) => extra.label);
  }

  function renderComposerOptionGroup(dimension, label, options, selectedId) {
    return `
      <div class="bcn-composer-field">
        <div class="bcn-composer-label">${escapeHtml(label)}</div>
        <div class="bcn-composer-options">
          ${options.map((option) => `
            <button type="button" data-composer-option="${escapeHtml(dimension)}" data-value="${escapeHtml(option.id)}"
              class="${option.id === selectedId ? "is-selected" : ""}">${escapeHtml(option.label)}</button>
          `).join("")}
        </div>
      </div>
    `;
  }

  function composerTargetOptions(selectedId) {
    const fixed = [
      { id: "auto", label: t("composer.target.auto") },
      { id: "self", label: t("composer.target.self") },
      { id: "none", label: t("composer.target.none") },
    ];
    const people = getActionTargets().map((item) => ({ id: `member:${item.memberNumber}`, label: item.name }));
    return [...fixed, ...people].map((option) => (
      `<option value="${escapeHtml(option.id)}"${option.id === selectedId ? " selected" : ""}>${escapeHtml(option.label)}</option>`
    )).join("");
  }

  function renderActionComposer() {
    const overlay = document.getElementById("bcn-action-composer-overlay");
    if (!overlay || !activeComposerSession) return;
    const action = activeComposerSession.action;
    activeComposerSession.selection = normalizeComposerSelection(action, activeComposerSession.selection);
    activeComposerSession.preview = generateComposerPreview(action, activeComposerSession.selection);
    const selection = activeComposerSession.selection;
    const actions = getComposerActions();
    const moods = getCompatibleComposerMoods(action);
    const styles = getCompatibleComposerStyles(action, selection.mood);
    const extras = getCompatibleComposerExtras(action);
    const reasons = getActionUnavailableReasons(action);
    const alternatives = reasons.length ? getComposerAlternativeLabels(action) : [];
    const favoriteKey = composerComboKey(selection);
    const isFavorite = composerState.favorites.some((item) => composerComboKey(item) === favoriteKey);
    const favorites = composerState.favorites
      .map((combo, index) => `<option value="${index}">${escapeHtml(getComposerFavoriteLabel(combo))}</option>`)
      .join("");

    overlay.innerHTML = `
      <section id="bcn-action-composer" role="dialog" aria-modal="true" aria-label="${escapeHtml(t("composer.title"))}">
        <header class="bcn-composer-header">
          <div>
            <div class="bcn-composer-title">${escapeHtml(t("composer.title"))}</div>
            <div class="bcn-composer-subtitle">${escapeHtml(t("composer.subtitle"))}</div>
          </div>
          <button type="button" class="bcn-composer-close" data-composer-command="close" aria-label="${escapeHtml(t("composer.close"))}">×</button>
        </header>
        <div class="bcn-composer-shortcuts">
          <button type="button" data-composer-command="recent"${composerState.last ? "" : " disabled"}>${escapeHtml(t("composer.recent"))}</button>
          <button type="button" data-composer-command="dice">🎲 ${escapeHtml(t("composer.dice"))}</button>
          <select id="bcn-composer-favorites"${favorites ? "" : " disabled"} aria-label="${escapeHtml(t("composer.favorites"))}">
            ${favorites || `<option>${escapeHtml(t("composer.noFavorites"))}</option>`}
          </select>
          <button type="button" data-composer-command="load-favorite"${favorites ? "" : " disabled"}>${escapeHtml(t("composer.loadFavorite"))}</button>
        </div>
        <div class="bcn-composer-scroll">
          ${renderComposerOptionGroup("action", t("composer.field.action"), actions, action.id)}
          ${renderComposerOptionGroup("mood", t("composer.field.mood"), moods, selection.mood)}
          ${renderComposerOptionGroup("style", t("composer.field.style"), styles, selection.style)}
          <label class="bcn-composer-field">
            <span class="bcn-composer-label">${escapeHtml(t("composer.field.target"))}</span>
            <select id="bcn-composer-target">${composerTargetOptions(selection.target)}</select>
          </label>
          ${renderComposerOptionGroup("extra", t("composer.field.extra"), extras, selection.extra)}
          ${reasons.length ? `
            <div class="bcn-composer-warning">
              <strong>${escapeHtml(t("composer.unavailableTitle", { action: action.label }))}</strong>
              <span>${escapeHtml(reasons.join(t("composer.requirement.separator")))}</span>
              ${alternatives.length ? `<span>${escapeHtml(t("composer.alternatives", { actions: alternatives.join(t("composer.requirement.separator")) }))}</span>` : ""}
            </div>
          ` : ""}
          <div class="bcn-composer-preview-label">${escapeHtml(t("composer.preview"))}</div>
          <div id="bcn-composer-preview">${escapeHtml(activeComposerSession.preview?.text || t("composer.previewUnavailable"))}</div>
        </div>
        <footer class="bcn-composer-footer">
          <button type="button" data-composer-command="reroll">${escapeHtml(t("composer.reroll"))}</button>
          <button type="button" data-composer-command="favorite">${escapeHtml(t(isFavorite ? "composer.unfavorite" : "composer.favorite"))}</button>
          <button type="button" class="bcn-composer-send" data-composer-command="send"${reasons.length || !activeComposerSession.preview ? " disabled" : ""}>${escapeHtml(t("composer.send"))}</button>
        </footer>
      </section>
    `;

    overlay.onclick = (event) => {
      const option = event.target.closest?.("[data-composer-option]");
      const commandButton = event.target.closest?.("[data-composer-command]");
      if (event.target === overlay) {
        if (Date.now() - activeComposerSession.openedAt < 500) return;
        hideActionComposer();
        return;
      }
      if (option) {
        const dimension = option.dataset.composerOption;
        const value = option.dataset.value;
        if (dimension === "action") {
          const nextAction = actions.find((item) => item.id === value);
          if (nextAction) {
            activeComposerSession.action = nextAction;
            activeComposerSession.selection = normalizeComposerSelection(nextAction, activeComposerSession.selection);
          }
        } else {
          activeComposerSession.selection[dimension] = value;
        }
        renderActionComposer();
        return;
      }
      if (!commandButton) return;
      const command = commandButton.dataset.composerCommand;
      if (command === "close") hideActionComposer();
      else if (command === "reroll") renderActionComposer();
      else if (command === "recent" && composerState.last) {
        const recentAction = actions.find((item) => item.id === composerState.last.action) || action;
        activeComposerSession.action = recentAction;
        activeComposerSession.selection = normalizeComposerSelection(recentAction, composerState.last);
        renderActionComposer();
      } else if (command === "dice") {
        const randomAction = actions[Math.floor(Math.random() * actions.length)] || action;
        const randomMoods = getCompatibleComposerMoods(randomAction);
        const mood = randomMoods[Math.floor(Math.random() * randomMoods.length)]?.id;
        const randomStyles = getCompatibleComposerStyles(randomAction, mood);
        const randomExtras = getCompatibleComposerExtras(randomAction);
        const targetIds = ["auto", "self", "none", ...getActionTargets().map((item) => `member:${item.memberNumber}`)];
        activeComposerSession.action = randomAction;
        activeComposerSession.selection = normalizeComposerSelection(randomAction, {
          mood,
          style: randomStyles[Math.floor(Math.random() * randomStyles.length)]?.id,
          extra: randomExtras[Math.floor(Math.random() * randomExtras.length)]?.id,
          target: targetIds[Math.floor(Math.random() * targetIds.length)],
        });
        renderActionComposer();
      } else if (command === "load-favorite") {
        const index = Number(document.getElementById("bcn-composer-favorites")?.value);
        const favorite = composerState.favorites[index];
        if (!favorite) return;
        const favoriteAction = actions.find((item) => item.id === favorite.action) || action;
        activeComposerSession.action = favoriteAction;
        activeComposerSession.selection = normalizeComposerSelection(favoriteAction, favorite);
        renderActionComposer();
      } else if (command === "favorite") {
        const key = composerComboKey(activeComposerSession.selection);
        const existing = composerState.favorites.findIndex((item) => composerComboKey(item) === key);
        if (existing >= 0) {
          composerState.favorites.splice(existing, 1);
          showToast(t("toast.composerUnfavorited"));
        } else {
          composerState.favorites = [{ ...activeComposerSession.selection }, ...composerState.favorites]
            .slice(0, ACTION_COMPOSER_FAVORITE_LIMIT);
          showToast(t("toast.composerFavorited"));
        }
        saveComposerState();
        renderActionComposer();
      } else if (command === "send" && activeComposerSession.preview) {
        const currentReasons = getActionUnavailableReasons(activeComposerSession.action);
        if (currentReasons.length) {
          showToast(formatActionUnavailableReason(activeComposerSession.action));
          renderActionComposer();
          return;
        }
        const preview = activeComposerSession.preview;
        composerState.last = { ...preview.selection };
        saveComposerState();
        if (sendEmote(preview.text) && config.rainOnSend) pawRain("Action");
        hideActionComposer();
      }
    };

    const targetSelect = document.getElementById("bcn-composer-target");
    if (targetSelect) {
      targetSelect.onchange = () => {
        activeComposerSession.selection.target = targetSelect.value;
        renderActionComposer();
      };
    }
  }

  function onComposerEscape(event) {
    if (event.key === "Escape") hideActionComposer();
  }

  function openActionComposer(action) {
    if (!getComposerDefinition(action)) {
      showToast(t("toast.composerUnavailable"));
      return false;
    }
    hideTargetPicker();
    hideKaomojiPicker();
    let overlay = document.getElementById("bcn-action-composer-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "bcn-action-composer-overlay";
      document.body.appendChild(overlay);
    }
    const seed = activeComposerSession?.action?.id === action.id
      ? activeComposerSession.selection
      : composerState.last?.action === action.id ? composerState.last : {};
    activeComposerSession = {
      action,
      selection: normalizeComposerSelection(action, seed),
      preview: null,
      openedAt: Date.now(),
    };
    document.addEventListener("keydown", onComposerEscape);
    renderActionComposer();
    return true;
  }

  function hideActionComposer() {
    document.removeEventListener("keydown", onComposerEscape);
    document.getElementById("bcn-action-composer-overlay")?.remove();
    activeComposerSession = null;
  }

  function sendQuickAction(action, target = undefined) {
    if (!action) return;
    if (!actionMeetsRequirements(action, detectPlayerActionCapability())) {
      showToast(formatActionUnavailableReason(action));
      renderWheel();
      return;
    }
    const selected = target === undefined ? getSelectedTarget() : target;
    if (config.actionTargetMode === ACTION_TARGET_MODE.PICKER && target === undefined) {
      showTargetPicker(action);
      return;
    }
    const finalTarget = config.actionTargetMode === ACTION_TARGET_MODE.SELF ? null : selected;
    if (sendEmote(formatActionText(action, finalTarget)) && config.rainOnSend) pawRain("Action");
  }

  function showTargetPicker(action, anchor) {
    hideTargetPicker();
    const targets = getActionTargets();
    if (!targets.length) {
      sendQuickAction(action, null);
      return;
    }

    const picker = document.createElement("div");
    picker.id = "bcn-target-picker";
    picker.innerHTML = `
      <div class="bcn-target-title">${t("targetPicker.title")}</div>
      <button type="button" data-self="1">${t("targetPicker.self")}</button>
      ${targets.map((target) => `<button type="button" data-member="${target.memberNumber}">${escapeHtml(target.name)}</button>`).join("")}
    `;
    document.body.appendChild(picker);

    if (anchor) {
      const rect = anchor.getBoundingClientRect();
      picker.style.right = `${Math.max(14, window.innerWidth - rect.right)}px`;
      picker.style.bottom = `${Math.max(74, window.innerHeight - rect.top + 8)}px`;
    }

    picker.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      const target = button.dataset.self
        ? null
        : targets.find((item) => String(item.memberNumber) === button.dataset.member)?.character || null;
      hideTargetPicker();
      sendQuickAction(action, target);
    });

    setTimeout(() => {
      document.addEventListener("pointerdown", closeTargetPickerOnOutside, { once: true });
    }, 0);
  }

  function closeTargetPickerOnOutside(event) {
    if (!event.target.closest?.("#bcn-target-picker")) hideTargetPicker();
  }

  function hideTargetPicker() {
    document.getElementById("bcn-target-picker")?.remove();
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[char]));
  }

  function editActions() {
    const locale = config.contentLocale === "en" ? "en" : "zh-CN";
    window.open?.(`https://github.com/QAQMOON/meow-/blob/main/content/${locale}/actions.json`, "_blank", "noopener");
    showToast(t("toast.actionLibraryManaged"));
  }

  function bindWheelActionButton(button, action) {
    let holdTimer = 0;
    let holdTriggered = false;
    let startX = 0;
    let startY = 0;

    const cancelHold = () => {
      clearTimeout(holdTimer);
      holdTimer = 0;
      button.classList.remove("is-holding");
    };

    button.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      holdTriggered = false;
      startX = event.clientX;
      startY = event.clientY;
      cancelHold();
      if (!action.composer) return;
      button.classList.add("is-holding");
      holdTimer = setTimeout(() => {
        holdTriggered = true;
        cancelHold();
        openActionComposer(action);
      }, ACTION_COMPOSER_HOLD_MS);
    });

    button.addEventListener("pointermove", (event) => {
      if (!holdTimer) return;
      if (Math.hypot(event.clientX - startX, event.clientY - startY) > ACTION_COMPOSER_MOVE_TOLERANCE) cancelHold();
    });

    ["pointerup", "pointercancel", "pointerleave"].forEach((type) => {
      button.addEventListener(type, cancelHold);
    });

    button.addEventListener("click", (event) => {
      if (holdTriggered) {
        event.preventDefault();
        event.stopPropagation();
        holdTriggered = false;
        return;
      }
      sendQuickAction(action);
    });

    button.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      if (event.button !== 2) return;
      cancelHold();
      showTargetPicker(action, button);
    });
  }

  function renderWheel() {
    if (!shouldRenderWheel()) return;
    const wheel = document.getElementById("bcn-wheel");
    if (!wheel) return;
    const state = detectPlayerActionCapability();
    const actions = (actionLibrary.actions || []).filter((action) => action.enabled !== false).slice(0, 5);
    const availableActions = actions.map((action) => actionMeetsRequirements(action, state));
    const signature = JSON.stringify([resolveUiLocale(), config.contentLocale,
      actions.map((action, index) => [action.label, !!action.composer, availableActions[index]])]);
    if (lastWheelElement === wheel && lastWheelSignature === signature && wheel.children.length === 6
      && actions.length === lastWheelActions.length
      && actions.every((action, index) => action === lastWheelActions[index])) {
      positionWheelPopover(wheel);
      return;
    }
    lastWheelElement = wheel;
    lastWheelSignature = signature;
    lastWheelActions = actions;
    const fragment = document.createDocumentFragment();
    actions.forEach((action, index) => {
      const btn = document.createElement("button");
      btn.className = "bcn-wheel-btn";
      btn.type = "button";
      btn.textContent = action.label;
      const available = availableActions[index];
      btn.title = t(action.composer ? "wheel.actionComposerTooltip" : "wheel.actionTooltip", { label: action.label });
      btn.style.setProperty("--i", String(index));
      btn.classList.toggle("is-unavailable", !available);
      btn.setAttribute("aria-disabled", available ? "false" : "true");
      bindWheelActionButton(btn, action);
      fragment.appendChild(btn);
    });
    for (let index = actions.length; index < 6; index++) {
      const blank = document.createElement("span");
      blank.className = "bcn-wheel-blank";
      blank.style.setProperty("--i", String(index));
      fragment.appendChild(blank);
    }
    wheel.replaceChildren(fragment);
    positionWheelPopover(wheel);
  }

  function positionWheelPopover(wheel) {
    const wrap = wheel.parentElement;
    if (!wrap?.classList.contains("bcn-wheel-wrap")) return;
    // Use the expanded grid size, independent of the wrapper's opening transition.
    positionPanelPopover(wrap, wheel.offsetWidth + 28, wheel.offsetHeight + 28);
  }

  function positionPanelPopover(popover, width = popover.offsetWidth, height = popover.offsetHeight) {
    const panel = document.getElementById("bcn-panel");
    if (!panel || !Number.isFinite(width) || !Number.isFinite(height)) return;
    const rect = panel.getBoundingClientRect();
    const margin = 12;
    const maxLeft = Math.max(margin, window.innerWidth - width - margin);
    const maxTop = Math.max(margin, window.innerHeight - height - margin);
    const left = clamp(rect.right - width, margin, maxLeft);
    const above = rect.top - height - 10;
    const top = clamp(above >= margin ? above : rect.bottom + 10, margin, maxTop);
    popover.style.left = `${Math.round(left - rect.left - panel.clientLeft)}px`;
    popover.style.top = `${Math.round(top - rect.top - panel.clientTop)}px`;
    popover.style.right = "auto";
    popover.style.bottom = "auto";
  }

  function renderKaomojiPicker(force = false) {
    const picker = document.getElementById("bcn-kaomoji-picker");
    if (!picker) return;
    if (!force && !kaomojiPickerDirty && picker.dataset.bcnRendered === "1") return;
    const groups = getVisibleKaomojiGroups();
    if (activeKaomojiGroup !== "all" && !groups.some((group) => group.id === activeKaomojiGroup)) {
      activeKaomojiGroup = "all";
    }
    const items = getKaomojiItemsForGroup(activeKaomojiGroup);
    const tabs = [
      { id: "all", label: t("kaomoji.all") },
      ...groups.map((group) => ({ id: group.id, label: group.label })),
    ];

    picker.innerHTML = `
      <div class="bcn-kaomoji-tabs"></div>
      <div class="bcn-kaomoji-grid"></div>
    `;

    const tabWrap = picker.querySelector(".bcn-kaomoji-tabs");
    tabs.forEach((tab) => {
      const button = document.createElement("button");
      button.className = `bcn-kaomoji-tab${tab.id === activeKaomojiGroup ? " is-active" : ""}`;
      button.type = "button";
      button.textContent = tab.label;
      button.title = t("ui.kaomojiGroup.show", { group: tab.label });
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        activeKaomojiGroup = tab.id;
        renderKaomojiPicker(true);
        syncKaomojiPickerState(true);
      });
      tabWrap.appendChild(button);
    });

    const grid = picker.querySelector(".bcn-kaomoji-grid");
    const faceFragment = document.createDocumentFragment();
    items.forEach((face) => {
      const button = document.createElement("button");
      const usageCount = getKaomojiUsage(face);
      button.className = "bcn-kaomoji-item";
      button.type = "button";
      button.textContent = face;
      button.title = usageCount ? t("ui.kaomojiUsage.count", { face, count: usageCount }) : face;
      button.classList.toggle("is-used", usageCount > 0);
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        insertKaomoji(face);
        hideKaomojiPicker();
      });
      faceFragment.appendChild(button);
    });
    grid.appendChild(faceFragment);
    picker.dataset.bcnRendered = "1";
    kaomojiPickerDirty = false;
    if (picker.classList.contains("is-open")) positionPanelPopover(picker);
  }

  function showKaomojiPicker() {
    setWheelCollapsed(true);
    renderKaomojiPicker();
    syncKaomojiPickerState(true);
    document.removeEventListener("pointerdown", closeKaomojiPickerOnOutside);
    setTimeout(() => {
      document.addEventListener("pointerdown", closeKaomojiPickerOnOutside);
    }, 0);
  }

  function hideKaomojiPicker() {
    syncKaomojiPickerState(false);
    document.removeEventListener("pointerdown", closeKaomojiPickerOnOutside);
  }

  function toggleKaomojiPicker() {
    if (document.getElementById("bcn-kaomoji-picker")?.classList.contains("is-open")) {
      hideKaomojiPicker();
    } else {
      showKaomojiPicker();
    }
  }

  function closeKaomojiPickerOnOutside(event) {
    if (event.target?.closest?.("#bcn-kaomoji-picker, #bcn-face")) {
      return;
    }
    hideKaomojiPicker();
  }

  function bindKaomojiButton(button, dragState) {
    let longPressTimer = 0;
    let longPressTriggered = false;

    const clearLongPress = () => {
      clearTimeout(longPressTimer);
      longPressTimer = 0;
    };

    button.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      longPressTriggered = false;
      clearLongPress();
      longPressTimer = setTimeout(() => {
        if (dragState.hasMoved() || dragState.wasJustDragged()) return;
        longPressTriggered = true;
        showKaomojiPicker();
      }, 2000);
    });

    ["pointerup", "pointercancel", "pointerleave"].forEach((type) => {
      button.addEventListener(type, clearLongPress);
    });

    button.addEventListener("click", (event) => {
      event.stopPropagation();
      if (dragState.wasJustDragged() || longPressTriggered) {
        longPressTriggered = false;
        return;
      }
      toggleKaomojiPicker();
    });

    button.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      clearLongPress();
      pawRain("Chat");
    });
  }

  function syncWheelPosition(panel) {
    if (!panel) return;
    const hasSavedPos = Number.isFinite(config.wheelX) && Number.isFinite(config.wheelY);
    if (hasSavedPos) {
      const pos = clampPanelPosition(panel, config.wheelX, config.wheelY);
      config.wheelX = pos.left;
      config.wheelY = pos.top;
      panel.style.left = `${pos.left}px`;
      panel.style.top = `${pos.top}px`;
      panel.style.right = "auto";
      panel.style.bottom = "auto";
      return;
    }
    panel.style.left = "auto";
    panel.style.top = "auto";
    panel.style.right = "18px";
    panel.style.bottom = "18px";
  }

  function clampPanelPosition(panel, left, top) {
    const maxLeft = Math.max(0, window.innerWidth - panel.offsetWidth - 6);
    const maxTop = Math.max(0, window.innerHeight - panel.offsetHeight - 6);
    return {
      left: Math.round(clamp(left, 6, maxLeft)),
      top: Math.round(clamp(top, 6, maxTop)),
    };
  }

  function setWheelCollapsed(collapsed) {
    config.wheelCollapsed = !!collapsed;
    saveConfig();
    syncBodyState();
    if (shouldRenderWheel()) renderWheel();
  }

  function toggleWheelCollapsed() {
    hideKaomojiPicker();
    setWheelCollapsed(!config.wheelCollapsed);
  }

  function setMenuCollapsed(collapsed) {
    config.menuCollapsed = !!collapsed;
    if (config.menuCollapsed) {
      config.wheelCollapsed = true;
      hideKaomojiPicker();
      document.removeEventListener("pointerdown", closeMenuOnOutside);
    }
    saveConfig();
    syncBodyState();
    if (shouldRenderWheel()) renderWheel();
    if (!config.menuCollapsed) {
      setTimeout(() => {
        document.addEventListener("pointerdown", closeMenuOnOutside);
      }, 0);
    }
  }

  function toggleMenuCollapsed() {
    setMenuCollapsed(!config.menuCollapsed);
  }

  function closeMenuOnOutside(event) {
    if (event.target?.closest?.("#bcn-panel")) return;
    setMenuCollapsed(true);
  }

  function makePanelDraggable(panel) {
    let dragging = false;
    let moved = false;
    let panelJustDragged = false;
    let startX = 0;
    let startY = 0;
    let originLeft = 0;
    let originTop = 0;
    let maxLeft = 0;
    let maxTop = 0;
    let activePointerId = null;
    let pendingPosition = null;
    let dragFrame = 0;

    const applyPosition = () => {
      dragFrame = 0;
      if (!pendingPosition) return;
      const pos = pendingPosition;
      pendingPosition = null;
      panel.style.left = `${pos.left}px`;
      panel.style.top = `${pos.top}px`;
      panel.style.right = "auto";
      panel.style.bottom = "auto";
      config.wheelX = pos.left;
      config.wheelY = pos.top;
    };

    const stopDrag = () => {
      if (!dragging) return;
      if (dragFrame) cancelAnimationFrame(dragFrame);
      applyPosition();
      dragging = false;
      activePointerId = null;
      panel.classList.remove("is-dragging");
      if (moved) {
        const wheel = document.getElementById("bcn-wheel");
        if (wheel && shouldRenderWheel()) positionWheelPopover(wheel);
        panelJustDragged = true;
        saveConfig();
        setTimeout(() => {
          panelJustDragged = false;
        }, 150);
      }
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointercancel", onUp);
      window.removeEventListener("blur", stopDrag);
    };

    const onMove = (event) => {
      if (!dragging || event.pointerId !== activePointerId) return;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 5) {
        moved = true;
        hideKaomojiPicker();
      }
      if (!moved) return;
      pendingPosition = {
        left: Math.round(clamp(originLeft + dx, 6, maxLeft)),
        top: Math.round(clamp(originTop + dy, 6, maxTop)),
      };
      if (!dragFrame) dragFrame = requestAnimationFrame(applyPosition);
    };

    const onUp = (event) => {
      if (event.pointerId === activePointerId) stopDrag();
    };

    panel.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || dragging) return;
      if (event.target?.closest?.("#bcn-wheel, #bcn-kaomoji-picker")) return;
      dragging = true;
      activePointerId = event.pointerId;
      moved = false;
      startX = event.clientX;
      startY = event.clientY;
      const rect = panel.getBoundingClientRect();
      originLeft = rect.left;
      originTop = rect.top;
      maxLeft = Math.max(6, window.innerWidth - rect.width - 6);
      maxTop = Math.max(6, window.innerHeight - rect.height - 6);
      panel.classList.add("is-dragging");
      document.addEventListener("pointermove", onMove);
      document.addEventListener("pointerup", onUp);
      document.addEventListener("pointercancel", onUp);
      window.addEventListener("blur", stopDrag);
    });

    return {
      isDragging: () => dragging,
      hasMoved: () => moved,
      wasJustDragged: () => panelJustDragged,
    };
  }

  function bindMainCatButton(button, dragState) {
    let longPressTimer = 0;
    let longPressTriggered = false;

    const clearLongPress = () => {
      clearTimeout(longPressTimer);
      longPressTimer = 0;
    };

    button.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      longPressTriggered = false;
      clearLongPress();
      longPressTimer = setTimeout(() => {
        if (dragState.hasMoved() || dragState.wasJustDragged()) return;
        longPressTriggered = true;
        toggleNekoMode();
      }, 10000);
    });

    ["pointerup", "pointercancel", "pointerleave"].forEach((type) => {
      button.addEventListener(type, clearLongPress);
    });

    button.addEventListener("click", (event) => {
      event.stopPropagation();
      if (dragState.wasJustDragged() || longPressTriggered) {
        longPressTriggered = false;
        return;
      }
      toggleMenuCollapsed();
    });

    button.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      showToast(t("toast.mainHoldHint"));
    });
  }

  function bindWheelButton(button, dragState) {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      if (dragState.wasJustDragged()) return;
      toggleWheelCollapsed();
    });

    button.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      showToast(t("toast.actionWheelHint"));
    });
  }

  function createPanel() {
    if (document.getElementById("bcn-panel")) return;

    const AMBIENT_HEART_PAW_SLOTS = [
      { x: 3.0, y: 6.2, size: 24, rot: -16, icon: "💗", alpha: 0.16 },
      { x: 9.8, y: 3.8, size: 20, rot: 14, icon: "🐾", alpha: 0.13 },
      { x: 2.6, y: 44.0, size: 19, rot: -12, icon: "🐾", alpha: 0.11 },
      { x: 3.2, y: 86.5, size: 25, rot: 12, icon: "💕", alpha: 0.15 },
      { x: 11.4, y: 92.2, size: 20, rot: -18, icon: "🐾", alpha: 0.12 },
      { x: 47.2, y: 5.2, size: 22, rot: 10, icon: "💗", alpha: 0.14 },
      { x: 47.8, y: 91.5, size: 19, rot: -14, icon: "🐾", alpha: 0.12 },
      { x: 53.6, y: 4.0, size: 21, rot: -10, icon: "💕", alpha: 0.14 },
      { x: 74.5, y: 3.4, size: 19, rot: 15, icon: "🐾", alpha: 0.11 },
      { x: 94.6, y: 5.5, size: 25, rot: 16, icon: "💗", alpha: 0.16 },
      { x: 96.6, y: 31.0, size: 18, rot: -15, icon: "🐾", alpha: 0.11 },
      { x: 96.4, y: 63.5, size: 21, rot: 12, icon: "♡", alpha: 0.15 },
      { x: 54.2, y: 93.2, size: 20, rot: 14, icon: "🐾", alpha: 0.12 },
      { x: 86.2, y: 93.4, size: 23, rot: -12, icon: "💕", alpha: 0.14 },
    ];

    const decor = document.createElement("div");
    decor.id = "bcn-soft-paws";
    decor.setAttribute("aria-hidden", "true");
    decor.innerHTML = AMBIENT_HEART_PAW_SLOTS.map((slot) => {
      const left = clamp(slot.x + (Math.random() - 0.5) * 2.2, 1.4, 97.4).toFixed(2);
      const top = clamp(slot.y + (Math.random() - 0.5) * 2.2, 1.8, 95.5).toFixed(2);
      const size = Math.round(slot.size * (0.92 + Math.random() * 0.18));
      const rot = Math.round(slot.rot + (Math.random() - 0.5) * 10);
      const isHeart = slot.icon === "💗" || slot.icon === "💕" || slot.icon === "♡";
      return `<span class="${isHeart ? "is-heart" : "is-paw"}" style="left:${left}%;top:${top}%;font-size:${size}px;opacity:${slot.alpha};transform:translate(-50%,-50%) rotate(${rot}deg)">${slot.icon}</span>`;
    }).join("");
    document.body.appendChild(decor);

    const panel = document.createElement("div");
    panel.id = "bcn-panel";
    panel.innerHTML = `
      <span id="bcn-tail-meter" aria-hidden="true">0/${TAIL_MOOD_MAX}</span>
      <button class="bcn-btn" id="bcn-main-cat" type="button" title="${t("ui.mainButton.title")}">🐱</button>
      <div id="bcn-submenu">
        <button class="bcn-btn" id="bcn-wheel-handle" type="button" title="${t("ui.wheel.open")}">🐱</button>
        <button class="bcn-btn" id="bcn-face" type="button" title="${t("ui.kaomojiButton.open")}">🐱</button>
      </div>
      <div id="bcn-reply-suggestions" aria-label="快捷回应建议"></div>
      <div class="bcn-wheel-wrap">
        <div id="bcn-wheel"></div>
      </div>
      <div id="bcn-kaomoji-picker" aria-label="${t("ui.kaomojiPicker.label")}"></div>
    `;
    document.body.appendChild(panel);

    const dragState = makePanelDraggable(panel);
    const mainButton = document.getElementById("bcn-main-cat");
    bindMainCatButton(mainButton, dragState);

    const faceButton = document.getElementById("bcn-face");
    bindKaomojiButton(faceButton, dragState);

    const handleButton = document.getElementById("bcn-wheel-handle");
    bindWheelButton(handleButton, dragState);

    syncWheelPosition(panel);
    renderWheel();
    renderReplySuggestions();
    updateTailMoodUi();
    saveHabitProfile();
    syncBodyState();
    const positionOpenPopovers = () => {
      if (!panel.classList.contains("is-dragging")) syncWheelPosition(panel);
      const picker = document.getElementById("bcn-kaomoji-picker");
      if (picker?.classList.contains("is-open")) positionPanelPopover(picker);
      const wheel = document.getElementById("bcn-wheel");
      if (wheel && shouldRenderWheel()) positionWheelPopover(wheel);
    };
    window.addEventListener("resize", () => {
      syncWheelPosition(panel);
      positionOpenPopovers();
    });
    if (typeof ResizeObserver === "function") {
      const panelResizeObserver = new ResizeObserver(positionOpenPopovers);
      panelResizeObserver.observe(panel);
    }
  }

  function syncScreenClass() {
    if (!document.body) return;
    const currentScreen = W.CurrentScreen || "";
    const enteredChatroom = currentScreen === "ChatRoom" && lastKnownScreen !== "ChatRoom";
    document.body.dataset.bcnScreen = currentScreen;
    document.body.classList.toggle("bcn-chatroom", currentScreen === "ChatRoom");
    if (currentScreen !== "ChatRoom" && lastPeerRoom) {
      resetPeerRoomState("");
    }
    if (enteredChatroom && !firstChatroomHelpShown) {
      firstChatroomHelpShown = true;
      showFirstChatroomHelpHint();
    }
    lastKnownScreen = currentScreen;
  }

  function getChatLogRoot() {
    return document.getElementById("TextAreaChatLog") || null;
  }

  function disconnectObserver() {
    if (chatObserver) {
      chatObserver.disconnect();
      chatObserver = null;
    }
    observerRoot = null;
  }

  function installObserver() {
    const nextRoot = getChatLogRoot();
    if (!nextRoot) {
      disconnectObserver();
      return false;
    }
    if (chatObserver && observerRoot === nextRoot) return true;
    disconnectObserver();
    chatObserver = new MutationObserver((mutations) => {
      if (document.hidden) return;
      let decorated = false;
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes || []) {
          decorated = decorateAddedChatNode(node) || decorated;
        }
      }
      if (!decorated) scheduleDecorateChat();
    });
    chatObserver.observe(nextRoot, { childList: true });
    observerRoot = nextRoot;
    scheduleDecorateChat(0, true);
    return true;
  }

  function getActionUnavailableReasons(action, state = detectPlayerActionCapability()) {
    const requirements = getActionRequirements(action);
    const reasons = [];
    if (requirements.needHands && !state.handsFree) reasons.push(t("composer.requirement.hands"));
    if (requirements.needMouth && !state.mouthFree) reasons.push(t("composer.requirement.mouth"));
    if (requirements.needReach && !state.canReach) reasons.push(t("composer.requirement.reach"));
    if (requirements.needMobility && !state.canMove) reasons.push(t("composer.requirement.mobility"));
    if (Number.isFinite(requirements.maxGagLevel) && state.gagLevel > requirements.maxGagLevel) {
      reasons.push(t("composer.requirement.gag"));
    }
    return [...new Set(reasons)];
  }

  function formatActionUnavailableReason(action) {
    const reasons = getActionUnavailableReasons(action);
    return reasons.length
      ? t("toast.actionUnavailableReason", { reason: reasons.join(t("composer.requirement.separator")) })
      : t("toast.actionUnavailable");
  }

  function runMaintenance() {
    if (document.hidden) return;
    installObserver();
    patchStatusBadge();
    patchRoomEffects();
    if (bcModApi && !nekoActivityInitializationAttempted) {
      initializeNekoGameActivityOnce();
    }
    registerSettingsUI();
    registerImageUploadSettingsUI();
    syncScreenClass();
    if (shouldRenderWheel()) renderWheel();
    scheduleDecorateChat();
  }

  function stopMaintenance() {
    clearTimeout(decorateTimer);
    decorateTimer = 0;
    clearTimeout(peerSignalTimer);
    peerSignalTimer = 0;
    if (maintenanceTimer) {
      clearInterval(maintenanceTimer);
      maintenanceTimer = 0;
    }
    if (patchTimer) {
      clearInterval(patchTimer);
      patchTimer = 0;
    }
    disconnectObserver();
  }

  function retryHostHooks() {
    if (document.hidden) return;
    const chatReady = patchBC();
    const badgeReady = patchStatusBadge();
    const roomReady = patchRoomEffects();
    const commandReady = registerNekoCommands();
    if (chatReady && badgeReady && roomReady && commandReady) {
      clearInterval(patchTimer);
      patchTimer = 0;
      initializeNekoGameActivityOnce();
      return;
    }
    runMaintenance();
  }

  function startHookRetry() {
    if (patchTimer || document.hidden) return;
    if (patched && statusBadgePatched && roomEffectsPatched && nekoCommandsRegistered) return;
    patchTimer = setInterval(retryHostHooks, 800);
    retryHostHooks();
  }

  function startMaintenance() {
    if (maintenanceTimer || document.hidden) return;
    startHookRetry();
    runMaintenance();
    maintenanceTimer = setInterval(runMaintenance, MAINTENANCE_INTERVAL);
  }

  function bindVisibilityLifecycle() {
    if (visibilityBound) return;
    visibilityBound = true;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        flushPendingStorageWrites();
        stopMaintenance();
        for (const drop of activePawDrops) drop.remove();
        activePawDrops.clear();
        return;
      }
      startMaintenance();
    });
    window.addEventListener("focus", () => {
      if (!document.hidden) startMaintenance();
    });
    const suspend = () => {
      flushPendingStorageWrites();
      stopMaintenance();
    };
    window.addEventListener("pagehide", suspend);
    window.addEventListener("beforeunload", suspend);
    window.addEventListener("pageshow", () => {
      if (!document.hidden) startMaintenance();
    });
  }

  const NekoSettingsUI = (() => {
    const exitButton = { x: 1838, y: 48, w: 68, h: 68 };
    const localeButton = { x: 1612, y: 50, w: 208, h: 64 };
    const contentLocaleButton = { x: 1386, y: 50, w: 212, h: 64 };
    const cards = {
      left: { x: 52, y: 146, w: 616, h: 810 },
      middle: { x: 692, y: 146, w: 616, h: 810 },
      right: { x: 1332, y: 146, w: 616, h: 810 },
    };
    const featureRows = [
      { key: "convertOutgoing", x: 78, y: 222, w: 564, h: 84, titleKey: "settings.convertOutgoing.title", descKey: "settings.convertOutgoing.description" },
      { key: "convertDisplayed", x: 78, y: 316, w: 564, h: 84, titleKey: "settings.convertDisplayed.title", descKey: "settings.convertDisplayed.description" },
      { key: "decorateChat", x: 78, y: 472, w: 564, h: 84, titleKey: "settings.decorateChat.title", descKey: "settings.decorateChat.description" },
      { key: "rainOnSend", x: 78, y: 566, w: 564, h: 84, titleKey: "settings.rainOnSend.title", descKey: "settings.rainOnSend.description" },
      { key: "quickWheel", x: 78, y: 660, w: 564, h: 84, titleKey: "settings.quickWheel.title", descKey: "settings.quickWheel.description" },
      { key: "notifyIncoming", x: 78, y: 816, w: 564, h: 88, titleKey: "settings.notifyIncoming.title", descKey: "settings.notifyIncoming.description" },
    ];
    const enabledCard = { x: 718, y: 222, w: 564, h: 108 };
    const nyanPanel = { x: 718, y: 348, w: 564, h: 296 };
    const slider = { x: 748, y: 452, w: 504, h: 16 };
    const sliderPresets = [0, 0.25, 0.5, 0.75, 1].map((value, idx) => ({
      value,
      label: `${Math.round(value * 100)}%`,
      x: 748 + idx * 103,
      y: 486,
      w: 92,
      h: 34,
    }));
    const targetCard = { x: 718, y: 662, w: 564, h: 120 };
    const targetButton = { x: 1086, y: 692, w: 174, h: 60 };
    const actionCard = { x: 718, y: 798, w: 564, h: 120 };
    const actionButton = { x: 1086, y: 828, w: 174, h: 60 };
    const themeRows = THEME_ORDER.map((id, index) => ({
      id,
      x: 1358,
      y: 262 + index * 96,
      w: 564,
      h: 82,
    }));

    const fitTextCache = new Map();
    const wrapTextCache = new Map();
    let staticLayerCanvas = null;
    let staticLayerKey = "";
    let draggingSlider = false;
    let pointerHandlersBound = false;

    function updateSliderFromMouse() {
      const mouseX = Number(W.MouseX ?? 0);
      if (!Number.isFinite(mouseX)) return;
      const nextValue = Math.round(clamp((mouseX - slider.x) / slider.w, 0, 1) * 100) / 100;
      if (Math.abs(nextValue - config.nyanChance) >= 0.005) {
        config.nyanChance = nextValue;
      }
    }

    function onSliderPointerMove() {
      if (!draggingSlider) return;
      updateSliderFromMouse();
    }

    function onSliderPointerUp() {
      if (!draggingSlider) return;
      draggingSlider = false;
      saveConfig();
    }

    function bindSliderDragListeners() {
      if (pointerHandlersBound || typeof window === "undefined") return;
      pointerHandlersBound = true;
      window.addEventListener("pointermove", onSliderPointerMove);
      window.addEventListener("pointerup", onSliderPointerUp);
      window.addEventListener("pointercancel", onSliderPointerUp);
      window.addEventListener("blur", onSliderPointerUp);
    }

    function unbindSliderDragListeners() {
      if (!pointerHandlersBound || typeof window === "undefined") return;
      pointerHandlersBound = false;
      draggingSlider = false;
      window.removeEventListener("pointermove", onSliderPointerMove);
      window.removeEventListener("pointerup", onSliderPointerUp);
      window.removeEventListener("pointercancel", onSliderPointerUp);
      window.removeEventListener("blur", onSliderPointerUp);
    }

    function load() {
      hideTargetPicker();
      bindSliderDragListeners();
    }

    function unload() {
      unbindSliderDragListeners();
      hideTargetPicker();
    }

    function exit() {
      unbindSliderDragListeners();
      hideTargetPicker();
    }

    function isInRect(rect) {
      return !!W.MouseIn?.(rect.x, rect.y, rect.w, rect.h);
    }

    function renderStaticChrome(targetCtx) {
      const theme = currentTheme();
      targetCtx.save();
      const gradient = targetCtx.createLinearGradient(0, 0, 2000, 1000);
      gradient.addColorStop(0, lighten(theme.soft, 0.65));
      gradient.addColorStop(0.48, "#ffffff");
      gradient.addColorStop(1, theme.soft);
      targetCtx.fillStyle = gradient;
      targetCtx.fillRect(0, 0, 2000, 1000);

      // Soft ambient corner halos
      const topGlow = targetCtx.createRadialGradient(220, 110, 20, 220, 110, 420);
      topGlow.addColorStop(0, withAlpha(theme.icon, 0.2));
      topGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
      targetCtx.fillStyle = topGlow;
      targetCtx.fillRect(0, 0, 700, 520);

      const bottomGlow = targetCtx.createRadialGradient(1780, 900, 20, 1780, 900, 460);
      bottomGlow.addColorStop(0, withAlpha(theme.icon, 0.18));
      bottomGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
      targetCtx.fillStyle = bottomGlow;
      targetCtx.fillRect(1260, 440, 740, 560);

      roundedRect(targetCtx, 20, 16, 1960, 968, 44, "rgba(255, 255, 255, 0.54)", withAlpha(theme.border, 0.9), 2);

      // Subtle corner-only paw & heart accents
      writeOn(targetCtx, "🐾", 82, 74, 42, withAlpha(theme.icon, 0.2), 700, "center");
      writeOn(targetCtx, "💗", 142, 54, 24, withAlpha(theme.accent, 0.18), 700, "center");
      writeOn(targetCtx, "🐾", 1930, 938, 36, withAlpha(theme.icon, 0.18), 700, "center");

      // Header centerpiece pill with cat-ear silhouette crest
      const banner = { x: 540, y: 34, w: 808, h: 94 };
      drawCatEarCrest(targetCtx, 608, 81, 28, theme);
      roundedRect(targetCtx, banner.x, banner.y, banner.w, banner.h, 47, "rgba(255, 255, 255, 0.86)", theme.border, 2);
      drawCatEarCrest(targetCtx, 608, 81, 26, theme);
      writeFitOn(targetCtx, t("settings.header"), 958, 66, 610, 38, 25, theme.text, 800, "center");
      const versionBadge = `v${VERSION} · ${t("channel.dev")}`;
      roundedRect(targetCtx, 838, 90, 240, 28, 14, withAlpha(theme.soft, 0.95), withAlpha(theme.border, 0.9), 1.2);
      writeFitOn(targetCtx, versionBadge, 958, 105, 220, 16, 13, theme.accent, 700, "center");

      // Three main glass cards
      drawCardOn(targetCtx, cards.left, theme);
      drawCardOn(targetCtx, cards.middle, theme);
      drawCardOn(targetCtx, cards.right, theme);

      // Left card section pills & dividers
      drawSectionHeaderOn(targetCtx, cards.left.x + 26, 170, "💬", t("settings.title.tone"), theme);
      drawDividerOn(targetCtx, cards.left.x + 28, 412, cards.left.w - 56, theme);
      drawSectionHeaderOn(targetCtx, cards.left.x + 26, 422, "🐾", t("settings.title.chat"), theme);
      drawDividerOn(targetCtx, cards.left.x + 28, 756, cards.left.w - 56, theme);
      drawSectionHeaderOn(targetCtx, cards.left.x + 26, 766, "🔔", t("settings.title.notifications"), theme);

      // Middle card section pill & sub-panels
      drawSectionHeaderOn(targetCtx, cards.middle.x + 26, 170, "⚙", t("settings.title.behavior"), theme);
      roundedRect(targetCtx, nyanPanel.x, nyanPanel.y, nyanPanel.w, nyanPanel.h, 22, "rgba(255, 255, 255, 0.86)", withAlpha(theme.border, 0.92), 1.5);
      writeFitOn(targetCtx, t("settings.nyanChance.title"), nyanPanel.x + 26, nyanPanel.y + 34, 410, 22, 16, theme.text, 800);
      writeFitOn(targetCtx, t("settings.nyanChance.description"), nyanPanel.x + 26, nyanPanel.y + 68, 510, 17, 13, theme.muted, 500);

      // Right card section pill & footer
      drawSectionHeaderOn(targetCtx, cards.right.x + 26, 170, "🎨", t("settings.title.theme"), theme);
      writeFitOn(targetCtx, t("settings.theme.choose"), cards.right.x + 32, 234, cards.right.w - 64, 18, 14, theme.muted, 600);
      roundedRect(targetCtx, cards.right.x + 26, 862, cards.right.w - 52, 58, 18, withAlpha(theme.soft, 0.78), withAlpha(theme.border, 0.85), 1.2);
      writeFitOn(targetCtx, `✨ ${t("settings.theme.saved")}`, cards.right.x + cards.right.w / 2, 891, cards.right.w - 84, 18, 13, theme.muted, 600, "center");

      targetCtx.restore();
    }

    function drawStaticLayer(canvas) {
      const nextKey = `${config.theme}|${resolveUiLocale()}`;
      if (typeof document !== "undefined" && typeof document.createElement === "function" && typeof canvas.drawImage === "function") {
        if (!staticLayerCanvas) {
          staticLayerCanvas = document.createElement("canvas");
          staticLayerCanvas.width = 2000;
          staticLayerCanvas.height = 1000;
        }
        if (staticLayerKey !== nextKey) {
          const offCtx = staticLayerCanvas.getContext?.("2d");
          if (offCtx && typeof offCtx.save === "function") {
            offCtx.clearRect(0, 0, 2000, 1000);
            renderStaticChrome(offCtx);
            staticLayerKey = nextKey;
          }
        }
        if (staticLayerKey === nextKey) {
          canvas.drawImage(staticLayerCanvas, 0, 0);
          return;
        }
      }
      renderStaticChrome(canvas);
    }

    function run() {
      try {
        const canvas = getDrawCanvas();
        if (!canvas) return;
        drawStaticLayer(canvas);
        drawHeaderControls(canvas);
        drawFeatureRows(canvas);
        drawBehaviorControls(canvas);
        drawThemeRows(canvas);
      } catch (err) {
        console.error("[BCNekoSettings] render failed:", err);
      }
    }

    function click() {
      if (isInRect(exitButton)) {
        W.PreferenceExit?.();
        return;
      }

      if (isInRect(localeButton)) {
        cycleUiLocale();
        return;
      }

      if (isInRect(contentLocaleButton)) {
        void cycleContentLocale();
        return;
      }

      for (const row of featureRows) {
        if (isInRect(row)) {
          toggleConfig(row.key);
          return;
        }
      }

      if (isInRect(enabledCard)) {
        toggleConfig("enabled");
        return;
      }

      for (const preset of sliderPresets) {
        if (isInRect(preset)) {
          config.nyanChance = preset.value;
          saveConfig();
          return;
        }
      }

      if (W.MouseIn?.(slider.x - 16, slider.y - 24, slider.w + 32, 56)) {
        draggingSlider = true;
        updateSliderFromMouse();
        saveConfig();
        return;
      }

      if (isInRect(targetCard)) {
        cycleActionTargetMode();
        return;
      }

      if (isInRect(actionCard)) {
        editActions();
        return;
      }

      for (const row of themeRows) {
        if (isInRect(row)) {
          config.theme = row.id;
          saveConfig();
          syncBodyState();
          showToast(t("toast.themeChanged", { theme: t(`theme.${row.id}`) }));
          return;
        }
      }
    }

    function drawHeaderControls(canvas) {
      const theme = currentTheme();
      drawPillButton(canvas, contentLocaleButton, "🐾", contentLocaleButtonLabel(), isInRect(contentLocaleButton), theme);
      drawPillButton(canvas, localeButton, "🌐", uiLocaleButtonLabel(), isInRect(localeButton), theme);
      W.DrawButton?.(exitButton.x, exitButton.y, exitButton.w, exitButton.h, "", "White", "Icons/Exit.png", t("settings.back"));
    }

    function drawFeatureRows(canvas) {
      const theme = currentTheme();
      for (const row of featureRows) {
        const checked = !!config[row.key];
        const hovered = isInRect(row);
        const fill = checked
          ? withAlpha(theme.soft, hovered ? 0.96 : 0.78)
          : hovered
            ? "rgba(255, 255, 255, 0.98)"
            : "rgba(255, 255, 255, 0.84)";
        const stroke = hovered ? theme.accent : checked ? withAlpha(theme.accent, 0.55) : withAlpha(theme.border, 0.85);
        roundedRect(canvas, row.x, row.y, row.w, row.h, 18, fill, stroke, hovered ? 2.2 : 1.5);
        if (checked) {
          roundedRect(canvas, row.x + 8, row.y + 16, 5, row.h - 32, 999, theme.accent, "transparent", 0);
        }
        writeFitOn(canvas, t(row.titleKey), row.x + 24, row.y + 27, row.w - 118, 21, 15, theme.text, 800);
        writeWrappedOn(canvas, t(row.descKey), row.x + 24, row.y + 54, row.w - 118, 16, 20, theme.muted, 500, 2);
        drawToggleSwitch(canvas, row.x + row.w - 82, row.y + (row.h - 36) / 2, 64, 36, checked, theme);
      }
    }

    function drawBehaviorControls(canvas) {
      const theme = currentTheme();
      const percent = Math.round(config.nyanChance * 100);

      // 1. Master Neko Mode Hero Card
      const masterHovered = isInRect(enabledCard);
      const masterFill = config.enabled
        ? withAlpha(theme.soft, masterHovered ? 0.98 : 0.88)
        : masterHovered
          ? "rgba(255, 255, 255, 0.96)"
          : "rgba(250, 248, 250, 0.88)";
      roundedRect(
        canvas,
        enabledCard.x,
        enabledCard.y,
        enabledCard.w,
        enabledCard.h,
        22,
        masterFill,
        config.enabled || masterHovered ? theme.accent : theme.border,
        config.enabled ? 2.4 : 1.6,
      );
      circle(canvas, enabledCard.x + 44, enabledCard.y + enabledCard.h / 2, 26, "#ffffff", withAlpha(theme.accent, 0.5), 2);
      writeOn(canvas, config.enabled ? "🐱" : "💤", enabledCard.x + 44, enabledCard.y + enabledCard.h / 2 + 2, 28, theme.accent, 700, "center");
      writeFitOn(canvas, t("settings.enabled.title"), enabledCard.x + 84, enabledCard.y + 38, 376, 23, 17, theme.text, 800);
      writeFitOn(
        canvas,
        t(config.enabled ? "settings.enabled.on" : "settings.enabled.off"),
        enabledCard.x + 84,
        enabledCard.y + 72,
        376,
        17,
        13,
        theme.muted,
        600,
      );
      drawToggleSwitch(canvas, enabledCard.x + enabledCard.w - 92, enabledCard.y + 34, 72, 40, !!config.enabled, theme);

      // 2. Nyan probability badge, slider, presets, and bubble preview
      roundedRect(canvas, nyanPanel.x + nyanPanel.w - 104, nyanPanel.y + 16, 82, 36, 18, withAlpha(theme.soft, 0.95), theme.accent, 1.8);
      writeOn(canvas, `${percent}%`, nyanPanel.x + nyanPanel.w - 63, nyanPanel.y + 35, 20, theme.accent, 800, "center");

      drawSlider(canvas, theme);

      for (const preset of sliderPresets) {
        const active = Math.abs(config.nyanChance - preset.value) < 0.015;
        const hovered = isInRect(preset);
        roundedRect(
          canvas,
          preset.x,
          preset.y,
          preset.w,
          preset.h,
          12,
          active ? theme.accent : hovered ? withAlpha(theme.soft, 0.95) : "rgba(255, 255, 255, 0.9)",
          active || hovered ? theme.accent : theme.border,
          1.4,
        );
        writeOn(canvas, preset.label, preset.x + preset.w / 2, preset.y + preset.h / 2 + 1, 16, active ? "#ffffff" : theme.text, 700, "center");
      }

      // Cute speech bubble preview card
      const previewBox = { x: nyanPanel.x + 22, y: nyanPanel.y + 188, w: nyanPanel.w - 44, h: 90 };
      roundedRect(canvas, previewBox.x, previewBox.y, previewBox.w, previewBox.h, 18, withAlpha(theme.soft, 0.85), theme.border, 1.5);
      circle(canvas, previewBox.x + 36, previewBox.y + previewBox.h / 2, 22, "#ffffff", theme.border, 1.5);
      writeOn(canvas, "🐾", previewBox.x + 36, previewBox.y + previewBox.h / 2 + 1, 22, theme.icon, 700, "center");
      const sampleSuffix = config.contentLocale === "en"
        ? (percent >= 50 ? " nya" : "")
        : (percent >= 50 ? "です" : "");
      writeFitOn(canvas, `${t("settings.nyanChance.sample")}${sampleSuffix}`, previewBox.x + 72, previewBox.y + 32, 280, 24, 18, theme.accent, 800);
      writeFitOn(canvas, t("settings.nyanChance.preview"), previewBox.x + 72, previewBox.y + 64, 300, 16, 13, theme.muted, 500);
      writeOn(canvas, "ฅ^•ω•^ฅ", previewBox.x + previewBox.w - 20, previewBox.y + previewBox.h / 2 + 2, 30, theme.accent, 800, "right");

      // 3. Target Mode Card
      drawActionSettingCard(
        canvas,
        targetCard,
        targetButton,
        "◎",
        t("settings.target.title"),
        [t("settings.target.description")],
        targetModeLabel(),
        isInRect(targetCard),
        theme,
      );

      // 4. Action Library Card
      drawActionSettingCard(
        canvas,
        actionCard,
        actionButton,
        "⚡",
        t("settings.actions.button"),
        [t("settings.actions.source"), t("settings.actions.fallback")],
        t("settings.actions.button"),
        isInRect(actionCard),
        theme,
      );
    }

    function drawThemeRows(canvas) {
      for (const row of themeRows) {
        const option = THEME_PRESETS[row.id];
        const selected = config.theme === row.id;
        const hovered = isInRect(row);
        const fill = selected
          ? withAlpha(option.soft, 0.94)
          : hovered
            ? withAlpha(option.soft, 0.55)
            : "rgba(255, 255, 255, 0.88)";
        roundedRect(
          canvas,
          row.x,
          row.y,
          row.w,
          row.h,
          18,
          fill,
          selected ? option.accent : hovered ? option.icon : "#eadfe4",
          selected ? 2.6 : 1.5,
        );

        // 3-circle color palette swatch
        const cy = row.y + row.h / 2;
        circle(canvas, row.x + 34, cy, 13, option.soft, option.border, 1.5);
        circle(canvas, row.x + 52, cy, 13, option.icon, "#ffffff", 1.8);
        circle(canvas, row.x + 70, cy, 13, option.accent, "#ffffff", 1.8);
        writeOn(canvas, "🐾", row.x + 108, cy + 1, 24, option.accent, 700, "center");
        writeFitOn(canvas, t(`theme.${row.id}`), row.x + 136, cy + 1, 260, 23, 17, selected ? option.text : "#3d3338", selected ? 800 : 650);

        if (selected) {
          const pillW = 124;
          const pillH = 36;
          const pillX = row.x + row.w - pillW - 18;
          const pillY = cy - pillH / 2;
          roundedRect(canvas, pillX, pillY, pillW, pillH, 18, option.accent, "transparent", 0);
          writeFitOn(canvas, `✓ ${t("settings.theme.active")}`, pillX + pillW / 2, cy + 1, pillW - 18, 16, 13, "#ffffff", 800, "center");
        } else {
          circle(canvas, row.x + row.w - 36, cy, 12, "#ffffff", hovered ? option.accent : "#d8ccd2", 2);
        }
      }
    }

    function drawCatEarCrest(ctx, cx, cy, r, theme) {
      ctx.save();
      ctx.fillStyle = theme.accent;
      // Left ear
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.82, cy - r * 0.35);
      ctx.lineTo(cx - r * 0.95, cy - r * 1.18);
      ctx.lineTo(cx - r * 0.18, cy - r * 0.78);
      ctx.closePath();
      ctx.fill();
      // Right ear
      ctx.beginPath();
      ctx.moveTo(cx + r * 0.82, cy - r * 0.35);
      ctx.lineTo(cx + r * 0.95, cy - r * 1.18);
      ctx.lineTo(cx + r * 0.18, cy - r * 0.78);
      ctx.closePath();
      ctx.fill();
      circle(ctx, cx, cy, r, withAlpha(theme.soft, 0.98), theme.accent, 2.2);
      writeOn(ctx, "🐾", cx, cy + 2, Math.round(r * 1.05), theme.accent, 800, "center");
      ctx.restore();
    }

    function drawPillButton(ctx, rect, icon, label, hovered, theme) {
      roundedRect(
        ctx,
        rect.x,
        rect.y,
        rect.w,
        rect.h,
        rect.h / 2,
        hovered ? withAlpha(theme.soft, 0.98) : "rgba(255, 255, 255, 0.92)",
        hovered ? theme.accent : theme.border,
        hovered ? 2.4 : 1.8,
      );
      writeOn(ctx, icon, rect.x + 28, rect.y + rect.h / 2 + 1, 21, theme.accent, 700, "center");
      writeFitOn(ctx, label, rect.x + 50, rect.y + rect.h / 2 + 1, rect.w - 66, 20, 14, theme.text, 700);
    }

    function drawToggleSwitch(ctx, x, y, w, h, checked, theme) {
      const r = h / 2;
      roundedRect(
        ctx,
        x,
        y,
        w,
        h,
        r,
        checked ? theme.accent : "#e8dde2",
        checked ? theme.accent : "#d6c7ce",
        1.5,
      );
      const knobR = r - 4;
      const knobX = checked ? x + w - r : x + r;
      const knobY = y + r;
      circle(ctx, knobX, knobY, knobR, "#ffffff", "rgba(0,0,0,0.06)", 1);
      if (checked) {
        circle(ctx, knobX, knobY, 4, theme.accent, "transparent", 0);
      }
    }

    function drawActionSettingCard(ctx, cardRect, btnRect, icon, title, descLines, btnLabel, hovered, theme) {
      roundedRect(
        ctx,
        cardRect.x,
        cardRect.y,
        cardRect.w,
        cardRect.h,
        20,
        hovered ? "rgba(255, 255, 255, 0.98)" : "rgba(255, 255, 255, 0.86)",
        hovered ? theme.accent : withAlpha(theme.border, 0.92),
        hovered ? 2.2 : 1.5,
      );
      circle(ctx, cardRect.x + 38, cardRect.y + cardRect.h / 2, 22, withAlpha(theme.soft, 0.95), theme.border, 1.5);
      writeOn(ctx, icon, cardRect.x + 38, cardRect.y + cardRect.h / 2 + 1, 24, theme.accent, 800, "center");
      const textMaxW = btnRect.x - (cardRect.x + 74) - 14;
      writeFitOn(ctx, title, cardRect.x + 74, cardRect.y + 36, textMaxW, 21, 16, theme.text, 800);
      if (descLines.length === 1) {
        writeWrappedOn(ctx, descLines[0], cardRect.x + 74, cardRect.y + 66, textMaxW, 16, 20, theme.muted, 500, 2);
      } else {
        writeFitOn(ctx, descLines[0], cardRect.x + 74, cardRect.y + 66, textMaxW, 16, 13, theme.muted, 500);
        writeFitOn(ctx, descLines[1], cardRect.x + 74, cardRect.y + 89, textMaxW, 16, 13, theme.muted, 500);
      }
      roundedRect(
        ctx,
        btnRect.x,
        btnRect.y,
        btnRect.w,
        btnRect.h,
        16,
        hovered ? theme.accent : withAlpha(theme.soft, 0.95),
        theme.accent,
        1.8,
      );
      writeFitOn(ctx, btnLabel, btnRect.x + btnRect.w / 2, btnRect.y + btnRect.h / 2 + 1, btnRect.w - 24, 20, 14, hovered ? "#ffffff" : theme.text, 800, "center");
    }

    function drawSlider(canvas, theme) {
      const fillW = Math.max(slider.h, slider.w * config.nyanChance);
      roundedRect(canvas, slider.x, slider.y, slider.w, slider.h, 999, withAlpha(theme.accent, 0.2), withAlpha(theme.border, 0.8), 1);
      if (config.nyanChance > 0.005) {
        roundedRect(canvas, slider.x, slider.y, fillW, slider.h, 999, theme.accent, "transparent", 0);
      }
      const knobX = slider.x + slider.w * config.nyanChance;
      const knobY = slider.y + slider.h / 2;
      circle(canvas, knobX, knobY, 20, withAlpha(theme.accent, 0.18), "transparent", 0);
      circle(canvas, knobX, knobY, 14, "#ffffff", theme.accent, 3.2);
    }

    function drawCardOn(ctx, rect, theme) {
      ctx.save();
      ctx.shadowColor = theme.glow;
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 8;
      roundedRect(ctx, rect.x, rect.y, rect.w, rect.h, 30, "rgba(255, 255, 255, 0.80)", withAlpha(theme.border, 0.9), 1.8);
      ctx.restore();
    }

    function drawSectionHeaderOn(ctx, x, y, icon, title, theme) {
      roundedRect(ctx, x, y, 260, 40, 20, withAlpha(theme.soft, 0.92), withAlpha(theme.border, 0.85), 1.2);
      writeOn(ctx, icon, x + 26, y + 21, 22, theme.icon, 800, "center");
      writeFitOn(ctx, title, x + 48, y + 21, 196, 21, 15, theme.accent, 800);
    }

    function drawDividerOn(ctx, x, y, w, theme) {
      ctx.save();
      ctx.strokeStyle = withAlpha(theme.border, 0.65);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y);
      ctx.stroke();
      ctx.restore();
    }

    function roundedRect(canvas, x, y, w, h, radius, fill, stroke, lineWidth = 1) {
      if (!canvas) return;
      const r = Math.min(radius, w / 2, h / 2);
      canvas.save();
      canvas.beginPath();
      canvas.moveTo(x + r, y);
      canvas.lineTo(x + w - r, y);
      canvas.quadraticCurveTo(x + w, y, x + w, y + r);
      canvas.lineTo(x + w, y + h - r);
      canvas.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      canvas.lineTo(x + r, y + h);
      canvas.quadraticCurveTo(x, y + h, x, y + h - r);
      canvas.lineTo(x, y + r);
      canvas.quadraticCurveTo(x, y, x + r, y);
      canvas.closePath();
      if (fill && fill !== "transparent") {
        canvas.fillStyle = fill;
        canvas.fill();
      }
      if (stroke && stroke !== "transparent" && lineWidth > 0) {
        canvas.strokeStyle = stroke;
        canvas.lineWidth = lineWidth;
        canvas.stroke();
      }
      canvas.restore();
    }

    function circle(canvas, x, y, radius, fill, stroke, lineWidth = 1) {
      if (!canvas) return;
      canvas.save();
      canvas.beginPath();
      canvas.arc(x, y, radius, 0, Math.PI * 2);
      if (fill && fill !== "transparent") {
        canvas.fillStyle = fill;
        canvas.fill();
      }
      if (stroke && stroke !== "transparent" && lineWidth > 0) {
        canvas.strokeStyle = stroke;
        canvas.lineWidth = lineWidth;
        canvas.stroke();
      }
      canvas.restore();
    }

    function writeOn(canvas, text, x, y, size, color, weight = 500, align = "left") {
      if (!canvas) return;
      canvas.save();
      canvas.font = `${weight} ${size}px Arial, "Microsoft YaHei", sans-serif`;
      canvas.textAlign = align;
      canvas.textBaseline = "middle";
      canvas.fillStyle = color;
      canvas.fillText(text, x, y);
      canvas.restore();
    }

    function writeFitOn(canvas, text, x, y, maxWidth, size, minSize, color, weight = 500, align = "left") {
      if (!canvas) return;
      const value = String(text || "");
      const key = `${weight}|${size}|${minSize}|${maxWidth}|${value}`;
      let fittedSize = fitTextCache.get(key);
      if (!fittedSize) {
        fittedSize = size;
        canvas.save();
        while (fittedSize > minSize) {
          canvas.font = `${weight} ${fittedSize}px Arial, "Microsoft YaHei", sans-serif`;
          if (canvas.measureText(value).width <= maxWidth) break;
          fittedSize -= 1;
        }
        canvas.restore();
        if (fitTextCache.size >= 256) fitTextCache.clear();
        fitTextCache.set(key, fittedSize);
      }
      writeOn(canvas, value, x, y, fittedSize, color, weight, align);
    }

    function writeWrappedOn(canvas, text, x, y, maxWidth, size, lineHeight, color, weight = 500, maxLines = 2) {
      if (!canvas) return;
      const value = String(text || "");
      const key = `${weight}|${size}|${maxWidth}|${maxLines}|${value}`;
      let lines = wrapTextCache.get(key);
      if (!lines) {
        const tokens = /\s/.test(value) ? value.split(/(\s+)/).filter(Boolean) : Array.from(value);
        lines = [];
        let line = "";
        canvas.save();
        canvas.font = `${weight} ${size}px Arial, "Microsoft YaHei", sans-serif`;
        for (const token of tokens) {
          const candidate = `${line}${token}`;
          if (line && canvas.measureText(candidate).width > maxWidth) {
            lines.push(line.trimEnd());
            line = token.trimStart();
            if (lines.length === maxLines) break;
          } else {
            line = candidate;
          }
        }
        if (lines.length < maxLines && line) lines.push(line.trim());
        if (lines.length === maxLines) {
          let last = lines[maxLines - 1];
          while (last && canvas.measureText(`${last}…`).width > maxWidth) last = last.slice(0, -1);
          if (last !== value && lines.join("") !== value) lines[maxLines - 1] = `${last.trimEnd()}…`;
        }
        canvas.restore();
        lines = lines.slice(0, maxLines);
        if (wrapTextCache.size >= 256) wrapTextCache.clear();
        wrapTextCache.set(key, lines);
      }
      lines.forEach((item, index) => {
        writeOn(canvas, item, x, y + index * lineHeight, size, color, weight);
      });
    }

    return { load, run, click, unload, exit };
  })();

  const ImageUploadSettingsUI = (() => {
    const exitButton = { x: 1838, y: 48, w: 68, h: 68 };
    const enabledButton = { x: 280, y: 250, w: 680, h: 112 };
    const pasteButton = { x: 1040, y: 250, w: 680, h: 112 };
    const hostButton = { x: 280, y: 446, w: 1440, h: 116 };
    const pickButton = { x: 280, y: 636, w: 1440, h: 112 };

    function load() {}
    function unload() {}
    function exit() {}

    function drawStyledCardButton(ctx, rect, label, active, theme) {
      const hovered = !!W.MouseIn?.(rect.x, rect.y, rect.w, rect.h);
      if (ctx && typeof ctx.quadraticCurveTo === "function") {
        ctx.save();
        ctx.beginPath();
        const r = 22;
        ctx.moveTo(rect.x + r, rect.y);
        ctx.lineTo(rect.x + rect.w - r, rect.y);
        ctx.quadraticCurveTo(rect.x + rect.w, rect.y, rect.x + rect.w, rect.y + r);
        ctx.lineTo(rect.x + rect.w, rect.y + rect.h - r);
        ctx.quadraticCurveTo(rect.x + rect.w, rect.y + rect.h, rect.x + rect.w - r, rect.y + rect.h);
        ctx.lineTo(rect.x + r, rect.y + rect.h);
        ctx.quadraticCurveTo(rect.x, rect.y + rect.h, rect.x, rect.y + rect.h - r);
        ctx.lineTo(rect.x, rect.y + r);
        ctx.quadraticCurveTo(rect.x, rect.y, rect.x + r, rect.y);
        ctx.closePath();
        ctx.fillStyle = active
          ? withAlpha(theme.soft, 0.96)
          : hovered
            ? "rgba(255, 255, 255, 0.98)"
            : "rgba(255, 255, 255, 0.88)";
        ctx.fill();
        ctx.strokeStyle = active || hovered ? theme.accent : theme.border;
        ctx.lineWidth = active || hovered ? 2.5 : 1.6;
        ctx.stroke();
        ctx.font = `800 26px Arial, "Microsoft YaHei", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = theme.text;
        ctx.fillText(label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1, rect.w - 48);
        ctx.restore();
        return;
      }
      drawButton(rect.x, rect.y, rect.w, rect.h, label, active ? theme.soft : "#ffffff");
    }

    function run() {
      const theme = currentTheme();
      const ctx = getDrawCanvas();
      if (ctx && typeof ctx.createLinearGradient === "function") {
        ctx.save();
        const grad = ctx.createLinearGradient(0, 0, 2000, 1000);
        grad.addColorStop(0, lighten(theme.soft, 0.68));
        grad.addColorStop(0.5, "#ffffff");
        grad.addColorStop(1, theme.soft);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 2000, 1000);
        ctx.strokeStyle = theme.border;
        ctx.lineWidth = 2;
        ctx.strokeRect(28, 24, 1944, 952);
        ctx.restore();
      } else {
        W.DrawRect?.(0, 0, 2000, 1000, theme.soft);
        W.DrawRect?.(35, 35, 1930, 900, "#ffffff");
      }
      W.DrawTextFit?.(imageUploadText("settingsTitle"), 1000, 92, 1180, theme.text);
      W.DrawButton?.(exitButton.x, exitButton.y, exitButton.w, exitButton.h, "", "White", "Icons/Exit.png", imageUploadText("settingsBack"));
      drawStyledCardButton(
        ctx,
        enabledButton,
        `🐾 ${imageUploadText("settingsEnabled")}：${imageUploadText(config.imageUploadEnabled ? "settingsOn" : "settingsOff")}`,
        !!config.imageUploadEnabled,
        theme,
      );
      drawStyledCardButton(
        ctx,
        pasteButton,
        `📋 ${imageUploadText("settingsPaste")}：${imageUploadText(config.imagePasteEnabled ? "settingsOn" : "settingsOff")}`,
        !!config.imagePasteEnabled,
        theme,
      );
      drawStyledCardButton(
        ctx,
        hostButton,
        `☁ ${imageUploadText("settingsHost", { host: `${currentImageUploadHost().label} (${currentImageUploadHost().retention})` })}`,
        false,
        theme,
      );
      drawStyledCardButton(ctx, pickButton, `🖼 ${imageUploadText("settingsPick")}`, false, theme);
      drawLabel(imageUploadText("settingsHint"), 280, 825, 1440, theme.text, 24);
      drawLabel(imageUploadText("settingsPrivacy"), 280, 878, 1440, theme.accent, 21);
    }

    function click() {
      if (W.MouseIn?.(exitButton.x, exitButton.y, exitButton.w, exitButton.h)) {
        W.PreferenceExit?.();
        return;
      }
      if (W.MouseIn?.(enabledButton.x, enabledButton.y, enabledButton.w, enabledButton.h)) {
        setImageUploadEnabled(!config.imageUploadEnabled);
        return;
      }
      if (W.MouseIn?.(pasteButton.x, pasteButton.y, pasteButton.w, pasteButton.h)) {
        setImagePasteEnabled(!config.imagePasteEnabled);
        return;
      }
      if (W.MouseIn?.(hostButton.x, hostButton.y, hostButton.w, hostButton.h)) {
        const current = IMAGE_UPLOAD_HOST_IDS.indexOf(config.imageUploadHost);
        setImageUploadHost(IMAGE_UPLOAD_HOST_IDS[(current + 1) % IMAGE_UPLOAD_HOST_IDS.length]);
        return;
      }
      if (W.MouseIn?.(pickButton.x, pickButton.y, pickButton.w, pickButton.h)) openImageUploadFilePicker();
    }

    return { load, run, click, unload, exit };
  })();

  function registerSettingsUI() {
    if (settingsRegistered || typeof W.PreferenceRegisterExtensionSetting !== "function") return false;
    W.PreferenceRegisterExtensionSetting({
      Identifier: MOD_ID,
      ButtonText: t("settings.button"),
      Image: "Icons/Chat.png",
      load: () => NekoSettingsUI.load(),
      run: () => NekoSettingsUI.run(),
      click: () => NekoSettingsUI.click(),
      unload: () => NekoSettingsUI.unload(),
      exit: () => NekoSettingsUI.exit(),
    });
    settingsRegistered = true;
    console.log("[BC 猫娘增强] 扩展组件设置页已注册");
    return true;
  }

  function registerImageUploadSettingsUI() {
    if (imageUploadSettingsRegistered || typeof W.PreferenceRegisterExtensionSetting !== "function") return false;
    W.PreferenceRegisterExtensionSetting({
      Identifier: `${MOD_ID}MediaActivities`,
      ButtonText: imageUploadText("settingsButton"),
      Image: "Icons/Chat.png",
      load: () => ImageUploadSettingsUI.load(),
      run: () => ImageUploadSettingsUI.run(),
      click: () => ImageUploadSettingsUI.click(),
      unload: () => ImageUploadSettingsUI.unload(),
      exit: () => ImageUploadSettingsUI.exit(),
    });
    imageUploadSettingsRegistered = true;
    console.log("[BC 猫娘增强] 图片与互动设置页已注册");
    return true;
  }

  function cycleActionTargetMode() {
    const modes = [ACTION_TARGET_MODE.AUTO, ACTION_TARGET_MODE.PICKER, ACTION_TARGET_MODE.SELF];
    const index = modes.indexOf(config.actionTargetMode);
    config.actionTargetMode = modes[(index + 1) % modes.length];
    saveConfig();
  }

  function targetModeLabel() {
    if (config.actionTargetMode === ACTION_TARGET_MODE.PICKER) return t("settings.target.picker");
    if (config.actionTargetMode === ACTION_TARGET_MODE.SELF) return t("settings.target.self");
    return t("settings.target.auto");
  }

  function uiLocaleButtonLabel() {
    if (config.uiLocale === "auto") {
      return t("settings.uiLocale.button", { locale: t("settings.uiLocale.auto") });
    }
    const name = UI_MESSAGES[config.uiLocale]?.["locale.name"] || config.uiLocale;
    return t("settings.uiLocale.button", { locale: name });
  }

  function cycleUiLocale() {
    const locales = ["auto", "zh-CN", "en"];
    const current = locales.indexOf(config.uiLocale);
    setUiLocale(locales[(current + 1) % locales.length]);
  }

  function contentLocaleButtonLabel() {
    return t("settings.contentLocale.button", {
      locale: t(`settings.contentLocale.${config.contentLocale}`),
    });
  }

  async function cycleContentLocale() {
    const next = config.contentLocale === "zh-CN" ? "en" : "zh-CN";
    await setContentLocale(next);
    showToast(t("toast.contentLocaleChanged", {
      locale: t(`settings.contentLocale.${config.contentLocale}`),
    }));
  }

    function drawText(text, x, y, color, backColor = "", size = 28) {
      const canvas = getDrawCanvas();
      if (!canvas || typeof W.DrawText !== "function") return;
      const prevFont = canvas.font;
      const nextFont = typeof prevFont === "string" && /\d+px/.test(prevFont)
        ? prevFont.replace(/\d+px/, `${Math.round(size * 1.2)}px`)
        : `${Math.round(size * 1.2)}px Arial`;
      canvas.font = nextFont;
      W.DrawText(text, x, y, color, backColor);
      canvas.font = prevFont;
    }

    function drawLabel(text, x, y, maxWidth, color, size = 24) {
      const canvas = getDrawCanvas();
      if (!canvas || typeof W.DrawTextFit !== "function") return;
      const prevAlign = canvas.textAlign;
      const prevFont = canvas.font;
      canvas.textAlign = "left";
      const nextFont = typeof prevFont === "string" && /\d+px/.test(prevFont)
        ? prevFont.replace(/\d+px/, `${Math.round(size * 1.2)}px`)
        : `${Math.round(size * 1.2)}px Arial`;
      canvas.font = nextFont;
      W.DrawTextFit(text, x, y, maxWidth, color);
      canvas.textAlign = prevAlign;
      canvas.font = prevFont;
    }

    function getDrawCanvas() {
      const canvas = W.MainCanvas;
      if (canvas && typeof canvas.save === "function" && typeof canvas.restore === "function") return canvas;
      if (canvas && typeof canvas.getContext === "function") {
        const ctx = canvas.getContext("2d");
        if (ctx && typeof ctx.save === "function") return ctx;
      }
      const el = document.getElementById("MainCanvas");
      const ctx = el?.getContext?.("2d");
      if (ctx && typeof ctx.save === "function") return ctx;
      return null;
    }

  function sectionTitle(text, x, y) {
    drawText(`— ${text} —`, x, y, "#e84f91", "#ffe1ed", 30);
  }

  function drawButton(x, y, w, h, text, color) {
    W.DrawButton?.(x, y, w, h, text, color, "", "");
  }

  function installStyles() {
    addStyle(`
      body {
        --bcn-soft: #fff5f7;
        --bcn-panel: #ffffff;
        --bcn-accent: #e98aa4;
        --bcn-border: #f9d9e1;
        --bcn-text: #7b4a58;
        --bcn-muted: #92767f;
        --bcn-icon: #f3a9bb;
        --bcn-glow: rgba(233, 138, 164, 0.20);
      }

      #bcn-soft-paws {
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 8;
        overflow: hidden;
      }

      body:not(.bcn-enabled) #bcn-soft-paws,
      body:not(.bcn-decorate-chat) #bcn-soft-paws,
      body:not(.bcn-chatroom) #bcn-soft-paws {
        display: none !important;
      }

      #bcn-soft-paws span {
        position: absolute;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        color: var(--bcn-icon);
        user-select: none;
        text-shadow: 0 2px 10px var(--bcn-glow), 0 0 2px rgba(255, 255, 255, 0.72);
      }

      #bcn-soft-paws span.is-heart {
        color: var(--bcn-accent);
        padding: 5px;
        border-radius: 999px;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0) 72%);
      }

      #bcn-voice-overlay {
        position: fixed;
        inset: 0;
        z-index: 100002;
        pointer-events: none;
        overflow: hidden;
      }

      .bcn-voice-flash {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 50% 38%, rgba(255, 121, 176, 0.22), rgba(255, 121, 176, 0));
        animation: bcn-voice-flash 900ms ease-out forwards;
      }

      .bcn-voice-waves {
        position: absolute;
        width: 20px;
        height: 20px;
        transform: translate(-50%, -50%);
      }

      .bcn-voice-waves span {
        position: absolute;
        inset: 0;
        border: 2px solid rgba(255, 106, 166, 0.76);
        border-radius: 999px;
        box-shadow: 0 0 18px rgba(255, 106, 166, 0.32);
        animation: bcn-voice-wave 1800ms ease-out forwards;
      }

      .bcn-voice-danmaku {
        position: absolute;
        padding: 4px 10px;
        border: 1px solid rgba(255, 181, 211, 0.82);
        border-radius: 999px;
        background: rgba(255, 245, 250, 0.88);
        color: #c23f73;
        font: 700 13px/1.4 "Arial", sans-serif;
        text-shadow: 0 1px 0 #fff;
        white-space: nowrap;
        box-shadow: 0 6px 18px rgba(246, 80, 134, 0.18);
        animation: bcn-voice-danmaku 4200ms linear forwards;
      }

      .bcn-voice-steam {
        position: absolute;
        border-radius: 999px;
        background: rgba(255, 164, 203, 0.5);
        box-shadow: 0 0 16px rgba(255, 117, 178, 0.45);
        animation: bcn-voice-steam 2400ms ease-out forwards;
      }

      #bcn-panel {
        position: fixed;
        right: 18px;
        bottom: 18px;
        z-index: 100000;
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 8px;
        width: fit-content;
        height: fit-content;
        padding: 6px 8px;
        border: 2px solid var(--bcn-border);
        border-radius: 16px;
        background: var(--bcn-panel);
        box-shadow: 0 10px 28px var(--bcn-glow);
        cursor: grab;
        transition: gap 0.22s ease;
      }

      body.bcn-menu-collapsed #bcn-panel {
        gap: 0;
      }

      #bcn-panel.is-dragging {
        user-select: none;
        cursor: grabbing;
      }

      .bcn-btn,
      .bcn-wheel-btn {
        min-width: 42px;
        min-height: 42px;
        border: 2px solid var(--bcn-border);
        border-radius: 14px;
        background: linear-gradient(180deg, var(--bcn-panel) 0%, var(--bcn-soft) 100%);
        color: var(--bcn-text);
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 3px 0 var(--bcn-glow);
      }

      #bcn-submenu {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 8px;
        max-width: 130px;
        opacity: 1;
        transform: translateX(0) scale(1);
        overflow: hidden;
        transition: max-width 0.22s ease, opacity 0.22s ease, transform 0.22s ease;
        pointer-events: auto;
      }

      body.bcn-menu-collapsed #bcn-submenu {
        max-width: 0;
        opacity: 0;
        transform: translateX(-8px) scale(0.96);
        pointer-events: none;
      }

      #bcn-tail-meter {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 52px;
        height: 24px;
        margin-right: 2px;
        padding: 0 8px;
        border: 2px solid var(--bcn-border);
        border-radius: 999px;
        background: linear-gradient(180deg, var(--bcn-panel) 0%, var(--bcn-soft) 100%);
        color: var(--bcn-accent);
        font-size: 12px;
        font-weight: 800;
        box-shadow: 0 3px 0 var(--bcn-glow);
        white-space: nowrap;
      }

      #bcn-tail-meter[data-full="1"] {
        color: #d86a8e;
        border-color: var(--bcn-accent);
        box-shadow: 0 0 0 3px var(--bcn-glow), 0 3px 0 var(--bcn-glow);
      }

      #bcn-reply-suggestions {
        display: flex;
        align-items: center;
        gap: 6px;
        max-width: 0;
        opacity: 0;
        overflow: hidden;
        transform: translateX(-6px);
        transition: max-width 0.22s ease, opacity 0.22s ease, transform 0.22s ease;
        pointer-events: none;
      }

      #bcn-panel.has-replies #bcn-reply-suggestions {
        max-width: 340px;
        opacity: 1;
        transform: translateX(0);
        pointer-events: auto;
      }

      .bcn-reply-title {
        color: var(--bcn-muted);
        font-size: 11px;
        font-weight: 700;
        white-space: nowrap;
      }

      .bcn-reply-chip {
        height: 34px;
        max-width: 128px;
        padding: 0 10px;
        border: 2px solid var(--bcn-border);
        border-radius: 12px;
        background: linear-gradient(180deg, var(--bcn-panel) 0%, var(--bcn-soft) 100%);
        color: var(--bcn-text);
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 2px 0 var(--bcn-glow);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .bcn-reply-chip:hover {
        transform: translateY(-1px);
        background: var(--bcn-soft);
      }

      #bcn-main-cat,
      #bcn-wheel-handle,
      #bcn-face {
        width: 52px;
        height: 52px;
        min-width: 52px;
        min-height: 52px;
        font-size: 25px;
      }

      .bcn-btn:hover,
      .bcn-wheel-btn:hover {
        transform: translateY(-1px);
        background: var(--bcn-soft);
      }

      .bcn-wheel-wrap {
        position: absolute;
        right: 8px;
        bottom: calc(100% + 8px);
        overflow: hidden;
        max-width: 0;
        padding: 0;
        border: 2px solid var(--bcn-border);
        border-radius: 16px;
        background: var(--bcn-panel);
        box-shadow: 0 10px 28px var(--bcn-glow);
        transition: max-width 0.22s ease, opacity 0.22s ease, transform 0.22s ease, padding 0.22s ease;
        opacity: 0;
        transform: translateY(8px) scale(0.96);
        pointer-events: none;
      }

      body.bcn-wheel-on .bcn-wheel-wrap {
        max-width: 560px;
        padding: 12px;
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      .bcn-wheel-wrap,
      .bcn-wheel-btn,
      .bcn-wheel-blank {
        transition: max-width 0.22s ease, opacity 0.22s ease, transform 0.22s ease, filter 0.22s ease, padding 0.22s ease;
      }

      #bcn-wheel {
        display: none;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
        width: min(360px, calc(100vw - 56px));
        max-width: 360px;
        align-items: center;
      }

      body.bcn-wheel-on #bcn-wheel,
      body.bcn-wheel-on .bcn-wheel-wrap #bcn-wheel {
        display: grid;
      }

      body.bcn-wheel-on .bcn-wheel-btn,
      body.bcn-wheel-on .bcn-wheel-blank {
        animation: bcn-pop 0.24s ease both;
        animation-delay: calc(var(--i, 0) * 0.04s);
      }

      body.bcn-wheel-collapsed .bcn-wheel-wrap {
        max-width: 0;
        padding: 0;
        opacity: 0;
        transform: translateY(8px) scale(0.96);
        pointer-events: none;
      }

      #bcn-face.is-active {
        outline: 3px solid var(--bcn-glow);
        background: linear-gradient(180deg, var(--bcn-panel) 0%, var(--bcn-soft) 100%);
      }

      .bcn-wheel-btn {
        min-width: 0;
        min-height: 58px;
        padding: 0 14px;
        font-size: 19px;
      }

      .bcn-wheel-blank {
        min-height: 58px;
        border: 2px solid var(--bcn-border);
        border-radius: 14px;
        background: linear-gradient(180deg, var(--bcn-panel) 0%, var(--bcn-soft) 100%);
        box-shadow: inset 0 0 0 1px rgba(255,255,255,0.52), 0 3px 0 var(--bcn-glow);
        pointer-events: none;
      }

      body.bcn-wheel-collapsed .bcn-wheel-btn,
      body.bcn-wheel-collapsed .bcn-wheel-blank {
        opacity: 0;
        transform: translateX(-10px) scale(0.92);
        pointer-events: none;
      }

      @keyframes bcn-pop {
        0% {
          opacity: 0;
          transform: translateX(-10px) scale(0.92);
        }
        70% {
          opacity: 1;
          transform: translateX(2px) scale(1.03);
        }
        100% {
          opacity: 1;
          transform: translateX(0) scale(1);
        }
      }

      @keyframes bcn-voice-flash {
        0% { opacity: 0; }
        18% { opacity: 1; }
        100% { opacity: 0; }
      }

      @keyframes bcn-voice-wave {
        0% {
          opacity: 0.78;
          transform: scale(0.35);
        }
        100% {
          opacity: 0;
          transform: scale(8.5);
        }
      }

      @keyframes bcn-voice-danmaku {
        0% {
          opacity: 0;
          transform: translateX(0) translateY(8px);
        }
        12% { opacity: 1; }
        100% {
          opacity: 0;
          transform: translateX(360px) translateY(-36px);
        }
      }

      @keyframes bcn-voice-steam {
        0% {
          opacity: 0;
          transform: translateY(0) scale(0.7);
        }
        15% { opacity: 0.9; }
        100% {
          opacity: 0;
          transform: translateY(-96px) scale(1.6);
        }
      }

      #bcn-kaomoji-picker {
        position: absolute;
        box-sizing: border-box;
        right: 0;
        bottom: calc(100% + 10px);
        width: min(420px, calc(100vw - 24px));
        max-height: min(420px, calc(100vh - 120px));
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px;
        border: 2px solid var(--bcn-border);
        border-radius: 16px;
        background: var(--bcn-panel);
        box-shadow: 0 14px 32px var(--bcn-glow), 0 2px 10px rgba(80, 40, 60, 0.12);
        opacity: 0;
        visibility: hidden;
        transform: translateY(8px) scale(0.96);
        transform-origin: right bottom;
        pointer-events: none;
        transition: opacity 0.2s ease, transform 0.2s ease, visibility 0s linear 0.2s;
      }

      #bcn-kaomoji-picker.is-open {
        opacity: 1;
        visibility: visible;
        transition-delay: 0s;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      .bcn-kaomoji-tabs {
        display: flex;
        flex: 0 0 auto;
        gap: 6px;
        max-width: 100%;
        overflow-x: auto;
        padding: 0 0 4px;
        scrollbar-width: thin;
      }

      .bcn-kaomoji-tab,
      .bcn-kaomoji-item {
        border: 2px solid var(--bcn-border);
        border-radius: 12px;
        background: linear-gradient(180deg, var(--bcn-panel) 0%, var(--bcn-soft) 100%);
        color: var(--bcn-text);
        cursor: pointer;
        box-shadow: 0 2px 0 var(--bcn-glow);
      }

      .bcn-kaomoji-tab {
        flex: 0 0 auto;
        min-height: 30px;
        padding: 0 10px;
        font-size: 13px;
        font-weight: 700;
        white-space: nowrap;
      }

      .bcn-kaomoji-tab.is-active {
        border-color: var(--bcn-accent);
        background: linear-gradient(180deg, var(--bcn-panel) 0%, var(--bcn-soft) 100%);
        color: var(--bcn-accent);
      }

      .bcn-kaomoji-grid {
        display: grid;
        min-height: 0;
        grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
        gap: 8px;
        overflow-y: auto;
        overflow-x: hidden;
        padding: 2px 4px 4px 2px;
        scrollbar-width: thin;
      }

      .bcn-kaomoji-item {
        min-height: 42px;
        padding: 0 8px;
        font-size: 18px;
        font-family: "Segoe UI Emoji", "Noto Color Emoji", "Apple Color Emoji", "Meiryo", sans-serif;
        font-weight: 700;
        line-height: 1.1;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        transition: transform 0.15s ease, border-color 0.15s ease, background 0.15s ease;
      }

      .bcn-kaomoji-item.is-used {
        border-color: var(--bcn-accent);
      }

      #bcn-panel button:focus-visible {
        outline: 3px solid var(--bcn-accent);
        outline-offset: 3px;
      }

      .bcn-kaomoji-tab:hover,
      .bcn-kaomoji-item:hover {
        transform: translateY(-1px);
        background: var(--bcn-soft);
      }

      @media (max-width: 520px) {
        #bcn-panel {
          box-sizing: border-box;
          max-width: calc(100vw - 24px);
          flex-wrap: wrap;
          justify-content: flex-end;
        }

        #bcn-panel:not(.has-replies) #bcn-reply-suggestions {
          display: none;
        }

        #bcn-reply-suggestions {
          flex-basis: 100%;
          min-width: 0;
        }

        #bcn-panel.has-replies #bcn-reply-suggestions {
          max-width: 100%;
          overflow-x: auto;
          scrollbar-width: thin;
        }

        .bcn-reply-chip {
          flex: 0 0 auto;
        }

        #bcn-kaomoji-picker {
          width: min(330px, calc(100vw - 16px));
          max-height: min(360px, calc(100vh - 96px));
        }

        .bcn-kaomoji-grid {
          grid-template-columns: repeat(auto-fill, minmax(94px, 1fr));
        }

        .bcn-kaomoji-item {
          font-size: 16px;
        }
      }

      #TextAreaChatLog {
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.96), var(--bcn-soft)) !important;
        border: 2px solid var(--bcn-border) !important;
        border-radius: 14px !important;
        padding: 8px !important;
        box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.85), 0 8px 22px var(--bcn-glow);
      }

      #chat-room-bot,
      #chat-room-reply-indicator > * {
        border: 2px solid var(--bcn-border) !important;
        border-radius: 14px !important;
        background: rgba(255, 255, 255, 0.96) !important;
        color: var(--bcn-text) !important;
        box-shadow: 0 6px 18px var(--bcn-glow);
      }

      #chat-room-bot:has(#InputChat:focus) {
        outline: 2px solid var(--bcn-accent) !important;
        box-shadow: 0 0 0 4px var(--bcn-glow) !important;
      }

      #InputChat {
        padding: 12px 16px !important;
        color: var(--bcn-text) !important;
      }

      #InputChat::placeholder {
        color: var(--bcn-muted) !important;
      }

      #chat-room-send::before {
        background-image: none !important;
        mask-image: none !important;
        content: "🐾";
        color: var(--bcn-icon);
        font-size: 1.4em;
        display: grid;
        place-items: center;
      }

      #TextAreaChatLog .ChatMessage {
        margin: 7px 6px !important;
        padding: 9px 54px 9px 14px !important;
        border: 2px solid var(--bcn-border);
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.78) !important;
        color: var(--bcn-text);
        box-shadow: 0 4px 12px var(--bcn-glow);
      }

      #TextAreaChatLog .ChatMessage::after {
        content: "🐾";
        position: absolute;
        right: 12px;
        bottom: 5px;
        opacity: 0.55;
        color: var(--bcn-icon);
      }

      #TextAreaChatLog .bcn-own-message {
        border-color: var(--bcn-accent) !important;
        background: linear-gradient(90deg, var(--bcn-soft), rgba(255, 255, 255, 0.9)) !important;
      }

      #TextAreaChatLog .bcn-own-message::before {
        content: "🐾";
        position: absolute;
        left: -9px;
        top: -9px;
        width: 25px;
        height: 25px;
        display: grid;
        place-items: center;
        border-radius: 999px;
        background: #fff;
        border: 2px solid var(--bcn-accent);
        box-shadow: 0 4px 10px var(--bcn-glow);
      }

      #TextAreaChatLog .ChatMessageWhisper {
        border-color: #69aef7 !important;
        background: linear-gradient(90deg, rgba(235, 246, 255, 0.96), rgba(255, 255, 255, 0.88)) !important;
        color: #1c5c9c !important;
      }

      #TextAreaChatLog .ChatMessageEmote,
      #TextAreaChatLog .ChatMessageAction,
      #TextAreaChatLog .ChatMessageActivity {
        margin: 4px 8px !important;
        padding: 2px 42px 2px 10px !important;
        border: none !important;
        border-radius: 0 !important;
        background: transparent !important;
        box-shadow: none !important;
        color: var(--bcn-muted) !important;
        font-style: normal !important;
        font-size: 0.94em !important;
      }

      #TextAreaChatLog .ChatMessageEmote::after,
      #TextAreaChatLog .ChatMessageAction::after,
      #TextAreaChatLog .ChatMessageActivity::after {
        content: none !important;
      }

      #TextAreaChatLog .ChatMessageEmote .ChatMessageName,
      #TextAreaChatLog .ChatMessageAction .ChatMessageName,
      #TextAreaChatLog .ChatMessageActivity .ChatMessageName {
        color: var(--bcn-muted) !important;
      }

      #TextAreaChatLog .ChatMessageName {
        color: var(--label-color, var(--bcn-text)) !important;
        -webkit-text-stroke: 0.45px rgba(61, 82, 86, 0.58);
        paint-order: stroke fill;
        text-shadow:
          0 0 1px rgba(61, 82, 86, 0.72),
          0 1px 2px rgba(61, 82, 86, 0.3),
          0 0 6px rgba(255, 255, 255, 0.28) !important;
        font-weight: 800;
      }

      #TextAreaChatLog .bcn-relation-badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 1.15em;
        margin-right: 0.2em;
        font-size: 0.92em;
        vertical-align: baseline;
      }

      #TextAreaChatLog .bcn-related-owner {
        border-color: #f2d087 !important;
        box-shadow: 0 4px 14px rgba(232, 184, 88, 0.16), inset 0 0 0 1px rgba(255, 232, 178, 0.55);
        background: linear-gradient(180deg, rgba(255, 250, 236, 0.96), rgba(255, 246, 224, 0.9)) !important;
      }

      #TextAreaChatLog .bcn-related-owner .ChatMessageName {
        color: #af7f22 !important;
        letter-spacing: 0;
      }

      #TextAreaChatLog .bcn-related-owner .bcn-relation-badge {
        color: #dfb24c;
        text-shadow: 0 1px 0 #fff6df, 0 0 8px rgba(240, 191, 92, 0.24);
        transform: translateY(-0.02em) scale(1.05);
      }

      #TextAreaChatLog .bcn-related-lover {
        background: linear-gradient(180deg, rgba(255, 247, 251, 0.98), rgba(255, 240, 247, 0.92)) !important;
        box-shadow: 0 4px 14px rgba(240, 141, 180, 0.12), inset 0 0 0 1px rgba(255, 225, 236, 0.52);
      }

      #TextAreaChatLog .bcn-related-lover .ChatMessageName {
        color: #d06b96 !important;
        letter-spacing: 0;
      }

      #TextAreaChatLog .bcn-related-lover .bcn-relation-badge {
        color: #f08db4;
        text-shadow: 0 1px 0 #fff4f8, 0 0 8px rgba(240, 141, 180, 0.2);
        transform: translateY(-0.02em) scale(1.05);
      }

      #TextAreaChatLog .bcn-related-dual {
        border-color: #e9be93 !important;
        box-shadow: 0 4px 16px rgba(232, 166, 120, 0.18), inset 0 0 0 1px rgba(255, 234, 208, 0.54);
        background: linear-gradient(180deg, rgba(255, 248, 242, 0.98), rgba(255, 242, 232, 0.92)) !important;
      }

      #TextAreaChatLog .bcn-related-dual .ChatMessageName {
        color: #c68463 !important;
      }

      #TextAreaChatLog .bcn-related-dual .bcn-relation-badge {
        color: #d88b8b;
        text-shadow: 0 1px 0 #fff6f8, 0 0 8px rgba(226, 169, 119, 0.22);
      }

      body.bcn-enabled input,
      body.bcn-enabled textarea,
      body.bcn-enabled select {
        border: 2px solid var(--bcn-border) !important;
        border-radius: 10px !important;
        background-color: rgba(255, 255, 255, 0.96) !important;
        color: var(--bcn-text) !important;
        box-shadow: inset 0 1px 0 rgba(255,255,255,0.8);
      }

      body.bcn-enabled button:not(.bcn-btn):not(.bcn-wheel-btn):not(.bcn-kaomoji-tab):not(.bcn-kaomoji-item),
      body.bcn-enabled .button {
        border-radius: 10px !important;
      }

      .bcn-wheel-btn {
        position: relative;
        overflow: hidden;
        touch-action: manipulation;
        -webkit-touch-callout: none;
        user-select: none;
      }

      .bcn-wheel-btn.is-unavailable {
        opacity: 0.56;
        filter: saturate(0.55);
      }

      .bcn-wheel-btn.is-holding::after {
        content: "";
        position: absolute;
        left: 0;
        bottom: 0;
        width: 100%;
        height: 4px;
        transform-origin: left center;
        background: var(--bcn-accent);
        animation: bcn-composer-hold ${ACTION_COMPOSER_HOLD_MS}ms linear forwards;
      }

      @keyframes bcn-composer-hold {
        from { transform: scaleX(0); }
        to { transform: scaleX(1); }
      }

      #bcn-action-composer-overlay {
        position: fixed;
        inset: 0;
        z-index: 100020;
        display: grid;
        place-items: center;
        padding: 18px;
        background: rgba(30, 24, 29, 0.38);
        backdrop-filter: blur(5px);
      }

      #bcn-action-composer {
        width: min(760px, 96vw);
        max-height: min(86vh, 820px);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        border: 2px solid var(--bcn-border);
        border-radius: 22px;
        background: var(--bcn-panel);
        color: var(--bcn-text);
        box-shadow: 0 24px 70px rgba(35, 23, 31, 0.28), 0 8px 28px var(--bcn-glow);
      }

      .bcn-composer-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
        padding: 18px 20px 12px;
        border-bottom: 1px solid var(--bcn-border);
        background: linear-gradient(180deg, var(--bcn-soft), var(--bcn-panel));
      }

      .bcn-composer-title {
        color: var(--bcn-accent);
        font-size: clamp(22px, 3vw, 30px);
        font-weight: 900;
      }

      .bcn-composer-subtitle {
        max-width: 620px;
        margin-top: 4px;
        color: var(--bcn-muted);
        font-size: 13px;
        line-height: 1.45;
      }

      .bcn-composer-close {
        width: 38px;
        height: 38px;
        flex: 0 0 auto;
        border: 1px solid var(--bcn-border);
        border-radius: 12px;
        background: var(--bcn-panel);
        color: var(--bcn-muted);
        font-size: 24px;
        cursor: pointer;
      }

      .bcn-composer-shortcuts,
      .bcn-composer-footer {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 20px;
        background: var(--bcn-soft);
      }

      .bcn-composer-shortcuts {
        flex-wrap: wrap;
        border-bottom: 1px solid var(--bcn-border);
      }

      .bcn-composer-shortcuts select {
        min-width: 170px;
        flex: 1 1 190px;
        min-height: 36px;
        padding: 5px 9px;
      }

      .bcn-composer-shortcuts button,
      .bcn-composer-footer button,
      .bcn-composer-options button {
        min-height: 36px;
        padding: 7px 12px;
        border: 1px solid var(--bcn-border);
        border-radius: 11px;
        background: var(--bcn-panel);
        color: var(--bcn-text);
        font-weight: 700;
        cursor: pointer;
      }

      .bcn-composer-shortcuts button:disabled,
      .bcn-composer-footer button:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }

      .bcn-composer-scroll {
        overflow-y: auto;
        padding: 16px 20px 20px;
      }

      .bcn-composer-field {
        display: grid;
        grid-template-columns: minmax(72px, 100px) 1fr;
        align-items: start;
        gap: 12px;
        margin-bottom: 14px;
      }

      .bcn-composer-label,
      .bcn-composer-preview-label {
        padding-top: 8px;
        color: var(--bcn-muted);
        font-size: 14px;
        font-weight: 800;
      }

      .bcn-composer-options {
        display: flex;
        flex-wrap: wrap;
        gap: 7px;
      }

      .bcn-composer-options button.is-selected {
        border-color: var(--bcn-accent);
        background: var(--bcn-accent);
        color: #fff;
        box-shadow: 0 4px 12px var(--bcn-glow);
      }

      #bcn-composer-target {
        width: 100%;
        min-height: 40px;
        padding: 6px 10px;
      }

      .bcn-composer-warning {
        display: grid;
        gap: 4px;
        margin: 4px 0 14px;
        padding: 11px 13px;
        border: 1px solid #efb4aa;
        border-radius: 12px;
        background: #fff3f0;
        color: #8b493e;
        font-size: 13px;
        line-height: 1.45;
      }

      .bcn-composer-preview-label {
        padding: 0 0 7px;
      }

      #bcn-composer-preview {
        min-height: 78px;
        padding: 14px 16px;
        border: 2px dashed var(--bcn-border);
        border-radius: 14px;
        background: var(--bcn-soft);
        color: var(--bcn-text);
        font-size: clamp(15px, 2.2vw, 18px);
        line-height: 1.6;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
      }

      .bcn-composer-footer {
        justify-content: flex-end;
        border-top: 1px solid var(--bcn-border);
      }

      .bcn-composer-footer .bcn-composer-send {
        border-color: var(--bcn-accent);
        background: var(--bcn-accent);
        color: #fff;
      }

      @media (max-width: 620px) {
        #bcn-action-composer-overlay { padding: 8px; }
        #bcn-action-composer { max-height: 94vh; border-radius: 16px; }
        .bcn-composer-header { padding: 14px 14px 10px; }
        .bcn-composer-shortcuts,
        .bcn-composer-footer { padding: 9px 14px; }
        .bcn-composer-scroll { padding: 13px 14px 16px; }
        .bcn-composer-field { grid-template-columns: 1fr; gap: 5px; }
        .bcn-composer-label { padding-top: 0; }
        .bcn-composer-footer { flex-wrap: wrap; }
        .bcn-composer-footer button { flex: 1 1 110px; }
      }

      #bcn-target-picker {
        position: fixed;
        right: 18px;
        bottom: 82px;
        z-index: 100003;
        min-width: 168px;
        max-width: min(320px, 78vw);
        padding: 10px;
        display: grid;
        gap: 7px;
        border: 2px solid var(--bcn-border);
        border-radius: 14px;
        background: var(--bcn-panel);
        box-shadow: 0 14px 32px var(--bcn-glow);
        color: var(--bcn-text);
        font-weight: 700;
      }

      .bcn-target-title {
        padding: 2px 6px 5px;
        color: var(--bcn-accent);
        text-align: center;
        font-size: 14px;
      }

      #bcn-target-picker button {
        min-height: 34px;
        padding: 5px 9px;
        border: 1px solid var(--bcn-border);
        border-radius: 10px;
        background: var(--bcn-panel);
        color: var(--bcn-text);
        font-weight: 700;
        cursor: pointer;
      }

      #bcn-target-picker button:hover {
        background: var(--bcn-soft);
      }

      #bcn-toast {
        position: fixed;
        left: 50%;
        bottom: 92px;
        z-index: 100001;
        transform: translateX(-50%) translateY(16px);
        opacity: 0;
        padding: 10px 20px;
        border: 2px solid var(--bcn-border);
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.94);
        color: var(--bcn-accent);
        font-size: 22px;
        font-weight: 800;
        box-shadow: 0 12px 28px var(--bcn-glow);
        transition: opacity 0.22s ease, transform 0.22s ease;
        pointer-events: none;
      }

      #bcn-toast.show {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }

      body.bcn-image-drag-active #InputChat,
      body.bcn-image-drag-active #TextAreaChatLog {
        outline: 3px dashed var(--bcn-accent) !important;
        outline-offset: -5px;
        box-shadow: 0 0 0 6px var(--bcn-glow), 0 12px 34px rgba(0, 0, 0, 0.2) !important;
      }

      .bcn-rain-drop {
        position: fixed;
        top: -48px;
        z-index: 100002;
        pointer-events: none;
        color: var(--bcn-icon);
        text-shadow: 0 3px 10px var(--bcn-glow);
        animation-name: bcn-rain-fall;
        animation-timing-function: linear;
        animation-fill-mode: forwards;
      }

      @keyframes bcn-rain-fall {
        0% {
          transform: translateY(-60px) rotate(0deg);
          opacity: 0;
        }
        8% {
          opacity: 0.92;
        }
        100% {
          transform: translateY(112vh) rotate(360deg);
          opacity: 0;
        }
      }
    `);
  }

  function init() {
    if (runtimeInitialized) return;
    runtimeInitialized = true;
    installStyles();
    createPanel();
    registerModSdk();
    bindImageUploadEvents();
    loadRemoteActionLibrary();
    loadRemoteComposerLibrary();
    loadRemoteKaomojiLibrary();
    bindVisibilityLifecycle();
    syncScreenClass();
    registerNekoCommands();

    startMaintenance();

    console.log(`[BC Neko Enhancer] ${t("dev.init.complete")}`);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();

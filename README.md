# Bondage Club Neko Chat Enhancer

[简体中文](README.zh-CN.md) | English

[![Version](https://img.shields.io/badge/stable-v2.13.14-ff85b3?style=flat-square)](release-fusam.json)
[![Platform](https://img.shields.io/badge/Bondage%20Club-FUSAM%20%7C%20Userscript%20%7C%20Bookmarklet-9bb9aa?style=flat-square)](#installation)
[![Mobile](https://img.shields.io/badge/Mobile-iOS%20%26%20Android-69aef7?style=flat-square)](#option-3-bookmarklet-desktop--ios--android)
[![License](https://img.shields.io/badge/license-WTFPL-f2d087?style=flat-square)](bondage-club-neko.en.user.js)

A lightweight, customizable catgirl chat & interaction enhancer for **Bondage Club** — featuring catgirl tone conversion, inline OOC parenthesis protection, relationship-tiered Activity heart effects, 7 themes, compact chat bubbles with selectable font sizes, a floating quick-action wheel & composer, kaomoji picker, and support for **FUSAM, Tampermonkey, and short mobile/desktop bookmarklets**.

---

## Highlights

### 💬 Catgirl Tone Conversion & OOC Protection
- **Outgoing & Displayed Conversion**: Toggle outgoing (`convertOutgoing`) and incoming display (`convertDisplayed`) conversion independently, with a configurable suffix probability slider (`nyanChance`).
- **Whole & Inline OOC Protection**: Both whole-message and inline parenthetical segments `(...)` / `（...）` (including nested parentheses and URLs) stay untouched while the surrounding RP text converts naturally.
- **Configurable Meme Replacement**: Dedicated `memeReplace` toggle in settings so slang/meme rewrites can be turned off anytime.
- **Gag Speech Integration**: Compresses messages naturally according to your current gag level while preserving catgirl flavor.

### 💗 Relationship-Tiered Activity Heart Effects
- Floating vector heart particles appear around characters on native Bondage Club affectionate, sensitive-zone, and teasing activities.
- **Relationship-aware rules** (only triggers on interactions involving you; never triggers with strangers or between two other players):
  - **Owner / Lover**: Affectionate & sensitive-zone interactions trigger `💕 / 💖 / 💗` on **both** characters; teasing/light-pain actions (`Spank / Pinch / Bite / Slap / Choke`) trigger on the **target** only.
  - **Friend / WhiteList / Self**: Soft pink hearts `💗 / 💕` on the **target** (or yourself for self-actions).
- **Works even when Catgirl Mode is off**: Pausing tone conversion keeps Activity heart particles active.

### 🎨 7 Themes, Compact Bubbles & Font Size Switcher
- 7 built-in themes (**Sakura / Sky / Cream / Lavender / White Tea / Sakura Noir / Starry Blue**) that apply immediately and persist.
- Clean, compact chat message bubbles with an in-settings **Chat Font Size** switcher (**`Game default / 14px / 16px / 18px`**) for comfortable long-form RP reading across screen sizes.
- Optional paw reaction rain (off by default on fresh installs) and incoming message toast notifications.

### 🐾 Floating Cat Menu, Action Wheel & Kaomoji Picker
- Draggable bottom-right cat menu: click to expand/collapse, or **hold the main cat button for 10s** to toggle catgirl mode.
- **Quick Action Wheel & Composer**: Built-in Hug, Pat, Feed, Cuddle, and Kiss actions with Auto / Manual / Self targeting; **hold an action for 3s** to open the Action Composer and save favorites.
- **Kaomoji Picker**: Click to insert, hold to browse categories, with usage-frequency tracking.
- **Native Game Activity**: Adds **Tail Entwine (`BCNeko_TailEntwine`)** directly into Bondage Club's character interaction menu, with readable fallback text for players without the plugin.
- **Independent UI & Output Locales**: Switch UI language (`Auto / Chinese / English`) and catgirl output language (`Chinese / English`) separately from the settings header.

---

## Installation

| Method | Devices | Auto-Updates | Recommended |
| --- | --- | --- | --- |
| **FUSAM Add-on Manager** | Desktop / Extension-enabled browsers | Always pulls latest stable | ⭐⭐⭐⭐⭐ Best for daily use |
| **Userscript (Tampermonkey)** | Desktop / Android browsers with extensions | Pulls latest core on refresh | ⭐⭐⭐⭐ Best for Dev / EN builds |
| **Short Bookmarklet (No extension)** | **Desktop / iOS / Android** | Pulls latest stable on click | ⭐⭐⭐⭐ Best for mobile & zero-install |

### Option 1: FUSAM Add-on Manager (Recommended)
1. Open FUSAM: https://sidiousious.gitlab.io/bc-addon-loader/
2. Search for `BCNeko` or `Bondage Club Neko Chat Enhancer` and enable it.

### Option 2: Userscript (Tampermonkey / Violentmonkey)
Install a userscript manager, then click the build you want:

- **Stable (English default)**: https://github.com/QAQMOON/meow-/raw/main/bondage-club-neko.en.user.js
- **Stable (Chinese default)**: https://github.com/QAQMOON/meow-/raw/main/bondage-club-neko.user.js
- **Dev build**: https://github.com/QAQMOON/meow-/raw/main/bondage-club-neko-dev.user.js
- **Bug build (experimental RP personas, not listed in FUSAM)**: https://github.com/QAQMOON/meow-/raw/main/bondage-club-neko-bug.user.js

### Option 3: Bookmarklet (Desktop / iOS / Android)
No browser extension needed — just **198 characters**, easy to paste on mobile, and automatically fetches the latest stable build with multi-CDN fallback and duplicate-load protection:

**Manual Bookmark Setup (Recommended for Mobile & Desktop)**  
Create a new bookmark (e.g. `BC Neko`) and paste this entire line into its **URL** field (keep the leading `javascript:`):

```javascript
javascript:(()=>{document.head.appendChild(Object.assign(document.createElement("script"),{src:"https://cdn.jsdelivr.net/gh/QAQMOON/meow-@main/bondage-club-neko.bookmarklet.js?t="+Date.now()}))})();
```

> If `cdn.jsdelivr.net` is unreachable on your network, use this 3-mirror fallback bookmarklet instead:
> ```javascript
> javascript:(()=>{var m=["cdn","fastly","gcore"],f=i=>{if(i>2)return alert("Neko load failed");var s=document.createElement("script");s.src="https://"+m[i]+".jsdelivr.net/gh/QAQMOON/meow-@main/bondage-club-neko.bookmarklet.js?t="+Date.now();s.onerror=()=>{s.remove();f(i+1)};document.head.appendChild(s)};f(0)})();
> ```

**Or Import the HTML Bookmark File (Desktop)**  
1. Download [bondage-club-neko.bookmarks.html](bondage-club-neko.bookmarks.html) via `Download raw file` on GitHub.
2. Import it through Chrome, Edge, or Firefox's bookmark manager.
3. Open the Bondage Club game page and click the imported bookmark.

**Mobile Usage Tips**
- **iOS (Safari / Chrome)**: Bookmark any page → edit the bookmark → replace its URL with the `javascript:...` line above → open Bondage Club and tap the bookmark.
- **Android (Chrome / Edge)**: While on the game page, **type the bookmark name in the address bar** and tap the starred suggestion (tapping from the bookmarks menu does not run `javascript:` URLs in Android Chrome). Firefox / Via can run it directly from bookmarks.
- **Note**: If you click the bookmark on the outer wrapper page (`bondageprojects.com/club_game`), the launcher will detect the cross-origin iframe and offer to navigate directly to the real game URL — click the bookmark once more after navigating. Re-click after each page refresh.

Readable launcher source: [bondage-club-neko.bookmarklet.js](bondage-club-neko.bookmarklet.js).

---

## In-Game Settings & Commands

- **Settings Panel**: Open **Preferences → Extensions → Neko settings** in-game.
- **Useful `/neko` Commands**:
  - `/neko status` — View version, active toggles, theme, hooks, and nearby plugin peers
  - `/neko help` — Show command help by topic (`rp / action / emoji / mode / theme / status / escape`)
  - `/neko escape status` — View one-shot escape helper commands

---

## Remote Libraries & Maintainer Tools

<details>
<summary>Expand: Dynamic Updates, Custom Action / Kaomoji Libraries & Release Script</summary>

### Dynamic Loading
All channels dynamically pull the latest runtime on game load and fall back to the last cached copy if offline:
- Stable userscripts load `dist/bondage-club-neko.runtime.full.js` (FUSAM loads the same core via `dist/bondage-club-neko.runtime.js`)
- Dev loads `dist/bondage-club-neko.dev.runtime.js`
- Bug loads `dist/bondage-club-neko.bug.runtime.js`

### Action Library (`content/en/actions.json` & `content/zh-CN/actions.json`)
Append an entry to `actions` in [content/en/actions.json](content/en/actions.json) (or [content/zh-CN/actions.json](content/zh-CN/actions.json)):

```json
{
  "id": "kiss",
  "label": "Kiss",
  "enabled": true,
  "self": [
    "Lightly taps her own fingertips, pretending it is a tiny kiss, meow~"
  ],
  "target": [
    "Gently kisses {target}, then turns away shyly, meow~"
  ]
}
```

### Kaomoji Library (`content/shared/kaomoji.json`)
Add kaomoji strings or new categories in [content/shared/kaomoji.json](content/shared/kaomoji.json):

```json
{
  "id": "kiss",
  "label": "Kisses",
  "enabled": true,
  "items": [
    "( ˘ ³˘)♥",
    "(๑˘ ³˘๑)"
  ]
}
```

### Release & Consistency Checker
Zero-dependency Node.js verification and release helper in [scripts/release-stable.mjs](scripts/release-stable.mjs):

```bash
node scripts/release-stable.mjs --check          # JS/JSON syntax, version sync, locale sync, bookmarklet sync & VM tests
node scripts/release-stable.mjs --bump 2.13.12   # Atomically bump all 5 stable files and run full checks
node scripts/release-stable.mjs --purge          # Wait 25s, purge jsDelivr @main cache, and verify byte-for-byte SHA-256
```

</details>

---

## Notes
This project is a browser-side UI & chat enhancer for Bondage Club (not a standalone web app), released under the WTFPL license.

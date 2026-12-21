#!/usr/bin/env node
/**
 * Bondage Club Neko Chat Enhancer (Stable) — One-command release & consistency checker.
 *
 * Usage:
 *   node scripts/release-stable.mjs --check
 *   node scripts/release-stable.mjs --bump <X.Y.Z>
 *   node scripts/release-stable.mjs --purge [--wait <seconds>] [--version <X.Y.Z>]
 *   node scripts/release-stable.mjs --help
 */

import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const STABLE_FILES = {
  runtimeFull: "dist/bondage-club-neko.runtime.full.js",
  runtimeLoader: "dist/bondage-club-neko.runtime.js",
  userZh: "bondage-club-neko.user.js",
  userEn: "bondage-club-neko.en.user.js",
  fusamManifest: "release-fusam.json",
};

const JS_SYNTAX_FILES = [
  STABLE_FILES.runtimeFull,
  STABLE_FILES.runtimeLoader,
  STABLE_FILES.userZh,
  STABLE_FILES.userEn,
  "bondage-club-neko.bookmarklet.js",
];

const JSON_FILES = [
  STABLE_FILES.fusamManifest,
  "locales/zh-CN.json",
  "locales/en.json",
  "content/zh-CN/actions.json",
  "content/en/actions.json",
  "content/shared/kaomoji.json",
];

const PURGE_PATHS = [
  STABLE_FILES.runtimeFull,
  STABLE_FILES.runtimeLoader,
  STABLE_FILES.userZh,
  STABLE_FILES.userEn,
  STABLE_FILES.fusamManifest,
  "bondage-club-neko.bookmarklet.js",
  "locales/zh-CN.json",
  "locales/en.json",
];

const SHORT_BOOKMARKLET_URL =
  'javascript:(()=>{document.head.appendChild(Object.assign(document.createElement("script"),{src:"https://cdn.jsdelivr.net/gh/QAQMOON/meow-@main/bondage-club-neko.bookmarklet.js?t="+Date.now()}))})();';

const SEMVER_RE = /^\d+\.\d+\.\d+$/;
const JSDELIVR_REPO = "QAQMOON/meow-@main";

function readRepoFile(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function readRepoBuffer(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath));
}

function writeRepoFile(relPath, content) {
  fs.writeFileSync(path.join(ROOT, relPath), content, "utf8");
}

function sha256(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function printUsage() {
  console.log(
    [
      "Bondage Club Neko Chat Enhancer — Stable Release & Verification Tool",
      "",
      "Usage:",
      "  node scripts/release-stable.mjs --check",
      "      Run syntax, JSON, version-consistency, locale-sync, and VM runtime tests.",
      "",
      "  node scripts/release-stable.mjs --bump <X.Y.Z>",
      "      Atomically bump the stable version across all 5 stable files, then run --check.",
      "",
      "  node scripts/release-stable.mjs --purge [--wait <seconds>] [--version <X.Y.Z>]",
      "      Wait (default 25s), purge jsDelivr @main cache for stable files, and verify",
      "      byte-for-byte SHA-256 match against local files.",
    ].join("\n")
  );
}

function parseArgs(argv) {
  const opts = {
    check: false,
    bump: null,
    purge: false,
    waitSeconds: 25,
    version: null,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--check") {
      opts.check = true;
    } else if (arg === "--bump") {
      const next = argv[++i];
      assert(next, "--bump requires a version argument (e.g. 2.13.9)");
      opts.bump = next.replace(/^v/i, "");
    } else if (arg === "--purge") {
      opts.purge = true;
    } else if (arg === "--wait") {
      const next = argv[++i];
      const parsed = Number(next);
      assert(Number.isFinite(parsed) && parsed >= 0, "--wait requires a non-negative number of seconds");
      opts.waitSeconds = parsed;
    } else if (arg === "--version") {
      const next = argv[++i];
      assert(next, "--version requires a version argument");
      opts.version = next.replace(/^v/i, "");
    } else if (arg === "-h" || arg === "--help") {
      opts.help = true;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  if (!opts.check && !opts.bump && !opts.purge && !opts.help) {
    opts.check = true;
  }
  return opts;
}

function replaceExact(content, regex, replacerFn, expectedCount, label) {
  let count = 0;
  const next = content.replace(regex, (...args) => {
    count += 1;
    return replacerFn(...args);
  });
  assert(
    count === expectedCount,
    `${label}: expected ${expectedCount} match(es), found ${count}`
  );
  return next;
}

function bumpStableVersion(nextVersion) {
  assert(SEMVER_RE.test(nextVersion), `Invalid stable version "${nextVersion}" (expected X.Y.Z)`);

  const runtimeFull = readRepoFile(STABLE_FILES.runtimeFull);
  const runtimeLoader = readRepoFile(STABLE_FILES.runtimeLoader);
  const userZh = readRepoFile(STABLE_FILES.userZh);
  const userEn = readRepoFile(STABLE_FILES.userEn);
  const fusamRaw = readRepoFile(STABLE_FILES.fusamManifest);

  let nextRuntimeFull = replaceExact(
    runtimeFull,
    /^(\/\/ @version\s+)(\d+\.\d+\.\d+)$/m,
    (_, prefix) => `${prefix}${nextVersion}`,
    1,
    `${STABLE_FILES.runtimeFull} @version`
  );
  nextRuntimeFull = replaceExact(
    nextRuntimeFull,
    /^(  const VERSION = ")(\d+\.\d+\.\d+)(";)$/m,
    (_, prefix, _old, suffix) => `${prefix}${nextVersion}${suffix}`,
    1,
    `${STABLE_FILES.runtimeFull} VERSION`
  );

  let nextRuntimeLoader = replaceExact(
    runtimeLoader,
    /^(\/\/ @version\s+)(\d+\.\d+\.\d+)$/m,
    (_, prefix) => `${prefix}${nextVersion}`,
    1,
    `${STABLE_FILES.runtimeLoader} @version`
  );
  nextRuntimeLoader = replaceExact(
    nextRuntimeLoader,
    /^(  const VERSION = ")(\d+\.\d+\.\d+)(";)$/m,
    (_, prefix, _old, suffix) => `${prefix}${nextVersion}${suffix}`,
    1,
    `${STABLE_FILES.runtimeLoader} VERSION`
  );
  nextRuntimeLoader = replaceExact(
    nextRuntimeLoader,
    /(dist\/bondage-club-neko\.runtime\.full\.js\?v=)(\d+\.\d+\.\d+)/g,
    (_, prefix) => `${prefix}${nextVersion}`,
    3,
    `${STABLE_FILES.runtimeLoader} SOURCES ?v=`
  );

  const nextUserZh = replaceExact(
    userZh,
    /(const RUNTIME_URL = "https:\/\/cdn\.jsdelivr\.net\/gh\/QAQMOON\/meow-@main\/dist\/bondage-club-neko\.runtime\.full\.js\?v=)(\d+\.\d+\.\d+)(";)/g,
    (_, prefix, _old, suffix) => `${prefix}${nextVersion}${suffix}`,
    1,
    `${STABLE_FILES.userZh} RUNTIME_URL`
  );

  const nextUserEn = replaceExact(
    userEn,
    /(const RUNTIME_URL = "https:\/\/cdn\.jsdelivr\.net\/gh\/QAQMOON\/meow-@main\/dist\/bondage-club-neko\.runtime\.full\.js\?v=)(\d+\.\d+\.\d+)(";)/g,
    (_, prefix, _old, suffix) => `${prefix}${nextVersion}${suffix}`,
    1,
    `${STABLE_FILES.userEn} RUNTIME_URL`
  );

  const fusam = JSON.parse(fusamRaw);
  assert(typeof fusam.stableRuntime === "string", `${STABLE_FILES.fusamManifest} missing stableRuntime`);
  fusam.stableRuntime = nextVersion;
  const nextFusam = `${JSON.stringify(fusam, null, 2)}\n`;

  const nextReadmeEn = replaceExact(
    readRepoFile("README.md"),
    /(badge\/stable-v)(\d+\.\d+\.\d+)(-ff85b3)/g,
    (_, prefix, _old, suffix) => `${prefix}${nextVersion}${suffix}`,
    1,
    "README.md version badge"
  );
  const nextReadmeZh = replaceExact(
    readRepoFile("README.zh-CN.md"),
    /(badge\/stable-v)(\d+\.\d+\.\d+)(-ff85b3)/g,
    (_, prefix, _old, suffix) => `${prefix}${nextVersion}${suffix}`,
    1,
    "README.zh-CN.md version badge"
  );

  // All patterns matched cleanly; write all files now.
  writeRepoFile(STABLE_FILES.runtimeFull, nextRuntimeFull);
  writeRepoFile(STABLE_FILES.runtimeLoader, nextRuntimeLoader);
  writeRepoFile(STABLE_FILES.userZh, nextUserZh);
  writeRepoFile(STABLE_FILES.userEn, nextUserEn);
  writeRepoFile(STABLE_FILES.fusamManifest, nextFusam);
  writeRepoFile("README.md", nextReadmeEn);
  writeRepoFile("README.zh-CN.md", nextReadmeZh);

  console.log(`[bump] Updated all 5 stable files + README badges to v${nextVersion}`);
}

function checkJsSyntax() {
  for (const relPath of JS_SYNTAX_FILES) {
    const absPath = path.join(ROOT, relPath);
    assert(fs.existsSync(absPath), `Missing JS file: ${relPath}`);
    execFileSync(process.execPath, ["--check", absPath], { stdio: "pipe" });
  }
  console.log(`[pass] Stage 1: JS syntax OK (${JS_SYNTAX_FILES.length} files)`);
}

function checkJsonFiles() {
  let checked = 0;
  for (const relPath of JSON_FILES) {
    const absPath = path.join(ROOT, relPath);
    if (!fs.existsSync(absPath)) continue;
    JSON.parse(fs.readFileSync(absPath, "utf8"));
    checked += 1;
  }
  assert(checked >= 3, `Expected at least 3 JSON files checked, got ${checked}`);
  console.log(`[pass] Stage 2: JSON syntax OK (${checked} files)`);
}

function collectStableVersions() {
  const runtimeFull = readRepoFile(STABLE_FILES.runtimeFull);
  const runtimeLoader = readRepoFile(STABLE_FILES.runtimeLoader);
  const userZh = readRepoFile(STABLE_FILES.userZh);
  const userEn = readRepoFile(STABLE_FILES.userEn);
  const fusam = JSON.parse(readRepoFile(STABLE_FILES.fusamManifest));
  const readmeEn = readRepoFile("README.md");
  const readmeZh = readRepoFile("README.zh-CN.md");

  const entries = [];
  const grabOne = (label, text, regex) => {
    const m = text.match(regex);
    assert(m && m[1], `Missing version at ${label}`);
    entries.push({ label, version: m[1] });
  };

  grabOne(`${STABLE_FILES.runtimeFull}:@version`, runtimeFull, /^\/\/ @version\s+(\d+\.\d+\.\d+)$/m);
  grabOne(`${STABLE_FILES.runtimeFull}:VERSION`, runtimeFull, /^  const VERSION = "(\d+\.\d+\.\d+)";$/m);
  grabOne(`${STABLE_FILES.runtimeLoader}:@version`, runtimeLoader, /^\/\/ @version\s+(\d+\.\d+\.\d+)$/m);
  grabOne(`${STABLE_FILES.runtimeLoader}:VERSION`, runtimeLoader, /^  const VERSION = "(\d+\.\d+\.\d+)";$/m);

  const sourceMatches = [...runtimeLoader.matchAll(/dist\/bondage-club-neko\.runtime\.full\.js\?v=(\d+\.\d+\.\d+)/g)];
  assert(
    sourceMatches.length === 3,
    `${STABLE_FILES.runtimeLoader}: expected 3 SOURCES ?v= entries, got ${sourceMatches.length}`
  );
  sourceMatches.forEach((m, idx) => {
    entries.push({ label: `${STABLE_FILES.runtimeLoader}:SOURCES[${idx}]`, version: m[1] });
  });

  grabOne(
    `${STABLE_FILES.userZh}:RUNTIME_URL`,
    userZh,
    /const RUNTIME_URL = "https:\/\/cdn\.jsdelivr\.net\/gh\/QAQMOON\/meow-@main\/dist\/bondage-club-neko\.runtime\.full\.js\?v=(\d+\.\d+\.\d+)";/
  );
  grabOne(
    `${STABLE_FILES.userEn}:RUNTIME_URL`,
    userEn,
    /const RUNTIME_URL = "https:\/\/cdn\.jsdelivr\.net\/gh\/QAQMOON\/meow-@main\/dist\/bondage-club-neko\.runtime\.full\.js\?v=(\d+\.\d+\.\d+)";/
  );
  assert(typeof fusam.stableRuntime === "string", `${STABLE_FILES.fusamManifest}: missing stableRuntime`);
  entries.push({ label: `${STABLE_FILES.fusamManifest}:stableRuntime`, version: fusam.stableRuntime });
  grabOne("README.md:badge", readmeEn, /badge\/stable-v(\d+\.\d+\.\d+)-ff85b3/);
  grabOne("README.zh-CN.md:badge", readmeZh, /badge\/stable-v(\d+\.\d+\.\d+)-ff85b3/);

  return entries;
}

function checkVersionConsistency() {
  const entries = collectStableVersions();
  const versions = new Set(entries.map((e) => e.version));
  if (versions.size !== 1) {
    const detail = entries.map((e) => `  - ${e.label}: ${e.version}`).join("\n");
    throw new Error(`Version mismatch across stable files:\n${detail}`);
  }
  const [version] = versions;
  assert(SEMVER_RE.test(version), `Invalid stable version: ${version}`);
  console.log(`[pass] Stage 3: Stable version consistent across all ${entries.length} references (v${version})`);
  return version;
}

function checkLocaleSync() {
  const zhFile = JSON.parse(readRepoFile("locales/zh-CN.json"));
  const enFile = JSON.parse(readRepoFile("locales/en.json"));

  const zhKeys = Object.keys(zhFile);
  const enKeys = Object.keys(enFile);
  const missingInEn = zhKeys.filter((k) => !(k in enFile));
  const missingInZh = enKeys.filter((k) => !(k in zhFile));
  assert(missingInEn.length === 0, `locales/en.json missing keys: ${missingInEn.join(", ")}`);
  assert(missingInZh.length === 0, `locales/zh-CN.json missing keys: ${missingInZh.join(", ")}`);

  const runtimeFull = readRepoFile(STABLE_FILES.runtimeFull);
  const uiMatch = runtimeFull.match(/const UI_MESSAGES = (\{[\s\S]*?\});\r?\n/);
  assert(uiMatch, "Could not locate UI_MESSAGES in runtime.full.js");
  const uiMessages = JSON.parse(uiMatch[1]);

  const uiZhKeys = Object.keys(uiMessages["zh-CN"] || {});
  const uiEnKeys = Object.keys(uiMessages.en || {});
  const uiMissingInEn = uiZhKeys.filter((k) => !(k in uiMessages.en));
  const uiMissingInZh = uiEnKeys.filter((k) => !(k in uiMessages["zh-CN"]));
  assert(uiMissingInEn.length === 0, `UI_MESSAGES.en missing keys: ${uiMissingInEn.join(", ")}`);
  assert(uiMissingInZh.length === 0, `UI_MESSAGES["zh-CN"] missing keys: ${uiMissingInZh.join(", ")}`);

  for (const loc of ["zh-CN", "en"]) {
    const fileMap = loc === "zh-CN" ? zhFile : enFile;
    const missingInRuntime = Object.keys(fileMap).filter((k) => !(k in uiMessages[loc]));
    assert(
      missingInRuntime.length === 0,
      `UI_MESSAGES["${loc}"] missing locale file keys: ${missingInRuntime.join(", ")}`
    );
  }

  for (const requiredKey of [
    "settings.theme.active",
    "theme.sakuraBlack",
    "theme.starryBlue",
    "settings.memeReplace.title",
    "settings.memeReplace.description",
    "settings.chatFontSize.title",
    "settings.chatFontSize.auto",
    "toast.chatFontSizeChanged",
  ]) {
    assert(requiredKey in zhFile && requiredKey in enFile, `locales/*.json missing ${requiredKey}`);
    assert(
      requiredKey in uiMessages["zh-CN"] && requiredKey in uiMessages.en,
      `UI_MESSAGES missing ${requiredKey}`
    );
  }
  assert(
    !("theme.mint" in zhFile) && !("theme.mint" in enFile)
      && !("theme.mint" in uiMessages["zh-CN"]) && !("theme.mint" in uiMessages.en),
    "Removed theme.mint key should not remain in locales or UI_MESSAGES"
  );

  console.log(
    `[pass] Stage 4: Locale key sync OK (locales=${zhKeys.length} keys, runtime UI_MESSAGES=${uiZhKeys.length} keys)`
  );
}

function createFakeElement(tag = "div", byId = null) {
  const attrs = new Map();
  const children = [];
  const classSet = new Set();
  let _id = "";
  let _innerHTML = "";
  const el = {
    tagName: String(tag).toUpperCase(),
    nodeType: 1,
    get id() {
      return _id;
    },
    set id(val) {
      _id = String(val || "");
      if (byId && _id) byId.set(_id, el);
    },
    textContent: "",
    get innerHTML() {
      return _innerHTML;
    },
    set innerHTML(val) {
      _innerHTML = String(val || "");
      if (byId) {
        for (const match of _innerHTML.matchAll(/\bid="([^"]+)"/g)) {
          const childId = match[1];
          if (!byId.has(childId)) {
            const child = createFakeElement("div", byId);
            child.id = childId;
            child.parentNode = el;
          }
        }
      }
    },
    value: "",
    title: "",
    style: {
      setProperty(k, v) {
        this[k] = String(v);
      },
      removeProperty(k) {
        delete this[k];
      },
    },
    dataset: {},
    children,
    childNodes: children,
    parentNode: null,
    classList: {
      add: (...names) => names.forEach((n) => classSet.add(n)),
      remove: (...names) => names.forEach((n) => classSet.delete(n)),
      toggle: (n, force) => {
        if (force === undefined) {
          if (classSet.has(n)) classSet.delete(n);
          else classSet.add(n);
        } else if (force) {
          classSet.add(n);
        } else {
          classSet.delete(n);
        }
      },
      contains: (n) => classSet.has(n),
    },
    setAttribute(k, v) {
      attrs.set(k, String(v));
      if (k === "id") el.id = String(v);
    },
    getAttribute(k) {
      return attrs.has(k) ? attrs.get(k) : null;
    },
    removeAttribute(k) {
      attrs.delete(k);
    },
    appendChild(child) {
      if (child) {
        child.parentNode = el;
        children.push(child);
        if (byId && child.id) byId.set(child.id, child);
      }
      return child;
    },
    insertBefore(child) {
      return el.appendChild(child);
    },
    remove() {
      if (byId && _id) byId.delete(_id);
      if (el.parentNode) {
        const idx = el.parentNode.children.indexOf(el);
        if (idx >= 0) el.parentNode.children.splice(idx, 1);
      }
    },
    addEventListener() {},
    removeEventListener() {},
    querySelector(sel) {
      if (byId && typeof sel === "string" && sel.startsWith("#")) {
        return byId.get(sel.slice(1)) || null;
      }
      return null;
    },
    querySelectorAll() {
      return [];
    },
    getBoundingClientRect() {
      return { left: 0, top: 0, width: 100, height: 40, right: 100, bottom: 40 };
    },
  };
  return el;
}

function createMockCanvasContext(drawLog, ownerCanvas = null) {
  const tagColor = (color) => {
    if (!ownerCanvas) return;
    if (color === "#f07ca8") ownerCanvas.__spriteText = "💗";
    else if (color === "#f285b0") ownerCanvas.__spriteText = "💕";
    else if (color === "#eb5f97" || color === "#fff9d6") ownerCanvas.__spriteText = "💖";
    else if (color === "#f0b43e") ownerCanvas.__spriteText = "💛";
  };
  const gradient = {
    addColorStop(_stop, color) {
      tagColor(color);
    },
  };
  return {
    fillStyle: "",
    strokeStyle: "",
    lineWidth: 1,
    font: "20px sans-serif",
    textAlign: "left",
    textBaseline: "alphabetic",
    globalAlpha: 1,
    shadowColor: "",
    shadowBlur: 0,
    shadowOffsetX: 0,
    shadowOffsetY: 0,
    save() {},
    restore() {},
    beginPath() {},
    closePath() {},
    moveTo() {},
    lineTo() {},
    quadraticCurveTo() {},
    bezierCurveTo() {},
    arc() {},
    arcTo() {},
    ellipse() {},
    rect() {},
    clip() {},
    fill() {
      tagColor(this.fillStyle);
    },
    stroke() {
      tagColor(this.strokeStyle);
    },
    clearRect() {},
    fillRect() {},
    strokeRect() {},
    drawImage(img, dx = 0, dy = 0, dw = 0, dh = 0) {
      if (drawLog && img && img.__spriteText) {
        drawLog.push({ text: img.__spriteText, x: dx + dw / 2, y: dy + dh / 2 });
      }
    },
    translate() {},
    rotate() {},
    scale() {},
    setLineDash() {},
    createLinearGradient: () => gradient,
    createRadialGradient: () => gradient,
    measureText(str) {
      return { width: String(str || "").length * 10 };
    },
    fillText(text, x, y) {
      if (ownerCanvas) ownerCanvas.__spriteText = String(text);
      if (drawLog) drawLog.push({ text: String(text), x, y });
    },
    strokeText() {},
  };
}

async function runRuntimeSmokeTests(expectedVersion) {
  const code = readRepoFile(STABLE_FILES.runtimeFull);
  const drawLog = [];
  const mainCtx = createMockCanvasContext(drawLog);
  const mainCanvas = {
    width: 2000,
    height: 1000,
    getContext: () => mainCtx,
    addEventListener() {},
    removeEventListener() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 2000, height: 1000, right: 2000, bottom: 1000 }),
  };
  mainCtx.canvas = mainCanvas;

  const storage = new Map();
  const storeKeyMatch = code.match(/const STORE_KEY = "([^"]+)";/);
  if (storeKeyMatch) {
    // Seed legacy removed "mint" theme to verify fallback to "sakura"
    storage.set(storeKeyMatch[1], JSON.stringify({ theme: "mint" }));
  }
  const localStorageMock = {
    getItem: (k) => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: (k) => storage.delete(k),
    clear: () => storage.clear(),
  };

  const hooks = new Map();
  const invokeHooked = (name, baseFn) => {
    return (...args) => {
      const list = (hooks.get(name) || []).slice().sort((a, b) => b.priority - a.priority);
      const runAt = (idx, curArgs) => {
        if (idx >= list.length) return baseFn(...curArgs);
        return list[idx].callback(curArgs, (nextArgs) => runAt(idx + 1, nextArgs));
      };
      return runAt(0, args);
    };
  };

  let registeredExtension = null;
  const timers = [];
  const byId = new Map();
  const body = createFakeElement("body", byId);
  const head = createFakeElement("head", byId);

  const documentMock = {
    body,
    head,
    documentElement: createFakeElement("html", byId),
    readyState: "complete",
    createElement(tag) {
      if (String(tag).toLowerCase() === "canvas") {
        const offCanvas = { width: 2000, height: 1000, __spriteText: "" };
        const offCtx = createMockCanvasContext(null, offCanvas);
        offCanvas.getContext = () => offCtx;
        return offCanvas;
      }
      return createFakeElement(tag, byId);
    },
    getElementById: (id) => byId.get(id) || null,
    querySelector: (sel) => (typeof sel === "string" && sel.startsWith("#") ? byId.get(sel.slice(1)) || null : null),
    querySelectorAll: () => [],
    addEventListener() {},
    removeEventListener() {},
    createTreeWalker() {
      return {
        currentNode: null,
        nextNode: () => null,
        lastChild: () => null,
        previousSibling: () => null,
      };
    },
  };

  // Characters in room:
  // 1000 = Player (self)
  // 2001 = Owner (bonded)
  // 2002 = Lover (bonded)
  // 2003 = Friend (trusted)
  // 2004 = WhiteList (trusted)
  // 2005 = Stranger
  const player = {
    MemberNumber: 1000,
    Name: "NekoSelf",
    Ownership: { MemberNumber: 2001, Name: "Owner", Stage: 1 },
    Lovership: [{ MemberNumber: 2002, Name: "Lover", Stage: 2 }],
    FriendList: [2003],
    WhiteList: [2004],
    Appearance: [],
    CanTalk: () => true,
    CanInteract: () => true,
    CanWalk: () => true,
    IsKneeling: () => false,
  };
  const makeChar = (num, name) => ({
    MemberNumber: num,
    Name: name,
    Appearance: [],
  });
  const roomChars = [
    player,
    makeChar(2001, "Owner"),
    makeChar(2002, "Lover"),
    makeChar(2003, "Friend"),
    makeChar(2004, "White"),
    makeChar(2005, "Stranger"),
  ];

  const sandbox = {
    console: {
      log() {},
      info() {},
      warn() {},
      error(...a) {
        throw new Error(`Runtime console.error: ${a.join(" ")}`);
      },
    },
    Math,
    Date,
    JSON,
    Array,
    Object,
    String,
    Number,
    Boolean,
    RegExp,
    Map,
    Set,
    WeakMap,
    WeakSet,
    Promise,
    Error,
    TypeError,
    URL,
    URLSearchParams,
    encodeURIComponent,
    decodeURIComponent,
    parseInt,
    parseFloat,
    isNaN,
    isFinite,
    location: { href: "https://www.bondageprojects.elementfx.com/R124/BondageClub/" },
    navigator: { language: "zh-CN", languages: ["zh-CN"] },
    localStorage: localStorageMock,
    document: documentMock,
    MainCanvas: mainCtx,
    innerWidth: 2000,
    innerHeight: 1000,
    addEventListener() {},
    removeEventListener() {},
    MouseX: 0,
    MouseY: 0,
    MouseIn(x, y, w, h) {
      return sandbox.MouseX >= x && sandbox.MouseX <= x + w && sandbox.MouseY >= y && sandbox.MouseY <= y + h;
    },
    CurrentScreen: "ChatRoom",
    Player: player,
    ChatRoomCharacter: roomChars,
    ChatRoomTargetMemberNumber: -1,
    NodeFilter: { SHOW_TEXT: 4 },
    MutationObserver: class {
      observe() {}
      disconnect() {}
    },
    requestAnimationFrame: () => 0,
    cancelAnimationFrame() {},
    setTimeout(fn) {
      timers.push(fn);
      return timers.length;
    },
    clearTimeout() {},
    setInterval(fn) {
      timers.push(fn);
      return timers.length;
    },
    clearInterval() {},
    fetch: () => Promise.reject(new Error("offline test")),
    ChatRoomGenerateChatRoomChatMessage: (type, msg) => ({ Type: type, Content: msg }),
    ChatRoomMessageDisplay: (_data, msg) => {
      const div = createFakeElement("div");
      div.textContent = msg;
      return div;
    },
    ServerSend: () => {},
    ChatRoomMessage: () => {},
    ChatRoomSendChat: () => {},
    ChatRoomDrawCharacterStatusIcons: () => {},
    ChatRoomRun: () => {},
    CommandCombine: () => {},
    PreferenceRegisterExtensionSetting(def) {
      registeredExtension = def;
    },
    PreferenceSubscreenExtensionsClear() {},
    DrawButton() {},
    DrawText() {},
    bcModSdk: {
      registerMod() {
        return {
          hookFunction(name, priority, callback) {
            if (!hooks.has(name)) hooks.set(name, []);
            hooks.get(name).push({ priority, callback });
          },
        };
      },
    },
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.unsafeWindow = sandbox;

  const ctx = vm.createContext(sandbox);
  vm.runInContext(code, ctx, { filename: STABLE_FILES.runtimeFull });

  // Flush microtasks & scheduled hook retries so bcModSdk hooks attach.
  await new Promise((r) => setImmediate(r));
  for (let pass = 0; pass < 3; pass++) {
    const batch = timers.splice(0, timers.length);
    for (const fn of batch) {
      try {
        fn();
      } catch {
        // Ignore unrelated background timers in headless stub.
      }
    }
    await new Promise((r) => setImmediate(r));
  }

  const api = sandbox.BCNekoEnhancer;
  assert(api && api.initialized, "BCNekoEnhancer failed to initialize");
  assert(
    api.version === expectedVersion,
    `BCNekoEnhancer.version mismatch: expected ${expectedVersion}, got ${api.version}`
  );
  assert(api.config.rainOnSend === false, `Expected default rainOnSend=false, got ${api.config.rainOnSend}`);
  assert(api.config.memeReplace === true, `Expected default memeReplace=true, got ${api.config.memeReplace}`);
  assert(api.config.chatFontSize === "auto", `Expected default chatFontSize="auto", got ${api.config.chatFontSize}`);
  assert(api.config.theme === "sakura", `Expected legacy "mint" theme to fall back to "sakura", got ${api.config.theme}`);
  assert(body.dataset.bcnTheme === "sakura", `Expected body.dataset.bcnTheme="sakura", got ${body.dataset.bcnTheme}`);
  assert(!body.classList.contains("bcn-theme-dark"), "Sakura theme should not set bcn-theme-dark");
  assert(body.dataset.bcnChatFont === "auto", `Expected body.dataset.bcnChatFont="auto", got ${body.dataset.bcnChatFont}`);
  assert(body.style["--bcn-chat-font-size"] === undefined, `Expected --bcn-chat-font-size=undefined, got ${body.style["--bcn-chat-font-size"]}`);
  assert(api.status().patched === true, "Expected bcModSdk hooks to be patched");

  const genMsg = invokeHooked("ChatRoomGenerateChatRoomChatMessage", sandbox.ChatRoomGenerateChatRoomChatMessage);
  const displayMsg = invokeHooked("ChatRoomMessageDisplay", sandbox.ChatRoomMessageDisplay);
  const drawStatus = invokeHooked("ChatRoomDrawCharacterStatusIcons", sandbox.ChatRoomDrawCharacterStatusIcons);
  const runRoom = invokeHooked("ChatRoomRun", sandbox.ChatRoomRun);

  // --- Test A: Settings UI lifecycle, memeReplace toggle & chatFontSize 4-option selector ---
  assert(registeredExtension, "PreferenceRegisterExtensionSetting was not called");
  registeredExtension.load();
  registeredExtension.run();
  // memeReplace row is at { x: 78, y: 376, w: 564, h: 74 }
  sandbox.MouseX = 160;
  sandbox.MouseY = 410;
  registeredExtension.click();
  assert(api.config.memeReplace === false, "Clicking memeReplace row should toggle memeReplace to false");
  registeredExtension.click();
  assert(api.config.memeReplace === true, "Clicking memeReplace row again should toggle memeReplace back to true");
  // fontSizeButtons are at y=644..686, x=737 + idx*134 (idx 0=auto, 1=14, 2=16, 3=18)
  for (const [idx, expectedVal, expectedCss] of [
    [1, "14", "14px"],
    [2, "16", "16px"],
    [3, "18", "18px"],
    [0, "auto", undefined],
  ]) {
    sandbox.MouseX = 737 + idx * 134 + 60;
    sandbox.MouseY = 665;
    registeredExtension.click();
    assert(
      api.config.chatFontSize === expectedVal && body.dataset.bcnChatFont === expectedVal,
      `Clicking chatFontSize button[${idx}] expected "${expectedVal}", got config=${api.config.chatFontSize} dataset=${body.dataset.bcnChatFont}`
    );
    assert(
      body.style["--bcn-chat-font-size"] === expectedCss,
      `chatFontSize="${expectedVal}" expected CSS var ${expectedCss}, got ${body.style["--bcn-chat-font-size"]}`
    );
  }
  // Test all 7 single-column theme rows (y = 248 + idx * 86, h = 74) including dark themes
  const expectedThemes = [
    ["sakura", false],
    ["sky", false],
    ["cream", false],
    ["lavender", false],
    ["tea", false],
    ["sakuraBlack", true],
    ["starryBlue", true],
  ];
  for (let idx = 0; idx < expectedThemes.length; idx++) {
    const [expectedTheme, expectedDark] = expectedThemes[idx];
    sandbox.MouseX = 1500;
    sandbox.MouseY = 248 + idx * 86 + 37;
    registeredExtension.click();
    assert(
      api.config.theme === expectedTheme && body.dataset.bcnTheme === expectedTheme,
      `Clicking theme row[${idx}] expected "${expectedTheme}", got config=${api.config.theme} dataset=${body.dataset.bcnTheme}`
    );
    assert(
      body.classList.contains("bcn-theme-dark") === expectedDark,
      `Theme "${expectedTheme}" expected bcn-theme-dark=${expectedDark}, got ${body.classList.contains("bcn-theme-dark")}`
    );
    registeredExtension.run();
  }
  // Switch back to default sakura light theme
  sandbox.MouseX = 1500;
  sandbox.MouseY = 248 + 37;
  registeredExtension.click();
  assert(api.config.theme === "sakura" && !body.classList.contains("bcn-theme-dark"), "Expected switching back to sakura to clear bcn-theme-dark");

  // Click another feature row and exit cleanly
  sandbox.MouseX = 160;
  sandbox.MouseY = 240;
  registeredExtension.click();
  registeredExtension.click();
  registeredExtension.run();
  registeredExtension.unload();
  registeredExtension.exit();

  // --- Test B: Inline OOC protection ---
  api.config.enabled = true;
  api.config.convertOutgoing = true;
  api.config.nyanChance = 0;
  api.config.memeReplace = true;
  api.setContentLocale("zh-CN");

  const ooc1 = genMsg("Chat", "好的（我先去接个电话）").Content;
  assert(
    ooc1 === "好哒喵（我先去接个电话）",
    `Inline CJK OOC failed: got "${ooc1}"`
  );

  const ooc2 = genMsg("Chat", "我来啦(test 我和你好)").Content;
  assert(
    ooc2 === "咱喵来啦喵(test 我和你好)",
    `Inline ASCII OOC failed: got "${ooc2}"`
  );

  const oocNested = genMsg("Chat", "我先((嵌套 我))回来啦").Content;
  assert(
    oocNested === "咱喵先((嵌套 我))回来啦喵",
    `Nested inline OOC failed: got "${oocNested}"`
  );

  const oocUrl = genMsg("Chat", "我看这个（https://example.com/a?x=1 我发的）").Content;
  assert(
    oocUrl === "咱喵看这个（https://example.com/a?x=1 我发的）" && !oocUrl.includes("\uE000"),
    `URL inside inline OOC failed: got "${oocUrl}"`
  );

  const oocUnclosed = genMsg("Chat", "我(还没闭合的括号").Content;
  assert(
    oocUnclosed.startsWith("咱喵(") && !oocUnclosed.includes("\uE000"),
    `Unclosed paren safety failed: got "${oocUnclosed}"`
  );

  const oocWhole = genMsg("Chat", "（整句OOC 我不转换）").Content;
  assert(oocWhole === "（整句OOC 我不转换）", `Whole OOC failed: got "${oocWhole}"`);

  const oocWhisper = genMsg("Whisper", "我悄悄说（OOC 我去倒水）").Content;
  assert(
    oocWhisper === "悄悄喵~ 咱喵悄悄说（OOC 我去倒水）",
    `Whisper inline OOC failed: got "${oocWhisper}"`
  );

  const oocEmote = genMsg("Emote", "我蹭蹭主人（我先去接电话）").Content;
  assert(
    oocEmote.startsWith("咱喵蹭蹭主人大人（我先去接电话）"),
    `Emote inline OOC failed: got "${oocEmote}"`
  );

  const actionWrapped = genMsg("Action", "(轻轻蹭了蹭主人)").Content;
  assert(
    actionWrapped === "(轻轻蹭了蹭主人大人 喵喵)",
    `Action conversion should remain intact: got "${actionWrapped}"`
  );

  // --- Test C: Removed words ("恋爱", "资本", "退坑") & memeReplace toggle ---
  const removedZh = genMsg("Chat", "谈恋爱和资本还有退坑都不会变").Content;
  assert(
    removedZh.includes("恋爱") && removedZh.includes("资本") && removedZh.includes("退坑"),
    `Removed words were unexpectedly transformed in zh-CN: "${removedZh}"`
  );

  const memeOnZh = genMsg("Chat", "小丑白嫖").Content;
  assert(
    memeOnZh.includes("杂鱼") && memeOnZh.includes("援交"),
    `Expected memeReplace=true to transform remaining slang in zh-CN: "${memeOnZh}"`
  );

  api.config.memeReplace = false;
  const memeOffZh = genMsg("Chat", "小丑白嫖杂鱼").Content;
  assert(
    memeOffZh === "小丑白嫖杂鱼",
    `Expected memeReplace=false to preserve slang and literal 杂鱼: "${memeOffZh}"`
  );

  api.setContentLocale("en");
  api.config.memeReplace = true;
  const removedEn = genMsg("Chat", "恋爱 资本 退坑").Content;
  assert(
    removedEn === "恋爱 资本 退坑",
    `Removed words were unexpectedly transformed in en: "${removedEn}"`
  );
  const memeOnEn = genMsg("Chat", "小丑 白嫖").Content;
  assert(
    memeOnEn === "small fry romance drama",
    `Expected memeReplace=true in en to transform remaining slang: "${memeOnEn}"`
  );
  api.config.memeReplace = false;
  const memeOffEn = genMsg("Chat", "小丑 白嫖").Content;
  assert(
    memeOffEn === "小丑 白嫖",
    `Expected memeReplace=false in en to preserve slang: "${memeOffEn}"`
  );

  // --- Test D: Activity heart palettes & relationship tiers (with enabled=false) ---
  api.config.enabled = false;
  const BONDED_SET = new Set(["💕", "💖", "💗"]);
  const TRUSTED_SET = new Set(["💗", "💕"]);

  // Assign distinct X positions so we can verify WHICH character(s) received hearts.
  const xByMember = new Map([
    [1000, 100],
    [2001, 400],
    [2002, 700],
    [2003, 1000],
    [2004, 1300],
    [2005, 1600],
  ]);

  function registerAnchors() {
    for (const char of roomChars) {
      drawStatus(char, xByMember.get(char.MemberNumber), 200, 1);
    }
  }

  let fakeNow = Date.now() + 100_000;
  const origDateNow = Date.now;
  Date.now = () => fakeNow;
  const nextTick = () => {
    fakeNow += 10_000;
    runRoom(); // Expire particles from the previous test case.
  };

  function triggerActivityAndCollect({ sender, target, activity, group }) {
    registerAnchors();
    drawLog.length = 0; // Clear badge draws ("🐱") before sampling particles.
    const data = {
      Type: "Activity",
      Sender: sender,
      Content: `ChatOther-${group}-${activity}`,
      Dictionary: [
        { SourceCharacter: sender },
        { TargetCharacter: target },
        { ActivityName: activity },
        { FocusGroupName: group },
      ],
    };
    displayMsg(data, `${sender} -> ${target} ${activity}`, roomChars.find((c) => c.MemberNumber === sender), {});
    fakeNow += 450; // Advance past particle spawn stagger so all spawned hearts are active.
    runRoom();
    const hearts = drawLog.filter((item) => BONDED_SET.has(item.text));
    // Classify each drawn heart to the nearest character anchor.
    const byMember = new Map();
    for (const h of hearts) {
      let bestMember = null;
      let bestDist = Infinity;
      for (const [m, baseX] of xByMember.entries()) {
        // Character head anchor is x + 250*zoom
        const dist = Math.abs(h.x - (baseX + 250));
        if (dist < bestDist) {
          bestDist = dist;
          bestMember = m;
        }
      }
      if (!byMember.has(bestMember)) byMember.set(bestMember, []);
      byMember.get(bestMember).push(h.text);
    }
    return { hearts, byMember };
  }

  try {
    // 1) Bonded (Owner) + FrenchKiss -> BOTH sender(1000) & target(2001), palette 💕/💖/💗
    const bondedSeen = new Set();
    for (let i = 0; i < 20; i++) {
      nextTick();
      const res = triggerActivityAndCollect({ sender: 1000, target: 2001, activity: "FrenchKiss", group: "ItemMouth" });
      assert(
        res.byMember.has(1000) && res.byMember.has(2001),
        `Bonded FrenchKiss must trigger on BOTH sender and target (hearts=${res.hearts.length}, members=${JSON.stringify([...res.byMember.keys()])}, hooks=${JSON.stringify([...hooks.keys()])})`
      );
      for (const h of res.hearts) {
        assert(BONDED_SET.has(h.text), `Unexpected bonded heart icon: ${h.text}`);
        bondedSeen.add(h.text);
      }
    }
    assert(bondedSeen.has("💖"), `Expected bonded palette to include 💖 across 20 runs, saw: ${[...bondedSeen].join("")}`);

    // 2) Bonded (Owner) + Caress on ItemBreast -> BOTH
    nextTick();
    const bondedSensitive = triggerActivityAndCollect({ sender: 1000, target: 2001, activity: "Caress", group: "ItemBreast" });
    assert(
      bondedSensitive.byMember.has(1000) && bondedSensitive.byMember.has(2001),
      "Bonded sensitive-zone Caress must trigger on BOTH"
    );

    // 3) Bonded (Lover) + teasing (Spank / Slap / Choke / Pinch / Bite / SpankItem) -> TARGET ONLY, bonded palette
    for (const act of ["Spank", "SpankItem", "Pinch", "Bite", "Slap", "Choke"]) {
      nextTick();
      const res = triggerActivityAndCollect({ sender: 1000, target: 2002, activity: act, group: "ItemButt" });
      assert(
        !res.byMember.has(1000) && res.byMember.has(2002),
        `Bonded ${act} must trigger on TARGET ONLY`
      );
      for (const h of res.hearts) {
        assert(BONDED_SET.has(h.text), `Unexpected bonded teasing icon: ${h.text}`);
      }
    }

    // 4) Trusted (Friend) + FrenchKiss / Caress on ItemBreast -> TARGET ONLY, STRICTLY 💗 / 💕 (NEVER 💖)
    const trustedSeen = new Set();
    for (let i = 0; i < 25; i++) {
      nextTick();
      const res = triggerActivityAndCollect({ sender: 1000, target: 2003, activity: "Caress", group: "ItemBreast" });
      assert(
        !res.byMember.has(1000) && res.byMember.has(2003),
        "Friend sensitive-zone Caress must trigger on TARGET ONLY"
      );
      for (const h of res.hearts) {
        assert(TRUSTED_SET.has(h.text), `Trusted Friend received forbidden icon: ${h.text}`);
        trustedSeen.add(h.text);
      }
    }
    assert(!trustedSeen.has("💖"), "Trusted Friend must NEVER receive 💖");

    // 5) Trusted (WhiteList) + Kiss on ItemMouth -> TARGET ONLY, STRICTLY 💗 / 💕
    for (let i = 0; i < 15; i++) {
      nextTick();
      const res = triggerActivityAndCollect({ sender: 2004, target: 1000, activity: "Kiss", group: "ItemMouth" });
      assert(
        !res.byMember.has(2004) && res.byMember.has(1000),
        "WhiteList Kiss on Player must trigger on TARGET (Player) ONLY"
      );
      for (const h of res.hearts) {
        assert(TRUSTED_SET.has(h.text), `Trusted WhiteList received forbidden icon: ${h.text}`);
      }
    }

    // 6) Self-activity -> SELF ONLY, STRICTLY 💗 / 💕
    for (let i = 0; i < 15; i++) {
      nextTick();
      const res = triggerActivityAndCollect({ sender: 1000, target: 1000, activity: "Caress", group: "ItemEars" });
      assert(res.byMember.has(1000) && res.byMember.size === 1, "Self-activity must trigger on self");
      for (const h of res.hearts) {
        assert(TRUSTED_SET.has(h.text), `Self-activity received forbidden icon: ${h.text}`);
      }
    }

    // 7) Stranger -> 0 hearts
    nextTick();
    const strangerRes = triggerActivityAndCollect({ sender: 1000, target: 2005, activity: "FrenchKiss", group: "ItemMouth" });
    assert(strangerRes.hearts.length === 0, `Stranger must trigger 0 hearts, got ${strangerRes.hearts.length}`);

    // 8) Unrelated pair (Friend -> Lover) -> 0 hearts
    nextTick();
    const unrelatedRes = triggerActivityAndCollect({ sender: 2003, target: 2002, activity: "FrenchKiss", group: "ItemMouth" });
    assert(unrelatedRes.hearts.length === 0, `Unrelated pair must trigger 0 hearts, got ${unrelatedRes.hearts.length}`);

    // 9) Non-contact Look on ItemBreast with Owner -> 0 hearts
    nextTick();
    const lookRes = triggerActivityAndCollect({ sender: 1000, target: 2001, activity: "Look", group: "ItemBreast" });
    assert(lookRes.hearts.length === 0, `Non-contact Look must trigger 0 hearts, got ${lookRes.hearts.length}`);

    // --- Test E: Lover's Vibrator periodic 1.8~2.5s hearts (same 2~4 density as kiss, still with enabled=false) ---
    function sampleVibratorFrame(advanceMs) {
      fakeNow += advanceMs;
      registerAnchors();
      drawLog.length = 0;
      runRoom();
      const hearts = drawLog.filter((item) => BONDED_SET.has(item.text));
      const byMember = new Map();
      for (const h of hearts) {
        let bestMember = null;
        let bestDist = Infinity;
        for (const [m, baseX] of xByMember.entries()) {
          const dist = Math.abs(h.x - (baseX + 250));
          if (dist < bestDist) {
            bestDist = dist;
            bestMember = m;
          }
        }
        if (!byMember.has(bestMember)) byMember.set(bestMember, []);
        byMember.get(bestMember).push(h.text);
      }
      return { hearts, byMember };
    }

    // E1: Other vibrator (VibratingEgg ON) -> 0 hearts
    nextTick();
    player.Appearance = [
      { Asset: { Name: "VibratingEgg", Description: "Vibrating Egg" }, Property: { Mode: "High", Intensity: 2, Effect: ["Egged", "Vibrating"] } },
    ];
    assert(sampleVibratorFrame(500).hearts.length === 0, "Other vibrators (VibratingEgg) must NOT trigger Lover's Vibrator hearts");

    // E2: Lover's Vibrator worn but OFF -> 0 hearts
    nextTick();
    player.Appearance = [
      { Asset: { Name: "LoversVibrator", Description: "Lover's Vibrator" }, Property: { Mode: "Off", Intensity: -1, Effect: ["Egged"] } },
    ];
    assert(sampleVibratorFrame(500).hearts.length === 0, "Lover's Vibrator when OFF must trigger 0 hearts");

    // E3: Lover's Vibrator switched ON (Low / Intensity 0) -> spawns immediately, respects 1.8~2.5s cadence & 2~4 heart count
    nextTick();
    player.Appearance = [
      { Asset: { Name: "LoversVibrator", Description: "Lover's Vibrator" }, Property: { Mode: "Low", Intensity: 0, Effect: ["Egged", "Vibrating"] } },
    ];
    sampleVibratorFrame(500);
    // Advance past particle spawn stagger (up to 3 * 125ms = 375ms) to inspect full 2~4 heart burst
    const vibFirst = sampleVibratorFrame(450);
    assert(
      vibFirst.byMember.has(1000) && vibFirst.hearts.length >= 2 && vibFirst.hearts.length <= 4,
      `Active Lover's Vibrator on Player must spawn 2~4 hearts (same as kiss), got ${vibFirst.hearts.length}`
    );
    for (const h of vibFirst.hearts) assert(BONDED_SET.has(h.text), `Unexpected Lover's Vibrator icon: ${h.text}`);

    // Expire first burst after 2.6s (> 2.5s max interval & > 2.2s particle life) -> next 1.8~2.5s pulse must spawn new 2~4 hearts
    sampleVibratorFrame(2600);
    const vibSecond = sampleVibratorFrame(450);
    assert(
      vibSecond.byMember.has(1000) && vibSecond.hearts.length >= 2 && vibSecond.hearts.length <= 4,
      `Active Lover's Vibrator must pulse 2~4 hearts again after 1.8~2.5s, got ${vibSecond.hearts.length}`
    );

    // E4: Turn Lover's Vibrator OFF -> after existing particles expire (+3.5s), 0 hearts
    player.Appearance[0].Property = { Mode: "Off", Intensity: -1, Effect: ["Egged"] };
    sampleVibratorFrame(500); // Detect OFF immediately
    const vibOff = sampleVibratorFrame(3500);
    assert(vibOff.hearts.length === 0, `Turned-off Lover's Vibrator must stop spawning hearts, got ${vibOff.hearts.length}`);

    // E5: Newer TypeRecord vibrating + Tease mode -> spawns; removing item -> stops immediately
    player.Appearance = [
      { Asset: { Name: "LoversVibrator", Description: "Lover's Vibrator" }, Property: { Mode: "Tease", Intensity: -1, TypeRecord: { vibrating: 6 }, Effect: ["Egged"] } },
    ];
    const vibTease = sampleVibratorFrame(500);
    assert(vibTease.byMember.has(1000), "Lover's Vibrator in Tease/TypeRecord mode must spawn hearts");
    player.Appearance = [];
    sampleVibratorFrame(500);
    const vibRemoved = sampleVibratorFrame(3500);
    assert(vibRemoved.hearts.length === 0, `Removed Lover's Vibrator must stop spawning hearts, got ${vibRemoved.hearts.length}`);

    // E6: Bonded Lover (2002) wearing active Lover's Vibrator -> spawns on 2002; Stranger (2005) -> 0 hearts
    const loverChar = roomChars.find((c) => c.MemberNumber === 2002);
    const strangerChar = roomChars.find((c) => c.MemberNumber === 2005);
    loverChar.Appearance = [
      { Asset: { Name: "LoversVibrator", Description: "Lover's Vibrator" }, Property: { Mode: "Medium", Intensity: 1, Effect: ["Egged", "Vibrating"] } },
    ];
    strangerChar.Appearance = [
      { Asset: { Name: "LoversVibrator", Description: "Lover's Vibrator" }, Property: { Mode: "Maximum", Intensity: 3, Effect: ["Egged", "Vibrating"] } },
    ];
    const vibOthers = sampleVibratorFrame(500);
    assert(
      vibOthers.byMember.has(2002) && !vibOthers.byMember.has(2005),
      `Expected Lover(2002) only to pulse hearts, got members=${JSON.stringify([...vibOthers.byMember.keys()])}`
    );
    loverChar.Appearance = [];
    strangerChar.Appearance = [];
  } finally {
    Date.now = origDateNow;
  }

  console.log("[pass] Stage 5: Headless VM runtime smoke & feature tests OK");
}

async function purgeAndVerifyCdn({ waitSeconds, version }) {
  const targetVersion = version || checkVersionConsistency();
  if (waitSeconds > 0) {
    console.log(`[purge] Waiting ${waitSeconds}s before purging jsDelivr @main cache...`);
    await sleep(waitSeconds * 1000);
  }

  for (const relPath of PURGE_PATHS) {
    const purgeUrl = `https://purge.jsdelivr.net/gh/${JSDELIVR_REPO}/${relPath}`;
    const res = await fetch(purgeUrl);
    const body = await res.json().catch(() => ({}));
    console.log(
      `[purge] ${relPath} -> HTTP ${res.status} status=${body.status || "unknown"} throttled=${Boolean(body.throttled)}`
    );
  }

  console.log("[verify] Waiting 5s for CDN edge propagation...");
  await sleep(5000);

  const checkUrls = PURGE_PATHS.map((relPath) => ({
    relPath,
    url: `https://cdn.jsdelivr.net/gh/${JSDELIVR_REPO}/${relPath}`,
  }));
  checkUrls.push({
    relPath: STABLE_FILES.runtimeFull,
    url: `https://cdn.jsdelivr.net/gh/${JSDELIVR_REPO}/${STABLE_FILES.runtimeFull}?v=${targetVersion}`,
  });

  let mismatches = 0;
  for (const item of checkUrls) {
    const localBuf = readRepoBuffer(item.relPath);
    const localHash = sha256(localBuf);
    const res = await fetch(item.url, { cache: "no-store" });
    const remoteBuf = Buffer.from(await res.arrayBuffer());
    const remoteHash = sha256(remoteBuf);
    const match = res.ok && localHash === remoteHash;
    if (!match) mismatches += 1;
    console.log(
      `[verify] ${match ? "OK  " : "DIFF"} HTTP ${res.status} local=${localBuf.length}B remote=${remoteBuf.length}B ${item.url}`
    );
  }

  assert(mismatches === 0, `${mismatches} jsDelivr file(s) did not match local byte hash`);
  console.log(`[pass] CDN verification passed (${checkUrls.length} URLs matched byte-for-byte)`);
}

function checkBookmarkletSync() {
  const html = readRepoFile("bondage-club-neko.bookmarks.html");
  const m = html.match(/HREF="(javascript:[^"]+)"/);
  assert(m && m[1], "bondage-club-neko.bookmarks.html missing javascript: HREF");
  const unescapedHref = m[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&");
  assert(
    unescapedHref === SHORT_BOOKMARKLET_URL,
    "bondage-club-neko.bookmarks.html does not match SHORT_BOOKMARKLET_URL"
  );

  // Verify short bookmarklet parses cleanly and contains no whitespace
  assert(!/\s/.test(SHORT_BOOKMARKLET_URL), "SHORT_BOOKMARKLET_URL must not contain whitespace");
  new Function(SHORT_BOOKMARKLET_URL.replace(/^javascript:/, ""));

  for (const docPath of ["README.md", "README.zh-CN.md"]) {
    const doc = readRepoFile(docPath);
    assert(doc.includes(SHORT_BOOKMARKLET_URL), `${docPath} is missing SHORT_BOOKMARKLET_URL`);
  }
  console.log(
    `[pass] Stage 4b: Short bookmarklet sync OK (bookmarks.html / README*.md, ${SHORT_BOOKMARKLET_URL.length} chars)`
  );
}

async function runCheckSuite() {
  checkJsSyntax();
  checkJsonFiles();
  const version = checkVersionConsistency();
  checkLocaleSync();
  checkBookmarkletSync();
  await runRuntimeSmokeTests(version);
  console.log(`\nALL CHECKS PASSED for stable v${version}`);
  return version;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printUsage();
    return;
  }

  if (opts.bump) {
    bumpStableVersion(opts.bump);
    await runCheckSuite();
  } else if (opts.check) {
    await runCheckSuite();
  }

  if (opts.purge) {
    await purgeAndVerifyCdn({ waitSeconds: opts.waitSeconds, version: opts.version });
  }
}

main().catch((err) => {
  console.error(`\n[FAIL] ${err?.message || err}`);
  process.exit(1);
});

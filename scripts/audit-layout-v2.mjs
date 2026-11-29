#!/usr/bin/env node
"use strict";

/**
 * Upgraded v2 audit-layout utility supporting:
 *   --theme light|dark|both  (defaults to light; dual-theme sweep sums defects)
 *   --out <report.json>
 *   cardHeightMismatches     (checks all [data-equal-row] containers on desktop 1440x900; max diff <= 6px)
 *   slopTells                (checks monospace leakage outside <code>/<pre>, text < 12px)
 *   Cross-platform browser auto-detection (Linux Chromium inside hermes-agent OR Windows Chrome/Edge)
 */

import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const CANDIDATE_BROWSERS = [
  "/opt/hermes/tools/chromium-1248/chrome-linux64/chrome",
  process.env.CHROME_PATH || "",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function resolveBrowserBin() {
  for (const p of CANDIDATE_BROWSERS) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error(`No Chromium/Chrome/Edge binary found in: ${CANDIDATE_BROWSERS.join(", ")}`);
}

function parseArgs(argv) {
  const args = argv.slice(2);
  let url = null;
  let outPath = null;
  let theme = "light";
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--out") {
      outPath = args[++i];
    } else if (a === "--theme") {
      theme = (args[++i] || "light").toLowerCase();
      if (!["light", "dark", "both"].includes(theme)) {
        throw new Error(`Invalid --theme '${theme}', expected light|dark|both`);
      }
    } else if (!a.startsWith("-") && !url) {
      url = a;
    } else {
      throw new Error(`Unexpected arg: ${a}`);
    }
  }
  if (!url) throw new Error("Usage: audit-layout-v2 <url> [--theme light|dark|both] [--out <report.json>]");
  return { url, outPath, theme };
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }
  on(method, cb) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(cb);
  }
  connect(timeoutMs = 12000) {
    return new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error("WebSocket connect timeout")), timeoutMs);
      this.ws.addEventListener("open", () => { clearTimeout(t); resolve(); });
      this.ws.addEventListener("error", (ev) => { clearTimeout(t); reject(new Error(ev.message || "WS error")); });
      this.ws.addEventListener("message", (ev) => {
        let msg;
        try { msg = JSON.parse(typeof ev.data === "string" ? ev.data : ev.data.toString()); } catch { return; }
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve: res, reject: rej, timer } = this.pending.get(msg.id);
          clearTimeout(timer);
          this.pending.delete(msg.id);
          if (msg.error) rej(new Error(msg.error.message || JSON.stringify(msg.error)));
          else res(msg.result || {});
          return;
        }
        if (msg.method && this.listeners.has(msg.method)) {
          for (const cb of this.listeners.get(msg.method)) cb(msg.params || {});
        }
      });
    });
  }
  send(method, params = {}, timeoutMs = 15000) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => { this.pending.delete(id); reject(new Error(`CDP timeout: ${method}`)); }, timeoutMs);
      this.pending.set(id, { resolve, reject, timer });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  waitForEvent(method, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`Timeout waiting for ${method}`)), timeoutMs);
      const handler = (p) => { clearTimeout(timer); resolve(p); };
      this.on(method, handler);
    });
  }
  close() {
    try { this.ws.close(); } catch {}
  }
}

async function launchBrowser(bin, userDataDir) {
  const port = 9222 + Math.floor(Math.random() * 400);
  const proc = spawn(bin, [
    "--headless=new",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    "--no-sandbox",
    "--disable-gpu",
    "--disable-dev-shm-usage",
  ], { stdio: "ignore" });

  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/list`);
      const targets = await r.json();
      const page = targets.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
      if (page) return { proc, wsUrl: page.webSocketDebuggerUrl };
    } catch {}
    await sleep(250);
  }
  proc.kill("SIGKILL");
  throw new Error("Timed out launching headless browser");
}

function buildAuditExpr(isDesktop) {
  return `(() => {
    const cw = document.documentElement.clientWidth;
    const sw = document.documentElement.scrollWidth;
    const horizontalOverflow = sw > cw + 1;

    const brokenImages = [...document.querySelectorAll('img')]
      .filter((im) => !im.complete || im.naturalWidth === 0)
      .map((im) => im.getAttribute('src') || 'img');

    const h1 = document.querySelector('h1');
    const h1Rect = h1 ? h1.getBoundingClientRect() : null;
    const heroFoldDesktop = !${isDesktop} ? true : Boolean(h1Rect && h1Rect.bottom <= 880);

    const emDashCount = ((document.body.innerText || '').match(/\\u2014/g) || []).length;

    const cardHeightMismatches = [];
    if (${isDesktop}) {
      for (const row of document.querySelectorAll('[data-equal-row]')) {
        const rowId = row.getAttribute('data-equal-row') || 'row';
        const items = [...row.children].filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 40 && r.height > 40;
        });
        if (items.length < 2) continue;
        // Group items by same top row (handles 3+1 or wrapped grids cleanly)
        const groups = [];
        for (const el of items) {
          const r = el.getBoundingClientRect();
          const g = groups.find((grp) => Math.abs(grp[0].top - r.top) < 12);
          if (g) g.push(r);
          else groups.push([r]);
        }
        groups.forEach((grp, idx) => {
          if (grp.length < 2) return;
          const heights = grp.map((r) => r.height);
          const bottoms = grp.map((r) => r.bottom);
          const diffH = Math.round(Math.max(...heights) - Math.min(...heights));
          const diffB = Math.round(Math.max(...bottoms) - Math.min(...bottoms));
          if (diffH > 6 || diffB > 6) {
            cardHeightMismatches.push({ rowId: rowId + '#' + idx, diffH, diffB });
          }
        });
      }
    }

    const slopTells = [];
    for (const el of document.querySelectorAll('nav *, h1, h2, h3, button, a, span, p')) {
      if (el.closest('code, pre, svg')) continue;
      const txt = (el.textContent || '').trim();
      if (!txt) continue;
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (/jetbrains|monospace/i.test(cs.fontFamily)) {
        slopTells.push({ type: 'mono-leak', tag: el.tagName, text: txt.slice(0, 40) });
      }
      const fs = parseFloat(cs.fontSize || '16');
      if (fs < 11.5) {
        slopTells.push({ type: 'tiny-text', fs, text: txt.slice(0, 40) });
      }
      if (slopTells.length >= 12) break;
    }

    return {
      viewport: ${isDesktop} ? 'desktop_1440x900' : 'mobile_390x844',
      horizontalOverflow,
      scrollWidth: sw,
      innerWidth: cw,
      brokenImages,
      heroFoldDesktop,
      emDashCount,
      cardHeightMismatches,
      slopTells,
    };
  })()`;
}

async function auditViewport(client, url, theme, width, height, mobile) {
  const consoleErrors = [];
  client.on("Log.entryAdded", (p) => {
    if (p.entry && p.entry.level === "error" && consoleErrors.length < 15) {
      consoleErrors.push(String(p.entry.text || "Console error").slice(0, 140));
    }
  });

  await client.send("Emulation.setDeviceMetricsOverride", {
    width, height, deviceScaleFactor: 1, mobile,
  });

  const loadP = client.waitForEvent("Page.loadEventFired", 15000);
  await client.send("Page.navigate", { url });
  await loadP;
  await sleep(900);

  await client.send("Runtime.evaluate", {
    expression: `
      try { localStorage.setItem('forge-theme', '${theme}'); } catch (e) {}
      document.documentElement.classList.toggle('dark', ${theme === "dark"});
      true;
    `,
    returnByValue: true,
  });
  await sleep(500);

  // Trigger scroll reveals cleanly
  for (const frac of [0.5, 1.0, 0]) {
    await client.send("Runtime.evaluate", {
      expression: `window.scrollTo({ top: Math.round(document.body.scrollHeight * ${frac}), left: 0, behavior: 'instant' }); true;`,
      returnByValue: true,
    });
    await sleep(350);
  }

  const res = await client.send("Runtime.evaluate", {
    expression: buildAuditExpr(!mobile),
    returnByValue: true,
  });
  const metrics = res.result && res.result.value;
  metrics.consoleErrors = consoleErrors;
  return metrics;
}

function countDefects(v) {
  return (
    (v.horizontalOverflow ? 1 : 0) +
    v.brokenImages.length +
    (v.heroFoldDesktop ? 0 : 1) +
    v.emDashCount +
    v.cardHeightMismatches.length +
    v.slopTells.length +
    v.consoleErrors.length
  );
}

async function main() {
  const opts = parseArgs(process.argv);
  const bin = resolveBrowserBin();
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "audit-v2-"));
  const themes = opts.theme === "both" ? ["light", "dark"] : [opts.theme];
  let proc = null;
  let client = null;

  try {
    const launched = await launchBrowser(bin, tmpDir);
    proc = launched.proc;
    client = new CDPClient(launched.wsUrl);
    await client.connect();
    await client.send("Page.enable");
    await client.send("Runtime.enable");
    await client.send("Log.enable");

    const results = {};
    let totalDefects = 0;
    for (const t of themes) {
      const desktop = await auditViewport(client, opts.url, t, 1440, 900, false);
      const mobile = await auditViewport(client, opts.url, t, 390, 844, true);
      const defects = countDefects(desktop) + countDefects(mobile);
      totalDefects += defects;
      results[t] = { defects, desktop, mobile };
    }

    const report = { ok: true, url: opts.url, pass: totalDefects === 0, defectCount: totalDefects, results };
    if (opts.outPath) {
      fs.mkdirSync(path.dirname(path.resolve(opts.outPath)), { recursive: true });
      fs.writeFileSync(path.resolve(opts.outPath), JSON.stringify(report, null, 2), "utf8");
    }
    console.log(JSON.stringify(report, null, 2));
    return totalDefects === 0 ? 0 : 1;
  } finally {
    if (client) client.close();
    if (proc) try { proc.kill("SIGKILL"); } catch {}
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
  }
}

main().then((c) => process.exit(c)).catch((e) => {
  console.error(JSON.stringify({ ok: false, error: e.message }));
  process.exit(2);
});

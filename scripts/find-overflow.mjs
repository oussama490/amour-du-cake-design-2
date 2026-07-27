/**
 * Isole les éléments qui dépassent la largeur du viewport.
 * Usage : node scripts/find-overflow.mjs <largeur> <route...>
 */

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const WIDTH = Number(process.argv[2] ?? 1024);
const ROUTES = process.argv.slice(3);
const PORT = 9334;

const CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const EXPR = `(() => {
  const limit = document.documentElement.clientWidth;
  const out = [];
  document.querySelectorAll("*").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return;
    if (r.right > limit + 1 || r.left < -1) {
      out.push({
        tag: el.tagName.toLowerCase(),
        cls: (el.getAttribute("class") || "").slice(0, 110),
        left: Math.round(r.left),
        right: Math.round(r.right),
        w: Math.round(r.width),
        depth: (() => { let d = 0, n = el; while ((n = n.parentElement)) d++; return d; })(),
        text: (el.textContent || "").replace(/\\s+/g, " ").trim().slice(0, 30),
      });
    }
  });
  out.sort((a, b) => b.depth - a.depth);
  return JSON.stringify({ limit, out: out.slice(0, 14) });
})()`;

const browserPath = CANDIDATES.find((p) => existsSync(p));
const browser = spawn(
  browserPath,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${join(tmpdir(), `adc-of-${Date.now()}`)}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);

let ws;
for (let i = 0; i < 60; i += 1) {
  try {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
    ws = list.find((t) => t.type === "page")?.webSocketDebuggerUrl;
    if (ws) break;
  } catch {}
  await sleep(250);
}

const socket = new WebSocket(ws);
await new Promise((r) => socket.addEventListener("open", r, { once: true }));

let id = 0;
const pending = new Map();
socket.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id !== undefined && pending.has(m.id)) {
    pending.get(m.id)(m.result);
    pending.delete(m.id);
  }
});
const send = (method, params = {}) =>
  new Promise((res) => {
    id += 1;
    pending.set(id, res);
    socket.send(JSON.stringify({ id, method, params }));
  });

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setEmulatedMedia", {
  features: [{ name: "prefers-reduced-motion", value: "reduce" }],
});
await send("Emulation.setDeviceMetricsOverride", {
  width: WIDTH,
  height: 900,
  deviceScaleFactor: 1,
  mobile: WIDTH < 768,
});

for (const route of ROUTES) {
  await send("Page.navigate", { url: `http://localhost:3000${route}` });
  await sleep(1600);
  const r = await send("Runtime.evaluate", { expression: EXPR, returnByValue: true });
  console.log(`\n### ${route} @ ${WIDTH}px`);
  const data = JSON.parse(r.result.value);
  console.log("limite:", data.limit);
  for (const el of data.out) {
    console.log(`  <${el.tag}> l=${el.left} r=${el.right} w=${el.w} d=${el.depth} | ${el.cls} | "${el.text}"`);
  }
}

socket.close();
browser.kill();

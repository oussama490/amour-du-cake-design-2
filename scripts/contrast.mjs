/**
 * Mesure le contraste réel de chaque texte visible et signale les échecs WCAG AA.
 * Usage : node scripts/contrast.mjs [largeur]
 */

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const WIDTH = Number(process.argv[2] ?? 1440);
const PORT = 9337;

const ROUTES = [
  "/",
  "/creations",
  "/creations/coeur-turquoise-cerise",
  "/sur-mesure",
  "/commander",
  "/a-propos",
  "/faq",
  "/contact",
  "/conditions",
];

const CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const EXPR = `(() => {
  const parse = (c) => {
    const m = c.match(/[\\d.]+/g);
    if (!m) return null;
    return { r: +m[0], g: +m[1], b: +m[2], a: m[3] === undefined ? 1 : +m[3] };
  };
  const lum = ({ r, g, b }) => {
    const f = (v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (a, b) => {
    const l1 = lum(a), l2 = lum(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };
  const bgOf = (el) => {
    let node = el;
    while (node && node !== document.documentElement) {
      const c = parse(getComputedStyle(node).backgroundColor);
      if (c && c.a > 0.9) return c;
      node = node.parentElement;
    }
    return { r: 252, g: 247, b: 240, a: 1 };
  };

  const seen = new Set();
  const fails = [];
  document.querySelectorAll("p,li,dd,dt,h1,h2,h3,h4,label,button,a,span,figcaption,input,textarea,select").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    if (el.closest(".sr-only")) return;
    if (el.querySelector("p,li,h1,h2,h3,h4,button,a,label,span")) return;
    const text = (el.textContent || el.getAttribute("placeholder") || "").replace(/\\s+/g, " ").trim();
    if (text.length < 4) return;
    const cs = getComputedStyle(el);
    const fg = parse(cs.color);
    if (!fg || fg.a < 0.5) return;
    const bg = bgOf(el);
    const c = ratio(fg, bg);
    const size = parseFloat(cs.fontSize);
    const bold = parseInt(cs.fontWeight, 10) >= 700;
    const large = size >= 24 || (size >= 18.66 && bold);
    const need = large ? 3 : 4.5;
    if (c < need) {
      const key = cs.color + "|" + text.slice(0, 24);
      if (seen.has(key)) return;
      seen.add(key);
      fails.push({
        c: Math.round(c * 100) / 100,
        need,
        px: Math.round(size),
        fg: cs.color,
        bg: "rgb(" + bg.r + "," + bg.g + "," + bg.b + ")",
        text: text.slice(0, 46),
      });
    }
  });
  return JSON.stringify(fails);
})()`;

const browser = spawn(
  CANDIDATES.find((p) => existsSync(p)),
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${join(tmpdir(), `adc-contrast-${Date.now()}`)}`,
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

const global = new Map();
for (const route of ROUTES) {
  await send("Page.navigate", { url: `http://localhost:3000${route}` });
  await sleep(1300);
  const r = await send("Runtime.evaluate", { expression: EXPR, returnByValue: true });
  for (const f of JSON.parse(r.result.value)) {
    const key = `${f.c} (min ${f.need}) ${f.px}px ${f.fg} sur ${f.bg}`;
    if (!global.has(key)) global.set(key, new Set());
    global.get(key).add(`${route} « ${f.text} »`);
  }
}

console.log(`Contrastes insuffisants à ${WIDTH}px :\n`);
for (const [key, examples] of [...global.entries()].sort()) {
  console.log(`- ${key}`);
  console.log(`    ex. ${[...examples].slice(0, 2).join(" ; ")}`);
}
if (global.size === 0) console.log("Aucun échec.");

socket.close();
browser.kill();

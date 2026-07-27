/**
 * Évalue une expression arbitraire dans une page, à une largeur donnée.
 * Usage : node scripts/probe.mjs <largeur> <route> "<expression>"
 */

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [width, route, expression] = [
  Number(process.argv[2]),
  process.argv[3],
  process.argv[4],
];
const PORT = 9335;

const CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = spawn(
  CANDIDATES.find((p) => existsSync(p)),
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${join(tmpdir(), `adc-probe-${Date.now()}`)}`,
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
    pending.get(m.id)(m);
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
  width,
  height: 900,
  deviceScaleFactor: 1,
  mobile: width < 768,
});
await send("Page.navigate", { url: `http://localhost:3000${route}` });
await sleep(1800);

const r = await send("Runtime.evaluate", { expression, returnByValue: true });
if (r.result?.exceptionDetails || r.result?.result?.subtype === "error") {
  console.log(JSON.stringify(r.result, null, 2));
} else {
  console.log(r.result.result.value);
}

socket.close();
browser.kill();

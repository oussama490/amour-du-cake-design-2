/**
 * Capture une tranche précise d'une page, à taille réelle et lisible.
 *
 * Usage : node scripts/shot.mjs <largeur> <route> <y> <hauteur> <nom> [motion]
 * Le dernier argument « motion » désactive l'émulation prefers-reduced-motion.
 * Sortie : .qa/slices/<nom>.png
 */

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const width = Number(process.argv[2]);
const route = process.argv[3];
const y = Number(process.argv[4]);
const height = Number(process.argv[5]);
const name = process.argv[6];
const keepMotion = process.argv[7] === "motion";
const PORT = 9336;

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
    `--user-data-dir=${join(tmpdir(), `adc-shot-${Date.now()}`)}`,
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
if (!keepMotion) {
  await send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
}
await send("Emulation.setDeviceMetricsOverride", {
  width,
  height: Math.min(height + 100, 2000),
  deviceScaleFactor: 1,
  mobile: width < 768,
});
await send("Page.navigate", { url: `http://localhost:3000${route}` });
await sleep(1000);
await send("Runtime.evaluate", {
  expression: "document.fonts.ready.then(() => true)",
  awaitPromise: true,
});
// Fait défiler la page pour déclencher les révélations liées au défilement.
await send("Runtime.evaluate", {
  expression: `window.scrollTo(0, ${y}); true`,
});
await sleep(900);

const shot = await send("Page.captureScreenshot", {
  format: "png",
  captureBeyondViewport: true,
  clip: { x: 0, y, width, height, scale: 1 },
});

const dir = join(process.cwd(), ".qa", "slices");
await mkdir(dir, { recursive: true });
const file = join(dir, `${name}.png`);
await writeFile(file, Buffer.from(shot.data, "base64"));
console.log(file);

socket.close();
browser.kill();

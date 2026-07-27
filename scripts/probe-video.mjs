/**
 * Sonde les métadonnées réelles d'une vidéo servie par le serveur dev
 * (résolution, durée, codecs rapportés par le navigateur) via Chrome headless + CDP.
 * Navigue d'abord vers la page d'origine réelle (même origine) avant de charger
 * la vidéo, pour éviter les blocages Private-Network-Access d'une page about:blank.
 * Usage : node scripts/probe-video.mjs <videoUrl> [pageUrl]
 */

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const videoUrl = process.argv[2] ?? "http://localhost:3000/videos/handmade.mp4";
const pageUrl = process.argv[3] ?? new URL("/", videoUrl).toString();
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
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--no-first-run",
    "--autoplay-policy=no-user-gesture-required",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${join(tmpdir(), `adc-video-probe-${Date.now()}`)}`,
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
await send("Page.navigate", { url: pageUrl });
await sleep(1200);

const expression = `
new Promise((resolve) => {
  const v = document.createElement("video");
  v.muted = true;
  v.src = ${JSON.stringify(videoUrl)};
  document.body.appendChild(v);
  const timeout = setTimeout(() => resolve({ error: "timeout waiting for metadata" }), 8000);
  v.addEventListener("loadedmetadata", () => {
    clearTimeout(timeout);
    resolve({
      videoWidth: v.videoWidth,
      videoHeight: v.videoHeight,
      duration: v.duration,
      readyState: v.readyState,
    });
  });
  v.addEventListener("error", () => {
    clearTimeout(timeout);
    const err = v.error;
    resolve({ error: err ? { code: err.code, message: err.message } : "unknown video error" });
  });
});
`;

const r = await send("Runtime.evaluate", {
  expression,
  awaitPromise: true,
  returnByValue: true,
});

if (r.result?.exceptionDetails) {
  console.log(JSON.stringify(r.result.exceptionDetails, null, 2));
} else {
  console.log(JSON.stringify(r.result.result.value, null, 2));
}

socket.close();
browser.kill();

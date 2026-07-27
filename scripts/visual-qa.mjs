/**
 * Harnais de QA visuelle.
 *
 * Pilote Chrome en mode headless via le protocole DevTools, sans dépendance :
 * capture chaque route aux quatre largeurs de référence et relève les mesures
 * qu'un simple coup d'œil ne donne pas (débordement horizontal, tailles de
 * texte réelles, longueur des lignes, cibles tactiles).
 *
 * Usage : node scripts/visual-qa.mjs [baseUrl]
 * Sortie : .qa/<largeur>/<route>.png et .qa/report.json
 */

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASE_URL = process.argv[2] ?? "http://localhost:3000";
const PORT = 9333;
const OUT_DIR = join(process.cwd(), ".qa");

const WIDTHS = [1440, 1024, 768, 390];

const ROUTES = [
  ["accueil", "/"],
  ["creations", "/creations"],
  ["creation-lilas", "/creations/lilas-fleurs-fraiches"],
  ["creation-coeur", "/creations/coeur-turquoise-cerise"],
  ["creation-ourson", "/creations/ourson-nuages"],
  ["creation-rose", "/creations/rose-sucree-lettres-dorees"],
  ["sur-mesure", "/sur-mesure"],
  ["commander", "/commander"],
  ["a-propos", "/a-propos"],
  ["faq", "/faq"],
  ["contact", "/contact"],
  ["confidentialite", "/confidentialite"],
  ["conditions", "/conditions"],
];

const CHROME_CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function findBrowser() {
  const found = CHROME_CANDIDATES.find((path) => existsSync(path));
  if (!found) throw new Error("Aucun navigateur Chromium trouvé.");
  return found;
}

async function waitForDebugger() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const targets = await response.json();
      const page = targets.find((target) => target.type === "page");
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {
      // Le navigateur n'écoute pas encore.
    }
    await sleep(250);
  }
  throw new Error("Le navigateur n'a pas exposé de cible de débogage.");
}

/** Client minimal du protocole DevTools. */
function createClient(socket) {
  let nextId = 0;
  const pending = new Map();
  const listeners = new Map();

  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);

    if (message.id !== undefined) {
      const entry = pending.get(message.id);
      if (!entry) return;
      pending.delete(message.id);
      if (message.error) entry.reject(new Error(message.error.message));
      else entry.resolve(message.result);
      return;
    }

    const handlers = listeners.get(message.method);
    if (handlers) {
      for (const handler of handlers.splice(0)) handler(message.params);
    }
  });

  return {
    send(method, params = {}) {
      const id = (nextId += 1);
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        socket.send(JSON.stringify({ id, method, params }));
      });
    },
    once(method, timeout = 15000) {
      return new Promise((resolve) => {
        const handlers = listeners.get(method) ?? [];
        handlers.push(resolve);
        listeners.set(method, handlers);
        setTimeout(resolve, timeout);
      });
    },
  };
}

/** Exécuté dans la page : relève ce qui ne se voit pas sur une capture. */
const MEASURE = `(() => {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const isVisible = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const result = {
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    smallText: [],
    longLines: [],
    smallTargets: [],
  };

  const seenText = new Set();
  document.querySelectorAll("p,li,dd,dt,h1,h2,h3,h4,label,button,a,span,figcaption,summary").forEach((el) => {
    if (!isVisible(el)) return;
    if (el.closest(".sr-only")) return;
    if (el.querySelector("p,li,h1,h2,h3,h4,button,a,label")) return;
    const text = (el.textContent || "").replace(/\\s+/g, " ").trim();
    if (text.length < 12) return;
    const cs = getComputedStyle(el);
    const fontSize = parseFloat(cs.fontSize);

    if (fontSize < 16) {
      const key = fontSize + "|" + text.slice(0, 40);
      if (!seenText.has(key)) {
        seenText.add(key);
        result.smallText.push({
          px: Math.round(fontSize * 10) / 10,
          tag: el.tagName,
          upper: cs.textTransform === "uppercase",
          text: text.slice(0, 70),
        });
      }
    }

    if (/^(P|LI|DD)$/.test(el.tagName) && text.length > 90) {
      ctx.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
      const zero = ctx.measureText("0").width || fontSize * 0.5;
      const chars = el.getBoundingClientRect().width / zero;
      if (chars > 76) {
        result.longLines.push({ ch: Math.round(chars), px: Math.round(fontSize), text: text.slice(0, 50) });
      }
    }
  });

  document.querySelectorAll("a,button,input,select,textarea").forEach((el) => {
    if (!isVisible(el)) return;
    if (el.closest(".sr-only") || el.classList.contains("sr-only")) return;
    const r = el.getBoundingClientRect();
    if (r.height < 40) {
      result.smallTargets.push({
        tag: el.tagName,
        h: Math.round(r.height),
        w: Math.round(r.width),
        text: (el.textContent || el.getAttribute("aria-label") || "").replace(/\\s+/g, " ").trim().slice(0, 40),
      });
    }
  });

  return JSON.stringify(result);
})()`;

async function main() {
  const browserPath = findBrowser();
  const profileDir = join(tmpdir(), `adc-qa-profile-${Date.now()}`);
  await rm(OUT_DIR, { recursive: true, force: true });

  const browser = spawn(
    browserPath,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--no-first-run",
      "--no-default-browser-check",
      "--force-device-scale-factor=1",
      `--remote-debugging-port=${PORT}`,
      `--user-data-dir=${profileDir}`,
      "about:blank",
    ],
    { stdio: "ignore" },
  );

  const report = { baseUrl: BASE_URL, widths: {} };

  try {
    const wsUrl = await waitForDebugger();
    const socket = new WebSocket(wsUrl);
    await new Promise((resolve, reject) => {
      socket.addEventListener("open", resolve, { once: true });
      socket.addEventListener("error", reject, { once: true });
    });

    const client = createClient(socket);
    await client.send("Page.enable");
    await client.send("Runtime.enable");
    // Neutralise les révélations au défilement : la capture montre la mise en page réelle.
    await client.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    });

    for (const width of WIDTHS) {
      const dir = join(OUT_DIR, String(width));
      await mkdir(dir, { recursive: true });
      report.widths[width] = {};

      await client.send("Emulation.setDeviceMetricsOverride", {
        width,
        height: 900,
        deviceScaleFactor: 1,
        mobile: width < 768,
      });

      for (const [name, route] of ROUTES) {
        const loaded = client.once("Page.loadEventFired");
        await client.send("Page.navigate", { url: `${BASE_URL}${route}` });
        await loaded;
        await client.send("Runtime.evaluate", {
          expression: "document.fonts.ready.then(() => true)",
          awaitPromise: true,
        });
        await sleep(350);

        const measured = await client.send("Runtime.evaluate", {
          expression: MEASURE,
          returnByValue: true,
        });
        report.widths[width][name] = JSON.parse(measured.result.value);

        const shot = await client.send("Page.captureScreenshot", {
          format: "png",
          captureBeyondViewport: true,
        });
        await writeFile(join(dir, `${name}.png`), Buffer.from(shot.data, "base64"));
        process.stdout.write(`${width}px ${name}\n`);
      }
    }

    await writeFile(
      join(OUT_DIR, "report.json"),
      JSON.stringify(report, null, 2),
      "utf8",
    );
    socket.close();
  } finally {
    browser.kill();
  }

  console.log(`\nCaptures et rapport écrits dans ${OUT_DIR}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

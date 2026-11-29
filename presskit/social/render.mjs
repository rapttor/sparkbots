// Tiny headless-Chrome driver (DevTools protocol over ws, same approach as presskit/screenshots/capture.mjs).
// Opens local files only; nothing is sent anywhere.
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import WebSocket from "ws";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let nextPort = 9400 + Math.floor(Math.random() * 300);

export async function openChrome(w, h, opts = {}) {
  const port = nextPort++;
  const proc = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "sb-social-"))}`,
    `--window-size=${w},${h}`, "--hide-scrollbars", `--force-device-scale-factor=${opts.dsf ?? 1}`, "--allow-file-access-from-files", ...(opts.gl ? ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] : []), "about:blank"], { stdio: "ignore" });
  let target;
  for (let i = 0; i < 60 && !target; i++) {
    await sleep(250);
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch { /* starting */ }
  }
  if (!target) { proc.kill(); throw new Error("Chrome did not start"); }
  const ws = new WebSocket(target.webSocketDebuggerUrl, { perMessageDeflate: false, maxPayload: 1 << 28 });
  await new Promise((r) => ws.on("open", r));
  let id = 0; const waiting = new Map(), listeners = [];
  ws.on("message", (m) => { const d = JSON.parse(m); if (d.id && waiting.has(d.id)) { waiting.get(d.id)(d); waiting.delete(d.id); } else if (d.method) listeners.forEach((f) => f(d)); });
  const send = (method, params = {}) => new Promise((res) => { const n = ++id; waiting.set(n, res); ws.send(JSON.stringify({ id: n, method, params })); });
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: opts.dsf ?? 1, mobile: false });
  return {
    send, on: (f) => listeners.push(f),
    async goto(url) { await send("Page.navigate", { url }); await sleep(900); },
    async run(js) { const r = await send("Runtime.evaluate", { expression: js, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails)); return r.result?.result?.value; },
    async shot(format = "png", quality = 92) { const r = await send("Page.captureScreenshot", { format, ...(format === "jpeg" ? { quality } : {}) }); return Buffer.from(r.result.data, "base64"); },
    close() { ws.close(); proc.kill(); },
  };
}

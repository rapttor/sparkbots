// Tiny headless-Chrome driver (DevTools protocol over ws, same approach as presskit/screenshots/capture.mjs).
// Opens local files only; nothing is sent anywhere.
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import WebSocket from "ws";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let nextPort = 9400 + Math.floor(Math.random() * 300);

// Each Chrome gets its own profile folder (up to ~170 MB). It is removed when that Chrome exits,
// and whatever is still open when the script ends (also on a crash) is stopped and removed.
const open = new Map(); // profile folder -> Chrome process
const drop = (dir) => { try { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); open.delete(dir); } catch { /* retried on exit */ } };
process.on("exit", () => { for (const [dir, proc] of open) { proc.kill("SIGKILL"); drop(dir); } });

export async function openChrome(w, h, opts = {}) {
  const port = nextPort++;
  const profile = mkdtempSync(join(tmpdir(), "sb-social-"));
  const proc = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
    `--window-size=${w},${h}`, "--hide-scrollbars", `--force-device-scale-factor=${opts.dsf ?? 1}`, "--allow-file-access-from-files", ...(opts.gl ? ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] : []), "about:blank"], { stdio: "ignore" });
  open.set(profile, proc);
  proc.once("exit", () => drop(profile));
  let target;
  for (let i = 0; i < 60 && !target; i++) {
    await sleep(250);
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch { /* starting */ }
  }
  if (!target) { proc.kill(); throw new Error("Chrome did not start"); }
  const ws = new WebSocket(target.webSocketDebuggerUrl, { perMessageDeflate: false, maxPayload: 1 << 28 });
  await new Promise((resolve, reject) => { ws.once("open", resolve); ws.once("error", reject); });
  let id = 0; const waiting = new Map(), listeners = [];
  ws.on("message", (m) => { const d = JSON.parse(m); if (d.id) waiting.get(d.id)?.resolve(d); else if (d.method) listeners.forEach((f) => f(d)); });
  // A Chrome that dies (or, with opts.timeout, stops answering) fails the call:
  // a promise that never settles would end the whole script with exit code 13.
  let gone;
  const lost = (why) => { gone ??= new Error(why); for (const call of [...waiting.values()]) call.reject(gone); };
  ws.on("close", () => lost("Chrome closed the connection"));
  ws.on("error", (e) => lost(`Chrome connection error: ${e.message}`));
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    if (gone) return reject(gone);
    const n = ++id;
    let timer;
    const done = (finish, value) => { clearTimeout(timer); waiting.delete(n); finish(value); };
    waiting.set(n, { resolve: (d) => done(resolve, d), reject: (e) => done(reject, e) });
    if (opts.timeout) timer = setTimeout(() => done(reject, new Error(`${method}: no answer from Chrome in ${opts.timeout / 1000} s`)), opts.timeout);
    ws.send(JSON.stringify({ id: n, method, params }));
  });
  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: opts.dsf ?? 1, mobile: false });
  return {
    send, on: (f) => listeners.push(f),
    async goto(url) { await send("Page.navigate", { url }); await sleep(900); },
    async run(js) { const r = await send("Runtime.evaluate", { expression: js, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails)); return r.result?.result?.value; },
    async shot(format = "png", quality = 92) { const r = await send("Page.captureScreenshot", { format, ...(format === "jpeg" ? { quality } : {}) }); if (!r.result) throw new Error(`screenshot failed: ${r.error?.message}`); return Buffer.from(r.result.data, "base64"); },
    close() { ws.close(); proc.kill(); },
  };
}

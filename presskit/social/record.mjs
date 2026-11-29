// Records REAL footage of the running app (isolated server on port 4399, fake "fixture" projects only) with the DevTools screencast.
// Usage: node presskit/social/record.mjs <iso-path-file> <scenario: walk|panels|fly|all>
// The server is started separately with HOME and AO_HOME pointing at an empty folder, so no real sessions, names or paths can appear.
import { mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { openChrome } from "./render.mjs";

const DIR = fileURLToPath(new URL("./", import.meta.url));
const iso = readFileSync(process.argv[2], "utf8").trim();
const tok = readFileSync(iso + "/server.log", "utf8").match(/t=([a-f0-9]+)/)[1];
const which = process.argv[3] ?? "all";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const W = 540, H = 960; // portrait phone layout at 2x = 1080x1920 of real app pixels

const SCENARIOS = {
  walk: async (x) => { // the office from the avatar, up to the overview, a slow turn, then closer again
    await sleep(2200); await x.key("c"); await sleep(2400);
    await x.wheel(280, 3); await sleep(1600);
    await x.hold("]", 2600); await sleep(500);
    await x.hold("=", 1800); await sleep(1000);
  },
  panels: async (x) => { // every room is also a 2D panel: open the menu, the project list, then the map
    await sleep(1500); await x.open(); await sleep(2600);
    await x.menu("Projects"); await sleep(3400);
    await x.open(); await sleep(900); await x.menu("Map"); await sleep(3600);
  },
  fly: async (x) => { // map -> a room -> "Go there": the camera flies across the office
    await sleep(1200); await x.open(); await sleep(900); await x.menu("Map"); await sleep(1800);
    await x.click(291, 477); await sleep(900); await x.hideDock(); await sleep(7000);
  },
};

async function record(name) {
  const c = await openChrome(W, H, { gl: true, dsf: 2 });
  await c.send("Page.addScriptToEvaluateOnNewDocument", { source: "try{localStorage.setItem('ao.keymap','0');localStorage.setItem('ao.controller','avatar')}catch(e){}" });
  await c.goto(`http://127.0.0.1:4399/?t=${tok}&fixture=40`);
  await sleep(8000);
  const run = (js) => c.run(js);
  const x = {
    async key(k) { await c.send("Input.dispatchKeyEvent", { type: "keyDown", key: k, text: k }); await c.send("Input.dispatchKeyEvent", { type: "keyUp", key: k }); },
    async hold(k, ms) { await c.send("Input.dispatchKeyEvent", { type: "keyDown", key: k, text: k }); await sleep(ms); await c.send("Input.dispatchKeyEvent", { type: "keyUp", key: k }); },
    async wheel(dy, n = 1) { for (let i = 0; i < n; i++) { await c.send("Input.dispatchMouseEvent", { type: "mouseWheel", x: 270, y: 480, deltaX: 0, deltaY: dy }); await sleep(90); } },
    header: (title) => run(`(()=>{const b=[...document.querySelectorAll('header button')].find(b=>(b.title||'').startsWith(${JSON.stringify(title)}));b&&b.click();return !!b})()`),
    menu: (t) => run(`(()=>{const m=[...document.querySelectorAll('button,[role=menuitem],li,a,div')].filter(e=>e.textContent.trim().startsWith(${JSON.stringify(t)})&&e.querySelectorAll('button,li,[role=menuitem]').length===0);const e=m[m.length-1];e&&e.click();return !!e})()`),
    open: () => run(`document.querySelector('[title="Open a panel"]').click()`),
    async click(px, py) { await c.send("Input.dispatchMouseEvent", { type: "mousePressed", x: px, y: py, button: "left", clickCount: 1 }); await c.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: px, y: py, button: "left", clickCount: 1 }); },
    hideDock: () => run(`document.querySelector('[title="Hide the dock"]')?.click()`),
    clickText: (t) => run(`[...document.querySelectorAll('button')].find(b=>b.textContent.includes(${JSON.stringify(t)}))?.click()`),
  };
  const out = join(DIR, "out/real/_frames", name); rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
  const frames = [];
  c.on((d) => { if (d.method === "Page.screencastFrame") { frames.push({ t: d.params.metadata.timestamp, data: d.params.data }); c.send("Page.screencastFrameAck", { sessionId: d.params.sessionId }); } });
  await c.send("Page.startScreencast", { format: "jpeg", quality: 88, everyNthFrame: 1, maxWidth: 1080, maxHeight: 1920 });
  const t0 = Date.now();
  await SCENARIOS[name](x);
  await sleep(300); await c.send("Page.stopScreencast");
  const end = frames.length ? frames[frames.length - 1].t + 0.3 : 0;
  let list = "";
  frames.forEach((f, i) => { const file = `f${String(i).padStart(5, "0")}.jpg`; writeFileSync(join(out, file), Buffer.from(f.data, "base64")); list += `file '${file}'\nduration ${((frames[i + 1]?.t ?? end) - f.t).toFixed(4)}\n`; });
  list += `file 'f${String(frames.length - 1).padStart(5, "0")}.jpg'\n`;
  writeFileSync(join(out, "list.txt"), list);
  console.log(name, frames.length, "frames in", ((Date.now() - t0) / 1000).toFixed(1), "s");
  c.close();
}
mkdirSync(join(DIR, "out/real"), { recursive: true });
for (const n of Object.keys(SCENARIOS)) if (which === "all" || which === n) await record(n);
process.exit(0);

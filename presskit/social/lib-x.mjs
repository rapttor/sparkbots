// Input helpers shared by record.mjs and discover.mjs: drive the sandboxed app in the portrait phone layout (540x960 at 2x).
import { readFileSync, writeFileSync } from "node:fs";
import { openChrome } from "./render.mjs";
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function openApp(isoFile, query = "&fixture=40") {
  const iso = readFileSync(isoFile, "utf8").trim();
  const tok = readFileSync(iso + "/server.log", "utf8").match(/t=([a-f0-9]+)/)[1];
  const c = await openChrome(540, 960, { gl: true, dsf: 2 });
  await c.send("Page.addScriptToEvaluateOnNewDocument", { source: "try{localStorage.setItem('ao.keymap','0');localStorage.setItem('ao.controller','avatar')}catch(e){}" });
  await c.goto(`http://127.0.0.1:4399/?t=${tok}${query}`);
  await sleep(8000);
  const run = (js) => c.run(js);
  const codeOf = (k) => (/^[a-z]$/i.test(k) ? { code: "Key" + k.toUpperCase(), windowsVirtualKeyCode: k.toUpperCase().charCodeAt(0) } : /^[0-9]$/.test(k) ? { code: "Digit" + k, windowsVirtualKeyCode: k.charCodeAt(0) } : k === " " ? { code: "Space", windowsVirtualKeyCode: 32 } : k.startsWith("Arrow") ? { code: k, windowsVirtualKeyCode: { ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 }[k] } : {});
  const kd = (k, mods = 0) => c.send("Input.dispatchKeyEvent", { type: "keyDown", key: k, modifiers: mods, ...codeOf(k), ...(k.length === 1 ? { text: k } : {}) });
  const ku = (k, mods = 0) => c.send("Input.dispatchKeyEvent", { type: "keyUp", key: k, modifiers: mods, ...codeOf(k) });
  const x = {
    c, run, sleep,
    key: async (k, mods = 0) => { await kd(k, mods); await ku(k, mods); },
    hold: async (k, ms, mods = 0) => { await kd(k, mods); await sleep(ms); await ku(k, mods); },
    down: kd, up: ku,
    wheel: async (dy, n = 1) => { for (let i = 0; i < n; i++) { await c.send("Input.dispatchMouseEvent", { type: "mouseWheel", x: 270, y: 480, deltaX: 0, deltaY: dy }); await sleep(90); } },
    click: async (px, py, mods = 0) => { await c.send("Input.dispatchMouseEvent", { type: "mousePressed", x: px, y: py, button: "left", clickCount: 1, modifiers: mods }); await c.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: px, y: py, button: "left", clickCount: 1, modifiers: mods }); },
    title: (t) => run(`(()=>{const b=[...document.querySelectorAll('[title]')].find(e=>e.title.startsWith(${JSON.stringify(t)})&&e.getBoundingClientRect().width>0);b&&b.click();return !!b})()`),
    text: (t) => run(`(()=>{const m=[...document.querySelectorAll('button,[role=menuitem],li,a,div,span')].filter(e=>e.getBoundingClientRect().width>0&&e.textContent.trim().startsWith(${JSON.stringify(t)})&&e.querySelectorAll('button,li,[role=menuitem]').length===0);const e=m[m.length-1];e&&e.click();return !!e})()`),
    has: (t) => run(`(()=>{const m=[...document.querySelectorAll('button,[role=menuitem],li,a')].filter(e=>e.getBoundingClientRect().width>0&&e.textContent.includes(${JSON.stringify(t)}));const e=m[m.length-1];e&&e.click();return !!e})()`),
    goRoom: async (name) => { await run(`document.querySelector('[title="Open a panel"]').click()`); await sleep(800); await x.text("Map"); await sleep(1500); const ok = await x.has(name); await sleep(700); await x.hideDock(); return ok; },
    scan: async (pred, pts) => { for (const [px, py] of pts) { await x.click(px, py); await sleep(450); if (await run(pred)) return [px, py]; await x.key("Escape"); await sleep(150); } return null; },
    open: () => run(`document.querySelector('[title="Open a panel"]').click()`),
    menu: async (t) => { await run(`document.querySelector('[title="Open a panel"]').click()`); await sleep(800); return x.text(t); },
    select: (label) => run(`(()=>{const s=[...document.querySelectorAll('select')].find(s=>[...s.options].some(o=>o.text.includes(${JSON.stringify(label)})));if(!s)return false;const o=[...s.options].find(o=>o.text.includes(${JSON.stringify(label)}));Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set.call(s,o.value);s.dispatchEvent(new Event('change',{bubbles:true}));return true})()`),
    hideDock: () => run(`document.querySelector('[title="Hide the dock"]')?.click()`),
    labels: () => run(`[...document.querySelectorAll('button,[role=button],input,select')].filter(b=>b.getBoundingClientRect().width>0).map(b=>(b.title||b.placeholder||b.textContent.trim()).replace(/\\s+/g,' ').slice(0,50)).filter(Boolean).join(' | ')`),
    body: () => run(`document.body.innerText.replace(/\\s+/g,' ').slice(0,1200)`),
    shot: async (name = "x", q = 55) => { const r = await c.send("Page.captureScreenshot", { format: "jpeg", quality: q, clip: { x: 0, y: 0, width: 540, height: 960, scale: 0.55 } }); const f = `${iso}/../ex-${name}.jpg`; writeFileSync(f, Buffer.from(r.result.data, "base64")); return f; },
  };
  return x;
}

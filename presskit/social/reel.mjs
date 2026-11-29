// Records scenes from scenes.mjs against the sandbox app (screencast, portrait 1080x1920) and composes captioned vertical MP4s into out/real/.
// Usage: node presskit/social/reel.mjs <iso-path-file> <scene|all> [--compose-only]
import { mkdirSync, writeFileSync, rmSync, existsSync, copyFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { join } from "node:path";
import { openApp, sleep } from "./lib-x.mjs";
import { openChrome } from "./render.mjs";
import { SCENES } from "./scenes.mjs";

const DIR = fileURLToPath(new URL("./", import.meta.url));
const OUT = join(DIR, "out/real"), WORK = join(OUT, "_work"); mkdirSync(WORK, { recursive: true });
const [isoFile, which = "all"] = process.argv.slice(2);
const composeOnly = process.argv.includes("--compose-only");
const END = 2.6;

async function record(key, sc) {
  const x = await openApp(isoFile, sc.query);
  const dir = join(WORK, key); rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
  const frames = [];
  x.c.on((d) => { if (d.method === "Page.screencastFrame") { frames.push({ t: d.params.metadata.timestamp, data: d.params.data }); x.c.send("Page.screencastFrameAck", { sessionId: d.params.sessionId }); } });
  await x.c.send("Page.startScreencast", { format: "jpeg", quality: 88, everyNthFrame: 1, maxWidth: 1080, maxHeight: 1920 });
  try { await sc.steps(x); } catch (e) { console.log(key, "step error:", String(e).slice(0, 200)); }
  await sleep(300); await x.c.send("Page.stopScreencast"); x.c.close();
  const end = frames[frames.length - 1].t + 0.3; let list = "";
  frames.forEach((f, i) => { const file = `f${String(i).padStart(5, "0")}.jpg`; writeFileSync(join(dir, file), Buffer.from(f.data, "base64")); list += `file '${file}'\nduration ${((frames[i + 1]?.t ?? end) - f.t).toFixed(4)}\n`; });
  list += `file 'f${String(frames.length - 1).padStart(5, "0")}.jpg'\n`; writeFileSync(join(dir, "list.txt"), list);
  spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", join(dir, "list.txt"), "-vf", "fps=30,format=yuv420p", "-c:v", "libx264", "-crf", "16", join(WORK, `${key}.mp4`)]);
  rmSync(join(WORK, `${key}-full.mp4`), { force: true });
  console.log(key, frames.length, "frames");
}

async function compose(key, sc) {
  const raw = join(WORK, `${key}.mp4`), full = join(WORK, `${key}-full.mp4`);
  if (sc.trim) { if (!existsSync(full)) copyFileSync(raw, full); spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", String(sc.trim[0]), "-to", String(sc.trim[1]), "-i", full, "-vf", "fps=30,format=yuv420p", "-c:v", "libx264", "-crf", "16", raw]); } // keep only the interesting part
  const dur = parseFloat(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", raw]).stdout.toString());
  const c = await openChrome(1080, 1920); await c.send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });
  const files = [];
  const caps = sc.caps.filter((k) => k[0] < dur - 0.5);
  for (let i = 0; i < caps.length; i++) {
    await c.goto(pathToFileURL(join(DIR, "caption.html")).href + `?h=${encodeURIComponent(caps[i][2])}&y=1230&s=${caps[i][3]}`);
    const f = join(WORK, `${key}-cap${i}.png`); writeFileSync(f, Buffer.from((await c.send("Page.captureScreenshot", { format: "png", fromSurface: true })).result.data, "base64")); files.push(f);
  }
  let noteFile = null;
  if (sc.note) { await c.goto(pathToFileURL(join(DIR, "caption.html")).href + `?h=${encodeURIComponent("<span style='font-size:30px;font-weight:600;color:#c3cbd9'>(" + sc.note + ")</span>")}&y=1640&s=30`); noteFile = join(WORK, `${key}-note.png`); writeFileSync(noteFile, Buffer.from((await c.send("Page.captureScreenshot", { format: "png", fromSurface: true })).result.data, "base64")); }
  c.close();
  const e = await openChrome(1080, 1920); await e.goto(pathToFileURL(join(DIR, "stills.html")).href + "?s=endv"); const endFile = join(WORK, "endcard.png"); writeFileSync(endFile, await e.shot("png")); e.close();
  const total = dur + END;
  const inputs = ["-i", raw, ...files.flatMap((f) => ["-loop", "1", "-t", String(total), "-i", f]), ...(noteFile ? ["-loop", "1", "-t", String(total), "-i", noteFile] : []), "-loop", "1", "-t", String(total), "-i", endFile];
  let g = `[0:v]scale=1080:1920,tpad=stop_mode=clone:stop_duration=${END}[v0]`, last = "v0";
  caps.forEach(([t0, t1], i) => { g += `;[${i + 1}:v]format=rgba,fade=t=in:st=${t0}:d=0.25:alpha=1,fade=t=out:st=${Math.min(t1, dur - 0.3) - 0.22}:d=0.22:alpha=1[c${i}];[${last}][c${i}]overlay=0:0:enable='between(t,${t0},${Math.min(t1, dur - 0.3)})'[v${i + 1}]`; last = `v${i + 1}`; });
  let n = caps.length + 1;
  if (noteFile) { g += `;[${n}:v]format=rgba[nt];[${last}][nt]overlay=0:0:enable='lt(t,${dur})'[v${n}]`; last = `v${n}`; n++; }
  g += `;[${n}:v]format=rgba,fade=t=in:st=${dur}:d=0.5:alpha=1[end];[${last}][end]overlay=0:0:enable='gte(t,${dur})',format=yuv420p[out]`;
  const out = join(OUT, `${sc.file}.mp4`);
  const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", ...inputs, "-filter_complex", g, "-map", "[out]", "-t", String(total), "-r", "30", "-c:v", "libx264", "-crf", "18", "-preset", "slow", "-movflags", "+faststart", out], { stdio: "inherit" });
  console.log(r.status === 0 ? `saved ${sc.file}.mp4 (${total.toFixed(1)} s)` : `ffmpeg failed: ${key}`);
}

for (const [key, sc] of Object.entries(SCENES)) {
  if (which !== "all" && which !== key) continue;
  if (!composeOnly) await record(key, sc);
  await compose(key, sc);
}
process.exit(0);

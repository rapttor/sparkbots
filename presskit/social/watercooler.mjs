// Vertical water cooler chat videos (1080x1920, TikTok / Reels / Shorts), rendered frame by frame and encoded with ffmpeg.
// Usage: node presskit/social/watercooler.mjs [all|topic|file|thread-id ...] [--jobs=3] [--skip-existing] [--still=<s>,<s>,...]
// One video per script in watercooler-episodes/ (see WATERCOOLER_GUIDE.md).
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { openChrome } from "./render.mjs";
import { checkEpisode, select } from "./watercooler-data.mjs";

const DIR = fileURLToPath(new URL("./", import.meta.url));
const OUT = join(DIR, "out/watercooler");
const FPS = 30, W = 1080, H = 1920;
const TRIES = 3; // Chrome can die when the machine runs short of memory
const args = process.argv.slice(2);
const which = args.filter((a) => !a.startsWith("--")).flatMap((a) => a.split(","));
const flag = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];
const stills = flag("still")?.split(",").map(Number);
const jobs = Math.max(1, Math.min(6, Number(flag("jobs") ?? 1) || 1));
const skip = args.includes("--skip-existing");

// esbuild comes with Vite
const require = createRequire(import.meta.url);
const { buildSync } = createRequire(require.resolve("vite"))("esbuild");
const bundle = buildSync({ entryPoints: [join(DIR, "watercooler.entry.js")], bundle: true, write: false, format: "iife", minify: true }).outputFiles[0].text;

mkdirSync(OUT, { recursive: true });

let failed = false;
const queue = [];
for (const c of select(which)) {
  if (!c.episode) continue;
  const errors = checkEpisode(c.topic, c.thread, c.episode);
  if (errors.length) { console.log(`skipped ${c.thread.id}: ${errors.join("; ")}`); failed = true; continue; }
  const name = c.episode.name ?? c.thread.id;
  if (skip && !stills && existsSync(join(OUT, `${name}.mp4`))) continue;
  queue.push({ ...c, name });
}
console.log(`${queue.length} video(s) to do${jobs > 1 ? `, ${jobs} at a time` : ""}`);
const encode = (args) => new Promise((done) => spawn("ffmpeg", args, { stdio: "inherit" }).on("close", done).on("error", () => done(1)));

async function render({ topic, thread, episode, name, attempt = 1 }) {
  const errors = [];
  let c, tmp;
  try {
    c = await openChrome(W, H, { gl: true, timeout: 120_000 });
    c.on((d) => { if (d.method === "Runtime.exceptionThrown") errors.push(d.params.exceptionDetails.exception?.description); });
    await c.send("Runtime.enable");
    await c.goto(pathToFileURL(join(DIR, "watercooler.html")).href);
    await c.run(`${bundle};void 0`);
    await c.run(`start(${[topic, thread, episode].map((v) => JSON.stringify(v)).join(",")})`);
    const dur = await c.run("window.DURATION");
    if (stills) { // single frames for a quick look; a negative time counts from the end
      for (const s of stills) {
        await c.run(`setT(${s < 0 ? dur + s : s})`);
        writeFileSync(join(OUT, `_still-${name}-${s}.png`), await c.shot("png"));
      }
      console.log(name, "stills saved, duration", dur.toFixed(2));
    } else {
      await c.run("setT(0)"); // the first frame, also saved on its own to upload as the custom cover
      writeFileSync(join(OUT, `${name}-cover.png`), await c.shot("png"));
      tmp = mkdtempSync(join(tmpdir(), `sb-frames-wc-${name}-`));
      const n = Math.round(dur * FPS);
      for (let f = 0; f < n; f++) {
        await c.run(`setT(${(f / FPS).toFixed(4)})`);
        writeFileSync(join(tmp, `f${String(f).padStart(5, "0")}.jpg`), await c.shot("jpeg", 93));
        if (f % 90 === 0) console.log(name, f, "/", n);
      }
      const out = join(OUT, `${name}.mp4`);
      const code = await encode(["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", join(tmp, "f%05d.jpg"), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-preset", "slow", "-movflags", "+faststart", "-r", String(FPS), out]);
      if (code !== 0) rmSync(out, { force: true }); // a half-written video would be skipped by --skip-existing
      console.log(code === 0 ? `saved ${out}` : `ffmpeg failed for ${name}`);
      if (code !== 0) failed = true;
    }
  } catch (e) {
    console.log(name, `failed (try ${attempt} of ${TRIES}):`, e.message);
    if (e.code === "ENOSPC") { queue.length = 0; failed = true; } // a full disk fails every later video too: stop here
    else if (attempt < TRIES) queue.push({ topic, thread, episode, name, attempt: attempt + 1 });
    else failed = true;
  } finally {
    if (tmp) rmSync(tmp, { recursive: true, force: true });
    c?.close();
  }
  if (errors.length) { console.log(name, "page errors:", errors); failed = true; }
}
await Promise.all(Array.from({ length: jobs }, async () => { while (queue.length) await render(queue.shift()); }));
process.exit(failed ? 1 : 0);

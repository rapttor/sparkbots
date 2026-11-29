// Renders a TikTok video page frame by frame (seek, screenshot) and encodes it with ffmpeg. Usage: node presskit/social/videos.mjs [tabs|pong|day|all] [--still=<seconds>]
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import { join } from "node:path";
import { openChrome } from "./render.mjs";

const DIR = fileURLToPath(new URL("./", import.meta.url));
const FPS = 30, W = 1080, H = 1920;
const VIDEOS = { tabs: "01-tabs-vs-office", pong: "02-idle-agents-play-pong", day: "03-a-day-in-the-life" };
const args = process.argv.slice(2);
const stillArg = args.find((a) => a.startsWith("--still="));
const which = args.filter((a) => !a.startsWith("--"))[0] ?? "all";

for (const [key, name] of Object.entries(VIDEOS)) {
  if (which !== "all" && which !== key) continue;
  const c = await openChrome(W, H);
  await c.goto(pathToFileURL(join(DIR, `video-${key}.html`)).href);
  const dur = await c.run("window.DURATION");
  if (stillArg) { // single frame for a quick look
    await c.run(`setT(${Number(stillArg.split("=")[1])})`);
    writeFileSync(join(DIR, `out/tiktok/_still-${key}.png`), await c.shot("png"));
    c.close(); console.log("still", key); continue;
  }
  const tmp = mkdtempSync(join(tmpdir(), `sb-frames-${key}-`));
  const n = Math.round(dur * FPS);
  for (let f = 0; f < n; f++) {
    await c.run(`setT(${(f / FPS).toFixed(4)})`);
    writeFileSync(join(tmp, `f${String(f).padStart(5, "0")}.jpg`), await c.shot("jpeg", 93));
    if (f % 90 === 0) console.log(key, f, "/", n);
  }
  c.close();
  const out = join(DIR, "out/tiktok", `${name}.mp4`);
  const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", join(tmp, "f%05d.jpg"), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "17", "-preset", "slow", "-movflags", "+faststart", "-r", String(FPS), out], { stdio: "inherit" });
  rmSync(tmp, { recursive: true, force: true });
  console.log(r.status === 0 ? `saved ${out}` : "ffmpeg failed");
}
process.exit(0);

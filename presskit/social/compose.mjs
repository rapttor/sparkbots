// Turns the raw screen recordings (record.mjs) into vertical 1080x1920 MP4s: blurred backdrop, the real footage in the middle, captions on top, an end card.
// Usage: node presskit/social/compose.mjs [walk|panels|fly|all]
import { mkdirSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { join } from "node:path";
import { openChrome } from "./render.mjs";

const DIR = fileURLToPath(new URL("./", import.meta.url));
const OUT = join(DIR, "out/real"), TMP = join(OUT, "_png"); mkdirSync(TMP, { recursive: true });
const CLIPS = {
  walk: { name: "04-real-footage-the-office", caps: [
    [0.2, 3.6, "This is <em>real footage.</em><br>Not a mockup.", 1230, 90],
    [4.0, 8.4, "Your AI agents'<br><em>office.</em> On your laptop.", 1230, 84],
    [8.8, 11.6, "Zoom out.<br>Turn around.", 1230, 92]] },
  panels: { name: "05-real-footage-every-room-is-a-panel", caps: [
    [0.2, 3.8, "Prefer <em>2D?</em>", 1230, 110],
    [4.2, 7.6, "Every project is<br>a <em>team.</em>", 1230, 96],
    [8.2, 11.8, "Every room is<br>a <i>panel.</i>", 1230, 100]] },
  fly: { name: "06-real-footage-fly-to-any-room", caps: [
    [0.4, 3.8, "Click a room<br>on the <em>map.</em>", 1230, 96],
    [4.0, 6.8, "Press <i>Go there.</i>", 1230, 100],
    [7.2, 11.8, "Say hi to the <em>robot.</em>", 1230, 92]] },
};
const END = 2.6;
const which = process.argv[2] ?? "all";

async function pngs(name, caps) {
  const files = [];
  const c = await openChrome(1080, 1920);
  await c.send("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } });
  for (let i = 0; i < caps.length; i++) {
    const [, , html, y, size] = caps[i];
    await c.goto(pathToFileURL(join(DIR, "caption.html")).href + `?h=${encodeURIComponent(html)}&y=${y}&s=${size}`);
    const f = join(TMP, `${name}-cap${i}.png`);
    const r = await c.send("Page.captureScreenshot", { format: "png", fromSurface: true }); writeFileSync(f, Buffer.from(r.result.data, "base64")); files.push(f);
  }
  c.close();
  const e = await openChrome(1080, 1920);
  await e.goto(pathToFileURL(join(DIR, "stills.html")).href + "?s=endv");
  const endFile = join(TMP, "endcard.png"); writeFileSync(endFile, await e.shot("png")); e.close();
  return { files, endFile };
}

for (const [key, clip] of Object.entries(CLIPS)) {
  if (which !== "all" && which !== key) continue;
  const raw = join(OUT, `_raw-${key}.mp4`);
  spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", join(OUT, "_frames", key, "list.txt"), "-vf", "fps=30,format=yuv420p", "-c:v", "libx264", "-crf", "16", raw]); // CFR clip from the recorded frames
  const dur = parseFloat(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", raw]).stdout.toString());
  const { files, endFile } = await pngs(key, clip.caps);
  const total = dur + END; // the end card plays after the footage
  const inputs = ["-i", raw, ...files.flatMap((f) => ["-loop", "1", "-t", String(total), "-i", f]), "-loop", "1", "-t", String(total), "-i", endFile];
  let g = `[0:v]split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=38:6,eq=brightness=-0.22[bg];[b]scale=1080:1920[fg];[bg][fg]overlay=0:0,tpad=stop_mode=clone:stop_duration=${END}[v0]`;
  let last = "v0";
  clip.caps.forEach(([t0, t1], i) => { g += `;[${i + 1}:v]format=rgba,fade=t=in:st=${t0}:d=0.25:alpha=1,fade=t=out:st=${t1 - 0.22}:d=0.22:alpha=1[c${i}];[${last}][c${i}]overlay=0:0:enable='between(t,${t0},${t1})'[v${i + 1}]`; last = `v${i + 1}`; });
  const ei = clip.caps.length + 1;
  g += `;[${ei}:v]format=rgba,fade=t=in:st=${dur}:d=0.5:alpha=1[end];[${last}][end]overlay=0:0:enable='gte(t,${dur})',format=yuv420p[out]`;
  const out = join(OUT, `${clip.name}.mp4`);
  const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", ...inputs, "-filter_complex", g, "-map", "[out]", "-t", String(total), "-r", "30", "-c:v", "libx264", "-crf", "18", "-preset", "slow", "-movflags", "+faststart", out], { stdio: "inherit" });
  console.log(r.status === 0 ? `saved ${out} (${total.toFixed(1)} s)` : `ffmpeg failed for ${key}`);
}
process.exit(0);

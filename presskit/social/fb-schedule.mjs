// Schedules the rendered water cooler videos as Reels on a Facebook Page (Graph API); Facebook publishes them itself.
//   node presskit/social/fb-schedule.mjs                 dry run: shows what would be scheduled, sends nothing
//   node presskit/social/fb-schedule.mjs --send --limit=1
// One other video, with its own text and time:
//   node presskit/social/fb-schedule.mjs --video=clip.mp4 --text=post.txt --at="2026-12-01 18:00" [--send]
// Options: --limit=N (default 30, the API's daily maximum), --slots=09:05,16:45 (this computer's time zone).
// Token: the Page token stored by `facebook-cli login` (~/.facebook-mcp/pages.json), else FACEBOOK_ACCESS_TOKEN in .env.
import { existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { GRAPH, PAGE_ID, api, listAll, postJson, storedPageToken, upload } from "./meta-api.mjs";
import { captions, isPosted } from "./watercooler-data.mjs";

const DIR = fileURLToPath(new URL("./", import.meta.url));
const VIDEOS = join(DIR, "out/watercooler");
const LOG = join(DIR, "out/fb-scheduled.json");
// limits from Meta's Reels publishing guide
const DAILY_MAX = 30, MIN_AHEAD = 20 * 60_000, MAX_AHEAD = 29 * 86_400_000;
const SLOT_GAP = 60 * 60_000; // a slot with a post this close to it counts as taken
const BATCH = 10; // episodes 1-10 of every topic go out before any episode 11

const args = process.argv.slice(2);
const option = (name, fallback) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3) ?? fallback;
const unknown = args.filter((a) => a !== "--send" && !/^--(limit|slots|video|text|at)=/.test(a));
const SEND = args.includes("--send");
const LIMIT = Number(option("limit", DAILY_MAX));
const SLOTS = option("slots", "09:05,16:45").split(",").map((s) => /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(s)?.slice(1).map(Number));
if (unknown.length || !Number.isInteger(LIMIT) || LIMIT < 1 || SLOTS.some((s) => !s)) {
  console.error(`Bad option${unknown.length ? `: ${unknown.join(" ")}` : ""}. Use --send, --limit=N, --slots=HH:MM,HH:MM, --video= --text= --at=`);
  process.exit(2);
}

/** The single video asked for on the command line, or null for the water cooler queue. */
function oneVideo() {
  const [video, text, at] = ["video", "text", "at"].map((name) => option(name));
  if (!video && !text && !at) return null;
  const time = /^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(at ?? "") ? new Date(at.replace(" ", "T")).getTime() : NaN;
  const ahead = time - Date.now();
  if (!video || !text || !(ahead >= MIN_AHEAD && ahead <= MAX_AHEAD)) {
    console.error("One video needs --video=, --text= and --at=\"YYYY-MM-DD HH:MM\", 20 minutes to 29 days ahead.");
    process.exit(2);
  }
  const path = resolve(video);
  return { name: basename(path, ".mp4"), path, caption: readFileSync(text, "utf8").trim(), time };
}
const ONE = oneVideo();

async function pageToken() {
  const stored = storedPageToken(PAGE_ID);
  if (stored) return stored;
  const env = join(DIR, "../../.env");
  const user = existsSync(env) && /^\s*(?:export )?FACEBOOK_ACCESS_TOKEN\s*=\s*["']?([^"'\s]+)/m.exec(readFileSync(env, "utf8"))?.[1];
  if (!user) throw new Error("no token: run `facebook-cli login` or set FACEBOOK_ACCESS_TOKEN in .env");
  return (await api(`${GRAPH}/${PAGE_ID}?fields=access_token`, user)).access_token;
}

const readLog = () => (existsSync(LOG) ? JSON.parse(readFileSync(LOG, "utf8")) : []);
function writeLog(log) {
  mkdirSync(join(DIR, "out"), { recursive: true });
  writeFileSync(`${LOG}.tmp`, JSON.stringify(log, null, 2));
  renameSync(`${LOG}.tmp`, LOG);
}

/** What is already on the Page: scheduled posts, published posts and reels. */
async function onFacebook(token) {
  const list = (edge) => listAll(`${GRAPH}/${PAGE_ID}/${edge}&limit=100`, token);
  const scheduled = await list("scheduled_posts?fields=message,scheduled_publish_time");
  const published = await list("published_posts?fields=message");
  const reels = await list("video_reels?fields=description");
  return {
    texts: [...scheduled, ...published, ...reels].map((p) => p.message ?? p.description ?? ""),
    times: scheduled.map((p) => p.scheduled_publish_time * 1000),
  };
}

/** A run that stopped during the last step may or may not have scheduled the video: ask Facebook. */
async function settle(log, token) {
  for (const entry of log.filter((e) => e.state === "finishing")) {
    const { status } = await api(`${GRAPH}/${entry.videoId}?fields=status`, token);
    const done = ["scheduled", "published"].includes(status?.publishing_phase?.publish_status);
    entry.state = done ? "scheduled" : "failed";
  }
}

function freeSlots(taken, count) {
  const now = Date.now(), slots = [];
  for (let day = 0; day <= MAX_AHEAD / 86_400_000 && slots.length < count; day++) {
    for (const [hour, minute] of [...SLOTS].sort((a, b) => a[0] - b[0] || a[1] - b[1])) {
      const date = new Date();
      date.setDate(date.getDate() + day);
      date.setHours(hour, minute, 0, 0);
      const time = date.getTime();
      if (time < now + MIN_AHEAD || time > now + MAX_AHEAD || slots.length >= count) continue;
      if (![...taken, ...slots].some((t) => Math.abs(t - time) < SLOT_GAP)) slots.push(time);
    }
  }
  return slots;
}

/** Rendered completely: the file and its cover exist, and the file has not changed in the last minute. */
function isRendered(name) {
  const video = join(VIDEOS, `${name}.mp4`);
  return existsSync(video) && existsSync(join(VIDEOS, `${name}-cover.png`)) && Date.now() - statSync(video).mtimeMs > 60_000;
}

async function schedule(video, time, token, log) {
  const file = readFileSync(video.path ?? join(VIDEOS, `${video.name}.mp4`));
  const { video_id: videoId, upload_url: uploadUrl } = await api(`${GRAPH}/${PAGE_ID}/video_reels`, token, postJson({ upload_phase: "start" }));
  const entry = { name: video.name, videoId, time: new Date(time).toISOString(), sentAt: new Date().toISOString(), state: "uploading" };
  log.push(entry);
  writeLog(log);
  await upload(uploadUrl, token, file);
  entry.state = "finishing";
  writeLog(log);
  await api(`${GRAPH}/${PAGE_ID}/video_reels`, token, postJson({
    upload_phase: "finish", video_id: videoId, video_state: "SCHEDULED", scheduled_publish_time: Math.floor(time / 1000), description: video.caption,
  }));
  entry.state = "scheduled";
  writeLog(log);
}

const log = readLog();
let token, page = { texts: [], times: [] };
try {
  token = await pageToken();
  await settle(log, token);
  page = await onFacebook(token);
} catch (error) {
  console.error(`Could not read the Page: ${error.message}`);
  if (SEND) process.exit(1);
  console.error("Dry run without Facebook: videos and times below ignore what is already on the Page.\n");
}

const done = log.filter((e) => e.state === "scheduled");
const sentToday = log.filter((e) => Date.now() - Date.parse(e.sentAt) < 86_400_000).length;

/** The videos of this run with their publish times. */
function plan() {
  if (ONE) {
    const posted = done.some((e) => e.name === ONE.name) || page.texts.some((t) => t.includes(ONE.caption.split("\n")[0]));
    console.log(posted ? "This video or text is already on the Page. Nothing to do.\n" : "One video.\n");
    return posted || sentToday >= DAILY_MAX ? [] : [{ video: ONE, time: ONE.time }];
  }
  const queue = captions()
    .sort((a, b) => Math.floor((a.number - 1) / BATCH) - Math.floor((b.number - 1) / BATCH) || a.topic.localeCompare(b.topic) || a.number - b.number)
    .filter((v) => !done.some((e) => e.name === v.name) && !isPosted(v, page.texts));
  const ready = queue.filter((v) => isRendered(v.name));
  const slots = freeSlots([...page.times, ...done.map((e) => Date.parse(e.time))], Math.max(0, Math.min(LIMIT, DAILY_MAX - sentToday, ready.length)));
  console.log(`${queue.length} videos not on the Page yet, ${ready.length} of them rendered. ${slots.length} free times in this run.\n`);
  return slots.map((time, i) => ({ video: ready[i], time }));
}

for (const { video, time } of plan()) {
  console.log(`${new Date(time).toLocaleString("sv-SE").slice(0, 16)}  ${video.name}.mp4\n  ${video.caption}`);
  if (!SEND) continue;
  try {
    await schedule(video, time, token, log);
    console.log("  scheduled");
  } catch (error) {
    console.error(`  FAILED: ${error.message}\nStopped. Nothing is retried; run again after fixing the cause.`);
    process.exit(1);
  }
}
if (!SEND) console.log("\nDry run: nothing was sent. Add --send to schedule.");

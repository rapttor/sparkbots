// Publishes one local video as an Instagram Reel (Instagram API with Facebook Login). The API cannot schedule:
// with --at the script waits on this computer and publishes at that time, so it has to keep running.
//   node presskit/social/ig-publish.mjs --video=clip.mp4 --text=post.txt                 dry run, sends nothing
//   node presskit/social/ig-publish.mjs --video=clip.mp4 --text=post.txt --send [--at="2026-12-01 18:00"]
import { readFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";
import { GRAPH, INSTAGRAM as ACCOUNT, PAGE_ID, api, postJson, storedPageToken, upload } from "./meta-api.mjs";

const args = process.argv.slice(2);
const option = (name) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const SEND = args.includes("--send");
const [video, text, at] = ["video", "text", "at"].map(option);
const time = at === undefined ? Date.now() : /^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(at) ? new Date(at.replace(" ", "T")).getTime() : NaN;
if (!video || !text || args.some((a) => a !== "--send" && !/^--(video|text|at)=/.test(a)) || !(time >= Date.now() - 60_000)) {
  console.error('Use --video=FILE --text=FILE [--at="YYYY-MM-DD HH:MM" in the future] [--send]');
  process.exit(2);
}

const file = readFileSync(video), caption = readFileSync(text, "utf8").trim();
const token = process.env.META_PAGE_TOKEN || storedPageToken(PAGE_ID); // the variable tries another app's token

/** Throws when the account is not the expected one or the same text is already on it. */
async function check() {
  if (!token) throw new Error("no stored Page token in ~/.facebook-mcp/pages.json");
  const { username } = await api(`${GRAPH}/${ACCOUNT.id}?fields=username`, token);
  if (username !== ACCOUNT.username) throw new Error(`account is @${username}, expected @${ACCOUNT.username}`);
  const { data } = await api(`${GRAPH}/${ACCOUNT.id}/media?fields=caption&limit=50`, token);
  if (data.some((m) => m.caption?.includes(caption.split("\n")[0]))) throw new Error("this text is already on the account");
}

async function publish() {
  console.log("1. creating the post");
  const container = await api(`${GRAPH}/${ACCOUNT.id}/media`, token, postJson({ media_type: "REELS", upload_type: "resumable", caption }));
  console.log(`2. uploading the video (container ${container.id})`);
  await upload(container.uri, token, file);
  console.log("3. waiting for Instagram to process it");
  for (let tries = 0; ; tries++) { // Instagram processes the video before it can be published
    const { status_code: state, status } = await api(`${GRAPH}/${container.id}?fields=status_code,status`, token);
    if (state === "FINISHED") break;
    if (state !== "IN_PROGRESS" || tries >= 60) throw new Error(`video not ready: ${status ?? state}`);
    await sleep(5000);
  }
  console.log("4. publishing");
  const { id } = await api(`${GRAPH}/${ACCOUNT.id}/media_publish`, token, postJson({ creation_id: container.id }));
  return (await api(`${GRAPH}/${id}?fields=permalink`, token)).permalink;
}

try {
  await check();
  console.log(`@${ACCOUNT.username}, ${new Date(time).toLocaleString("sv-SE").slice(0, 16)}: ${video} (${(file.length / 1e6).toFixed(1)} MB)\n\n${caption}\n`);
  if (!SEND) console.log("Dry run: nothing was sent. Add --send to publish.");
  else {
    if (time > Date.now()) {
      console.log("Waiting. Keep this running.");
      while (Date.now() < time) await sleep(Math.min(30_000, time - Date.now())); // short steps survive a sleeping computer
      await check();
    }
    console.log(`Published: ${await publish()}`);
  }
} catch (error) {
  console.error(`FAILED: ${error.message}\nNothing is retried; check the account before running again.`);
  process.exit(1);
}

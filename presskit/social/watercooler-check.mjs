// Checks the water cooler video scripts. Usage: node presskit/social/watercooler-check.mjs [all|topic|file|thread-id ...] [--show]
// --show also prints each chosen path with numbered bot lines (to pick shout.line). Exit code 1 when anything is wrong or missing.
import { checkEpisode, episodesOf, files, seconds, select, threadsOf, walk } from "./watercooler-data.mjs";

const args = process.argv.slice(2);
const show = args.includes("--show");
const which = args.filter((a) => !a.startsWith("--"));
const chosen = select(which);
if (!chosen.length) { console.log("nothing matches", which.join(" ")); process.exit(1); }

let bad = 0, missing = 0;
const long = [];
const covers = new Map();
for (const file of files()) for (const e of episodesOf(file)) { // covers must differ across all videos
  const key = JSON.stringify(e.cover).toLowerCase();
  covers.set(key, [...(covers.get(key) ?? []), e.thread]);
}
for (const file of new Set(chosen.map((c) => c.file))) { // entries that belong to no thread, or repeat
  const ids = threadsOf(file).map((t) => t.id), seen = new Set();
  for (const e of episodesOf(file)) {
    if (!ids.includes(e.thread)) { console.log(`${file}.json: "${e.thread}" is not a thread of this file`); bad++; }
    if (seen.has(e.thread)) { console.log(`${file}.json: "${e.thread}" appears twice`); bad++; }
    seen.add(e.thread);
  }
}
for (const { topic, thread, episode } of chosen) {
  if (!episode) { missing++; continue; }
  const errors = checkEpisode(topic, thread, episode);
  const twins = (covers.get(JSON.stringify(episode.cover).toLowerCase()) ?? []).filter((id) => id !== thread.id);
  if (twins.length) errors.push(`cover: same as ${twins.join(", ")}`);
  if (errors.length) { bad++; console.log(`✗ ${thread.id}`); errors.forEach((e) => console.log("   " + e)); }
  if (Array.isArray(episode.picks)) {
    const path = walk(thread, episode.picks);
    const s = seconds(topic, path.lines, episode.picks.length);
    if (s > 40) long.push(`${thread.id} ${s.toFixed(0)}s`);
    if (show) { console.log(`${thread.id} (${s.toFixed(0)}s)`); path.lines.forEach((l, i) => console.log(`   ${i + 1}. ${l}`)); }
  }
}
if (missing) console.log(`${missing} thread(s) without a script: ${chosen.filter((c) => !c.episode).slice(0, 12).map((c) => c.thread.id).join(", ")}${missing > 12 ? ", ..." : ""}`);
if (long.length) console.log(`long videos (over 40 s, shorter picks are better): ${long.join(", ")}`);
console.log(`${chosen.length - missing} script(s) checked, ${bad} with problems, ${missing} missing`);
process.exit(bad || missing ? 1 : 0);

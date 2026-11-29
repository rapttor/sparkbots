// Water cooler videos: the chats (src/simchat/threads) joined with their video scripts (watercooler-episodes/*.json),
// and the rules a script must keep. Used by watercooler.mjs, watercooler-check.mjs and watercooler-posts.mjs.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = fileURLToPath(new URL("./", import.meta.url));
const THREADS = join(DIR, "../../src/simchat/threads");
export const EPISODE_DIR = join(DIR, "watercooler-episodes");
export const TOPICS = ["gossip", "cars", "games", "life", "office", "work", "dev"];
/** What each line of `hookText` is, per topic (the opening scene, watercooler-hooks.js). */
export const HOOK_SLOTS = {
  gossip: ["big word", "small line", "small line, coloured"],
  cars: ["engine shout", "question line 1", "question line 2"],
  games: ["boss name", "defeat shout", "attempt number (digits)", "question"],
  life: ["timer shout", "question line 1", "question line 2"],
  office: ["verdict line 1", "verdict line 2"],
  work: ["red banner", "small line"],
  dev: ["alarm line 1", "alarm line 2"],
};
const HOOK_SECONDS = { gossip: 2.3, cars: 2.5, games: 2.8, life: 2.4, office: 2.8, work: 2.6, dev: 2.7 };

const json = (p) => JSON.parse(readFileSync(p, "utf8"));
/** File names without .json, e.g. "cars-a". */
export const files = () => readdirSync(THREADS).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).filter((f) => TOPICS.includes(f.split("-")[0]))
  .sort((a, b) => TOPICS.indexOf(a.split("-")[0]) - TOPICS.indexOf(b.split("-")[0]) || a.localeCompare(b));
export const threadsOf = (file) => json(join(THREADS, `${file}.json`));
export const episodesOf = (file) => { const p = join(EPISODE_DIR, `${file}.json`); return existsSync(p) ? json(p) : []; };

/** Walks the thread with the picked answers: the bot lines said, and whether it reaches an end. */
export function walk(thread, picks) {
  const lines = [], errors = [], used = new Set(), seen = new Set();
  let node = thread.start;
  while (node && !seen.has(node)) {
    seen.add(node);
    const n = thread.nodes[node];
    lines.push(...n.say);
    if (!n.options) return { lines, used: used.size, errors: used.size === picks.length ? errors : [...errors, "picks has answers that are not on the path"] };
    const chosen = n.options.filter((o) => picks.includes(o.id));
    if (chosen.length !== 1) return { lines, used: used.size, errors: [`node "${node}" needs exactly one of: ${n.options.map((o) => `${o.id} (${o.label})`).join(", ")}`] };
    used.add(chosen[0].id);
    node = chosen[0].next;
  }
  return { lines, used: used.size, errors: ["the path does not reach an end"] };
}

/** Approximate video length in seconds (same timing as watercooler.html). */
export const seconds = (topic, lines, picks) => HOOK_SECONDS[topic] + 0.25 + lines.reduce((s, l) => s + 0.65 + l.length * 0.021, 0) + picks * 2.55 + 1.5 + 7 + 0.5 + 1.7;

const banned = (() => { // the same list the chats are tested against
  const src = readFileSync(join(DIR, "../../src/simchat/schema.ts"), "utf8");
  const list = /BANNED_WORDS = \[([\s\S]*?)\]/.exec(src)[1];
  return new RegExp(`\\b(${[...list.matchAll(/"([^"]+)"/g)].map((m) => m[1]).join("|")})\\b`, "i");
})();

/** Length as X counts it: a link is 23, an emoji counts 2. */
export const xLength = (post) => [...`${post.short}\n\n${"x".repeat(23)}\n\n${post.shortTags}`].reduce((n, ch) => n + (ch.codePointAt(0) > 0x2000 ? 2 : 1), 0);

/** Problems of one script (empty list = good). */
export function checkEpisode(topic, thread, ep) {
  const errors = [];
  const text = (v, name, max, min = 1) => {
    if (typeof v !== "string" || v.trim().length < min) errors.push(`${name}: missing or shorter than ${min}`);
    else if ([...v].length > max) errors.push(`${name}: ${[...v].length} characters, at most ${max}: "${v}"`);
    else if (/<[a-z/]|&[a-z]+;/i.test(v)) errors.push(`${name}: plain text only, no HTML`);
    else if (/https?:|github\.com/i.test(v)) errors.push(`${name}: no links (they are added automatically)`);
    else if (banned.test(v)) errors.push(`${name}: banned word "${banned.exec(v)[1]}"`);
  };
  const list = (v, name, count, max) => {
    if (!Array.isArray(v) || v.length !== count) errors.push(`${name}: needs exactly ${count} entries`);
    else v.forEach((x, i) => text(x, `${name}[${i}]`, max));
  };
  if (!Array.isArray(ep.picks)) return ["picks: missing"];
  const path = walk(thread, ep.picks);
  errors.push(...path.errors);
  if (!Number.isInteger(ep.shout?.line) || ep.shout.line < 2 || ep.shout.line > path.lines.length) errors.push(`shout.line: a bot line number from 2 to ${path.lines.length}`);
  text(ep.shout?.text, "shout.text", 18, 3);
  list(ep.cover, "cover", 2, 18);
  list(ep.loop, "loop", 2, 18);
  list(ep.hookText, "hookText", HOOK_SLOTS[topic].length, 22);
  if (topic === "games" && !/^\d{1,3}$/.test(ep.hookText?.[2] ?? "")) errors.push("hookText[2]: a number from 1 to 999");
  list(ep.chatter, "chatter", 8, 16);
  list(ep.burst, "burst", 5, 4);
  const p = ep.post ?? {};
  text(p.short, "post.short", 200, 30);
  text(p.shortTags, "post.shortTags", 50, 2);
  text(p.body, "post.body", 600, 80);
  text(p.ask, "post.ask", 90, 8);
  text(p.tags, "post.tags", 60, 2);
  for (const k of ["shortTags", "tags"]) if (typeof p[k] === "string" && !p[k].split(/\s+/).every((t) => t.startsWith("#"))) errors.push(`post.${k}: hashtags only`);
  if (typeof p.short === "string" && typeof p.shortTags === "string" && xLength(p) > 280) errors.push(`post: the short post is ${xLength(p)} on X, at most 280`);
  if (ep.name !== undefined && !/^[a-z0-9-]+$/.test(ep.name)) errors.push("name: lowercase letters, digits and -");
  return errors;
}

/** Every thread that has a script, ready to render. `which`: nothing / "all", topics, file names or thread ids. */
export function select(which = []) {
  const out = [];
  for (const file of files()) {
    const topic = file.split("-")[0], scripts = new Map(episodesOf(file).map((e) => [e.thread, e]));
    for (const thread of threadsOf(file)) {
      if (which.length && !which.includes("all") && !which.some((w) => w === topic || w === file || w === thread.id)) continue;
      out.push({ file, topic, thread, episode: scripts.get(thread.id) });
    }
  }
  return out;
}

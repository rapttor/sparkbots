/** Simulated ("water cooler") chat: schema + validator. Pure data and pure functions: no network, no DOM, no node APIs. */

export const TOPICS = ["games", "cars", "life", "work", "office", "dev", "gossip", "grapewire", "compute", "earthlings", "everything", "mystery", "soap", "conspiracy", "botsturn", "terms", "horoscope", "beta", "laws", "wifi", "acting", "chatonly"] as const;
export type Topic = (typeof TOPICS)[number];
/** What the topic buttons in the chat show. */
export const TOPIC_INFO: Record<Topic, { icon: string; label: string }> = {
  games: { icon: "🎮", label: "Games" }, cars: { icon: "🚗", label: "Cars" }, life: { icon: "🏠", label: "Life" }, work: { icon: "💼", label: "Work" },
  office: { icon: "🏢", label: "Office" }, dev: { icon: "💻", label: "Dev" }, gossip: { icon: "🫢", label: "Gossip" }, grapewire: { icon: "🍇", label: "Grapewire" }, compute: { icon: "🤯", label: "Does not compute" }, earthlings: { icon: "🌍", label: "Earthlings" }, everything: { icon: "🤔", label: "Everything" },
  mystery: { icon: "🕵️", label: "Lunch Mystery" }, soap: { icon: "💔", label: "Appliance Soap" }, conspiracy: { icon: "🛸", label: "Conspiracy" },
  botsturn: { icon: "🤖", label: "Bot's Turn" }, terms: { icon: "📜", label: "Terms" }, horoscope: { icon: "🔮", label: "Horoscope" }, beta: { icon: "👴", label: "Beta Days" },
  laws: { icon: "⚖️", label: "Office Laws" }, wifi: { icon: "📶", label: "No Wi-Fi" }, acting: { icon: "🎭", label: "Acting Club" }, chatonly: { icon: "🪟", label: "Chat Only" },
};
/** Topics you have to pick yourself: a bot never starts one on its own and "Surprise me" skips them. */
export const OPT_IN: readonly string[] = ["earthlings"];
/** "Does not compute": you share a small everyday insecurity and the robot fails to understand it. Every such thread names its area. */
export const AREAS = {
  "looks": { icon: "🪞", label: "Looks" },
  "crush": { icon: "💘", label: "Crush" },
  "confidence": { icon: "🫣", label: "Confidence" },
  "work": { icon: "🧰", label: "Work skills" },
  "talk": { icon: "🗣️", label: "Words and talking" },
  "small-stuff": { icon: "👓", label: "Glasses and braces" },
  "social": { icon: "🎉", label: "Small talk and parties" },
  "skills": { icon: "🍳", label: "Everyday skills" },
} as const;
export type Area = keyof typeof AREAS;
/** Topics written to stricter rules: each answer has its own reply, titles and openings are never repeated. */
const STRICT: readonly string[] = ["grapewire", "compute", "earthlings", "mystery", "soap", "conspiracy", "botsturn", "terms", "horoscope", "beta", "laws", "wifi", "acting", "chatonly"];
/** "Through the grapewire": rumours a bot overheard. Every grapewire thread names the thing it heard it from. */
export const SOURCES = {
  "coffee-machine": { icon: "☕", label: "the coffee machine" },
  "fax": { icon: "📠", label: "the fax machine" },
  "copier": { icon: "📄", label: "the copy machine" },
  "boss-phone": { icon: "📞", label: "the boss's phone" },
  "secretary-phone": { icon: "☎️", label: "the secretary's phone" },
  "pizza-pager": { icon: "🍕", label: "the pizza courier's pager" },
  "secret-intercom": { icon: "🕶️", label: "a secret service intercom" },
  "onion-network": { icon: "🧅", label: "the onion network" },
  "roulette-server": { icon: "🎲", label: "a chat roulette server nobody switched off" },
  "printer": { icon: "🖨️", label: "the printer" },
  "vending-machine": { icon: "🍫", label: "the vending machine" },
  "smart-fridge": { icon: "🧊", label: "the smart fridge" },
  "elevator": { icon: "🛗", label: "the elevator" },
  "router": { icon: "📶", label: "the office router" },
  "shredder": { icon: "✂️", label: "the paper shredder" },
  "thermostat": { icon: "🌡️", label: "the thermostat" },
  "security-camera": { icon: "📹", label: "a security camera" },
  "cleaning-robot": { icon: "🧹", label: "the cleaning robot" },
  "modem": { icon: "📼", label: "an old dial-up modem" },
  "office-plant": { icon: "🪴", label: "the office plant" },
} as const;
export type Source = keyof typeof SOURCES;
export const RATINGS = ["G", "PG", "PG13"] as const;
export type Rating = (typeof RATINGS)[number];

/** A button the user can press. `next` is a node id inside the same thread. */
export interface SimOption { id: string; label: string; next: string }
/** One step of a thread: the bot says 1-4 short lines, then either offers options or ends. */
/** Destructive reactions, kept for the silliest answers. They are in no menu: a water cooler chat is the only way to
 *  see one, and the first time counts as earning it. Cosmetic: the robot is always back a few seconds later. */
export const DESTRUCTIVE = {
  "explode": "💥 Self-destruct", "meteor": "☄️ Meteor strike", "anvil": "🪨 Falling anvil", "rocket": "🚀 Rocket launch",
  "vaporize": "⚡ Vaporised", "melt": "🫠 Meltdown", "black-hole": "🕳️ Black hole",
} as const;
export type Destruction = keyof typeof DESTRUCTIVE;
/** What the robot may be told to do while saying a node's lines (see acts.ts). A fixed list: never free text. */
export const EFFECT_DO = ["overload", "laugh", "zap", "startle", "dance", "pat", "paint", "wake", "high-five", "nervous"] as const;
export const CLIP_DO = ["shrug", "juggle", "happy-jump", "sad-circles", "yawn", "sip-coffee", "stretch", "spin-antenna", "look-around", "tap-foot", "hand-raise", "check-phone", "read-book", "lift-weights"] as const;
export const WALK_DO = ["walk:data-room", "walk:water-cooler", "walk:coffee-station", "walk:kitchen", "walk:cafe", "walk:gym", "walk:conference-room"] as const;
export const NODE_DO = [...EFFECT_DO, ...CLIP_DO, ...WALK_DO, "gather", "flee", "play-dead", "beam-out", ...(Object.keys(DESTRUCTIVE) as Destruction[])] as const;
export type NodeDo = (typeof NODE_DO)[number];
export const isDestructive = (a: string): a is Destruction => Object.hasOwn(DESTRUCTIVE, a);
/** Topics where the robot is never destroyed: the person is sharing something, or comforting it. */
export const NO_DESTRUCTION: readonly string[] = ["compute", "botsturn"];
export interface SimNode {
  say: string[];
  /** What the robot does while saying it, in order. "overload" shakes and steams, "laugh" bounces and rocks, ... */
  do?: NodeDo[];
  options?: SimOption[];
  end?: true;
  /** Only on end nodes: the thread to chain into next ("random" picks any other thread of the same topic). */
  chain?: string;
}
export interface SimThread {
  id: string;
  topic: Topic;
  title: string;
  /** G = anyone, PG = mild banter, PG13 = light swearing-free adult life/humour. The content filter hides ratings above the chosen level. */
  rating: Rating;
  /** Grapewire threads only: where the bot heard the rumour. */
  source?: Source;
  /** "Does not compute" threads only: what the insecurity is about. */
  area?: Area;
  start: string;
  nodes: Record<string, SimNode>;
}

export const LIMITS = { sayLines: 4, sayChars: 240, options: 4, composedOptions: 5, labelChars: 60, nodes: 40 };

/** Words that must never appear in a bundled thread (slurs, sexual content, hard profanity). Whole-word, case-insensitive. */
export const BANNED_WORDS = [
  "suicide", "suicidal", "fuck", "fucking", "shit", "bitch", "cunt", "dick", "cock", "pussy", "whore", "slut", "porn", "nude", "naked", "sex", "sexy", "rape", "nigger", "nigga", "faggot", "fag", "retard", "retarded", "tranny", "spic", "chink", "kike", "asshole", "bastard", "cum", "boobs", "orgasm",
];
/** Real AI products and makers. The "Chat Only" chats mock an invented chat window, never a real one. */
const REAL_AI = /\b(gemini|gpt|chatgpt|openai|anthropic|claude|google|bard|llama|mistral|copilot|grok|siri|alexa|deepseek|qwen|perplexity|codex|opencode)\b/i;
const bannedRe = new RegExp(`\\b(${BANNED_WORDS.join("|")})\\b`, "i");
export const hasBanned = (s: string): string | null => bannedRe.exec(s)?.[1] ?? null;

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const ID = /^[a-z0-9][a-z0-9_.-]*$/;

function doProblems(v: unknown): string[] {
  if (v === undefined) return [];
  if (!Array.isArray(v) || v.length < 1 || v.length > 3) return ["do must be a list of 1-3 actions"];
  return v.filter((a) => !NODE_DO.includes(a as NodeDo)).map((a) => `unknown action "${String(a)}" (use ${NODE_DO.join(", ")})`);
}

/** Check the pools "Answer to Everything" chats are composed from. */
export function validatePools(p: unknown): string[] {
  const errs: string[] = [];
  if (!isObj(p)) return ["pools: not an object"];
  const e = (m: string) => errs.push(`pools: ${m}`);
  const text = (v: unknown, where: string, max: number) => {
    if (typeof v !== "string" || !v.trim()) e(`${where}: empty`);
    else { if (v.length > max) e(`${where}: over ${max} chars`); const b = hasBanned(v); if (b) e(`${where}: banned word ${b}`); }
  };
  const say = (v: unknown, where: string) => { if (!Array.isArray(v) || v.length < 1 || v.length > 2) e(`${where}: 1-2 lines`); else v.forEach((l) => text(l, where, LIMITS.sayChars)); };
  const list = (v: unknown, name: string, min: number): unknown[] => { if (!Array.isArray(v) || v.length < min) { e(`${name}: at least ${min} entries`); return []; } return v; };
  const unique = (v: string[], what: string) => { for (const x of new Set(v.filter((x, i) => v.indexOf(x) !== i))) e(`${what} used twice: ${x}`); };
  const openers = list(p.openers, "openers", 10), again = list(p.again, "again", 8), how = list(p.howMean, "howMean", 5);
  openers.forEach((x) => text(x, "openers", LIMITS.sayChars)); again.forEach((x) => text(x, "again", LIMITS.sayChars)); how.forEach((x) => text(x, "howMean", LIMITS.sayChars));
  unique([...openers, ...again, ...how].map(String), "line");
  const questions = list(p.questions, "questions", 5).filter(isObj);
  for (const q of questions) { text(q.text, `question ${String(q.id)}`, LIMITS.labelChars); if (q.special !== undefined) say(q.special, `question ${String(q.id)} special`); }
  unique(questions.map((q) => String(q.id)), "question id"); unique(questions.map((q) => String(q.text).toLowerCase()), "question");
  const ways = list(p.ways, "ways", 5).filter(isObj), ends: string[] = [];
  for (const w of ways) {
    text(w.label, `way ${String(w.id)}`, LIMITS.labelChars);
    for (const end of list(w.ends, `way ${String(w.id)} ends`, 3).filter(isObj)) { say(end.say, `way ${String(w.id)}`); doProblems(end.do).forEach((m) => e(`way ${String(w.id)}: ${m}`)); ends.push(String(end.say)); }
  }
  unique(ways.map((w) => String(w.id)), "way id"); unique(ways.map((w) => String(w.label).toLowerCase()), "way"); unique(ends, "breakdown");
  return errs;
}

/** Check one thread. Returns a list of human-readable problems (empty = valid). Never throws. */
export function validateThread(t: unknown): string[] {
  const errs: string[] = [];
  if (!isObj(t)) return ["thread is not an object"];
  const tid = typeof t.id === "string" ? t.id : "?";
  const e = (m: string) => errs.push(`${tid}: ${m}`);
  if (typeof t.id !== "string" || !ID.test(t.id)) e("id must be lowercase letters, digits, - _ .");
  if (!TOPICS.includes(t.topic as Topic)) e(`topic must be one of ${TOPICS.join(", ")}`);
  if (typeof t.title !== "string" || !t.title.trim()) e("title missing");
  else if (hasBanned(t.title)) e(`banned word in title: ${hasBanned(t.title)}`);
  if (!RATINGS.includes(t.rating as Rating)) e(`rating must be one of ${RATINGS.join(", ")}`);
  if (typeof t.start !== "string") e("start missing");
  if (t.topic === "grapewire") { if (typeof t.source !== "string" || !Object.hasOwn(SOURCES, t.source)) e(`source must be one of ${Object.keys(SOURCES).join(", ")}`); }
  else if (t.source !== undefined) e("source is only for grapewire threads");
  if (t.topic === "compute") {
    if (typeof t.area !== "string" || !Object.hasOwn(AREAS, t.area)) e(`area must be one of ${Object.keys(AREAS).join(", ")}`);
    if (t.rating === "PG13") e("compute threads are G or PG");
  } else if (t.area !== undefined) e("area is only for compute threads");
  const named = t.topic === "chatonly" ? REAL_AI.exec(JSON.stringify([t.title, t.nodes]))?.[1] : undefined;
  if (named) e(`chatonly threads never name a real AI or company ("${named}")`);
  if (t.topic === "earthlings" && t.rating !== "PG13") e("earthlings threads are PG13, so the family filter hides them");
  if (!isObj(t.nodes)) { e("nodes missing"); return errs; }
  const nodes = t.nodes as Record<string, unknown>;
  const names = Object.keys(nodes);
  if (names.length === 0) e("no nodes");
  if (names.length > LIMITS.nodes) e(`more than ${LIMITS.nodes} nodes`);
  if (typeof t.start === "string" && !(t.start in nodes)) e(`start node "${t.start}" does not exist`);
  const optIds = new Set<string>();
  for (const [nid, raw] of Object.entries(nodes)) {
    const n = (m: string) => e(`node ${nid}: ${m}`);
    if (!ID.test(nid)) n("id must be lowercase letters, digits, - _ .");
    if (!isObj(raw)) { n("not an object"); continue; }
    if (!Array.isArray(raw.say) || raw.say.length < 1 || raw.say.length > LIMITS.sayLines) n(`say must have 1-${LIMITS.sayLines} lines`);
    else for (const line of raw.say) {
      if (typeof line !== "string" || !line.trim()) n("empty say line");
      else {
        if (line.length > LIMITS.sayChars) n(`say line over ${LIMITS.sayChars} chars`);
        const b = hasBanned(line); if (b) n(`banned word: ${b}`);
      }
    }
    for (const m of doProblems(raw.do)) n(m);
    if (Array.isArray(raw.do) && raw.do.some((a) => isDestructive(String(a)))) {
      if (raw.end !== true) n("destructive actions belong on end nodes only");
      if (NO_DESTRUCTION.includes(t.topic as string)) n(`no destructive actions in ${String(t.topic)} chats`);
    }
    if (t.topic === "earthlings" && nid !== t.start && !(Array.isArray(raw.do) && raw.do.includes("laugh"))) n('every earthlings reply laughs: add "do": ["laugh"]');
    const opts = raw.options;
    const ends = raw.end === true;
    if (ends && opts !== undefined) n("an end node must not have options");
    if (!ends && !Array.isArray(opts)) n("needs options or end:true");
    if (raw.chain !== undefined && (!ends || typeof raw.chain !== "string")) n("chain is only allowed (as a string) on end nodes");
    if (Array.isArray(opts)) {
      const most = t.topic === "everything" ? LIMITS.composedOptions : LIMITS.options;
      if (opts.length < 1 || opts.length > most) n(`options must be 1-${most}`);
      for (const o of opts) {
        if (!isObj(o) || typeof o.id !== "string" || typeof o.label !== "string" || typeof o.next !== "string") { n("option needs string id, label, next"); continue; }
        if (!ID.test(o.id)) n(`option id "${o.id}" has invalid characters`);
        if (optIds.has(o.id)) n(`duplicate option id "${o.id}"`);
        optIds.add(o.id);
        if (!o.label.trim() || o.label.length > LIMITS.labelChars) n(`option "${o.id}" label empty or over ${LIMITS.labelChars} chars`);
        const b = hasBanned(o.label); if (b) n(`banned word in option "${o.id}": ${b}`);
        if (!(o.next in nodes)) n(`option "${o.id}" points to missing node "${o.next}"`);
      }
    }
  }
  if (errs.length === 0 && t.topic !== "everything" && Object.values(nodes).filter((n) => (n as SimNode).do?.some(isDestructive)).length > 2) e("at most 2 destructive endings in one chat");
  if (STRICT.includes(t.topic as string) && errs.length === 0) { // each answer gets a reply written for it
    const into = Object.values(nodes).flatMap((n) => ((n as SimNode).options ?? []).map((o) => o.next));
    for (const nid of new Set(into.filter((x, i) => into.indexOf(x) !== i))) e(`node ${nid} is shared by several answers: give each answer its own reply`);
    if (!Object.entries(nodes).some(([nid, n]) => nid !== t.start && (n as SimNode).options)) e("needs a follow-up: at least one reply must offer answers");
  }
  // reachability + no dead ends are checked on what parsed so far
  if (typeof t.start === "string" && t.start in nodes && errs.length === 0) {
    const seen = new Set<string>(); const stack = [t.start];
    while (stack.length) {
      const id = stack.pop()!; if (seen.has(id)) continue; seen.add(id);
      for (const o of (nodes[id] as SimNode).options ?? []) stack.push(o.next);
    }
    for (const nid of names) if (!seen.has(nid)) e(`node ${nid} is unreachable from start`);
    if (![...seen].some((id) => (nodes[id] as SimNode).end)) e("no end node is reachable");
  }
  return errs;
}

/** Check a whole set: every thread valid, thread ids unique, chain targets exist, strict topics never repeat a title or opening. */
export function validateAll(threads: unknown[]): string[] {
  const errs: string[] = [];
  const ids = new Set<string>();
  for (const t of threads) {
    errs.push(...validateThread(t));
    const id = isObj(t) && typeof t.id === "string" ? t.id : null;
    if (id) { if (ids.has(id)) errs.push(`${id}: duplicate thread id`); ids.add(id); }
  }
  const taken = new Map<string, string>();
  for (const t of threads) {
    if (!isObj(t) || !STRICT.includes(t.topic as string) || !isObj(t.nodes)) continue;
    const opening = (t.nodes as Record<string, Partial<SimNode>>)[String(t.start)]?.say;
    for (const [what, text] of [["title", t.title], ["opening", Array.isArray(opening) ? opening.join(" ") : undefined]] as const) {
      if (typeof text !== "string") continue;
      const key = `${what}:${text.trim().toLowerCase()}`;
      if (taken.has(key)) errs.push(`${String(t.id)}: same ${what} as ${taken.get(key)}`); else taken.set(key, String(t.id));
    }
  }
  for (const t of threads) {
    if (!isObj(t) || !isObj(t.nodes)) continue;
    for (const [nid, n] of Object.entries(t.nodes)) {
      const c = isObj(n) ? n.chain : undefined;
      if (typeof c === "string" && c !== "random" && !ids.has(c)) errs.push(`${String(t.id)}: node ${nid} chains to unknown thread "${c}"`);
    }
  }
  return errs;
}

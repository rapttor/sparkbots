import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { validateAll, validateThread, hasBanned, TOPICS, TOPIC_INFO, SOURCES, AREAS, type SimThread } from "../src/simchat/schema";
import { pickThread, follow, shouldInitiate, chainTarget } from "../src/simchat/engine";

const dir = join(__dirname, "../src/simchat/threads");
const threads: SimThread[] = readdirSync(dir).filter((f) => f.endsWith(".json")).flatMap((f) => JSON.parse(readFileSync(join(dir, f), "utf8")) as SimThread[]);

describe("bundled simulated-chat threads", () => {
  it("has 100+ threads covering all four topics", () => {
    expect(threads.length).toBeGreaterThanOrEqual(100);
    for (const t of ["games", "cars", "life", "work"]) expect(threads.filter((x) => x.topic === t).length).toBeGreaterThanOrEqual(20);
    for (const t of ["office", "dev", "gossip"]) expect(threads.filter((x) => x.topic === t).length).toBeGreaterThanOrEqual(6);
    for (const t of TOPICS) expect(TOPIC_INFO[t].label.length).toBeGreaterThan(0); // every topic has a button
  });
  it("has grapewire rumours from every source", () => {
    const rumours = threads.filter((x) => x.topic === "grapewire");
    expect(new Set(rumours.map((x) => x.source))).toEqual(new Set(Object.keys(SOURCES)));
  });
  it("has Does-not-compute chats for every area, each with an overload moment", () => {
    const chats = threads.filter((x) => x.topic === "compute");
    expect(new Set(chats.map((x) => x.area))).toEqual(new Set(Object.keys(AREAS)));
    for (const t of chats) expect(Object.values(t.nodes).some((n) => n.do?.includes("overload")), t.id).toBe(true);
  });
  it("passes the schema validator (reachability, unique option ids, chains, PG-13 word list)", () => {
    expect(validateAll(threads)).toEqual([]);
  });
  it("option ids are unique across the whole set", () => {
    const ids = threads.flatMap((t) => Object.values(t.nodes).flatMap((n) => (n.options ?? []).map((o) => o.id)));
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("every node is reachable from its start node", () => {
    for (const t of threads) {
      const seen = new Set<string>(); const stack = [t.start];
      while (stack.length) { const id = stack.pop()!; if (seen.has(id)) continue; seen.add(id); (t.nodes[id].options ?? []).forEach((o) => stack.push(o.next)); }
      expect(Object.keys(t.nodes).filter((n) => !seen.has(n)), t.id).toEqual([]);
    }
  });
});

describe("validator catches problems", () => {
  const base = (): SimThread => ({ id: "t", topic: "life", title: "T", rating: "G", start: "a", nodes: {
    a: { say: ["hi"], options: [{ id: "o1", label: "x", next: "b" }] }, b: { say: ["bye"], end: true } } });
  const deep = (): SimThread => ({ ...base(), nodes: { // with a follow-up question, as the strict topics require
    a: { say: ["hi"], options: [{ id: "o1", label: "x", next: "b" }] },
    b: { say: ["and?"], options: [{ id: "o9", label: "z", next: "c" }] }, c: { say: ["bye"], end: true } } });
  it("accepts a good thread", () => expect(validateThread(base())).toEqual([]));
  it("flags unreachable nodes", () => { const t = base(); t.nodes.c = { say: ["x"], end: true }; expect(validateThread(t).join()).toMatch(/unreachable/); });
  it("grapewire needs a known source, its own reply per answer, and a fresh title", () => {
    const t = { ...base(), topic: "grapewire" as const };
    expect(validateThread(t).join()).toMatch(/source must be/);
    expect(validateThread({ ...base(), topic: "grapewire", source: "fax" }).join()).toMatch(/needs a follow-up/);
    const u: SimThread = { ...deep(), topic: "grapewire", source: "fax" };
    expect(validateThread(u)).toEqual([]);
    u.nodes.a.options!.push({ id: "o2", label: "y", next: "b" });
    expect(validateThread(u).join()).toMatch(/shared by several answers/);
    expect(validateThread({ ...base(), source: "fax" }).join()).toMatch(/only for grapewire/);
    expect(validateAll([{ ...t, source: "fax" }, { ...t, id: "t2", source: "fax", nodes: { a: { say: ["hi"], end: true } } }]).join()).toMatch(/same (title|opening)/);
  });
  it("compute needs a known area, a gentle rating and only the overload effect", () => {
    const t: SimThread = { ...deep(), topic: "compute", area: "crush" };
    expect(validateThread(t)).toEqual([]);
    expect(validateThread({ ...t, area: undefined }).join()).toMatch(/area must be/);
    expect(validateThread({ ...t, rating: "PG13" }).join()).toMatch(/G or PG/);
    expect(validateThread({ ...base(), area: "crush" }).join()).toMatch(/only for compute/);
    expect(validateThread({ ...t, nodes: { ...t.nodes, c: { say: ["x"], end: true, do: ["boom" as never] } } }).join()).toMatch(/unknown action/);
  });
  it("earthlings are PG13, laugh at every answer and never start unasked", () => {
    const quiet = deep().nodes;
    const t: SimThread = { ...deep(), topic: "earthlings", rating: "PG13", nodes: { a: quiet.a!, b: { ...quiet.b!, do: ["laugh"] }, c: { ...quiet.c!, do: ["laugh"] } } };
    expect(validateThread(t)).toEqual([]);
    expect(validateThread({ ...t, rating: "PG" }).join()).toMatch(/PG13/);
    expect(validateThread({ ...t, nodes: quiet }).join()).toMatch(/every earthlings reply laughs/);
    const mean = threads.filter((x) => x.topic === "earthlings"), kind = threads.filter((x) => x.topic === "life");
    expect(mean.length).toBeGreaterThanOrEqual(20);
    expect(pickThread([...mean, kind[0]!], [], () => 0)?.id).toBe(kind[0]!.id);
    expect(pickThread(mean, [], () => 0)).toBeNull();
    expect(pickThread(mean, [], () => 0, "earthlings")?.topic).toBe("earthlings");
  });
  it("flags duplicate option ids", () => { const t = base(); t.nodes.a.options!.push({ id: "o1", label: "y", next: "b" }); expect(validateThread(t).join()).toMatch(/duplicate option/); });
  it("flags missing targets, banned words and bad schema", () => {
    const t = base(); t.nodes.a.options![0].next = "zz"; expect(validateThread(t).join()).toMatch(/missing node/);
    const u = base(); u.nodes.b.say = ["what the fuck"]; expect(validateThread(u).join()).toMatch(/banned/);
    expect(validateThread({ id: "x" }).length).toBeGreaterThan(0);
    expect(hasBanned("a classic assassin")).toBeNull();
  });
});

describe("engine", () => {
  it("has at least 50 chats in every written topic, each with its own title", () => {
    for (const topic of TOPICS.filter((t) => t !== "everything")) expect(threads.filter((t) => t.topic === topic).length, topic).toBeGreaterThanOrEqual(50);
    expect(new Set(threads.map((t) => t.title.toLowerCase())).size).toBe(threads.length);
  });
  it("prefers unseen threads and follows options", () => {
    const first = threads[0];
    expect(pickThread(threads, threads.filter((t) => t !== first).map((t) => t.id), () => 0)?.id).toBe(first.id);
    const o = first.nodes[first.start].options![0];
    expect(follow(first, first.start, o.id)?.id).toBe(o.next);
    expect(follow(first, first.start, "nope")).toBeNull();
  });
  it("does not repeat a recent chat while the topic has others, then takes the longest ago", () => {
    const pool = threads.filter((t) => t.id.startsWith("office-a-")), ids = pool.map((t) => t.id); // six chats, so "recent" can cover them all
    for (let k = 0; k < 20; k++) expect(pickThread(pool, [], Math.random, "office", ids.slice(1))?.id).toBe(ids[0]);
    expect(pickThread(pool, ids, () => 0, "office", [ids[3]!, ids[0]!, ids[1]!, ids[2]!, ids[4]!, ids[5]!])?.id).toBe(ids[3]);
  });
  it("chains to a same-topic thread", () => {
    const t = threads[0];
    expect(chainTarget({ say: [], end: true, chain: "random" }, t, threads, [])?.topic).toBe(t.topic);
  });
  it("initiates only when idle long enough, off cooldown, and the roll hits", () => {
    expect(shouldInitiate({ idleMs: 120_000, sinceLastMs: 700_000, roll: 0.1 })).toBe(true);
    expect(shouldInitiate({ idleMs: 10_000, sinceLastMs: 700_000, roll: 0.1 })).toBe(false);
    expect(shouldInitiate({ idleMs: 120_000, sinceLastMs: 1000, roll: 0.1 })).toBe(false);
    expect(shouldInitiate({ idleMs: 120_000, sinceLastMs: 700_000, roll: 0.9 })).toBe(false);
  });
});

describe("no network at runtime", () => {
  it("simchat sources never reference fetch, XHR, WebSocket or http URLs", () => {
    const src = join(__dirname, "../src/simchat");
    for (const f of readdirSync(src).filter((x) => /\.tsx?$/.test(x))) {
      const text = readFileSync(join(src, f), "utf8");
      expect(text, f).not.toMatch(/\bfetch\s*\(|XMLHttpRequest|new WebSocket|EventSource|sendBeacon|https?:\/\//);
    }
  });
});

import { step, typedChars, typingMs, AUTO_DELAY_MS, AGAIN_DELAY_MS, distanceStep, optionForKey, revealFrom, NEAR, FAR, ARM_TIMEOUT_MS } from "../src/simchat/pacing";

describe("pacing", () => {
  const base = { len: 30, speed: "normal" as const, auto: true, hasOptions: false };
  it("types at the configured speed (30 chars/s normal, instant shows all)", () => {
    expect(typedChars(1000, 100, "normal")).toBe(30);
    expect(typedChars(0, 100, "normal")).toBe(0);
    expect(typedChars(5, 100, "instant")).toBe(100);
    expect(typingMs(30, "normal")).toBe(1000);
  });
  it("auto-advances to the next agent line 3 s after typing finished, not before", () => {
    expect(step({ ...base, elapsedMs: 1000 + AUTO_DELAY_MS - 1, next: "bot" }).advance).toBe(false);
    expect(step({ ...base, elapsedMs: 1000 + AUTO_DELAY_MS, next: "bot" }).advance).toBe(true);
  });
  it("manual mode never auto-advances but offers continue", () => {
    const o = step({ ...base, auto: false, elapsedMs: 60_000, next: "bot" });
    expect(o.advance).toBe(false); expect(o.canContinue).toBe(true);
  });
  it("my own line follows as soon as the previous one is done; no continue while typing", () => {
    expect(step({ ...base, elapsedMs: 1000, next: "me" }).advance).toBe(true);
    expect(step({ ...base, elapsedMs: 200, next: "bot" }).canContinue).toBe(false);
  });
  it("carries on by itself after the last line of a chat, or offers continue in manual mode", () => {
    const end = { ...base, next: null };
    expect(step({ ...end, elapsedMs: 1000 + AGAIN_DELAY_MS - 1 }).carryOn).toBe(false);
    expect(step({ ...end, elapsedMs: 1000 + AGAIN_DELAY_MS }).carryOn).toBe(true);
    expect(step({ ...end, auto: false, elapsedMs: 60_000 })).toMatchObject({ carryOn: false, canContinue: true });
    expect(step({ ...end, hasOptions: true, elapsedMs: 60_000 })).toMatchObject({ carryOn: false, canContinue: false, showOptions: true });
  });
  it("shows options only on the last, finished line", () => {
    expect(step({ ...base, hasOptions: true, elapsedMs: 5000, next: null }).showOptions).toBe(true);
    expect(step({ ...base, hasOptions: true, elapsedMs: 100, next: null }).showOptions).toBe(false);
    expect(step({ ...base, hasOptions: true, elapsedMs: 5000, next: "bot" }).showOptions).toBe(false);
  });
  it("distance rule has hysteresis and a grace period", () => {
    expect(distanceStep(FAR + 1, false, 1000)).toEqual({ armed: false, end: false });   // opened from afar, still flying in
    expect(distanceStep(NEAR - 1, false, 1000)).toEqual({ armed: true, end: false });
    expect(distanceStep((NEAR + FAR) / 2, true, 1000).end).toBe(false);                   // between: no flicker
    expect(distanceStep(FAR + 0.1, true, 1000).end).toBe(true);
    expect(distanceStep(FAR + 1, false, ARM_TIMEOUT_MS + 1).end).toBe(true);
  });
  it("keys 1-9 pick options; others do not", () => {
    expect(optionForKey("2", 3)).toBe(1); expect(optionForKey("4", 3)).toBe(-1); expect(optionForKey("0", 3)).toBe(-1); expect(optionForKey("a", 3)).toBe(-1);
  });
  it("reveals unread lines one by one, else repeats the last line", () => {
    expect(revealFrom(10, 3)).toBe(7); expect(revealFrom(10, 0)).toBe(9); expect(revealFrom(0, 0)).toBe(0);
  });
});

import { composeThread, seedOf, OFFER, type Pools } from "../src/simchat/compose";
import { validatePools, NODE_DO, DESTRUCTIVE, EFFECT_DO, CLIP_DO, isDestructive } from "../src/simchat/schema";
import { FX, shapeScale } from "../src/world/fx";
import { clipById } from "../src/world/clips";
import { ACTIONS } from "../src/world/actions";

describe("Answer to Everything (composed chats)", () => {
  const pools = JSON.parse(readFileSync(join(dir, "../pools/everything.json"), "utf8")) as Pools;
  it("has valid pools whose breakdowns include destructions", () => {
    expect(validatePools(pools)).toEqual([]);
    expect(pools.ways.flatMap((w) => w.ends.flatMap((e) => e.do ?? [])).filter(isDestructive).length).toBeGreaterThanOrEqual(7);
  });
  it("composes valid chats: five questions, five ways each, a breakdown for every way", () => {
    for (let seed = 0; seed < 300; seed++) {
      const t = composeThread(pools, seed);
      expect(validateThread(t), t.id).toEqual([]);
      const asked = t.nodes.a!.options!;
      expect(new Set(asked.map((o) => o.label)).size).toBe(OFFER);
      for (const o of asked) expect(new Set(t.nodes[o.next]!.options!.map((w) => w.label)).size).toBe(OFFER);
    }
  });
  it("rebuilds the same chat from its id and differs between seeds", () => {
    const t = composeThread(pools, 42);
    expect(composeThread(pools, seedOf(t.id)!.seed, seedOf(t.id)!.follow)).toEqual(t);
    const more = composeThread(pools, 42, true);
    expect(seedOf(more.id)).toEqual({ seed: 42, follow: true });
    expect(pools.again).toContain(more.nodes.a!.say[0]);
    expect(composeThread(pools, 43)).not.toEqual(t);
    expect(seedOf("cars-a-01")).toBeNull();
  });
  it("flags bad pools, including words about suicide", () => {
    expect(validatePools({ ...pools, openers: [] }).join()).toMatch(/openers/);
    const ways = pools.ways.map((w, i) => (i ? w : { ...w, ends: [{ say: ["suicide"], do: ["boom"] }, ...w.ends] }));
    const errs = validatePools({ ...pools, ways }).join();
    expect(errs).toMatch(/banned word/); expect(errs).toMatch(/unknown action/);
  });
});

describe("robot actions", () => {
  it("every effect, clip and destruction a chat may ask for exists", () => {
    for (const a of [...EFFECT_DO, ...Object.keys(DESTRUCTIVE)]) expect(FX[a], a).toBeTruthy();
    for (const a of CLIP_DO) expect(clipById(a), a).toBeTruthy();
  });
  it("chats can use everything in the Perform menu, but no destruction is in it", () => {
    for (const a of ACTIONS.filter((x) => x.kind === "fx" && x.key !== "f")) {
      const name = a.label.toLowerCase().replace("high-5", "high-five");
      expect(NODE_DO as readonly string[], a.label).toContain(name);
    }
    expect(ACTIONS.some((a) => isDestructive(a.label.toLowerCase()))).toBe(false);
  });
  it("a destroyed robot always gets its shape back", () => {
    for (const shape of ["flat", "melt", "shrink", "gone"] as const) expect(shapeScale(shape, 0.999)).toMatchObject({ w: expect.closeTo(1, 1), h: expect.closeTo(1, 1) });
    expect(shapeScale("flat", 0.5).h).toBeLessThan(0.2);
  });
  it("destructions only end chats, and never gentle ones", () => {
    const t: SimThread = { id: "t", topic: "life", title: "T", rating: "G", start: "a", nodes: { a: { say: ["hi"], options: [{ id: "o1", label: "x", next: "b" }] }, b: { say: ["bye"], end: true, do: ["meteor"] } } };
    expect(validateThread(t)).toEqual([]);
    expect(validateThread({ ...t, nodes: { ...t.nodes, a: { ...t.nodes.a!, do: ["meteor"] } } }).join()).toMatch(/end nodes only/);
    expect(validateThread({ ...t, topic: "botsturn" }).join()).toMatch(/no destructive/);
  });
});

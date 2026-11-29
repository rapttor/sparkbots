/** "Answer to Everything": chats put together at random from pools (openers, questions, ways to mean them, breakdowns),
 *  as an ordinary SimThread, so the chat window needs nothing special. The same seed always gives the same chat, so a
 *  composed chat in the history can be rebuilt after a reload. Pure: no network, no DOM, no node APIs. */
import type { NodeDo, SimNode, SimThread } from "./schema";

export interface PoolEnd { say: string[]; do?: NodeDo[] }
export interface PoolWay { id: string; label: string; ends: PoolEnd[] }
export interface PoolQuestion { id: string; text: string; special?: string[] }
export interface Pools { openers: string[]; again: string[]; howMean: string[]; questions: PoolQuestion[]; ways: PoolWay[] }

export const COMPOSED_PREFIX = "everything-x-";
/** The same, but picking the conversation up again: it opens with an "again" line instead of a greeting. */
export const FOLLOW_PREFIX = "everything-n-";
/** How many questions are offered, and how many ways to mean the chosen one. */
export const OFFER = 5;

/** Small seeded generator (mulberry32). */
function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const one = <T>(list: T[], rnd: () => number): T => list[Math.floor(rnd() * list.length)]!;
function some<T>(list: T[], n: number, rnd: () => number): T[] {
  const left = [...list], out: T[] = [];
  while (out.length < n && left.length) out.push(left.splice(Math.floor(rnd() * left.length), 1)[0]!);
  return out;
}

export function composeThread(pools: Pools, seed: number, follow = false): SimThread {
  const rnd = seeded(seed), id = `${follow ? FOLLOW_PREFIX : COMPOSED_PREFIX}${seed >>> 0}`;
  const nodes: Record<string, SimNode> = {};
  const questions = some(pools.questions, OFFER, rnd);
  nodes.a = { say: [one(follow ? pools.again : pools.openers, rnd)], options: questions.map((q, i) => ({ id: `${id}-q${i + 1}`, label: q.text, next: `q${i + 1}` })) };
  questions.forEach((q, i) => {
    const ways = some(pools.ways, OFFER, rnd), ask = one(pools.howMean, rnd);
    nodes[`q${i + 1}`] = { say: q.special?.length ? [one(q.special, rnd), ask] : [ask], options: ways.map((w, j) => ({ id: `${id}-q${i + 1}w${j + 1}`, label: w.label, next: `e${i + 1}_${j + 1}` })) };
    ways.forEach((w, j) => { const end = one(w.ends, rnd); nodes[`e${i + 1}_${j + 1}`] = { say: end.say, ...(end.do ? { do: end.do } : {}), end: true, chain: "random" }; });
  });
  return { id, topic: "everything", title: questions[0]?.text ?? "Anything", rating: "PG", start: "a", nodes };
}

/** The seed inside a composed thread id, or null for any other id. */
export function seedOf(id: string): { seed: number; follow: boolean } | null {
  const prefix = [COMPOSED_PREFIX, FOLLOW_PREFIX].find((p) => id.startsWith(p));
  if (!prefix) return null;
  const seed = Number(id.slice(prefix.length));
  return Number.isInteger(seed) && seed >= 0 ? { seed, follow: prefix === FOLLOW_PREFIX } : null;
}

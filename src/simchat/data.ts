import { TOPICS, type SimThread, type Rating, type Topic } from "./schema";
import type { ChatFilter } from "./settings";
import { composeThread, seedOf, type Pools } from "./compose";
import everything from "./pools/everything.json";

/** Every bundled thread file (src/simchat/threads/*.json, each a JSON array). Bundled at build time: no fetches at runtime. */
const files = import.meta.glob("./threads/*.json", { eager: true, import: "default" }) as Record<string, unknown>;
export const ALL_THREADS: SimThread[] = Object.values(files).flatMap((f) => (Array.isArray(f) ? (f as SimThread[]) : []));
const BY_ID = new Map(ALL_THREADS.map((t) => [t.id, t]));
const POOLS = everything as unknown as Pools;
export function threadById(id: string): SimThread | undefined {
  const made = seedOf(id);
  return made ? composeThread(POOLS, made.seed, made.follow) : BY_ID.get(id);
}
/** A new "Answer to Everything" chat, put together on the spot: of a few tries, the one that repeats the fewest questions
 *  offered in the `recent` chats. `follow` = the agent is carrying on, so no greeting. */
export function freshComposed(follow = false, recent: string[] = [], rng: () => number = Math.random): SimThread {
  const asked = (t: SimThread) => t.nodes[t.start]?.options?.map((o) => o.label) ?? [];
  const lately = new Set(recent.filter((id) => seedOf(id)).slice(-6).flatMap((id) => asked(threadById(id)!)));
  let best: SimThread | null = null, repeats = Infinity;
  for (let i = 0; i < 12 && repeats > 0; i++) {
    const t = composeThread(POOLS, Math.floor(rng() * 4294967296), follow), n = asked(t).filter((q) => lately.has(q)).length;
    if (n < repeats) { best = t; repeats = n; }
  }
  return best!;
}

const ALLOWED: Record<ChatFilter, Rating[]> = { family: ["G", "PG"], pg13: ["G", "PG", "PG13"] };
export const allowedThreads = (filter: ChatFilter, pool: SimThread[] = ALL_THREADS): SimThread[] => pool.filter((t) => ALLOWED[filter].includes(t.rating));
/** Topics that have something to say under this filter (composed topics always do). */
export const topicsFor = (filter: ChatFilter): Topic[] => TOPICS.filter((tp) => tp === "everything" || allowedThreads(filter).some((t) => t.topic === tp));

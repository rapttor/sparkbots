import { OPT_IN, type SimNode, type SimThread } from "./schema";

/** How many of the latest chats (with any agent) are not told again while there is something else to say. */
export const RECENT = 20;

/** Pick a thread: never one of the `recent` ones if the topic has others, then one the agent has not had yet (once everything
 *  was seen, the oldest-seen is reused). `rng` returns [0,1). */
export function pickThread(pool: SimThread[], seen: string[], rng: () => number = Math.random, topic?: string, recent: string[] = []): SimThread | null {
  const scoped = topic ? pool.filter((t) => t.topic === topic) : [];
  const list = scoped.length ? scoped : pool.filter((t) => !OPT_IN.includes(t.topic)); // opt-in topics only when asked for
  if (!list.length) return null;
  const rested = list.filter((t) => !recent.includes(t.id));
  if (!rested.length) return [...list].sort((a, b) => recent.lastIndexOf(a.id) - recent.lastIndexOf(b.id))[0]!; // a small topic: the longest ago
  const fresh = rested.filter((t) => !seen.includes(t.id));
  if (fresh.length) return fresh[Math.floor(rng() * fresh.length)]!;
  const oldest = [...rested].sort((a, b) => seen.lastIndexOf(a.id) - seen.lastIndexOf(b.id));
  return oldest[0];
}

/** Resolve a node's `chain` into the next thread to start (or null). "random" prefers the same topic. */
export function chainTarget(node: SimNode, from: SimThread, pool: SimThread[], seen: string[], rng: () => number = Math.random, recent: string[] = []): SimThread | null {
  if (!node.chain) return null;
  if (node.chain === "random") return pickThread(pool.filter((t) => t.id !== from.id), seen, rng, from.topic, recent);
  return pool.find((t) => t.id === node.chain) ?? null;
}

/** Follow an option: returns the next node, or null if the option does not belong to the node. */
export function follow(thread: SimThread, nodeId: string, optionId: string): { id: string; node: SimNode } | null {
  const opt = thread.nodes[nodeId]?.options?.find((o) => o.id === optionId);
  const node = opt ? thread.nodes[opt.next] : undefined;
  return opt && node ? { id: opt.next, node } : null;
}

/** An idle agent may start a thread: decide from the elapsed quiet time. Pure so it is testable. */
export function shouldInitiate(opts: { idleMs: number; sinceLastMs: number; minIdleMs?: number; cooldownMs?: number; roll: number; chance?: number }): boolean {
  const { idleMs, sinceLastMs, minIdleMs = 90_000, cooldownMs = 600_000, roll, chance = 0.25 } = opts;
  return idleMs >= minIdleMs && sinceLastMs >= cooldownMs && roll < chance;
}

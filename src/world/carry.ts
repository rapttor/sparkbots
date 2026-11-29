import type { Roam } from "./roam";
import { carryAt, droneSeconds, type P2 } from "./games/transport";

/** A drone ride: to a game table, or back to the desk for a talk about work. Purely visual; the drones are drawn in `games/GamesLayer.tsx`. */
export interface Carry { from: P2; to: P2; t: number; dur: number; keep: (r: Roam) => boolean }
/** Agents in the air right now (id -> ride). */
export const carries = new Map<string, Carry>();
/** Who is being carried right now (for tests and the console). */
export const carriedIds = (): string[] => [...carries.keys()];
/** Farther than this from its desk, an agent called to talk is flown there instead of running. */
export const TALK_FAR_M = 10;

/** Pick an agent up and fly it to `to`. `keep` turning false drops the ride (e.g. its game was called off). */
export function carry(id: string, r: Roam, to: P2, keep: Carry["keep"] = () => true): void {
  const from = { x: r.x, z: r.z };
  carries.set(id, { from, to: { x: to.x, z: to.z }, t: 0, dur: droneSeconds(Math.hypot(to.x - from.x, to.z - from.z)), keep });
}

/** Moves every carried agent along its ride and sets it down at the end. Call once per frame. */
export function stepCarries(dt: number, roams: Map<string, Roam>): void {
  for (const [id, c] of carries) {
    const r = roams.get(id);
    if (!r || !c.keep(r)) { carries.delete(id); continue; }
    c.t += dt;
    const done = c.t >= c.dur, p = done ? c.to : carryAt(c.from, c.to, c.t / c.dur);
    r.x = r.tx = p.x; r.z = r.tz = p.z; r.moving = true;
    if (done) carries.delete(id);
  }
}

/** How high above the floor a carried agent hangs (0 when it is not carried). */
export function carryLift(id: string): number {
  const c = carries.get(id);
  return c ? Math.max(0, carryAt(c.from, c.to, c.t / c.dur).y - 0.1) : 0;
}

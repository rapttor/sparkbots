/** What the robot does while it says a chat line (the `do` list of a node). Cosmetic only: it moves the cartoon robot and
 *  never touches a session. Everything is undone when the chat ends, which happens at once when real work arrives. */
import { FX, playFx } from "../world/fx";
import { clipById } from "../world/clips";
import { playBeam } from "../world/teleport";
import { clearLook, poiOfZone, roams, setLook, type Roam } from "../world/roam";
import { isDestructive, type NodeDo } from "./schema";

const AWAY_MAX_MS = 30_000;
const CLIP_MS = 4000;
const looked = new Set<string>();                       // sleepers woken here to act out a clip
const away = new Map<string, number>();                 // chat agent that left your side on purpose -> deadline
const mine = new Map<string, Roam["errand"]>();         // errands started here, so only those are cancelled
const timers = new Map<string, ReturnType<typeof setTimeout>[]>();
const later = (id: string, ms: number, fn: () => void) => timers.set(id, [...(timers.get(id) ?? []), setTimeout(fn, ms)]);

/** True while the agent is off acting: walking away must not end the chat then. Ends once it is back within reach. */
export function isAway(id: string, near: boolean, now = performance.now()): boolean {
  const until = away.get(id);
  if (until === undefined) return false;
  if (now > until || (near && !roams.get(id)?.errand && now > until - AWAY_MAX_MS + 1500)) { away.delete(id); return false; }
  return true;
}

function walk(id: string, x: number, z: number, hold: number): void {
  const r = roams.get(id); if (!r) return;
  const errand = { x, z, done: () => {}, hold };
  r.errand = errand; r.visit = null; r.game = null; mine.set(id, errand);
}
const leave = (id: string) => away.set(id, performance.now() + AWAY_MAX_MS);

/** Other idle robots near the agent run over to have a look. */
function gather(id: string): void {
  const me = roams.get(id); if (!me) return;
  const others = [...roams.entries()].filter(([k, r]) => k !== id && r.mode === "wander" && !r.errand && !r.game)
    .sort((a, b) => Math.hypot(a[1].x - me.x, a[1].z - me.z) - Math.hypot(b[1].x - me.x, b[1].z - me.z)).slice(0, 3);
  others.forEach(([k], i) => { const a = (i / 3) * Math.PI * 2; walk(k, me.x + Math.sin(a) * 1.4, me.z + Math.cos(a) * 1.4, 4000); });
}

export function perform(id: string, actions: readonly NodeDo[]): void {
  const r = roams.get(id);
  for (const a of actions) {
    const fx = FX[a];
    if (fx) {
      playFx(a, id);
      if (r && isDestructive(a)) { r.errand = null; r.down = performance.now() + fx.ms; r.awakeUntil = r.down + 2000; } // it stays put while it happens
      continue;
    }
    if (!r) continue;
    if (clipById(a)) {
      const now = performance.now();
      r.awakeUntil = Math.max(r.awakeUntil, now + CLIP_MS);
      setLook(id, "idle", false, CLIP_MS); looked.add(id);
      r.clip = { id: a, t0: now / 1000, until: (now + CLIP_MS) / 1000 };
      continue;
    }
    if (a.startsWith("walk:")) { const p = poiOfZone(a.slice(5)); if (p) { leave(id); walk(id, p.x, p.z, 3000); } }
    else if (a === "gather") gather(id);
    else if (a === "flee") { const t = Math.random() * Math.PI * 2; leave(id); walk(id, r.x + Math.sin(t) * 10, r.z + Math.cos(t) * 10, 800); }
    else if (a === "play-dead") r.down = performance.now() + 5000;
    else if (a === "beam-out") {
      const back = { x: r.x, z: r.z }, p = poiOfZone("data-room");
      if (!p) continue;
      const jump = (to: { x: number; z: number }) => { playBeam(r.x, r.z, "out"); r.x = r.tx = to.x; r.z = r.tz = to.z; playBeam(r.x, r.z, "in"); };
      leave(id); jump(p); r.down = performance.now() + 2500; later(id, 2600, () => jump(back));
    }
  }
}

/** Still busy with an act (on its way somewhere, or playing dead): the next chat can wait. */
export function isBusy(id: string, now = performance.now()): boolean {
  const r = roams.get(id);
  return !!r && ((!!r.errand && r.errand === mine.get(id)) || (r.down ?? 0) > now);
}

/** The chat is over (you left, or real work arrived): stop acting at once. */
export function stopActs(id: string): void {
  for (const t of timers.get(id) ?? []) clearTimeout(t);
  timers.delete(id); away.delete(id);
  const r = roams.get(id); if (r) r.down = 0;
  if (looked.delete(id)) { clearLook(id); if (r) r.clip = null; }
  for (const [k, errand] of mine) { const o = roams.get(k); if (o && o.errand === errand) o.errand = null; mine.delete(k); }
}

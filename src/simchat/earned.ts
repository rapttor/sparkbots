/** Which destructive reactions you have earned by getting a water cooler chat to one (browser-local). */
import { isDestructive, type Destruction } from "./schema";

const KEY = "ao.simchat.earned";
let cache: Destruction[] | null = null;
export function earned(): Destruction[] {
  if (cache) return cache;
  try { const j = JSON.parse(localStorage.getItem(KEY) ?? "[]") as unknown; cache = Array.isArray(j) ? j.filter((x): x is Destruction => typeof x === "string" && isDestructive(x)) : []; } catch { cache = []; }
  return cache;
}
/** Record one; true the first time. */
export function earn(a: Destruction): boolean {
  if (earned().includes(a)) return false;
  cache = [...earned(), a];
  try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* private mode */ }
  return true;
}

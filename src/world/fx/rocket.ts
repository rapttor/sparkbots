import type { FxKind } from "../fx";
/** Earned in a water cooler chat: the robot leaves through the ceiling and comes back down. Cosmetic only. */
const rocket: FxKind = {
  id: "rocket", ms: 3600,
  pose: { hop: 9, spin: Math.PI * 8, shake: 0.06, armUp: 1.0 },
  particles: { count: 14, colors: ["#ff8a3d", "#ffd93d", "#e8ecf4"], size: 0.12, spread: 0.6, rise: -0.6 },
  flash: { color: "#ffd93d", size: 0.8 },
};
export default rocket;

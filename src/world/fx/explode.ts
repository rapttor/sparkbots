import type { FxKind } from "../fx";
/** Earned in a water cooler chat: the robot bursts apart and is back a moment later. Cosmetic only. */
const explode: FxKind = {
  id: "explode", ms: 3400,
  pose: { shake: 0.2, shape: "gone", tint: "#ff8a3d" },
  particles: { count: 14, colors: ["#ff8a3d", "#ffd93d", "#6b7280"], size: 0.22, spread: 3.2, rise: 0.8, gravity: 2.4 },
  flash: { color: "#ffb020", size: 2.4 },
};
export default explode;

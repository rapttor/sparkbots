import type { FxKind } from "../fx";
/** Earned in a water cooler chat: a rock from the sky flattens the robot. Cosmetic only. */
const meteor: FxKind = {
  id: "meteor", ms: 3800,
  pose: { shape: "flat", tint: "#ff6b35" },
  drop: { color: "#8b5a3c", size: 0.9 },
  particles: { count: 14, colors: ["#ff6b35", "#ffd93d", "#8b5a3c"], size: 0.14, spread: 2.4, rise: 0.2 },
  flash: { color: "#ff8a3d", size: 1.4 },
};
export default meteor;

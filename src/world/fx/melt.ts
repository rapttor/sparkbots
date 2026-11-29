import type { FxKind } from "../fx";
/** Earned in a water cooler chat: the robot melts into a puddle and sets again. Cosmetic only. */
const melt: FxKind = {
  id: "melt", ms: 4200,
  pose: { shape: "melt", tint: "#ff7a45", wiggle: 0.05 },
  particles: { count: 10, colors: ["#ff7a45", "#e8ecf4"], size: 0.08, spread: 0.8, rise: 0.7 },
};
export default melt;

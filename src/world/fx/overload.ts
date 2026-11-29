import type { FxKind } from "../fx";
/** A water cooler chat the robot cannot process ("Does not compute"): it shakes, glows hot and steams. Cosmetic only. */
const overload: FxKind = {
  id: "overload", ms: 3200,
  pose: { shake: 0.12, wiggle: 0.12, tint: "#ff7a45", armUp: 0.6 },
  particles: { count: 22, colors: ["#e8ecf4", "#c3cbdb", "#ffffff"], size: 0.055, spread: 0.45, rise: 1.5 },
};
export default overload;

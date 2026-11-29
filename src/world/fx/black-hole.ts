import type { FxKind } from "../fx";
/** Earned in a water cooler chat: the robot spins into a point and pops back out. Cosmetic only. */
const blackHole: FxKind = {
  id: "black-hole", ms: 3600,
  pose: { shape: "shrink", spin: Math.PI * 14, tint: "#4c1d95" },
  particles: { count: 14, colors: ["#7c3aed", "#1e1b4b", "#c084fc"], size: 0.12, spread: -0.2, rise: 0.1 },
  flash: { color: "#2e1065", size: 1.3 },
};
export default blackHole;

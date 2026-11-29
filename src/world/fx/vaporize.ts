import type { FxKind } from "../fx";
/** Earned in a water cooler chat: one bolt, a puff, no robot (for a moment). Cosmetic only. */
const vaporize: FxKind = {
  id: "vaporize", ms: 3200,
  pose: { shape: "gone", shake: 0.16, tint: "#7dd3ff" },
  particles: { count: 14, colors: ["#e8ecf4", "#7dd3ff"], size: 0.09, spread: 1.0, rise: 2.0 },
  flash: { color: "#bfe9ff", size: 1.6 },
  bolt: true,
};
export default vaporize;

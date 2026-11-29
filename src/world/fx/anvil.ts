import type { FxKind } from "../fx";
/** Earned in a water cooler chat: a very heavy anvil arrives. Cosmetic only. */
const anvil: FxKind = {
  id: "anvil", ms: 3200,
  pose: { shape: "flat" },
  drop: { color: "#2b303b", size: 0.75 },
  particles: { count: 8, colors: ["#c3cbdb", "#8591a5"], size: 0.09, spread: 1.4, rise: 0.1 },
};
export default anvil;

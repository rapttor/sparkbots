import type { FxKind } from "../fx";
/** The robot is laughing at you ("Earthlings" chats): it bounces, rocks and sheds little sparks. Cosmetic only. */
const laugh: FxKind = {
  id: "laugh", ms: 2200,
  pose: { hop: 0.25, shake: 0.05, wiggle: 0.28, armUp: 0.4 },
  particles: { count: 8, colors: ["#ffd93d", "#7dd3ff"], size: 0.06, spread: 0.9, rise: 0.8 },
};
export default laugh;

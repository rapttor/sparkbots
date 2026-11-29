import { beforeEach, describe, expect, it } from "vitest";
import { carries, carriedIds, carry, carryLift, stepCarries } from "../src/world/carry";
import type { Roam } from "../src/world/roam";

const bot = (x: number, z: number): Roam => ({ x, z, tx: x, tz: z, wait: 0, ry: 0, lying: false, moving: false, mode: "wander", awakeUntil: 0, flash: false, angle: 0, clip: null, icon: "", errand: null, visit: null });

describe("drone carry", () => {
  beforeEach(() => carries.clear());
  it("lifts the agent, flies it to the spot and sets it down", () => {
    const r = bot(0, 0), roams = new Map([["a", r]]);
    carry("a", r, { x: 27, z: 0 }); // 3 s
    stepCarries(1.5, roams);
    expect(r.x).toBeGreaterThan(5);
    expect(r.x).toBeLessThan(22);
    expect(carryLift("a")).toBeGreaterThan(1);
    stepCarries(2, roams);
    expect([r.x, r.z]).toEqual([27, 0]);
    expect(carriedIds()).toEqual([]);
    expect(carryLift("a")).toBe(0);
  });
  it("drops the ride when it is called off", () => {
    const r = bot(0, 0), roams = new Map([["a", r]]);
    carry("a", r, { x: 20, z: 0 }, (q) => !!q.game);
    stepCarries(0.1, roams);
    expect(carriedIds()).toEqual([]);
    expect(r.x).toBe(0);
  });
});

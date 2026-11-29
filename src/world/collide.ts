export interface Vec2 { x: number; z: number }
export interface Aabb { minX: number; maxX: number; minZ: number; maxZ: number }

export const DESK_W = 2.2;
export const DESK_D = 1.0;

export function deskBoxes(desks: Vec2[]): Aabb[] {
  return desks.map((d) => ({ minX: d.x - DESK_W / 2, maxX: d.x + DESK_W / 2, minZ: d.z - DESK_D / 2, maxZ: d.z + DESK_D / 2 }));
}

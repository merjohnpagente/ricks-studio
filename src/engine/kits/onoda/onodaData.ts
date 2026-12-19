// Lubang Island / Tokyo bookshop set layout - pure data (no three/React): used by jungle.tsx (render), stage.ts and the checkers.
// World: jungle clearing around x -12..10, z -8..8. Beach to the -x side (sand x -30..-18, sea x < -30).
// Tokyo bookshop interior x 26..33.5, z 0..7.5 (back wall z = 0). Camera usually on +z.
export type V3 = [number, number, number];
export type Box = [number, number, number, number, number, number, string];   // x0,x1,y0,y1,z0,z1,name

export const HUT: V3 = [-7.5, 0, -3.8];          // bamboo hut (3.4 x 2.6)
export const BIG: V3 = [-1.6, 0, -7.2];          // the big jungle tree
export const FIRE: V3 = [-4.4, 0, 1.0];          // campfire
export const TABLE: V3 = [-6.2, 0, 2.6];         // map / radio table
export const SIGN: V3 = [-19.6, 0, 3.2];         // LUBANG ISLAND sign near the shore
export const BOAT: V3 = [-28.5, 0, 7.0];         // outrigger on the sand
export const ROCK: V3 = [14.5, 0, 0.5];          // the ridge rock (Suzuki arrives)
export const GRAVES: V3[] = [[-10.2, 0, -1.4], [-11.0, 0, -2.6], [-9.5, 0, -3.1]];
export const PALMS: V3[] = [[-13.5, 0, -5], [-11.5, 0, 5], [2.5, 0, -4.5], [6.5, 0, 2.5], [-15, 0, 0.5], [9.5, 0, -6], [-17.5, 0, -6.5], [4.5, 0, 6.5]];
export const BUSHES: V3[] = [[1.2, 0, -2.2], [-13.2, 0, 7.4], [7.8, 0, 4.4], [-3.2, 0, -6.0]];   // none on the +z camera lane (z 3.5..12, x -12..8) or on a walking path
export const SHOP = {x0: 26, x1: 33.5, z1: 7.5, h: 4.0};
export const COUNTER: V3 = [29.2, 0, 4.6];       // bookshop counter
export const SHELVES: V3[] = [[26.2, 0, 0.6], [26.2, 0, 3.4], [32.6, 0, 1.2]];

export function onodaSolids(): Box[] {
  const o: Box[] = [];
  o.push([HUT[0] - 1.7, HUT[0] + 1.7, 0, 2.6, HUT[2] - 1.3, HUT[2] + 1.3, 'hut']);
  o.push([BIG[0] - 0.45, BIG[0] + 0.45, 0, 9, BIG[2] - 0.45, BIG[2] + 0.45, 'big tree']);
  for (const p of PALMS) o.push([p[0] - 0.22, p[0] + 0.22, 0, 7, p[2] - 0.22, p[2] + 0.22, 'palm']);
  o.push([TABLE[0] - 0.6, TABLE[0] + 0.6, 0, 0.8, TABLE[2] - 0.45, TABLE[2] + 0.45, 'table']);
  o.push([SIGN[0] - 0.5, SIGN[0] + 0.5, 0, 2.2, SIGN[2] - 0.15, SIGN[2] + 0.15, 'sign']);
  o.push([BOAT[0] - 2.0, BOAT[0] + 2.0, 0, 0.9, BOAT[2] - 0.8, BOAT[2] + 0.8, 'boat']);
  o.push([ROCK[0] - 1.4, ROCK[0] + 1.4, 0, 2.2, ROCK[2] - 1.2, ROCK[2] + 1.2, 'rock']);
  o.push([SHOP.x0 - 0.2, SHOP.x1, 0, SHOP.h, -0.4, 0, 'shop back wall'], [SHOP.x0 - 0.2, SHOP.x0, 0, SHOP.h, -0.4, SHOP.z1, 'shop left wall']);
  o.push([COUNTER[0] - 1.2, COUNTER[0] + 1.2, 0, 1.05, COUNTER[2] - 0.35, COUNTER[2] + 0.35, 'counter']);
  for (const s of SHELVES) o.push([s[0] - 0.35, s[0] + 0.35, 0, 2.6, s[2] - 0.9, s[2] + 0.9, 'shelf']);
  for (const g of GRAVES) o.push([g[0] - 0.18, g[0] + 0.18, 0, 0.9, g[2] - 0.12, g[2] + 0.12, 'grave']);
  return o;
}

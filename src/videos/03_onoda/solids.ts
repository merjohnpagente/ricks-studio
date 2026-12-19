// SOLIDS for the checkers - "Onoda" (Lubang jungle + bookshop) + gate waivers (every waiver needs a reason the user accepted).
import {onodaSolids, BUSHES} from '../../engine/kits/onoda/onodaData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...onodaSolids(), ...BUSHES.map(([x, , z]): Box => [x - 1.4, x + 1.4, 0, 2.0, z - 1.4, z + 1.4, 'bush'])];
export const LOGIC_SOLIDS: Box[] = onodaSolids().filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];

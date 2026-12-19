// LOOK - "Onoda": daylight in the Lubang jungle; the Tokyo bookshop is a practical-lit interior.
import type {Tod} from '../../engine/look/look';
import {SHOP} from '../../engine/kits/onoda/onodaData';
export const TOD: [number, Tod][] = [[0, 'day'], [65.86, 'workshop'], [72.52, 'day']];
const cx = (SHOP.x0 + SHOP.x1) / 2;
export const INTERIOR = {shots: ['search', 'bookseller'], centre: [cx, 3.6] as [number, number], pool: [cx, 0, 4.4] as [number, number, number],
  lamp: [cx, 3.0, 3.4] as [number, number, number], lampPt: [cx, 2.6, 4.0] as [number, number, number], cool: [cx + 2.2, 2.4, 6.8] as [number, number, number], warm: [cx, 2.8, 3.0] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
/** engine v3: jungle set - no grocery-store lamp glows / light shafts */
export const STORE_FX = false;

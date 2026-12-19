// STAGE - "Onoda" (Hiroo Onoda, Lubang Island 1944-1974): who / what is where per frame. Frame f = voice time f / 30.
import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt, type Key} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {OnodaFx} from '../../engine/kits/onoda/jungle';
import {HUT, GRAVES, SIGN, BOAT, ROCK} from '../../engine/kits/onoda/onodaData';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: OnodaFx};

const F = (s: number) => Math.round(s * 30);
/** frame at which word n of `word` in beat `shot` starts */
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);
type Act = Parameters<typeof seq>[1];

// ---- scene clocks (real seconds, from timeline.ts SHOT_REAL) ----
const S = {hook: 0, soldier: 3.7, onoda: 9.76, lubang: 12.12, order: 18.04, flyers: 21.02, general: 25.16, fake: 28.4, years: 31.24,
  comrades: 33.1, alone: 35.48, islanders: 37.88, suzuki: 40.723, panda: 46.72, meet: 53.092, friends: 55.1, refuse: 56.58,
  condition: 59.18, search: 65.86, bookseller: 70.62, flight: 72.52, read: 74.22, doubt: 79.32, end: 84.22, final: 88.88};

export function stage(f: number): Stage {
  const P: PersonP[] = [], fx: OnodaFx = {}, t = f / 30, shot = shotAt(f).name, extra: string[] = [];
  const ADD = (who: PersonP['who'], p: V3, list: Act, o: Partial<PersonP> = {}) => P.push({who, p, ...seq(f, list), ...o});

  switch (shot) {
    case 'hook': {   // in the jungle: the war is over - the calendar by the hut says 1945
      ADD('onoda', [-2.5, 0, 2.8], [[F(0), 'idle', 'neutral'], [w('hook', 'Natapos') - 2, 'present', 'proud'], [w('hook', 'Two') + 2, 'point', 'surprised']], {gaze: 'cam'});
      fx.cal = '1945';
      break;
    }
    case 'soldier': {   // he is still fighting, in the Philippines, until 1974
      const k1: Key[] = [[F(S.soldier), -5.5, 5.2], [F(S.soldier) + 70, -2.0, 3.4]], [x, z] = pathAt(k1, f);
      ADD('onoda', [x, 0, z], [[F(S.soldier), 'walk', 'neutral'], [F(S.soldier) + 72, 'idle', 'proud']], f < F(S.soldier) + 72 ? {} : {gaze: [SIGN[0], 1.4, SIGN[2]]});
      const k2: Key[] = [[F(S.soldier) - 6, -6.8, 5.8], [F(S.soldier) + 64, -3.4, 4.3]], [x2, z2] = pathAt(k2, f);
      ADD('soldier', [x2, 0, z2], [[F(S.soldier), 'walk', 'neutral'], [F(S.soldier) + 64, 'idle', 'tired']], {gaze: [x, 1.4, z]});
      fx.cal = '1945';
      break;
    }
    case 'onoda': {   // the name
      ADD('onoda', [-2.5, 0, 3.0], [[F(S.onoda), 'idle', 'neutral'], [w('onoda', 'pangalan') - 2, 'present', 'proud'], [w('onoda', 'Hiroo') - 2, 'proud', 'proud']], {gaze: 'cam'});
      fx.cal = '1945';
      break;
    }
    case 'lubang': {   // sent to Lubang Island, 1944 - he comes up from the boat
      const k: Key[] = [[F(S.lubang) - 8, -26.5, 6.2], [F(S.lubang) + 62, -21.2, 4.5]], [x, z] = pathAt(k, f);
      ADD('onoda', [x, 0, z], [[F(S.lubang), 'walk', 'neutral'], [F(S.lubang) + 60, 'idle', 'proud'], [F(S.order) - 18, 'cross', 'proud']], f > F(S.lubang) + 60 ? {gaze: [SIGN[0], 1.5, SIGN[2]]} : {});
      fx.boat = 1; fx.cal = '1944';
      break;
    }
    case 'order': {   // the order: never surrender
      ADD('onoda', [-7.4, 0, -1.6], [[F(S.order), 'present', 'proud'], [w('order', 'huwag') - 2, 'proud', 'proud'], [w('order', 'susuko') - 2, 'cross', 'proud']], {gaze: [-6.4, 1.4, -0.9]});
      ADD('cop', [-6.2, 0, -0.7], [[F(S.order), 'talk', 'smug'], [w('order', 'utos') - 2, 'point', 'smug'], [w('order', 'susuko') - 2, 'cross', 'proud']], {gaze: [-7.4, 1.4, -1.6]});
      fx.order = 1; fx.flag = k01(f, F(S.order), F(S.order) + 12); fx.cal = '1944';
      break;
    }
    case 'flyers': {   // leaflets dropped from a plane
      ADD('onoda', [-2.0, 0, 3.0], [[F(S.flyers), 'idle', 'neutral'], [w('flyers', 'flyer') - 2, 'think', 'surprised'], [w('flyers', 'eroplano') + 4, 'point', 'surprised']], {gaze: [0.5, 3.4, 0.5]});
      ADD('soldier', [-3.8, 0, 1.9], [[F(S.flyers), 'idle', 'neutral'], [w('flyers', 'eroplano') + 2, 'present', 'surprised']], {gaze: [0.5, 3.4, 0.5]});
      fx.leaflet = k01(f, w('flyers', 'flyer') - 10, w('flyers', 'eroplano') + 12);
      fx.plane = k01(f, w('flyers', 'eroplano'), w('flyers', 'eroplano') + 45);
      fx.cal = '1945';
      break;
    }
    case 'general': {   // a general of Japan orders the surrender
      ADD('cop', [-1.6, 0, 2.2], [[F(S.general), 'talk', 'smug'], [w('general', 'sumuko') - 2, 'present', 'smug'], [w('general', 'Japan') - 2, 'point', 'smug']], {gaze: [-3.3, 1.4, 3.0]});
      ADD('onoda', [-3.3, 0, 3.0], [[F(S.general), 'idle', 'worried'], [w('general', 'sumuko') - 2, 'think', 'worried'], [w('general', 'Japan') - 2, 'slump', 'shock']], {gaze: [-1.6, 1.4, 2.2]});
      fx.order = 1; fx.cal = '1945';
      break;
    }
    case 'fake': {   // they decided it was not true
      ADD('onoda', [-2.3, 0, 3.0], [[F(S.fake), 'think', 'worried'], [w('fake', 'hindi') - 2, 'shrug', 'smirk'], [w('fake', 'totoo') - 1, 'cross', 'smug']], {gaze: [-3.8, 1.4, 2.4]});
      ADD('soldier', [-3.8, 0, 2.4], [[F(S.fake), 'present', 'worried'], [w('fake', 'hindi') - 2, 'shrug', 'smirk']], {gaze: [-2.3, 1.4, 3.0]});
      fx.cal = '1945';
      break;
    }
    case 'years': {   // the years pass
      ADD('onoda', [-2.5, 0, 2.6], [[F(S.years), 'idle', 'neutral'], [w('years', 'taon') - 1, 'tired', 'tired']], {gaze: 'cam'});
      fx.fire = 1; fx.cal = String(1946 + Math.min(4, Math.floor((t - S.years) / 0.35)));
      break;
    }
    case 'comrades': {   // one by one his comrades are gone
      ADD('onoda', [-2.5, 0, 2.8], [[F(S.comrades), 'idle', 'sad'], [w('comrades', 'nawala') - 2, 'slump', 'sad']], {gaze: [GRAVES[0][0], 0.8, GRAVES[0][2]]});
      const k: Key[] = [[F(S.comrades), -5.5, -6.5], [F(S.comrades) + 45, -13.5, -6.0]], [x, z] = pathAt(k, f);
      ADD('soldier', [x, 0, z], [[F(S.comrades), 'walk', 'sad'], [F(S.comrades) + 45, 'idle', 'sad']]);
      fx.grave1 = k01(f, w('comrades', 'Isa-isang') - 4, w('comrades', 'Isa-isang') + 8);
      fx.grave2 = k01(f, w('comrades', 'nawala'), w('comrades', 'nawala') + 8);
      fx.grave3 = k01(f, w('comrades', 'kasama') + 6, w('comrades', 'kasama') + 14);
      fx.cal = '1952';
      break;
    }
    case 'alone': {   // alone in the jungle
      ADD('onoda', [-2.8, 0, 2.2], [[F(S.alone), 'tired', 'tired'], [w('alone', 'mag-isa') - 1, 'slump', 'sad'], [w('alone', 'gubat') - 1, 'idle', 'sad']], {gaze: 'cam'});
      fx.fire = 1; fx.cal = '1956';
      break;
    }
    case 'islanders': {   // islanders caught in the crossfire years (nothing is shown, only the clearing)
      ADD('islander', [-3.0, 0, 4.2], [[F(S.islanders), 'idle', 'worried'], [w('islanders', 'napatay') - 2, 'cross', 'shock']], {gaze: [-1.0, 1.4, 1.8]});
      ADD('gramin3', [-1.8, 0, 4.6], [[F(S.islanders), 'idle', 'worried'], [w('islanders', 'napatay') - 2, 'shrug', 'shock']], {gaze: [-1.0, 1.4, 1.8]});
      ADD('onoda', [-1.0, 0, 1.8], [[F(S.islanders), 'idle', 'neutral'], [w('islanders', 'napatay') - 2, 'lookSide', 'worried']], {bg: true});
      fx.cal = '1960';
      break;
    }
    case 'suzuki': {   // 1974: Norio Suzuki arrives on the ridge
      const k: Key[] = [[F(S.suzuki) - 6, 11.5, 4.5], [F(S.suzuki) + 78, 14.8, 2.3]], [x, z] = pathAt(k, f);
      ADD('suzuki', [x, 0, z], [[F(S.suzuki), 'walk', 'happy'], [F(S.suzuki) + 78, 'wave', 'happy'], [w('suzuki', 'Norio') - 2, 'present', 'proud']], f > F(S.suzuki) + 78 ? {gaze: 'cam'} : {});
      fx.cal = '1974';
      break;
    }
    case 'panda': {   // what he wanted to find: Onoda, a panda and the yeti
      ADD('suzuki', [-1.8, 0, 3.2], [[F(S.panda), 'present', 'happy'], [w('panda', 'panda') - 2, 'point', 'happy'], [w('panda', 'yeti') - 2, 'cheer', 'grin']], {gaze: 'cam'});
      ADD('onoda', [-4.3, 0, 2.4], [[F(S.panda), 'think', 'neutral'], [w('panda', 'Onoda') - 2, 'present', 'surprised']], {gaze: [-1.8, 1.4, 3.2]});
      fx.panda = k01(f, w('panda', 'panda') - 4, w('panda', 'panda') + 6);
      fx.yeti = k01(f, w('panda', 'yeti') - 4, w('panda', 'yeti') + 6);
      break;
    }
    case 'meet': {   // they meet
      ADD('onoda', [-2.2, 0, 3.2], [[F(S.meet), 'idle', 'surprised'], [w('meet', 'Natagpuan') + 6, 'present', 'surprised'], [w('meet', 'Onoda') + 4, 'think', 'worried']], {gaze: [-3.6, 1.4, 3.2]});
      ADD('suzuki', [-3.6, 0, 3.2], [[F(S.meet), 'present', 'happy'], [w('meet', 'Onoda') - 2, 'wave', 'grin']], {gaze: [-2.2, 1.4, 3.2]});
      break;
    }
    case 'friends': {   // they become friends by the fire
      ADD('onoda', [-5.1, 0, 2.2], [[F(S.friends), 'idle', 'neutral'], [w('friends', 'Nagkaibigan') - 2, 'talk', 'happy']], {sit: true, gaze: [-3.7, 1.2, 2.3]});
      ADD('suzuki', [-3.7, 0, 2.3], [[F(S.friends), 'talk', 'happy'], [w('friends', 'Nagkaibigan') - 2, 'cheer', 'grin']], {sit: true, gaze: [-5.1, 1.2, 2.2]});
      fx.fire = 1;
      break;
    }
    case 'refuse': {   // but Onoda does not surrender
      ADD('onoda', [-2.4, 0, 3.0], [[F(S.refuse), 'cross', 'angry'], [w('refuse', 'sumuko') - 2, 'cross', 'proud']], {gaze: [-3.9, 1.4, 3.0]});
      ADD('suzuki', [-3.9, 0, 3.0], [[F(S.refuse), 'shrug', 'worried'], [w('refuse', 'sumuko') - 2, 'slump', 'sad']], {gaze: [-2.4, 1.4, 3.0]});
      break;
    }
    case 'condition': {   // one condition: his old commanding officer must say the war is over
      ADD('onoda', [-2.4, 0, 3.0], [[F(S.condition), 'present', 'neutral'], [w('condition', 'kondisyon') - 2, 'point', 'proud'], [w('condition', 'commanding') - 2, 'point', 'proud']], {pointUp: true, gaze: 'cam'});
      ADD('suzuki', [-4.0, 0, 3.1], [[F(S.condition), 'idle', 'neutral'], [w('condition', 'commanding') - 2, 'think', 'surprised']], {gaze: [-2.4, 1.4, 3.0]});
      fx.map = 1;
      break;
    }
    case 'search': {   // Japan searches for Major Taniguchi - the bookshop
      const k: Key[] = [[F(S.search) - 4, 31.8, 2.6], [F(S.search) + 50, 31.2, 3.4]], [x, z] = pathAt(k, f);
      ADD('soldier', [x, 0, z], [[F(S.search), 'walk', 'neutral'], [F(S.search) + 50, 'present', 'proud']], f > F(S.search) + 50 ? {gaze: [29.2, 1.3, 5.5]} : {});
      ADD('taniguchi', [29.2, 0, 5.5], [[F(S.search), 'think', 'neutral'], [w('search', 'Hinanap') - 2, 'lookSide', 'surprised'], [w('search', 'Taniguchi') - 2, 'present', 'proud']], {gaze: [31.2, 1.4, 3.4]});
      fx.shopSign = 1;
      break;
    }
    case 'bookseller': {   // he was a bookseller now
      ADD('taniguchi', [29.0, 0, 5.3], [[F(S.bookseller), 'idle', 'neutral'], [w('bookseller', 'bookseller') - 2, 'present', 'proud'], [w('bookseller', 'noon') + 4, 'proud', 'smug']], {gaze: 'cam'});
      fx.shopSign = 1;
      break;
    }
    case 'flight': {   // he flies to Lubang
      const k: Key[] = [[F(S.flight) - 4, -21.8, 4.4], [F(S.flight) + 42, -24.6, 5.5]], [x, z] = pathAt(k, f);
      ADD('taniguchi', [x, 0, z], [[F(S.flight), 'walk', 'neutral'], [F(S.flight) + 42, 'idle', 'proud']], f > F(S.flight) + 42 ? {gaze: 'cam'} : {});
      fx.plane = k01(f, F(S.flight), F(S.flight) + 60); fx.planeY = -2.2; fx.boat = 1;
      break;
    }
    case 'read': {   // Taniguchi reads him the order to stop fighting
      ADD('taniguchi', [-2.6, 0, 3.2], [[F(S.read), 'present', 'neutral'], [w('read', 'mismo'), 'talk', 'proud'], [w('read', 'utos') - 2, 'talk', 'proud'], [w('read', 'labanan') - 2, 'present', 'proud']], {gaze: [-4.0, 1.4, 3.0]});
      ADD('onoda', [-4.0, 0, 3.0], [[F(S.read), 'idle', 'neutral'], [w('read', 'binasa') - 2, 'think', 'worried'], [w('read', 'labanan') - 2, 'present', 'proud']], {gaze: [-2.6, 1.4, 3.2]});
      fx.flag = 1;
      break;
    }
    case 'doubt': {   // even then he thought there was a secret follow-up order
      ADD('onoda', [-2.2, 0, 3.0], [[F(S.doubt), 'think', 'worried'], [w('doubt', 'lihim') - 2, 'lookSide', 'worried'], [w('doubt', 'utos') - 1, 'slump', 'sad']], {gaze: [-2.2, 1.2, 2.4]});
      fx.secret = k01(f, w('doubt', 'lihim') - 4, w('doubt', 'lihim') + 6);
      break;
    }
    case 'end': {   // 29 years fighting a finished war
      ADD('onoda', [-2.5, 0, 2.8], [[F(S.end), 'tired', 'tired'], [F(S.end) + 8, 'idle', 'sad'], [w('end', 'giyerang') - 2, 'slump', 'sad']], {gaze: 'cam'});
      fx.cal = '1974'; fx.flag = 1;
      break;
    }
    case 'final': {   // not the flyers - the order of the man he trusted
      const k: Key[] = [[F(S.final) - 2, -4.0, 3.6], [F(S.final) + 52, -9.5, 5.0]], [x, z] = pathAt(k, f);
      ADD('onoda', [x, 0, z], [[F(S.final), 'walk', 'neutral'], [F(S.final) + 52, 'idle', 'proud'], [w('final', 'utos') - 2, 'present', 'proud']], t > 92 ? {gaze: 'cam'} : {});
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}

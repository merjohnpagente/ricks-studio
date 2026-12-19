// CAMERA - "Onoda": one continuous take per beat; inside a take the camera travels subject to subject on the word
// (push-in default, pull-back as reveal, arcs between people). Cuts only on location / time changes.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
import {HUT, SIGN, TABLE, GRAVES, SHOP, COUNTER} from '../../engine/kits/onoda/onodaData';
const t = T;
const [hx, , hz] = HUT, [tx, , tz] = TABLE;
export const PROPS: Props = {
  cal: [[hx + 0.2, 1.75, hz + 1.33], [0.42, 0.56, 0.02]],
  flag: [[hx - 1.6, 3.1, hz + 1.75], [0.48, 0.33, 0.02]],
  sign: [[SIGN[0], 1.55, SIGN[2] + 0.08], [0.75, 0.15, 0.02]],
  order: [[tx, 0.78, tz], [0.25, 0.31, 0.02]],
  map: [[tx - 0.1, 0.78, tz], [0.23, 0.17, 0.02]],
  secret: [[tx + 0.12, 0.79, tz + 0.05], [0.22, 0.03, 0.29]],
  panda: [[1.6, 1.45, 1.5], [0.28, 0.35, 0.02]],
  yeti: [[2.7, 1.45, 1.5], [0.28, 0.35, 0.02]],
  grave1: [[GRAVES[0][0], 0.65, GRAVES[0][2]], [0.17, 0.45, 0.05]],
  shopSign: [[(SHOP.x0 + SHOP.x1) / 2, 3.5, 0.03], [1.7, 0.32, 0.02]],
  counter: [[COUNTER[0], 0.52, COUNTER[2]], [1.2, 0.52, 0.35]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'the war is over: he stands proud, then the camera arcs onto the 1945 calendar', keys: [
    K(R.hook, 'onoda', 'MS', 8, 4, 38, {push: 1.05}),
    K(t('hook', 'World'), 'prop:cal', 'MCU', 0, 2, 36, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.04})]},
  {name: 'soldier', why: 'he walks on, still fighting - the calendar says 1945, the narration says 1974', keys: [
    K(R.soldier, 'onoda', 'FS', -16, 6, 40, {push: 1.03, track: 14}),
    K(t('soldier', 'hanggang'), 'prop:cal', 'MCU', 0, 2, 36, {move: 'dolly', lead: 0.2, dur: 0.9, push: 1.05})]},
  {name: 'onoda', why: 'the name - MCU, push, then a small arc', keys: [
    K(R.onoda, 'onoda', 'MCU', 8, 3, 36, {push: 1.06}),
    K(t('onoda', 'Hiroo') - 0.05, 'onoda', 'MS', -6, 4, 38, {move: 'arc', lead: 0.2, dur: 0.8})]},
  {name: 'lubang', why: 'he arrives at Lubang 1944 - wide track from the boat, the island sign, then the order to never surrender', keys: [
    K(R.lubang, 'onoda', 'WS', -16, 6, 40, {track: 16, push: 1.03}),
    K(t('lubang', 'ipinadala'), 'prop:sign', 'MCU', 0, 2, 36, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.05}),
    K(R.order - 0.4, 'onoda', 'MS', 8, 4, 38, {move: 'dolly', lead: 0.2, dur: 0.9, push: 1.04})]},
  {name: 'order', why: 'the commander gives the order - the paper, then his face: never surrender', keys: [
    K(R.order, ['cop', 'onoda'], 'MS', -8, 4, 38, {push: 1.05}),
    K(t('order', 'huwag') - 0.1, ['onoda', 'prop:order'], 'MS', 10, 12, 36, {move: 'arc', lead: 0.2, dur: 0.8}),
    K(t('order', 'susuko') - 0.15, 'onoda', 'MCU', -4, 3, 34, {move: 'dolly', lead: 0.12, dur: 0.5, push: 1.05})]},
  {name: 'flyers', why: 'leaflets fall from a plane - he looks up, both soldiers, then his face', keys: [
    K(R.flyers, 'onoda', 'MS', 6, 6, 38, {push: 1.04}),
    K(t('flyers', 'flyer'), ['onoda', 'soldier'], 'MS', -10, 6, 38, {move: 'pullpush', bump: 0.15, lead: 0.15, dur: 0.8}),
    K(t('flyers', 'eroplano'), 'onoda', 'MCU', 8, 3, 36, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.04})]},
  {name: 'general', why: 'the general says: surrender - the general, then Onoda shocked', keys: [
    K(R.general, ['cop', 'onoda'], 'MS', -8, 4, 38, {push: 1.05}),
    K(t('general', 'sumuko'), 'cop', 'MCU', 6, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.05}),
    K(t('general', 'Japan'), 'onoda', 'MCU', -4, 3, 34, {move: 'arc', lead: 0.2, dur: 0.7})]},
  {name: 'fake', why: 'they decide it is not real - the shrug, then the crossed arms', keys: [
    K(R.fake, 'onoda', 'MS', 8, 4, 38, {push: 1.04}),
    K(t('fake', 'totoo'), 'onoda', 'MCU', -2, 3, 34, {move: 'dolly', lead: 0.12, dur: 0.5, push: 1.05})]},
  {name: 'years', why: 'the years pass - the calendar by the hut', keys: [
    K(R.years, 'onoda', 'FS', 10, 5, 40, {push: 1.03}),
    K(t('years', 'taon'), 'prop:cal', 'MCU', 0, 2, 36, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.05})]},
  {name: 'comrades', why: 'comrades gone - the grave marker, then him alone', keys: [
    K(R.comrades, 'onoda', 'MS', -14, 5, 38, {push: 1.04}),
    K(t('comrades', 'kasama'), 'prop:grave1', 'MS', -6, 4, 36, {move: 'arc', lead: 0.2, dur: 0.8}),
    K(R.alone - 0.35, 'onoda', 'MCU', 6, 3, 34, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.04})]},
  {name: 'alone', why: 'alone in the jungle - one slow push', keys: [
    K(R.alone, 'onoda', 'MS', 6, 5, 38, {push: 1.06})]},
  {name: 'islanders', why: 'islanders in the clearing, then him - nothing violent is shown', keys: [
    K(R.islanders, ['islander', 'gramin3'], 'MS', -8, 4, 38, {push: 1.04}),
    K(t('islanders', 'napatay'), 'islander', 'MCU', -6, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05})]},
  {name: 'suzuki', why: '1974 - the young adventurer arrives on the ridge, tracking wide, then his face', keys: [
    K(R.suzuki, 'suzuki', 'FS', -20, 6, 40, {track: 12, push: 1.03}),
    K(t('suzuki', 'Suzuki'), 'suzuki', 'MS', 6, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.05})]},
  {name: 'panda', why: 'what he came to find: the panda card, the yeti card', keys: [
    K(R.panda, 'suzuki', 'MS', 8, 4, 38, {push: 1.04}),
    K(t('panda', 'panda'), 'prop:panda', 'MCU', 0, 2, 36, {move: 'arc', lead: 0.15, dur: 0.5, push: 1.05}),
    K(t('panda', 'yeti'), 'prop:yeti', 'MCU', 0, 2, 36, {move: 'pan', lead: 0.2, dur: 0.6})]},
  {name: 'meet', why: 'they meet - two of them, then Onoda', keys: [
    K(R.meet, ['onoda', 'suzuki'], 'MS', -6, 4, 38, {push: 1.04}),
    K(t('meet', 'Onoda'), 'onoda', 'MCU', 8, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05})]},
  {name: 'friends', why: 'friends by the fire - wide, then an arc to the pair', keys: [
    K(R.friends, ['onoda', 'suzuki'], 'FS', 6, 5, 40, {push: 1.04}),
    K(t('friends', 'Nagkaibigan'), ['onoda', 'suzuki'], 'MS', -8, 4, 38, {move: 'arc', lead: 0.2, dur: 0.8})]},
  {name: 'refuse', why: 'he refuses to surrender - MCU, then a tight CU on the crossed arms', keys: [
    K(R.refuse, 'onoda', 'MCU', 8, 4, 36, {push: 1.05}),
    K(t('refuse', 'sumuko'), 'onoda', 'CU', -2, 3, 34, {move: 'dolly', lead: 0.12, dur: 0.5, push: 1.05})]},
  {name: 'condition', why: 'one condition - he points up, the camera arcs in', keys: [
    K(R.condition, 'onoda', 'MS', -10, 4, 38, {push: 1.04}),
    K(t('condition', 'commanding'), 'onoda', 'MCU', 4, 3, 36, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.05})]},
  {name: 'search', why: 'Japan searches for the commander - the bookshop, a messenger arrives', keys: [
    K(R.search, 'taniguchi', 'MS', -6, 4, 38, {push: 1.04}),
    K(t('search', 'commander'), ['taniguchi', 'soldier'], 'MS', 10, 4, 38, {move: 'arc', lead: 0.2, dur: 0.8})]},
  {name: 'bookseller', why: 'he was a bookseller - his face, then the shop around him', keys: [
    K(R.bookseller, 'taniguchi', 'MS', 8, 4, 38, {push: 1.05}),
    K(t('bookseller', 'noon'), ['taniguchi', 'prop:counter'], 'FS', -6, 5, 40, {move: 'pullpush', bump: 0.2, lead: 0.2, dur: 0.9})]},
  {name: 'flight', why: 'he flies to Lubang - wide on the beach, then him', keys: [
    K(R.flight, 'taniguchi', 'WS', -14, 6, 40, {track: 12, push: 1.03}),
    K(t('flight', 'Lubang'), 'taniguchi', 'MS', 8, 4, 38, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.04})]},
  {name: 'read', why: 'he reads the order - Taniguchi talks, then Onoda salutes', keys: [
    K(R.read, ['taniguchi', 'onoda'], 'MS', -8, 4, 38, {push: 1.04}),
    K(t('read', 'binasa'), 'taniguchi', 'MCU', 6, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.05}),
    K(t('read', 'labanan'), 'onoda', 'MCU', -4, 3, 34, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.04})]},
  {name: 'doubt', why: 'even then he suspects a secret order - his face, then the paper', keys: [
    K(R.doubt, 'onoda', 'MS', 6, 4, 38, {push: 1.05}),
    K(t('doubt', 'lihim'), 'prop:secret', 'MS', 0, 32, 34, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.04})]},
  {name: 'end', why: '29 years - the whole man, then the face', keys: [
    K(R.end, 'onoda', 'FS', 10, 5, 40, {push: 1.04}),
    K(R.end + 0.4, 'onoda', 'MS', -4, 4, 38, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.05})]},
  {name: 'final', why: 'the last line - he walks out, then a CU: not the flyers, the man he trusted', keys: [
    K(R.final, 'onoda', 'FS', -12, 5, 40, {track: 2, push: 1.03}),
    K(t('final', 'pinagkakatiwalaan') - 0.05, 'onoda', 'MCU', 6, 3, 36, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05})]},
];
export const KICKS: Kick[] = [{t: T('order', 'susuko'), a: 0.4, z: 0.008}, {t: T('read', 'labanan'), a: 0.45, z: 0.009}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

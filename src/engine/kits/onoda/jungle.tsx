// Lubang Island jungle + shoreline + Tokyo bookshop (Onoda story): flat toon solids with vertex colours, painted canvas
// textures, dark ink (the ink pass outlines everything). Layout = onodaData.ts.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {LOOK_SKY, lookColor, lookToon, type Tod} from '../../look/look';
import {HUT, BIG, FIRE, TABLE, SIGN, BOAT, ROCK, PALMS, BUSHES, SHOP, COUNTER, SHELVES, GRAVES, type V3} from './onodaData';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const pop = (t: number) => { t = cl(t); return t < 1 ? 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2) : 1; };
function speck(g: CanvasRenderingContext2D, w: number, h: number, n: number, a: number, rnd: () => number, r = 2, rgb = '0,0,0') {
  for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rgb},${a * rnd()})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, r * (0.4 + rnd()), 0, 7); g.fill(); } }

// ---------------- painted textures ----------------
function paintGrass() {   // 2 m tile: jungle floor - mossy green with dry blades and dark leaf litter
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(5); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 46; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '120,150,80' : '80,110,60'},${0.05 + rnd() * 0.08})`; g.beginPath(); g.ellipse(rnd() * 256, rnd() * 256, 16 + rnd() * 44, 10 + rnd() * 26, rnd() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 700; i++) { const x = rnd() * 256, y = rnd() * 256; g.strokeStyle = `rgba(${rnd() < 0.3 ? '150,130,60' : '50,90,40'},${0.25 + rnd() * 0.3})`; g.lineWidth = 1.1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 6, y - 4 - rnd() * 6); g.stroke(); }
  speck(g, 256, 256, 500, 0.14, rnd, 1.6, '60,45,30');
  return tex(c, true);
}
function paintSand() {   // 4 m tile: pale beach sand with shell grit and dry ripples
  const c = cv(512, 512), g = c.getContext('2d')!, rnd = R(11); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 50; i++) { g.strokeStyle = `rgba(150,120,70,${0.06 + rnd() * 0.08})`; g.lineWidth = 4 + rnd() * 8; g.beginPath(); const y = rnd() * 512; g.moveTo(0, y); g.bezierCurveTo(160, y + 30, 340, y - 30, 512, y + 10); g.stroke(); }
  speck(g, 512, 512, 1500, 0.2, rnd, 1.5, '120,90,50'); speck(g, 512, 512, 400, 0.35, rnd, 2, '255,250,240');
  return tex(c, true);
}
function paintWater() {   // 2 m tile: turquoise sea with foam streaks (repeats over the sea plane)
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(19); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 36; i++) { g.strokeStyle = `rgba(255,255,255,${0.25 + rnd() * 0.4})`; g.lineWidth = 1.5 + rnd() * 2.5; g.beginPath(); const y = rnd() * 256, x = rnd() * 256; g.moveTo(x, y); g.quadraticCurveTo(x + 30, y - 6, x + 60 + rnd() * 40, y + 2); g.stroke(); }
  for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(20,80,90,${0.12 + rnd() * 0.15})`; g.lineWidth = 2 + rnd() * 3; g.beginPath(); const y = rnd() * 256, x = rnd() * 256; g.moveTo(x, y); g.quadraticCurveTo(x + 40, y + 6, x + 90, y); g.stroke(); }
  return tex(c, true);
}
function paintThatch() { const c = cv(128, 128), g = c.getContext('2d')!, rnd = R(31); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 400; i++) { g.strokeStyle = `rgba(120,80,30,${0.2 + rnd() * 0.3})`; g.lineWidth = 1.5; const x = rnd() * 128, y = rnd() * 128; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 6, y + 10 + rnd() * 10); g.stroke(); }
  return tex(c, true); }
function paintBamboo() { const c = cv(64, 128), g = c.getContext('2d')!, rnd = R(7); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 64, 128);
  for (let y = 0; y < 128; y += 22) { g.fillStyle = 'rgba(60,45,30,.55)'; g.fillRect(0, y, 64, 3); g.fillStyle = 'rgba(255,255,240,.35)'; g.fillRect(0, y + 3, 64, 2); }
  for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(80,60,30,${0.1 + rnd() * 0.15})`; g.lineWidth = 1; const x = rnd() * 64; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (rnd() - 0.5) * 4, 128); g.stroke(); }
  return tex(c, true); }
function paintWood() { const c = cv(128, 128), g = c.getContext('2d')!, rnd = R(13); g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 30; i++) { g.strokeStyle = `rgba(70,45,25,${0.12 + rnd() * 0.18})`; g.lineWidth = 1 + rnd() * 2; const x = rnd() * 128; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 6, 40, x - 6, 90, x + 3, 128); g.stroke(); }
  return tex(c, true); }
function paintLeaf() { const c = cv(128, 128), g = c.getContext('2d')!; g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = 'rgba(30,60,20,.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(64, 128); g.lineTo(64, 0); g.stroke();
  for (let i = 0; i < 10; i++) { g.lineWidth = 1.5; g.beginPath(); g.moveTo(64, 118 - i * 12); g.lineTo(64 + 34, 104 - i * 12); g.stroke(); g.beginPath(); g.moveTo(64, 118 - i * 12); g.lineTo(64 - 34, 104 - i * 12); g.stroke(); }
  return tex(c, true); }
function paintSky() {
  const SK = LOOK_SKY.day, c = cv(2048, 512), g = c.getContext('2d')!, rnd = R(5), gr = g.createLinearGradient(0, 0, 0, 512);
  SK.stops.forEach(([k, col]) => gr.addColorStop(k, col)); g.fillStyle = gr; g.fillRect(0, 0, 2048, 512);
  for (let i = 0; i < 18; i++) { const x = rnd() * 2048, y = 40 + rnd() * 200, s = 0.6 + rnd() * 1.2; g.fillStyle = SK.cloud;
    for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(x + k * 34 * s, y - Math.sin(k / 5 * Math.PI) * 18 * s, 44 * s, 26 * s, 0, 0, 7); g.fill(); } g.fillStyle = SK.cloudShade; g.fillRect(x - 40 * s, y + 8 * s, 240 * s, 10 * s); }
  // far island hills on the horizon
  for (const [top, col] of [[400, 'rgba(110,145,120,.6)'], [425, 'rgba(80,120,95,.7)']] as [number, string][]) { g.fillStyle = col; let x = 0;
    while (x < 2048) { const r = 24 + rnd() * 46; g.beginPath(); g.arc(x, top + 40 - rnd() * 26, r, 0, 7); g.fill(); g.fillRect(x - r, top + 40, 2 * r, 220); x += r * 1.15; } }
  return tex(c, true);
}
const CARDS = new Map<string, THREE.CanvasTexture>();
function card(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  let t = CARDS.get(key); if (t) return t;
  const c = cv(w, h), g = c.getContext('2d')!; g.lineJoin = 'round'; g.textAlign = 'center'; g.textBaseline = 'middle'; draw(g, w, h); t = tex(c); CARDS.set(key, t); return t;
}
const fit = (g: CanvasRenderingContext2D, t: string, maxW: number, size: number) => { let s = size; g.font = `900 ${s}px ${FONT}`; while (g.measureText(t).width > maxW && s > 8) { s -= 2; g.font = `900 ${s}px ${FONT}`; } return s; };
const signTex = (t: string, bg: string, fg: string, sub?: string) => card(`sign:${t}:${bg}:${sub ?? ''}`, 1024, 192, (g, w, h) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.lineWidth = 12; g.strokeStyle = fg; g.strokeRect(14, 14, w - 28, h - 28); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(3, 3, w - 6, h - 6);
  g.fillStyle = fg; fit(g, t, w - 90, sub ? 84 : 104); g.fillText(t, w / 2, sub ? h / 2 - 26 : h / 2 + 6); if (sub) { g.font = `900 40px ${FONT}`; g.fillText(sub, w / 2, h / 2 + 46); } });
function paperTex(key: string, title: string, lines: string[], o: {stamp?: string; stampCol?: string; sign?: string; signK?: number; bg?: string; w?: number; h?: number} = {}) {
  return card('paper:' + key, o.w ?? 512, o.h ?? 640, (g, w, h) => {
    g.fillStyle = o.bg ?? '#ece2c8'; g.fillRect(0, 0, w, h); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(3, 3, w - 6, h - 6);
    g.fillStyle = INK; fit(g, title, w - 60, 46); g.fillText(title, w / 2, 62); g.fillRect(40, 96, w - 80, 5);
    g.textAlign = 'left'; lines.forEach((l, i) => { fit(g, l, w - 90, 34); g.fillText(l, 46, 150 + i * 58); });
    g.fillStyle = 'rgba(36,23,38,.18)'; for (let y = 150 + lines.length * 58; y < h - 60; y += 34) g.fillRect(46, y, w - 92, 3);
    if (o.sign !== undefined) { const k = o.signK ?? 1; g.save(); g.beginPath(); g.rect(40, h - 170, (w - 80) * k, 120); g.clip(); g.fillStyle = '#1f3b8a'; g.font = `italic 900 ${fit(g, o.sign, w - 100, 52)}px ${FONT}`; g.textAlign = 'center'; g.fillText(o.sign, w / 2, h - 112); g.restore(); g.fillStyle = INK; g.fillRect(60, h - 70, w - 120, 3); }
    if (o.stamp) { g.save(); g.translate(w / 2, h * 0.6); g.rotate(-0.22); g.textAlign = 'center'; g.textBaseline = 'middle'; const sc = o.stampCol ?? '#9a0010'; g.strokeStyle = sc; g.fillStyle = sc; g.lineWidth = 14; g.globalAlpha = 0.95;
      const s = fit(g, o.stamp, w * 0.6, 120), tw = Math.min(w * 0.76, g.measureText(o.stamp).width + 50); g.strokeRect(-tw / 2, -s * 0.75, tw, s * 1.5); g.fillText(o.stamp, 0, 6); g.restore(); }
  });
}
/** big wall calendar (year changes with the story) */
function calTex(label: string) {
  return card('cal:' + label, 384, 512, (g, w, h) => {
    g.fillStyle = '#f6efdc'; g.fillRect(0, 0, w, h); g.fillStyle = '#b2391f'; g.fillRect(0, 0, w, 120);
    g.fillStyle = '#fbf3e0'; fit(g, label, w - 40, 84); g.fillText(label, w / 2, 64);
    g.fillStyle = INK; g.font = `900 30px ${FONT}`; g.fillText('LUBANG', w / 2, 158);
    g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(20, 180, w - 40, h - 220);
    g.fillStyle = 'rgba(36,23,38,.25)'; for (let y = 200; y < h - 60; y += 34) g.fillRect(30, y, w - 60, 3);
    g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(4, 4, w - 8, h - 8);
  });
}

// ---------------- geometry builder (merged by material, vertex colours) ----------------
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE = new THREE.PlaneGeometry(1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 16), SPH = new THREE.SphereGeometry(1, 14, 10), CONE = new THREE.ConeGeometry(1, 1, 16);
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _c = new THREE.Color();
class Build {
  B: Record<string, THREE.BufferGeometry[]> = {};
  add(k: string, geo: THREE.BufferGeometry, col: string, p: V3, s: V3, r: V3 = [0, 0, 0], uvs?: [number, number]) {
    _m.compose(new THREE.Vector3(...p), _q.setFromEuler(_e.set(...r)), new THREE.Vector3(...s));
    const c = (geo.index ? geo.toNonIndexed() : geo.clone()); c.applyMatrix4(_m); const n = c.attributes.position.count, A = new Float32Array(n * 3); _c.copy(lookColor(col));
    for (let i = 0; i < n; i++) A.set([_c.r, _c.g, _c.b], i * 3); c.setAttribute('color', new THREE.BufferAttribute(A, 3));
    if (uvs) { const P = c.attributes.position, N = c.attributes.normal, uv = c.attributes.uv as THREE.BufferAttribute;
      for (let i = 0; i < n; i++) { const nx = Math.abs(N.getX(i)), ny = Math.abs(N.getY(i)), x = P.getX(i), y = P.getY(i), z = P.getZ(i);
        if (ny > 0.7) uv.setXY(i, x / uvs[0], z / uvs[1]); else if (nx > 0.7) uv.setXY(i, z / uvs[0], y / uvs[1]); else uv.setXY(i, x / uvs[0], y / uvs[1]); } }
    (this.B[k] ??= []).push(c);
  }
  box(k: string, col: string, p: V3, s: V3, r?: V3, uvs?: [number, number]) { this.add(k, BOX, col, p, s, r, uvs); }
}
const dark = (c: string, k = 0.7) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();

// ---------------- pieces ----------------
function palm(b: Build, p: V3, rnd: () => number) {
  const [x, , z] = p, h = 4.2 + rnd() * 2.2, lean = (rnd() - 0.5) * 1.6;
  for (let i = 0; i < 7; i++) { const u = i / 7; b.add('wood', CYL, i % 2 ? '#a07a4a' : '#8a6640', [x + lean * u * u, (u + 0.07) * h, z], [0.13 - u * 0.05, h / 7 + 0.04, 0.13 - u * 0.05], [0, Math.atan2(lean, h) * 0.5, lean * 0.06]); }
  const top: V3 = [x + lean, h, z];
  for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2 + rnd(); b.add('leaf', CONE, k % 2 ? '#4f8a3a' : '#3f7a30', [top[0] + Math.cos(a) * 1.1, top[1] - 0.15, top[2] + Math.sin(a) * 1.1], [1.5, 0.5, 0.35], [0.15, -a, Math.cos(a) * 0.5]); }
  b.add('leaf', SPH, '#3f7a30', [top[0], top[1] + 0.1, top[2]], [0.3, 0.25, 0.3]);
  for (let k = 0; k < 2; k++) b.add('col', SPH, '#6a4a2a', [top[0] + Math.cos(k * 2.5) * 0.25, top[1] - 0.3, top[2] + Math.sin(k * 2.5) * 0.25], [0.1, 0.1, 0.1]);
}
function bigTree(b: Build) {
  const [x, , z] = BIG;
  b.add('wood', CYL, '#6a4a2e', [x, 4.5, z], [0.55, 9, 0.55]);
  b.add('wood', CYL, '#5a3a22', [x + 0.2, 0.5, z], [0.75, 1.0, 0.75]);
  for (const [dx, dz, r] of [[0, -0.2, 9.6], [1.6, 0.6, 8.4], [-1.5, 0.4, 8.8], [0.4, 1.3, 9.0], [-0.6, -1.4, 8.6]] as [number, number, number][]) b.add('leaf', SPH, '#4a7a38', [x + dx, r, z + dz], [2.6, 1.7, 2.6]);
  b.add('leaf', SPH, '#3f6a30', [x - 1.2, 7.2, z + 0.8], [2.2, 1.5, 2.2]);
  b.add('wood', CYL, '#6a4a2e', [x, 5.0, z], [0.18, 5.4, 0.18], [0, 0, 0.9]);
  for (const [yy, rr] of [[2.2, 0.5], [3.4, 0.45], [4.4, 0.4]] as [number, number][]) b.add('wood', CYL, '#7a5a36', [x + rr, yy, z + 0.1], [0.05, 0.5, 0.05], [0, 0, -1.2]);
}
function hut(b: Build) {
  const [x, , z] = HUT;
  // stilts + floor
  for (const dx of [-1.4, 0, 1.4]) for (const dz of [-1, 1]) b.add('bamboo', CYL, '#c8a060', [x + dx, 0.35, z + dz * 0.9], [0.07, 0.7, 0.07], undefined, [0.3, 0.7]);
  b.box('wood', '#9a7648', [x, 0.62, z], [3.4, 0.1, 2.6], undefined, [2, 2]);
  // bamboo walls 2.2 high, doorway on the front
  b.box('bamboo', '#c8a060', [x, 1.75, z - 1.25], [3.4, 2.2, 0.1], undefined, [1, 1]);
  b.box('bamboo', '#c8a060', [x - 1.65, 1.75, z], [0.1, 2.2, 2.6], undefined, [1, 1]);
  b.box('bamboo', '#c8a060', [x + 1.65, 1.75, z], [0.1, 2.2, 2.6], undefined, [1, 1]);
  b.box('bamboo', '#c8a060', [x - 1.2, 1.75, z + 1.25], [1.0, 2.2, 0.1], undefined, [0.5, 1]);
  b.box('bamboo', '#c8a060', [x + 1.2, 1.75, z + 1.25], [1.0, 2.2, 0.1], undefined, [0.5, 1]);
  b.box('bamboo', '#b8905a', [x, 2.75, z + 1.25], [3.4, 0.35, 0.1]);
  // thatch roof: two sloped planes
  b.box('thatch', '#e0b860', [x, 3.05, z - 1.6], [4.1, 0.18, 2.4], [0.5, 0, 0], [2, 2]);
  b.box('thatch', '#d8ae54', [x, 3.05, z + 1.6], [4.1, 0.18, 2.4], [-0.5, 0, 0], [2, 2]);
  b.add('wood', CYL, '#8a6a40', [x, 3.5, z], [0.09, 4.2, 0.09], [Math.PI / 2, 0, 0]);
  // the radio corner + ammo crate
  b.box('wood', '#6a5a3a', [x - 1.0, 0.82, z - 0.8], [0.6, 0.32, 0.42]);
  b.box('wood', '#8a7a4a', [x + 1.1, 0.79, z - 0.7], [0.7, 0.24, 0.45]);
}
function bush(b: Build, p: V3, rnd: () => number) {
  const [x, , z] = p;
  for (let k = 0; k < 4; k++) b.add('leaf', SPH, ['#4f8a3a', '#3f7a30', '#5a9a44', '#467a34'][Math.floor(rnd() * 4)], [x + (rnd() - 0.5) * 1.2, 0.35 + rnd() * 0.4, z + (rnd() - 0.5) * 1.2], [0.7 + rnd() * 0.5, 0.5 + rnd() * 0.3, 0.7 + rnd() * 0.5]);
  for (let k = 0; k < 5; k++) b.add('leaf', CONE, '#5a8a40', [x + (rnd() - 0.5) * 1.0, 0.5, z + (rnd() - 0.5) * 1.0], [0.04, 0.8 + rnd() * 0.4, 0.3], [0.3, rnd() * 3, (rnd() - 0.5) * 1.2]);
}
function fernFloor(b: Build, rnd: () => number) {
  for (let i = 0; i < 40; i++) { const x = -16 + rnd() * 26, z = -8 + rnd() * 16; if (x > 24 && z < 8) continue;
    b.add('leaf', CONE, i % 3 ? '#4f8a3a' : '#3f7a30', [x, 0.12, z], [0.035, 0.35 + rnd() * 0.25, 0.12], [0, rnd() * 6, (rnd() - 0.5) * 1.4]); }
}
function rock(b: Build, p: V3, s: number, rnd: () => number) {
  const [x, , z] = p;
  for (let k = 0; k < 3; k++) b.add('col', SPH, ['#9a9488', '#8a8478', '#a8a294'][k], [x + (rnd() - 0.5) * s, s * 0.25 + k * 0.12, z + (rnd() - 0.5) * s], [s * (0.7 + rnd() * 0.3), s * 0.4, s * (0.6 + rnd() * 0.3)]);
}
function boat(b: Build) {
  const [x, , z] = BOAT;
  b.box('wood', '#8a5a32', [x, 0.28, z], [3.4, 0.16, 1.0], [0, 0, 0], [2, 2]);
  b.add('wood', CONE, '#7a4a28', [x - 1.7, 0.34, z], [0.5, 1.0, 0.5], [0, 0, -Math.PI / 2]);
  b.add('wood', CONE, '#7a4a28', [x + 1.7, 0.34, z], [0.5, 1.0, 0.5], [0, 0, Math.PI / 2]);
  b.box('wood', '#6a4a2a', [x, 0.5, z - 1.2], [2.6, 0.08, 0.08]);
  b.box('wood', '#6a4a2a', [x, 0.5, z + 1.2], [2.6, 0.08, 0.08]);
  b.add('wood', CYL, '#5a3a22', [x + 0.2, 0.6, z + 0.4], [0.03, 2.2, 0.03], [0, 0, 1.35]);
}
function bookshop(b: Build, rnd: () => number) {
  const {x0, x1, z1, h} = SHOP, cx = (x0 + x1) / 2;
  b.box('plaster', '#e8d8c0', [cx, h / 2, -0.2], [x1 - x0, h, 0.4], undefined, [2, 2]);
  b.box('col', '#7a4a2a', [cx, 1.0, -0.02], [x1 - x0, 2.0, 0.06]);
  b.box('plaster', '#e8d8c0', [x0 - 0.1, h / 2, z1 / 2], [0.2, h, z1], undefined, [2, 2]);
  b.box('wood', '#a07a50', [cx, 0.005, z1 / 2], [x1 - x0, 0.02, z1], undefined, [2, 2]);
  b.box('col', '#5a3a24', [cx, h - 0.15, 0.05], [x1 - x0, 0.3, 0.2]);
  // shelves of books (spines = thin boxes)
  for (const s of SHELVES) {
    for (let y = 0.35; y < 2.5; y += 0.5) b.box('wood', '#8a6a40', [s[0], y, s[2]], [0.7, 0.06, 1.8]);
    for (let y = 0.4; y < 2.45; y += 0.5) for (let i = 0; i < 14; i++) { const hh = 0.26 + rnd() * 0.16; b.box('col', ['#b2391f', '#2f6f73', '#c8a040', '#3d4a66', '#7a3b22', '#4f7a3a'][Math.floor(rnd() * 6)], [s[0] - 0.2 + rnd() * 0.4, y + hh / 2, s[2] - 0.8 + i * 0.115], [0.22, hh, 0.08]); }
  }
  // counter
  b.box('wood', '#8a5a32', [COUNTER[0], 0.5, COUNTER[2]], [2.4, 1.0, 0.7], undefined, [2, 1]);
  b.box('wood', '#a07a50', [COUNTER[0], 1.03, COUNTER[2]], [2.5, 0.06, 0.8]);
  // cash register
  b.box('col', '#3a3a40', [COUNTER[0] - 0.5, 1.15, COUNTER[2]], [0.42, 0.2, 0.3]);
  b.add('col', CYL, '#c8a040', [COUNTER[0] - 0.5, 1.28, COUNTER[2] + 0.02], [0.08, 0.06, 0.08]);
  // a hanging lamp
  b.add('col', CYL, '#3a3a40', [cx, h - 0.5, 3.5], [0.02, 0.9, 0.02]);
  b.add('col', CONE, '#d8c890', [cx, h - 1.0, 3.5], [0.35, 0.3, 0.35], [Math.PI, 0, 0]);
}

// ---------------- the set ----------------
export const Jungle: React.FC<{tod?: Tod}> = () => {
  const out = useMemo(() => {
    const b = new Build(), rnd = R(3);
    // ground: jungle floor, sand strip, sea
    b.box('grass', '#8aa060', [-2, -0.05, 4], [48, 0.1, 40], undefined, [2, 2]);
    b.box('sand', '#f0d9a8', [-24, -0.04, 2], [12, 0.1, 30], undefined, [4, 4]);
    b.box('water', '#3f9a9a', [-46, -0.06, 2], [32, 0.1, 30], undefined, [2, 2]);
    for (const p of PALMS) palm(b, p, rnd);
    bigTree(b); hut(b); boat(b);
    for (const p of BUSHES) bush(b, p, rnd);
    fernFloor(b, rnd);
    rock(b, ROCK, 1.1, rnd); rock(b, [-16.5, 0, -2.5], 0.7, rnd); rock(b, [3.2, 0, 3.6], 0.45, rnd);
    // sign post near the shore
    { const [x, , z] = SIGN; b.box('wood', '#6a4a2a', [x, 1.0, z], [0.12, 2.0, 0.12]); b.box('wood', '#5a3a22', [x, 1.35, z], [0.1, 0.1, 0.1]); }
    // ridge slope (a big mound) BEHIND Suzuki's walking path (he stands at y=0, so the mound footprint must not cover x 11..16, z 2..5)
    b.add('grass', SPH, '#8fa868', [18.8, -0.7, -1.8], [6.6, 2.5, 5.0]);
    // campfire ring
    { const [x, , z] = FIRE; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; b.add('col', SPH, '#8a8478', [x + Math.cos(a) * 0.42, 0.08, z + Math.sin(a) * 0.42], [0.13, 0.09, 0.13]); }
      b.add('wood', CYL, '#5a3a22', [x, 0.12, z], [0.06, 0.5, 0.06], [Math.PI / 2, 0.6, 0]); b.add('wood', CYL, '#6a4a2a', [x, 0.12, z], [0.06, 0.5, 0.06], [Math.PI / 2, -0.6, 0]); }
    // map table
    { const [x, , z] = TABLE; b.box('wood', '#8a5a32', [x, 0.72, z], [1.1, 0.06, 0.8]); for (const [a, c] of [[-0.48, -0.33], [0.48, -0.33], [-0.48, 0.33], [0.48, 0.33]]) b.box('wood', '#5a3420', [x + a, 0.35, z + c], [0.06, 0.7, 0.06]); }
    bookshop(b, rnd);
    const MATS: Record<string, THREE.Material> = {
      col: lookToon({vertexColors: true}), grass: lookToon({map: paintGrass(), vertexColors: true}), sand: lookToon({map: paintSand(), vertexColors: true}),
      water: lookToon({map: paintWater(), vertexColors: true, transparent: true, opacity: 0.92}), thatch: lookToon({map: paintThatch(), vertexColors: true}),
      bamboo: lookToon({map: paintBamboo(), vertexColors: true}), wood: lookToon({map: paintWood(), vertexColors: true}), leaf: lookToon({map: paintLeaf(), vertexColors: true}),
      plaster: lookToon({vertexColors: true}),
    };
    const meshes: THREE.Object3D[] = [];
    for (const [k, list] of Object.entries(b.B)) { const geo = mergeGeometries(list.map((g) => { if (g.attributes.uv1) g.deleteAttribute('uv1'); return g; }))!; const m = new THREE.Mesh(geo, MATS[k] ?? MATS.col);
      m.castShadow = !['grass', 'sand', 'water'].includes(k); m.receiveShadow = true; m.frustumCulled = false; meshes.push(m); }
    const q = (t: THREE.Texture, p: V3, s: [number, number], r: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(PLANE, lookToon({map: t, transparent: false})); m.position.set(...p); m.scale.set(s[0], s[1], 1); m.rotation.set(...r); m.receiveShadow = true; meshes.push(m); };
    q(signTex('LUBANG ISLAND', '#f2e3c0', '#7a2f1c', 'PHILIPPINES'), [SIGN[0], 1.55, SIGN[2] + 0.07], [1.5, 0.3]);
    q(signTex('TANIGUCHI BOOKS', '#2f4f3a', '#f2e3c0'), [(SHOP.x0 + SHOP.x1) / 2, 3.5, 0.03], [3.4, 0.64]);
    const sky = new THREE.Mesh(new THREE.CylinderGeometry(190, 190, 150, 48, 1, true), new THREE.MeshBasicMaterial({map: paintSky(), side: THREE.BackSide, fog: false})); sky.position.set(0, 55, 10); (sky.material as THREE.MeshBasicMaterial).map!.repeat.set(2, 1); meshes.push(sky);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(190, 32), new THREE.MeshBasicMaterial({color: LOOK_SKY.day.cap, side: THREE.DoubleSide, fog: false})); cap.rotation.x = Math.PI / 2; cap.position.set(0, 130, 10); meshes.push(cap);
    return meshes;
  }, []);
  return <group>{out.map((o, i) => <primitive key={i} object={o} />)}</group>;
};

// ---------------- story props driven by stage fx ----------------
export type OnodaFx = {
  cal?: string; calK?: number; leaflet?: number; order?: number; map?: number; panda?: number; yeti?: number;
  plane?: number; planeY?: number; flag?: number; grave1?: number; grave2?: number; grave3?: number; secret?: number; radio?: number; fire?: number;
  boat?: number; shopSign?: number;
};
const tm = (t: THREE.Texture, _key: string) => lookToon({map: t, transparent: true});
const cm = (c: string) => lookToon({color: lookColor(c)});
const Bx: React.FC<{c: string; p: V3; s: V3}> = ({c, p, s}) => <mesh geometry={BOX} material={cm(c)} position={p} scale={s} castShadow receiveShadow />;
const Q: React.FC<{m: THREE.Material; p: V3; s: [number, number]; r?: V3; sc?: number}> = ({m, p, s, r = [0, 0, 0], sc = 1}) =>
  <mesh geometry={PLANE} material={m} position={p} scale={[s[0] * sc, s[1] * sc, 1]} rotation={r} />;

export const OnodaProps: React.FC<{fx: OnodaFx; f: number}> = ({fx, f}) => {
  const T = (k: keyof OnodaFx) => (fx[k] as number | undefined) ?? 0;
  const flat: V3 = [-Math.PI / 2, 0, 0];
  const [hx, , hz] = HUT, [tx, , tz] = TABLE;
  return (<>
    {/* hut calendar (year) */}
    <Q m={tm(calTex(fx.cal ?? '1945'), 'cal:' + (fx.cal ?? '1945'))} p={[hx + 0.2, 1.75, hz + 1.31]} s={[0.85, 1.13]} sc={fx.calK ?? 1} />
    {/* campfire flames (flicker from f, no textures) */}
    {(fx.fire ?? 0) > 0 ? [0, 1, 2].map((i) => {
      const w = Math.sin(f * 0.7 + i * 2.1) * 0.05;
      return <mesh key={i} geometry={CONE} material={cm(i === 1 ? '#ffd24a' : '#ff9a2a')} position={[FIRE[0] + (i - 1) * 0.09, 0.25 + 0.06 * Math.sin(f * 0.9 + i), FIRE[2]]}
        scale={[0.13 - i * 0.02, 0.42 + w * 2, 0.13 - i * 0.02]} rotation={[w, f * 0.05 + i, -w]} />;
    }) : null}
    {/* leaflets falling from the plane */}
    {T('leaflet') > 0 && Array.from({length: 10}, (_, i) => {
      const t = cl(T('leaflet'));
      const y = 4.6 - ((f * 0.9 + i * 47) % 260) / 260 * 3.9;
      const x = -2.6 + Math.sin(i * 2.3) * 2.6 + Math.sin(f * 0.05 + i) * 0.35;
      const z = 1.2 + Math.cos(i * 1.7) * 2.0 + Math.cos(f * 0.04 + i * 2) * 0.3;
      return <Q key={i} m={tm(card('leaflet', 128, 160, (g, w, h) => { g.fillStyle = '#f4efe2'; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.fillRect(10, 18, w - 20, 6); g.fillRect(10, 34, w - 34, 4); g.fillRect(10, 44, w - 20, 4); g.fillStyle = '#b2391f'; g.fillRect(10, 62, w - 30, 30); g.fillStyle = '#f4efe2'; g.font = `900 16px ${FONT}`; g.fillText('SURRENDER', 14, 82); g.fillStyle = INK; g.fillRect(10, 104, w - 20, 3); g.fillRect(10, 114, w - 44, 3); }), 'leaflet')}
        p={[x, y, z]} s={[0.26, 0.33]} r={[Math.sin(f * 0.1 + i) * 0.9, f * 0.02 + i, Math.sin(f * 0.13 + i * 2) * 0.6]} sc={t} />;
    })}
    {/* plane (a small 3D toon aircraft flying across) */}
    {T('plane') > 0 && <group position={[-23 + T('plane') * 10, 4.8 + (fx.planeY ?? 0), -5]} rotation={[0, 0.35, 0.05]}>
      <Bx c={'#6b7a4a'} p={[0, 0, 0]} s={[1.1, 0.28, 0.3]} />
      <Bx c={'#5a6a3a'} p={[0.62, 0, 0]} s={[0.2, 0.2, 0.26]} />
      <Bx c={'#6b7a4a'} p={[0.1, 0.05, 0.1]} s={[0.35, 0.08, 2.2]} />
      <Bx c={'#5a6a3a'} p={[-0.48, 0.14, 0]} s={[0.5, 0.05, 0.9]} />
      <mesh geometry={CYL} material={cm('#d8d8d8')} position={[0.2, 0, 0.42]} scale={[0.16, 0.04, 0.16]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={CYL} material={cm('#d8d8d8')} position={[0.2, 0, -0.42]} scale={[0.16, 0.04, 0.16]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={new THREE.CircleGeometry(0.11, 12)} material={cm('#b2391f')} position={[0.2, 0.05, 0.5]} />
      <mesh geometry={new THREE.PlaneGeometry(0.16, 0.34)} material={cm('#b2391f')} position={[0.2, 0.28, 0]} />
      <mesh geometry={CONE} material={cm('#3a3a40')} position={[0.2, 0.12, 0.66]} scale={[0.12, 0.1, 0.12]} rotation={[Math.PI / 2, 0, 0]} />
    </group>}
    {/* Japanese flag at the hut */}
    {T('flag') > 0 && <group position={[hx - 2.1, 0, hz + 1.75]}>
      <Bx c={'#6a4a2a'} p={[0, 1.7, 0]} s={[0.06, 3.4, 0.06]} />
      <Q m={tm(card('flag', 256, 176, (g, w, h) => { g.fillStyle = '#f6f2e8'; g.fillRect(0, 0, w, h); g.fillStyle = '#b2391f'; g.beginPath(); g.arc(w / 2, h / 2, 52, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(36,23,38,.3)'; g.strokeRect(0, 0, w, h); }), 'flag')} p={[0.5, 3.1, 0]} s={[0.95, 0.65]} sc={pop(T('flag'))} />
    </group>}
    {/* graves: wooden markers with a helmet */}
    {[['grave1', GRAVES[0]], ['grave2', GRAVES[1]], ['grave3', GRAVES[2]]].map(([k, g]) => {
      const kk = T(k as keyof OnodaFx); if (kk <= 0) return null; const [x, , z] = g as V3;
      return <group key={k} position={[x, 0, z]} scale={pop(kk)}>
        <Bx c={'#8a6a40'} p={[0, 0.45, 0]} s={[0.07, 0.9, 0.05]} />
        <Bx c={'#8a6a40'} p={[0, 0.66, 0]} s={[0.34, 0.06, 0.05]} />
        <mesh geometry={SPH} material={cm('#6b6a44')} position={[0, 0.93, 0]} scale={[0.15, 0.08, 0.14]} />
      </group>;
    })}
    {/* order / secret / surrender documents on the table */}
    {T('order') > 0 && <Q m={tm(paperTex('order', 'DAI HON EI MEIREI', ['Hiroo Onoda chui', 'Lubang-tou shubitai', 'Meirei: kougeki kaishi', 'Jikan: 1944'], {stamp: 'MEIREI'}), 'order')} p={[tx, 0.77, tz]} s={[0.5, 0.62]} r={flat} sc={pop(T('order'))} />}
    {T('map') > 0 && <Q m={tm(card('map', 512, 384, (g, w, h) => { g.fillStyle = '#e8e0c8'; g.fillRect(0, 0, w, h); g.strokeStyle = '#8a9a7a'; g.lineWidth = 3; for (let x = 0; x < w; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      g.fillStyle = '#7aa060'; g.beginPath(); g.ellipse(w / 2, h / 2, 150, 100, 0.2, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 6; g.stroke(); g.fillStyle = '#3f9a9a'; g.beginPath(); g.ellipse(120, 100, 70, 50, -0.3, 0, 7); g.fill();
      g.fillStyle = INK; g.font = `900 30px ${FONT}`; g.fillText('LUBANG', w / 2 - 45, h / 2 + 8); g.fillStyle = '#b2391f'; g.beginPath(); g.arc(w / 2 + 40, h / 2 - 30, 10, 0, 7); g.fill(); }), 'map')} p={[tx - 0.1, 0.78, tz]} s={[0.45, 0.34]} r={flat} sc={pop(T('map'))} />}
    {T('secret') > 0 && <Q m={tm(card('secret', 384, 512, (g, w, h) => { g.fillStyle = '#e8dcc0'; g.fillRect(0, 0, w, h); g.fillStyle = INK; g.fillRect(20, 30, w - 40, 8); g.fillRect(20, 60, w - 70, 5); g.fillRect(20, 78, w - 40, 5); g.fillRect(20, 96, w - 90, 5); g.save(); g.translate(w / 2, h * 0.62); g.rotate(-0.2); g.strokeStyle = '#9a0010'; g.fillStyle = '#9a0010'; g.lineWidth = 10; g.strokeRect(-120, -50, 240, 100); g.font = `900 46px ${FONT}`; fit(g, 'HIMITSU', 208, 48); g.fillText('HIMITSU', 0, 16); g.restore(); g.lineWidth = 5; g.strokeStyle = INK; g.strokeRect(3, 3, w - 6, h - 6); }), 'secret')} p={[tx + 0.12, 0.79, tz + 0.05]} s={[0.42, 0.55]} r={flat} sc={pop(T('secret'))} />}
    {/* radio set on the table */}
    {T('radio') > 0 && <group position={[tx + 0.35, 0.77, tz - 0.2]}>
      <Bx c={'#6a5a3a'} p={[0, 0.12, 0]} s={[0.42, 0.24, 0.26]} />
      <mesh geometry={new THREE.CircleGeometry(0.06, 16)} material={cm('#d8c890')} position={[-0.08, 0.14, 0.135]} />
      <mesh geometry={new THREE.CircleGeometry(0.045, 16)} material={cm('#3a3a40')} position={[0.08, 0.14, 0.135]} />
      <Bx c={'#3a3a40'} p={[0.14, 0.2, 0.1]} s={[0.02, 0.22, 0.02]} />
    </group>}
    {/* panda + yeti "wanted" cards (the adventurer's list) */}
    {T('panda') > 0 && <Q m={tm(card('panda', 256, 320, (g, w, h) => { g.fillStyle = '#f6f2e8'; g.fillRect(0, 0, w, h); g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(6, 6, w - 12, h - 12);
      g.fillStyle = '#fdf9f6'; g.beginPath(); g.ellipse(w / 2, 130, 70, 62, 0, 0, 7); g.fill(); g.lineWidth = 6; g.stroke(); g.fillStyle = INK; for (const e of [-1, 1]) { g.beginPath(); g.ellipse(w / 2 + e * 52, 90, 24, 20, e * 0.4, 0, 7); g.fill(); g.beginPath(); g.ellipse(w / 2 + e * 26, 130, 12, 15, 0, 0, 7); g.fill(); } g.beginPath(); g.ellipse(w / 2, 152, 11, 8, 0, 0, 7); g.fill();
      g.fillStyle = INK; fit(g, 'PANDA', w - 40, 40); g.fillText('PANDA', w / 2, 250); }), 'panda')} p={[1.6, 1.45, 1.5]} s={[0.55, 0.7]} r={[0, -0.15, 0.04]} sc={pop(T('panda'))} />}
    {T('yeti') > 0 && <Q m={tm(card('yeti', 256, 320, (g, w, h) => { g.fillStyle = '#f6f2e8'; g.fillRect(0, 0, w, h); g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(6, 6, w - 12, h - 12);
      g.fillStyle = '#8a94a8'; g.beginPath(); g.ellipse(w / 2, 132, 66, 72, 0, 0, 7); g.fill(); g.lineWidth = 6; g.stroke(); g.fillStyle = '#fdf9f6'; for (const e of [-1, 1]) { g.beginPath(); g.arc(w / 2 + e * 24, 120, 10, 0, 7); g.fill(); } g.fillStyle = INK; g.beginPath(); g.arc(w / 2, 152, 14, 0.15, Math.PI - 0.15); g.fill(); g.fillStyle = '#3a3a48'; for (let i = 0; i < 6; i++) g.fillRect(w / 2 - 50 + i * 20, 78 - (i % 2) * 10, 12, 22);
      g.fillStyle = INK; fit(g, 'YETI', w - 40, 40); g.fillText('YETI', w / 2, 250); }), 'yeti')} p={[2.7, 1.45, 1.5]} s={[0.55, 0.7]} r={[0, -0.25, -0.03]} sc={pop(T('yeti'))} />}
  </>);
};

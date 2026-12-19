// dev helper: every w('shot','word') / t('shot','word') / at('shot','word') in the story files must exist in the timeline
import fs from 'fs';
import {WORDS_REAL, SHOT_REAL, END_REAL} from './src/videos/03_onoda/timeline';
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
const files = ['stage.ts', 'takes.ts', 'sfx.ts'].map((n) => 'src/videos/03_onoda/' + n);
const src = files.map((p) => fs.readFileSync(p, 'utf8')).join('\n');
const shots = Object.entries(SHOT_REAL).sort((a, b) => a[1] - b[1]);
let bad = 0, n = 0;
for (const m of src.matchAll(/\b[wt]\('(\w+)',\s*'([^']+)'/g)) {
  n++;
  const [, shot, word] = m;
  const a = SHOT_REAL[shot];
  if (a === undefined) { bad++; console.log('NO SHOT', shot, word); continue; }
  const i = shots.findIndex((s) => s[0] === shot), b = i + 1 < shots.length ? shots[i + 1][1] : END_REAL;
  const found = WORDS_REAL.some((w) => w[1] >= a - 0.01 && w[1] < b - 0.01 && norm(w[0]) === norm(word));
  if (!found) { bad++; console.log('MISSING', shot, '::', word); }
}
console.log(`checked ${n} word refs, bad = ${bad}`);

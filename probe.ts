import {CAPS, WORDS} from './src/videos/03_onoda/timeline';
const bad = CAPS.filter(([a, b]) => b - a + 1 > 3);
console.log('bad', JSON.stringify(bad));
for (const [a, b] of bad) console.log(WORDS.slice(a, b + 1).map((w) => w[0]).join(' '));
console.log('total caps', CAPS.length);

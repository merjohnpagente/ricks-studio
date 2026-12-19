// Batch Preview stills reusing one browser (same Chromium/lavapipe flags as remotion.config.ts).
// usage: VIDEO=03_onoda node out/batch_still.mjs <frame> [frame...]
import {openBrowser, selectComposition, renderStill} from '@remotion/renderer';
import path from 'path';
import fs from 'fs';
import os from 'os';

try {
  os.networkInterfaces();
} catch {
  os.networkInterfaces = () => ({
    lo: [{address: '127.0.0.1', netmask: '255.0.0.0', family: 'IPv4', mac: '00:00:00:00:00:00', internal: true, cidr: '127.0.0.1/8'}],
  });
}
process.env.VK_ICD_FILENAMES ||= '/public/ricks-studio/.lavapipe/lvp.json';
process.env.VK_DRIVER_FILES ||= '/public/ricks-studio/.lavapipe/lvp.json';
process.env.LIBGL_ALWAYS_SOFTWARE ||= '1';
process.env.VIDEO = '03_onoda';

const serveUrl = '/public/ricks-studio/out/bundle_v';
const outDir = '/public/ricks-studio/out/tests';
const frames = process.argv.slice(2).map(Number);
fs.mkdirSync(outDir, {recursive: true});

const chromiumOptions = {
  gl: null,
  flags: {
    'use-gl': 'angle',
    'use-angle': 'vulkan',
    'enable-unsafe-swiftshader': true,
    'ignore-gpu-blocklist': true,
    'disable-gpu-driver-bug-workarounds': true,
    'disable-gpu-compositing': true,
  },
};
const browser = await openBrowser('chrome', {
  browserExecutable: '/usr/bin/chromium',
  chromeMode: 'chrome-for-testing',
  chromiumOptions,
});
const base = {
  serveUrl,
  browserExecutable: '/usr/bin/chromium',
  chromeMode: 'chrome-for-testing',
  chromiumOptions,
  puppeteerInstance: browser,
  logLevel: 'error',
};
const composition = await selectComposition({...base, id: 'Preview'});
console.log('composition', composition.width, composition.height, 'frames', composition.durationInFrames, 'ready', new Date().toTimeString().slice(0, 8), 'pid', process.pid);
for (const f of frames) {
  const t = Date.now();
  const out = path.join(outDir, `f${String(f).padStart(4, '0')}.png`);
  await renderStill({...base, composition, output: out, frame: f, imageFormat: 'png', overwrite: true, timeoutInMilliseconds: 600000});
  console.log('frame', f, ((Date.now() - t) / 1000).toFixed(1) + 's', new Date().toTimeString().slice(0, 8));
}
await browser.close({silent: true});
console.log('done', new Date().toTimeString().slice(0, 8));

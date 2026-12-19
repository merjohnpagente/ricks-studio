import {Config} from '@remotion/cli/config';
import fs from 'fs';
import os from 'os';
import path from 'path';
import webpack from 'webpack';
// Android/proot blocks uv_interface_addresses; provide a loopback-only fallback for Remotion.
try {
  os.networkInterfaces();
} catch {
  (os as any).networkInterfaces = () => ({
    lo: [{address: '127.0.0.1', netmask: '255.0.0.0', family: 'IPv4', mac: '00:00:00:00:00:00', internal: true, cidr: '127.0.0.1/8'}],
  });
}
// Mac: use the GPU (Metal). Other systems keep Remotion's default.
if (process.platform === 'darwin') Config.setChromiumOpenGlRenderer('angle');
// Android/proot build phone: use the musl-native system Chromium + local Mesa lavapipe (software Vulkan).
// Chromium 136's SwiftShader SIGSEGVs on any GL readback in that proot sandbox; lavapipe works through ANGLE.
// On a normal Linux machine these paths do not exist, so Remotion uses its own Chrome with the default renderer.
const lvp = '/public/ricks-studio/.lavapipe/lvp.json';
if (process.platform === 'linux' && fs.existsSync('/usr/bin/chromium') && fs.existsSync(lvp)) {
  Config.setBrowserExecutable('/usr/bin/chromium');
  Config.setChromeMode('chrome-for-testing');
  Config.setChromiumOpenGlRenderer(null);
  if (!process.env.VK_ICD_FILENAMES) process.env.VK_ICD_FILENAMES = lvp;
  if (!process.env.VK_DRIVER_FILES) process.env.VK_DRIVER_FILES = lvp;
  if (!process.env.LIBGL_ALWAYS_SOFTWARE) process.env.LIBGL_ALWAYS_SOFTWARE = '1';
  Config.setChromiumFlags({
    'use-gl': 'angle',
    'use-angle': 'vulkan',
    'enable-unsafe-swiftshader': true,
    'ignore-gpu-blocklist': true,
    'disable-gpu-driver-bug-workarounds': true,
    'disable-gpu-compositing': true,
  });
}
// @story = src/videos/<VIDEO> (render.command sets VIDEO).
// LIGHT: REMOTION_LOOK=lite (default) | full. "full" swaps engine/chars for engine/chars_full (face light + brush line weight).
Config.overrideWebpackConfig((c) => {
  const v = process.env.VIDEO || '01_example';
  const full = process.env.REMOTION_LOOK === 'full';
  const plugins = full ? [...(c.plugins ?? []), new webpack.NormalModuleReplacementPlugin(/(^|\/)chars\/(rig|charparts|faceLight)$/, (r: any) => { r.request = r.request.replace(/chars\/(rig|charparts|faceLight)$/, 'chars_full/$1'); })] : c.plugins;
  return {...c, plugins, resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.resolve(process.cwd(), 'src/videos', v)}}};
});

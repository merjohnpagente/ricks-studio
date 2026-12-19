# Ricks Studio — 3D Animated Shorts (Remotion + Three.js)

A complete mini animation studio in TypeScript: a procedural 3D character rig, story sets, camera "takes",
exact 1–3 word captions, gain-only SFX mixing, resumable frame rendering and a final QA checker.
It ships with three stories and a template — the featured one is a 95-second Tagalog 3D short about **Hiroo Onoda**.

## Featured short: Hiroo Onoda (`src/videos/03_onoda`)

A 3D animated retelling of **Hiroo Onoda**, the Japanese intelligence officer who kept fighting on Lubang Island,
Philippines, for 29 years after World War II — until his former commanding officer personally read him the order to stop.
Narrated in Tagalog.

| | |
|---|---|
| Length | 95.08 s · 2,852 frames @ 30 fps |
| Format | 1080×1920 (9:16) · H.264 CRF 16 + AAC 320 kbps stereo |
| Audio master | −14.0 LUFS integrated · −4.25 dBTP true peak (gain only, voice sync +0 ms) |
| Shots | 25: `hook`, `soldier`, `onoda`, `lubang`, `order`, `flyers`, `general`, `fake`, `years`, `comrades`, `alone`, `islanders`, `suzuki`, `panda`, `meet`, `friends`, `refuse`, `condition`, `search`, `bookseller`, `flight`, `read`, `doubt`, `end`, `final` |
| Words / captions | 225 words · 99 captions (exact spoken words, lowercase Latin, 1–3 words each) |
| SFX | 30 % of voice level, every cue on a visible on-screen event |

The finished MP4 is **not stored in git** (137.5 MB — above GitHub's 100 MB file limit). On the build phone it is saved at:

```
/sdcard/Download/Onoda_3D_Short.mp4
```

## Repository layout

| path | what |
|---|---|
| `src/engine/` | engine: character rigs (`chars/`, `chars_full/`), camera + framing solver, look/post-processing, stability & caption/SFX gates, video composition, Python tools |
| `src/engine/kits/onoda/` | Lubang Island jungle + bookshop kit and story props (`OnodaProps`), layout data (`onodaData.ts`) |
| `src/videos/03_onoda/` | the Onoda short: `timeline.ts` (words/captions/shots), `stage.ts` (staging & props), `takes.ts` (camera), `set.tsx`, `sfx.ts`, `look.ts`, `source/` (script, words, render & timeline helpers) |
| `src/videos/01_example/` | engine demo story (grocery store) |
| `src/videos/02_mritak/` | second worked example (Hindi voiceover; voice file not included) |
| `src/videos/_template/` | starter template for a new story |
| `public/onoda/` | Tagalog narration: `voice.wav` (render master) + `voice.mp3` |
| `public/sfx/` | synthesized SFX library (25 WAVs) |
| `remotion.config.ts` | Remotion/Webpack config: selects the story via `VIDEO`, light via `REMOTION_LOOK` |
| `render.command` | interactive one-click renderer (macOS/Linux) |
| `CODE_README.md` | full engine reference |

## Rendering

### Requirements
- Node.js 18+ (tested on Node 22)
- Python 3.10+ with `numpy`, plus `ffmpeg` and `ffprobe` on `PATH`
- `npm install`

### Quick start
```bash
./render.command        # pick 03_onoda -> gates -> Lite -> 1080x1920
```
or manually:
```bash
npm install
export VIDEO=03_onoda
npx tsx --tsconfig src/videos/$VIDEO/tsconfig.json src/engine/check/gates.ts
npx remotion render src/index.ts Video out/Onoda_3D_Short.mp4 --codec h264 --concurrency=2
```

### Exact pipeline used for Onoda (resumable, frame-exact)
```bash
# 1. static checks (story logic, framing, captions, SFX, stability)
VIDEO=03_onoda npx tsx --tsconfig src/videos/03_onoda/tsconfig.json src/engine/check/gates.ts

# 2. bundle once
VIDEO=03_onoda npx remotion bundle src/index.ts --out-dir=out/bundle_v --log=error

# 3. render JPEG frames in resumable chunks (valid frames already on disk are skipped)
python3 src/videos/03_onoda/source/render_worker.py out/bundle_v out/frames 0 2851 50

# 4. SFX cues -> gain-only mix under the untouched voice (voice is never trimmed or time-stretched)
npx tsx --tsconfig src/videos/03_onoda/tsconfig.json src/engine/tools/sfx_dump.ts out/03_onoda_sfx.json
python3 src/engine/tools/mix_sfx.py public/onoda/voice.wav out/03_onoda_sfx.json public/sfx out/03_onoda_mix.wav 0.30 95.09

# 5. frames + mix -> MP4 (H.264 CRF 16, 30 fps, AAC 320k, exact duration)
python3 src/engine/tools/assemble.py out/frames out/03_onoda_mix.wav out/Onoda_3D_Short.mp4 2852

# 6. final QA + -14 LUFS / -1.5 dBTP master (picture copied untouched -> sync unchanged)
python3 src/engine/tools/final_check.py out/Onoda_3D_Short.mp4 public/onoda/voice.wav --master out/Onoda_3D_Short_master.mp4
```

### Build-machine note (Android / proot)
When `/usr/bin/chromium` and the local Mesa lavapipe runtime (`.lavapipe/lvp.json`, gitignored) exist on Linux,
`remotion.config.ts` uses system Chromium with software Vulkan (lavapipe) through ANGLE — SwiftShader crashes on GL
readback in that proot sandbox. On a normal desktop those paths do not exist, so Remotion downloads its own Chrome
and uses the default renderer. Software rendering took ~8–11 s/frame for the heaviest jungle shots.

`node_modules/`, `out/`, `.lavapipe/` and logs are gitignored.

## QA summary (Onoda final render)
- **Sync:** voice offset +0 ms (similarity 0.99); render 95.07 s vs voice 95.04 s.
- **Picture:** no flicker, no stutter, no black frames.
- **Loudness:** mastered −14.0 LUFS integrated, −4.25 dBTP true peak.
- **Waived:** `final_check.py` flagged SHIMMER on 6 cells of its 8×8 grid (≥ 6 "blinks"). Every flagged cell was inspected
  frame-by-frame: all are single-frame motion blips from walking/waving limbs and fast camera pans/transitions, not
  z-fighting, shadow acne or popping props (per the kit's rule: shimmer on walking or waving limbs is motion, not a glitch).
  The waiver was accepted by the project owner before delivery.

## Making a new story
Copy `src/videos/_template` to `src/videos/04_my_story` and edit:
- `timeline.ts` — words, captions and shot boundaries (generated from the voiceover with `src/engine/tools/timeline.py`)
- `stage.ts` — who/what stands where; `takes.ts` — camera; `set.tsx` — sets and props; `look.ts` — mood; `sfx.ts` — sound cues
- Tools: `transcribe.py`, `timeline.py`, `sfx_synth.py`, `mix_sfx.py`, `sfx_dump.ts`, `assemble.py`, `final_check.py`

See `CODE_README.md` for the full engine reference.

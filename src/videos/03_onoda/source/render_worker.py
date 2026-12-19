#!/usr/bin/env python3
"""Resumable full-res render worker for 03_onoda (engine Video comp, lavapipe via remotion.config.ts).
usage: render_worker.py <bundle> <frames_dir> <a> <b> [chunk=200]"""
import sys, os, re, subprocess, time
bundle, D, a, b = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
ch = int(sys.argv[5]) if len(sys.argv) > 5 else 200
os.makedirs(D, exist_ok=True)
def jpeg_ok(p):
    try:
        if os.path.getsize(p) < 5000: return False
        f = open(p, 'rb'); h = f.read(2); f.seek(-2, 2); t = f.read(2); f.close()
        return h == b'\xff\xd8' and t == b'\xff\xd9'
    except OSError:
        return False
def have():
    s = set()
    for n in os.listdir(D):
        m = re.fullmatch(r'element-0*(\d+)\.jpeg', n)
        if m and jpeg_ok(os.path.join(D, n)): s.add(int(m.group(1)))
    return s
while True:
    H = have(); miss = [f for f in range(a, b + 1) if f not in H]
    if not miss: print('worker', a, b, 'complete', time.strftime('%T'), flush=True); break
    s = miss[0]; e = s
    while e + 1 <= b and e + 1 - s < ch and (e + 1) not in H: e += 1
    t = time.time()
    env = dict(os.environ); env['VIDEO'] = '03_onoda'
    r = subprocess.run(['npx', 'remotion', 'render', bundle, 'Video', D, '--sequence', '--image-format=jpeg', '--jpeg-quality=84', '--concurrency=1', f'--frames={s}-{e}', '--timeout=900000', '--log=error'],
                       capture_output=True, text=True, env=env, cwd='/public/ricks-studio')
    print(f'{time.strftime("%T")} frames {s}-{e} rc={r.returncode} {time.time() - t:.0f}s', ((r.stderr or '') + (r.stdout or ''))[-240:].strip().replace('\n', ' '), flush=True)
    if r.returncode != 0: time.sleep(8)

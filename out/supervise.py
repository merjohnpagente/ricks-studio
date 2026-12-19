#!/usr/bin/env python3
"""Watchdog for the 03_onoda full render: restarts a hung browser, validates all frames,
then assembles, runs final_check --master and copies the result to /sdcard/Download.
Log: out/supervisor.log   Done marker: out/.supervisor_done   Stop marker: out/.supervisor_stop"""
import os, re, signal, subprocess, time, sys, shutil

ROOT = '/public/ricks-studio'
D = ROOT + '/out/frames'
BUNDLE = ROOT + '/out/bundle_v'
MIX = ROOT + '/out/03_onoda_mix.wav'
OUT = ROOT + '/out/Onoda_3D_Short.mp4'
MASTER = ROOT + '/out/Onoda_3D_Short_master.mp4'
DEST = '/sdcard/Download/Onoda_3D_Short.mp4'
VOICE = ROOT + '/public/onoda/voice.wav'
TOTAL = 2852
CHUNK = 50          # browser restarts every 50 frames (avoids the long-session hang)
STALE = 480         # seconds without a new frame => hung
LOG = open(ROOT + '/out/supervisor.log', 'a', 1)

def log(m):
    LOG.write(time.strftime('%m-%d %T ') + m + '\n')

def jpeg_ok(p):
    try:
        if os.path.getsize(p) < 5000:
            return False
        with open(p, 'rb') as f:
            if f.read(2) != b'\xff\xd8':
                return False
            f.seek(-2, 2)
            return f.read(2) == b'\xff\xd9'
    except OSError:
        return False

def frame_map():
    M = {}
    try:
        for n in os.listdir(D):
            m = re.fullmatch(r'element-0*(\d+)\.jpeg', n)
            if m:
                M[int(m.group(1))] = os.path.join(D, n)
    except OSError:
        pass
    return M

def have():
    s = set()
    M = frame_map()
    for k, p in M.items():
        try:
            if os.path.getsize(p) > 5000:
                s.add(k)
        except OSError:
            pass
    return s

def newest():
    t = 0
    M = frame_map()
    for p in M.values():
        try:
            t = max(t, os.path.getmtime(p))
        except OSError:
            pass
    return t

def procs():
    out = {}
    for p in os.listdir('/proc'):
        if not p.isdigit():
            continue
        try:
            c = open('/proc/%s/cmdline' % p, 'rb').read().replace(b'\0', b' ').decode('utf8', 'ignore')
            if not c.strip():
                continue
            ppid = 0
            for l in open('/proc/%s/status' % p):
                if l.startswith('PPid:'):
                    ppid = int(l.split()[1]); break
            out[int(p)] = (ppid, c)
        except Exception:
            pass
    return out

def find(pat, P=None):
    P = P or procs()
    return [pid for pid, (ppid, c) in P.items() if pat in c]

PATS = ('render_worker.py', 'remotion render', '/usr/lib/chromium', '.l2s.chrom', 'esbuild --service')

def kill_render():
    me = os.getpid()
    P = procs()
    roots = set()
    for pid, (ppid, c) in P.items():
        if pid == me or 'out/supervise.py' in c:
            continue
        if any(pat in c for pat in PATS):
            roots.add(pid)
    changed = True
    while changed:
        changed = False
        for pid, (ppid, c) in P.items():
            if pid not in roots and ppid in roots:
                roots.add(pid); changed = True
    roots.discard(me)
    roots.discard(os.getppid())
    for p in sorted(roots):
        try:
            os.kill(p, signal.SIGKILL)
        except OSError:
            pass
    log('killed pids ' + ','.join(map(str, sorted(roots))))
    time.sleep(8)

def start_worker():
    H = have()
    miss = [i for i in range(TOTAL) if i not in H]
    if not miss:
        return
    a = miss[0]
    env = dict(os.environ)
    env['VIDEO'] = '03_onoda'
    lf = open(ROOT + '/out/render_frames.log', 'a')
    p = subprocess.Popen(['python3', 'src/videos/03_onoda/source/render_worker.py',
                          BUNDLE, D, str(a), str(TOTAL - 1), str(CHUNK)],
                         cwd=ROOT, env=env, stdout=lf, stderr=subprocess.STDOUT,
                         start_new_session=True)
    log('started worker pid=%d from frame %d (have %d, chunk %d)' % (p.pid, a, len(H), CHUNK))

def run(cmd):
    log('run: ' + ' '.join(cmd))
    r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
    log('rc=%d out=%s err=%s' % (r.returncode,
                                 (r.stdout or '')[-800:].replace('\n', ' '),
                                 (r.stderr or '')[-800:].replace('\n', ' ')))
    return r

def main():
    for f in (ROOT + '/out/.supervisor_done', ROOT + '/out/.supervisor_stop'):
        try: os.remove(f)
        except OSError: pass
    H = have()
    log('supervisor start have=%d newest_age=%.0fs chunk=%d stale=%d' % (len(H), time.time() - newest() if H else -1, CHUNK, STALE))
    started = time.time()
    hist = [(time.time(), len(H))]
    while True:
        if os.path.exists(ROOT + '/out/.supervisor_stop'):
            log('stop marker found - exiting')
            return 0
        H = have()
        if len(H) >= TOTAL:
            P = procs()
            if find('render_worker.py', P):
                time.sleep(10)
                continue
            # validate every jpeg; delete corrupt ones so the worker re-renders them
            M = frame_map()
            bad = [k for k, p in M.items() if not jpeg_ok(p)]
            if bad:
                for k in bad:
                    try: os.remove(M[k])
                    except OSError: pass
                log('removed %d corrupt frames: %s' % (len(bad), bad[:12]))
                time.sleep(5)
                continue
            log('all %d frames present and valid' % TOTAL)
            break
        now = time.time()
        alive = bool(find('render_worker.py'))
        if not alive:
            log('no worker alive, frames=%d' % len(H))
            time.sleep(3)
            kill_render()
            if len(have()) < TOTAL:
                start_worker()
                started = time.time()
        else:
            age = now - max(newest(), started)
            if age > STALE:
                log('HANG frames=%d newest_age=%.0fs -> restart' % (len(H), age))
                kill_render()
                start_worker()
                started = time.time()
        if now - hist[-1][0] >= 300:
            hist.append((now, len(H)))
            if len(hist) > 6:
                hist.pop(0)
            t0, c0 = hist[0]
            rate = (len(H) - c0) / max(1.0, now - t0)
            eta = (TOTAL - len(H)) / rate / 60 if rate > 0 else -1
            log('progress %d/%d rate=%.2f f/min eta=%.0f min' % (len(H), TOTAL, rate * 60, eta))
        time.sleep(20)

    # let the last file flush
    time.sleep(8)
    r = run(['python3', 'src/engine/tools/assemble.py', D, MIX, OUT, str(TOTAL)])
    if r.returncode != 0 or not os.path.exists(OUT) or os.path.getsize(OUT) < 1000000:
        log('ASSEMBLE FAILED - stopping (frames kept)')
        open(ROOT + '/out/.supervisor_done', 'w').write('assemble failed %s\n' % time.strftime('%T'))
        return 1
    r = run(['python3', 'src/engine/tools/final_check.py', OUT, VOICE, '--master', MASTER])
    if r.returncode != 0:
        log('FINAL CHECK FAILED - not copied (frames kept)')
        open(ROOT + '/out/.supervisor_done', 'w').write('final_check failed %s\n' % time.strftime('%T'))
        return 1
    src = MASTER if os.path.exists(MASTER) else OUT
    shutil.copyfile(src, DEST)
    size = os.path.getsize(DEST)
    log('copied to %s size=%d' % (DEST, size))
    try:
        dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries',
                                             'format=duration', '-of', 'csv=p=0', DEST]).decode().strip())
    except Exception as e:
        log('ffprobe failed: %s' % e)
        open(ROOT + '/out/.supervisor_done', 'w').write('ffprobe failed %s\n' % time.strftime('%T'))
        return 1
    log('dest duration %.2f s' % dur)
    if abs(dur - 95.04) > 0.7:
        log('DURATION MISMATCH - keeping frames')
        open(ROOT + '/out/.supervisor_done', 'w').write('duration mismatch %s\n' % time.strftime('%T'))
        return 1
    shutil.rmtree(D, ignore_errors=True)
    shutil.rmtree(BUNDLE, ignore_errors=True)
    log('cleanup done - DONE')
    open(ROOT + '/out/.supervisor_done', 'w').write('done %s size=%d dur=%.2f\n' % (time.strftime('%T'), size, dur))
    return 0

if __name__ == '__main__':
    sys.exit(main())

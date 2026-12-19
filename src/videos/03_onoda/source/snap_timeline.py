#!/usr/bin/env python3
"""Post-step after timeline.py: snap SHOT_REAL to the exact frame grid (round(t*30)/30) so the staging cut and the
camera take cut land on the SAME frame (they otherwise differ by up to half a frame). SHOT_START is recomputed from it.
usage: python3 snap_timeline.py <timeline.ts>"""
import json, re, sys
p = sys.argv[1]
s = open(p).read()
m = re.search(r'SHOT_REAL: Record<string, number> = (\{[^}]*\})', s)
assert m, 'SHOT_REAL not found'
real = {k: round(v * 30) / 30 for k, v in json.loads(m.group(1)).items()}
start = {k: round(v * 30) for k, v in real.items()}
s = s.replace(m.group(0), 'SHOT_REAL: Record<string, number> = ' + json.dumps(real))
s = re.sub(r'SHOT_START: Record<string, number> = \{[^}]*\}', 'SHOT_START: Record<string, number> = ' + json.dumps(start), s)
open(p, 'w').write(s)
print('snapped', p)

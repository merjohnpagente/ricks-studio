#!/usr/bin/env python3
"""Post-step after timeline.py: re-group CAPS so a caption is at most 3 words AND at most ~26 characters,
breaks after punctuation or a pause > 0.25 s, and no caption flashes for < 0.2 s (merge it with its neighbour when
that stays legal). Only the CAPS line changes.
usage: python3 merge_caps.py <timeline.ts>"""
import json, re, sys
p = sys.argv[1]
s = open(p).read()
W = json.loads(re.search(r'WORDS: \[string, number, number\]\[\] = (\[.*?\]);\nexport const CAPS', s, re.S).group(1))
WC, LEN, LEN2 = 3, 26, 28          # max words per caption, max chars, max chars when merging a flash
txt = lambda a, b: ' '.join(w[0] for w in W[a:b + 1])
caps, i = [], 0
while i < len(W):
    j = i
    while j + 1 < len(W) and j - i < WC - 1 and len(txt(i, j + 2)) <= LEN \
            and W[j + 1][1] - W[j][2] <= 0.25 and not re.search(r'[,.?!;:]$', W[j][0]):
        j += 1
    caps.append([i, j]); i = j + 1
def shown(k):
    a, b = caps[k]
    nxt = W[caps[k + 1][0]][1] if k + 1 < len(caps) else W[b][2] + 0.6
    return min(W[b][2] + 0.6, nxt) - W[a][1]
k = 0
while k < len(caps):
    if k + 1 < len(caps) and shown(k) < 0.2 and caps[k + 1][1] - caps[k][0] + 1 <= WC and len(txt(caps[k][0], caps[k + 1][1])) <= LEN2:
        caps[k] = [caps[k][0], caps[k + 1][1]]; del caps[k + 1]; continue
    if k > 0 and shown(k) < 0.2 and caps[k][1] - caps[k - 1][0] + 1 <= WC and len(txt(caps[k - 1][0], caps[k][1])) <= LEN2:
        caps[k - 1] = [caps[k - 1][0], caps[k][1]]; del caps[k]; continue
    k += 1
# final guard: never leave a cap with more than 3 words
out = []
for a, b in caps:
    while b - a + 1 > WC:
        out.append([a, a + WC - 1]); a += WC
    out.append([a, b])
caps = out
s = re.sub(r'export const CAPS: \[number, number\]\[\] = \[.*?\];', 'export const CAPS: [number, number][] = ' + json.dumps(caps) + ';', s, flags=re.S)
open(p, 'w').write(s)
print('caps:', len(caps), 'max words', max(b - a + 1 for a, b in caps), 'max len', max(len(txt(a, b)) for a, b in caps))

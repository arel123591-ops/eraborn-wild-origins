"""Compare two --rig JSON exports using identical REVIEW42=1 REVIEW43=1 flags."""
import json,sys
a,b=[json.load(open(name))['frames'] for name in sys.argv[1:]]
assert len(a)==len(b)==240
for field in ['bones','hands','clock','wave','era','x','z']:
 assert all(f[field]==g[field] for f,g in zip(a,b)),field
 print('PASS equal over 240 frames',field)

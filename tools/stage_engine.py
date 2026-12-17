#!/usr/bin/env python3
"""Stage official r129 from npm tarball; never overwrite the working engine."""
import argparse, tarfile, pathlib, hashlib, json, shutil, tempfile, re
ROOT=pathlib.Path(__file__).resolve().parents[1]
BASE=ROOT/'assets/vendor/three'
FILES=['three.min.js']+[str(p.relative_to(BASE)) for p in BASE.rglob('*.js') if p.name!='three.min.js']
p=argparse.ArgumentParser(); p.add_argument('tarball',type=pathlib.Path); a=p.parse_args()
with tarfile.open(a.tarball,'r:gz') as t:
 def read(n):
  f=t.extractfile('package/'+n)
  if f is None: raise ValueError(n)
  return f.read()
 assert json.loads(read('package.json'))['version']=='0.129.0','Expected official three 0.129.0'
 with tempfile.TemporaryDirectory(dir=BASE.parent) as tmp:
  dest=pathlib.Path(tmp)/'three-r129'; dest.mkdir()
  for f in FILES:
   b=read(('build/' if f=='three.min.js' else 'examples/js/')+f)
   q=dest/f; q.parent.mkdir(parents=True,exist_ok=True); q.write_bytes(b)
  (dest/'LICENSE.txt').write_bytes(read('LICENSE'))
  (dest/'manifest.json').write_text(json.dumps({f:hashlib.sha256((dest/f).read_bytes()).hexdigest() for f in FILES},indent=2))
  target=BASE.parent/'three-r129'
  if target.exists(): raise SystemExit('Candidate already exists; remove it manually before restaging')
  dest.rename(target)
print('r129 staged. Use ?engine=r129 to test; default remains r128.')

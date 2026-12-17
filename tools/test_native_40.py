from pathlib import Path
import json, subprocess, sys, re, tempfile, hashlib, shutil
root=Path(__file__).resolve().parents[1]
def run(*args): subprocess.run(args,cwd=root,check=True)
p=json.loads((root/'package.json').read_text()); c=json.loads((root/'capacitor.config.json').read_text())
assert c['webDir']=='dist' and c['server']['cleartext'] is False and 'url' not in c['server'] and 'allowNavigation' not in c['server']
assert not c['android']['allowMixedContent'] and not c['android']['webContentsDebuggingEnabled']
deps={**p.get('dependencies',{}),**p.get('devDependencies',{})}
assert all(re.match(r'^\^8\.',deps.get('@capacitor/'+x,'')) for x in ('core','android','ios','app','preferences','haptics')),'every Capacitor package must be on major version 8'
run(sys.executable,'tools/build_web.py','--check')
for f in ('test_physics_36.js','test_audio_38.js','test_save_39.js'): run('node','tools/'+f)
run('node','--check','tools/native_40.cjs')
with tempfile.TemporaryDirectory() as d:
 for i,s in enumerate(re.findall(r'<script\b[^>]*>(.*?)</script>',(root/'index.html').read_text(),re.S|re.I)):
  f=Path(d)/f'{i}.js';f.write_text(s);run('node','--check',str(f))
run(sys.executable,'tools/package_web_39.py')
for f in [root/'index.html',root/'privacy.html',*(root/'assets').rglob('*')]:
 if f.is_file(): assert hashlib.sha256(f.read_bytes()).digest()==hashlib.sha256((root/'dist'/f.relative_to(root)).read_bytes()).digest(),f
assert not (root/'dist'/'src').exists()
print('PASS: config, dependencies declaration, regression tests, JS syntax, web payload integrity')

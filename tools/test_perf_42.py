from pathlib import Path
import subprocess,sys,json,re,hashlib,base64
root=Path(__file__).resolve().parents[1]
def run(*a): subprocess.run(a,cwd=root,check=True)
run(sys.executable,'tools/test_native_41.py')
s=(root/'src/graphics/engine-loader.js').read_text()
for url,digest in json.loads(re.search(r'const SRI=(\{.*?\});',s).group(1)).items():
 name=url.split('/r128/')[-1] if '/r128/' in url else url.split('/examples/js/')[-1]
 assert 'sha384-'+base64.b64encode(hashlib.sha384((root/'assets/vendor/three'/name).read_bytes()).digest()).decode()==digest,name
run('node','tools/test_perf_42.js')
assert 'playsinline preload="none"' in (root/'index.html').read_text()
(root/'dist/stale-test.tmp').write_text('stale')
run(sys.executable,'tools/package_web_39.py')
assert not (root/'dist/stale-test.tmp').exists()
print('PASS: 11 local engine hashes, deferred video, clean staging, frame lifecycle')

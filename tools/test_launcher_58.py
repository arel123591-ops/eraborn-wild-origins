"""Check the launcher serves the actual game without killing another server."""
from pathlib import Path
import os, re, socket, subprocess, urllib.request
root=Path(__file__).resolve().parents[1]
with socket.socket() as reserved:
    try:
        reserved.bind(('127.0.0.1',8765))
        reserved.listen(1)
    except OSError:
        pass  # Already occupied is also a valid test case.
    env={**os.environ,'BROWSER':'true','PYTHONUNBUFFERED':'1'}
    with subprocess.Popen(['bash','play.command'],cwd=root,env=env,stdout=subprocess.PIPE,stderr=subprocess.PIPE,text=True) as proc:
        try:
            line=proc.stdout.readline()
            url=re.search(r'http://127\.0\.0\.1:(\d+)/index\.html\?v=\d+',line)
            assert url and url[1]!='8765',line
            assert 'ERABORN '+__import__('json').loads((root/'package.json').read_text())['version'] in line,line
            with urllib.request.urlopen(url[0],timeout=10) as resp:
                assert resp.read()==(root/'index.html').read_bytes()
                assert 'no-store' in resp.headers['Cache-Control']
            with urllib.request.urlopen(f'http://127.0.0.1:{url[1]}/assets/vendor/three/three.min.js',timeout=10) as resp:
                assert resp.read()==(root/'assets/vendor/three/three.min.js').read_bytes()
            print('PASS 5.8 launcher: busy-port fallback, version, exact HTML and asset, no-cache headers')
        finally:
            proc.terminate()
            proc.wait(timeout=10)

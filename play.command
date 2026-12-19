#!/bin/bash
# Double-click on macOS, or execute in Terminal on Linux.
cd "$(dirname "$0")" || exit 1
exec python3 - <<'PY'
import http.server, json, threading, time, webbrowser
from pathlib import Path

class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

try:
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 8765), NoCache)
except OSError:
    # Never kill an unrelated process occupying the preferred port.
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), NoCache)
url = f'http://127.0.0.1:{server.server_port}/index.html?v={int(time.time())}'
version = json.loads(Path('package.json').read_text())['version']
print(f'ERABORN {version} → {url}', flush=True)
print('Close this window or press Ctrl+C to stop.', flush=True)
threading.Timer(0.5, lambda: webbrowser.open(url)).start()
try:
    server.serve_forever()
except KeyboardInterrupt:
    pass
finally:
    server.server_close()
PY

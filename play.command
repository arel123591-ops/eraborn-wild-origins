#!/bin/bash
# Double-click (or run ./play.command in Terminal) to play ERABORN: Wild Origins in your browser.
cd "$(dirname "$0")" || exit 1
PORT=8765
# An older game server still running on this port would keep serving an old copy: stop it first (only if it is a Python web server).
OLD=$(lsof -ti tcp:$PORT 2>/dev/null)
for p in $OLD; do
  if ps -p "$p" -o command= 2>/dev/null | grep -q "python"; then kill "$p" 2>/dev/null; fi
done
[ -n "$OLD" ] && sleep 0.7
echo "ERABORN: Wild Origins -> http://localhost:$PORT"
echo "Folder:  $(pwd)"
echo "Version: $(git log --oneline -1 2>/dev/null)$(git diff --quiet 2>/dev/null || echo '  (+ local changes not committed yet)')"
echo "(close this window or press Ctrl+C to stop)"
# A fresh address every start, and no-cache headers, so the browser always loads the current index.html.
( sleep 1; open "http://localhost:$PORT/index.html?v=$(date +%s)" ) &
exec python3 - "$PORT" <<'PY'
import http.server, sys
class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()
http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1])), NoCache).serve_forever()
PY

#!/bin/bash
# Double-click (or run ./play.command in Terminal) to play ERABORN: Wild Origins in your browser.
cd "$(dirname "$0")" || exit 1
PORT=8765
echo "ERABORN: Wild Origins -> http://localhost:$PORT  (close this window or press Ctrl+C to stop)"
( sleep 1; open "http://localhost:$PORT/index.html" ) &
exec python3 -m http.server "$PORT" --bind 127.0.0.1

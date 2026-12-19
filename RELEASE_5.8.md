# ERABORN 5.8.0 — Stability & Save Recovery
Date: 2026-12-18 | Base: ERABORN 5.7.2 Muzzle Fix

This release prioritizes unresolved stability/recovery items from the 5.7 audit before further gameplay expansion. No new external dependencies, art, levels, economy rates, combat balance or muzzle changes.

## Implemented
- Save commit: primary local record is written first; a failed primary write does not rotate the existing backup. Duplicate unchanged records avoid storage writes. Failed saves preserve the in-memory timestamp and report failure.
- Recovery: try primary and backup records through the same normalization path. Cloud candidates are schema/type checked and normalized before any write. A valid newer remote save waits for the safe menu instead of a fixed-duration polling loop. The game state changes only after local persistence succeeds; stale candidates cannot overwrite newer progress. Cloud writes use only the committed local record.
- Loading: two active model loads, 64 queued, 60-second active deadline and 180-second queue deadline. At most four total outstanding requests (including timed-out requests) are started by the wrapper. Once that ceiling is reached, the queue waits or expires. Late successful independent GLTF results are disposed and late progress is ignored. Callback exceptions are logged without permanently stopping the queue.
- Diagnostics and optional beta report: correct version and bounded asset-loader counters. Metrics are only included if the tester opts in.
- Launcher: avoids killing unrelated processes; falls back from occupied port 8765 to a free local port; serves current generated game and bundled assets with no-cache headers.
- QA: 43 new assertions, an HTTP launcher integration test, corrected Playwright QA bridge access, and configured CI browser gate. Older tests and reports are preserved, with the historical 5.7 version assertion updated intentionally to 5.8.

## Remaining limits
The Three.js r128 GLTF wrapper cannot abort underlying requests; four stalled requests can temporarily stop new model loads, but waiting calls expire. This is request accounting, not a measured GPU memory reduction. Late disposals are tested using mocked resources; real GPU memory behavior needs device testing. Cloud sync is optional and only used in the original supported host environment; actual remote service integration was not available here. Local storage is not tamper-proof. No new anti-cheat server, lockfile, native projects or signing artifacts are included. Commercial store submission is not ready; see QA and roadmap.

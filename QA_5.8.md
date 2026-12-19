# QA report — ERABORN 5.8.0
Executed 2026-12-18. Base: the saved 5.7.2 archive.

| Check | Result | Evidence |
|---|---|---|
| Baseline regression suite | PASS | npm test exit 0 on untouched 5.7.2 |
| Full amended regression suite | PASS | npm test exit 0 on 5.8.0; see qa_58_results.txt |
| New JavaScript assertions | PASS | 43 checks in tools/test_stability_58.js |
| Launcher integration | PASS | Busy-port fallback, exact HTML and asset bytes, cache headers |
| Generated HTML | PASS | Reproducible from modular source; embedded scripts parse |
| Bundled engine hashes | PASS | 11 SHA-384 checks |
| Staging assets | PASS | Web staging byte comparisons and stale-file removal |
| Source archive and final archive verification | PASS | See package manifest for exact file/hash results |
| Desktop/mobile browser smoke | BLOCKED | Playwright installed but Chromium executable missing; no live browser gameplay observed |
| Strict beta preflight | BLOCKED | Developer/support fields, dependency lock, Android/iOS projects absent |
| Native real-device build/runtime | NOT RUN | No complete native projects or required build environment |
| FPS/thermal/GPU soak | NOT RUN | No usable real browser or physical mobile device |

## New coverage
Save quota failure preserves primary/backup and timestamp; successful rotation; duplicate write avoidance; recovery from corrupted JSON; invalid cloud timestamp/record refusal; safe-menu deferral; deferred restoration after local write failure; stale candidate rejection; bounded outstanding load pressure; late callback handling; queue expiration; resource deduplication/disposal; version consistency; opt-in diagnostics. HTTP integration tests the user launcher separately.

## Residual issues
Audit 34 mitigated by bounded outstanding accounting and queue expiration, not actual request cancellation. Audit 38 fixed bounded-polling abandonment by menu-event adoption, subject to the client running and local storage working; remote service itself not verified. Audit 36–37 further mitigated; local storage failure remains possible. Audit 48/50 still require hardware and GPU profiling. Time-based rewards remain local and offline-tamperable; no server authority. Old release claims in historical documents are not revalidated beyond the executed tests. The live browser smoke script and CI changes are prepared, not proven to pass here.

## Reproduce
Run `npm test`, `npm run build`, `npm run test:browser` with Playwright Chromium installed, and `npm run beta:preflight`. The test suite uses Node.js 22+ and Python 3 with Pillow. The browser smoke test uses the game's existing QA-only bridge.

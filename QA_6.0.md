# ERABORN 6.0.0 — QA report
Completed 2026-12-18 against the 5.9.0 base. Source and asset package; not APK/IPA.

| Test | Status | Evidence |
|---|---|---|
| Full previous regression suite including 5.9 combat | PASS | npm test, exit 0, qa_60_results.txt |
| 6.0 functional and integration tests | PASS | 308 assertions, tools/test_living_world_60.js |
| Weather bounds + four profiles, repeatability, invalid time | PASS (VM) | 212+ numeric profile samples; names change and deterministic input repeats |
| Eligibility + no unsafe points with blocked geometry | PASS (mocked) | bounded candidate probes; map bounds; point separation; skipped special modes |
| Survey dwell, movement/fire/jump cancellation, obstruction | PASS (mocked) | hold reset, no reward/event duplication, unavailable sites ignored |
| Persistence, replay, archive and failed-save handling | PASS (mocked) | existing S.seen flags, no direct currency/progression changes; failed-save status |
| Era separation and return to prior era | PASS (mocked) | transition suppresses points/hold; per-era independent keys and cached sets |
| Existing weather/graphics budgets | PASS (mocked/static) | fog, sun, cloud bounds; low-quality particle cap; indoor hide; no new particle buffer |
| Wildlife behavior | PASS (mocked/static) | proximity response, recovery and bounded movement; shared 2D/3D route; stale herd reset |
| HUD/map/journal/3D wiring | PASS (static) | actual source call sites and template presence; not a visual validation |
| Local launcher and web build | PASS | version parity, local server exact HTML and asset, reproducible generated HTML; qa_60_build.txt |
| Desktop/mobile Chromium smoke test | BLOCKED | launch attempted with /usr/bin/chromium, actual /usr/lib/chromium/chromium binary missing; qa_60_browser.txt |
| Native beta preflight | BLOCKED | missing lockfile, native Android/iOS projects, privacy identity/contact; qa_60_preflight.txt |
| Rendered visual quality, physical devices, FPS/frame time, GPU memory, heat/battery | NOT RUN | no functional browser renderer or physical devices; performance preservation not measured |
| ZIP integrity and preservation | verified separately | PACKAGE_6.0.json; per-file hashes, original file/asset counts; base + update merge |

## Reproduction
From the extracted game root: `npm test`, `npm run build`. To smoke-test with an installed Chromium: `CHROMIUM=/path/to/chromium npm run test:browser`. Test on representative Android/iOS phones and desktop Safari/Chrome:
1. Start an ordinary historical mission with survey points (e.g. Amazon/Nazca). Check marker colors in radar/map and both camera views, HUD on narrow and landscape touch viewports. Stand still on a survey; verify journal updates; retry/replay; verify no reward or objective changes.
2. Interrupt survey with firing, moving, jumping and time travel; compare separate era records and previously existing puzzles/energy. Verify obstruction behavior and completed-point visibility.
3. Observe gradual weather changes for at least two minutes on each biome, both 2D and 3D, with reduced-motion/low quality and indoor/dark scenes. Verify old controls and FX work.
4. Walk near then away from the Serengeti herd. Change to a non-herd map and back in 3D; check errors, asset disposal, FPS and memory over repeated transitions.
5. Verify save recovery after background/resume and forced app restart. Profile p95 FPS/frame time, memory, and battery/thermal load against 5.9 on same mission/device. Verify all store and native build gates separately.

No device FPS, store-readiness, full historical accuracy, or visual QA certification is claimed.

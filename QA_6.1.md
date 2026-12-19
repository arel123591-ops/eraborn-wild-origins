# ERABORN 6.1.0 — Time Travel Revolution QA
Base: 6.0.0. Executed 2026-12-18; Node 24.24.0, Python 3.

| Verification | Result | Method and limits |
|---|---|---|
| Entire inherited regression suite | PASS | npm test exit 0; 6.0 308 tests, 5.9 98 tests, older suites retained |
| New 6.1 assertions | PASS | 347 functional and wiring assertions in tools/test_time_revolution_61.js |
| Actual assembled private-scope startup and update | PASS (VM, DOM/canvas stub) | tools/test_bootstrap_61.js executes the assembled index script, invokes actual mission start, update and selected frame callbacks. Detects cross-scope runtime errors that isolated module tests cannot detect. |
| Seven mission-local relay sequences | PASS (actual game simulation) | Real mission IDs sa2, af5, as1, m3, eu1, oc2, an1; actual level generator, geometry, energy switches, persistent local-save record. Five extra runs (35 additional sequences) passed. Stubs render/audio; no physical-device play. |
| Causal gate removal and era isolation | PASS | Check real active deck arrays and mocked collision; no mission objective or currency mutation. |
| Watch landing and denial | PASS (VM/mocked) | radius, bounds, shared-wall path, water/rock/cage collision, bounded relocation, exact refund, no shift on defeat. |
| Relay interaction | PASS | Stillness, movement, firing, jump, obstruction and transition cancellation; repeat-save idempotence, per-mission reset. |
| 2D/3D and UI wiring | PASS (mocked/static) | active geometry keys, map wall paint, HUD, temporal journal, archived record, existing quality ownership. Visual appearance and touch overlap NOT verified on a live renderer. |
| Assembled cross-system world | PASS (VM) | 6.0 living world tick active across all seven maps and ordinary mission, no recorded game errors in exercised scenarios. |
| Reproducible web build & local launcher | PASS | npm run build exit 0; qa_61_build.txt; HTTP serves exact index and local engine asset. |
| Real desktop/mobile Chromium smoke | BLOCKED | /usr/bin/chromium wrapper exists but actual binary absent; qa_61_browser.txt. |
| Native release preflight | BLOCKED | missing privacy identity/contact, dependency lockfile, Android/iOS native project dirs; qa_61_preflight.txt. |
| FPS, GPU, heat, battery, real physics/visual device tests | NOT RUN | No working live renderer or physical mobile devices. Cannot claim measured performance parity. |
| ZIP preservation and reversible update | VERIFIED | PACKAGE_6.1.json, pre-upload CRC and per-file SHA-256; merge of 6.0 + small update equals full archive. All original assets preserved. |

## Reproduce
Extract the complete ZIP then run `npm test` and `npm run build`. See README for launching the game. The ZIP contains source/assets, not an APK or IPA.

## Next live QA
1. Run Chromium desktop and touch smoke test with `CHROMIUM=/path/to/chromium npm run test:browser`. Exercise first-, third-person, and top-down views and check all seven relay markers, active walls, the separate past/future atmosphere and map indicators.
2. Start each regional mission from a clean and returning save. Confirm that a future gate is solid before calibration, then physically absent after the past step; finish the loop and replay. Check no extra currency or mission rewards. Test focus button on the original regional maps, the tactical screen, pause/resume, victory/defeat, and tight landscape viewports.
3. In Rome, test original mandatory gate puzzle and Koko forced switches, double-damage interval and hazard isolation; on all maps test landing near a wall, cage, on a jump, during charge movement, and after denied destination.
4. Profile time switch latency, p95 frame time, GPU memory, audio node lifetime, and repeated mission/map transitions on identical devices against 6.0. Stress all quality modes and low memory. Finish native privacy, dependency locking, signing and real-device gates before store submission.

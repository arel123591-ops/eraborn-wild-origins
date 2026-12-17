# ERABORN 5.2 — World 2.0 (incremental)
Base: 5.1 Combat. No assets removed or replaced.

Implemented: reset interior light baselines on scene build; bounded outdoor daylight fog/sun/cloud variation sampled at 4 Hz using existing lights and materials; preserve night and carved-interior lighting; reset weather baseline when photo sky arrives; validate portal destination shape and finite coordinates, recover invalid cooldown, reset vertical motion on teleport. Version and regression command updated.

Existing architecture, historical buildings, secret armories, puzzles, grass culling and model queue retained. No new building meshes, full day/night cycle, precipitation system, destructible props, secret rooms or map streaming implemented. Weather is atmospheric modulation, not a physical weather simulation. No new draw calls from the weather helper; actual FPS impact unknown. Portal validation does not prove destination walkability. Tests are helper/static regressions, not full gameplay.

Browser test attempted: localhost blocked by administrator (Playwright ERR_BLOCKED_BY_ADMINISTRATOR). Native builds and device benchmarks not run. Next: visually inspect each map, test portal traversal and lighting transitions, profile device FPS and memory before adding streaming or new geometry.

## Actual npm test output
```

> eraborn-wild-origins@5.2.0 test
> python3 tools/test_perf_42.py && node tools/test_diag_43.js && node tools/test_assets_44.js && node tools/test_security_45.js && node tools/test_balance_46.js && node tools/test_beta_47.js && node tools/test_combat_51.js && node tools/test_world_52.js

Build reproducibility OK
3 physics regression tests passed (mocked collision and real pushOut)
5 audio spatial assertions passed
14 save assertions passed
Build reproducibility OK
Web payload staged in dist; native signing and store submission not included.
PASS: config, dependencies declaration, regression tests, JS syntax, web payload integrity
PASS lifecycle: browser, active, background, duplicate pause, no auto-resume
PASS: five native artwork files and lifecycle tests
PASS hidden frame, single resume, fresh clocks
Build reproducibility OK
Web payload staged in dist; native signing and store submission not included.
PASS: 11 local engine hashes, deferred video, clean staging, frame lifecycle
PASS diagnostics: FPS, unavailable heap, adaptive reduction, loading duration, bounded events, snapshot isolation, manual quality, invalid sample
PASS: concurrency, FIFO, duplicate completion, failure recovery, synchronous failure, map accounting, raw cache clearing
PASS: 10 security assertions (caps, unknown upgrades, backup, malformed/oversized records, balances)
PASS: 16 balance assertions (arena caps, difficulty, payout validation, guard presence)
PASS: 6 beta report assertions
PASS: 9 combat helper assertions
PASS: 11 world assertions

```

# ERABORN 4.7 — commercial beta preparation
Base: 4.6 Balance QA. No gameplay tuning or asset replacement. Added optional quick-start and feedback dialog to title screen; reports are generated locally, manually copied, and metrics are opt-in. No server, automatic upload or persistent feedback storage. Updated privacy draft and package version; npm test now includes balance and beta assertions. Added iOS simulator CI job (unexecuted) and strict beta preflight. Existing Android debug workflow retained.

## Reproduction
Node 22+, Python 3 with Pillow: `npm test`; `npm run build`; `npm install` on networked build host; commit reviewed package-lock.json; `npm run native:init -- android` or `-- ios` on macOS; `npm run native:assets` after native projects exist; `npm run native:sync`; `npm run beta:preflight`. Confirm actual generated icons and native version/build numbers. Android: use Android Studio signed AAB for internal testing. iOS: Xcode archive, signing and TestFlight. Simulator CI is not a signed release. Confirm current SDK/store requirements before submission.

## Beta acceptance checklist (manual, not executed)
- Fresh install and upgrade from 4.6; verify saves, backup recovery and currency.
- Complete tutorial/first mission, all mission types, bosses, time travel, arena and purchases; check reward duplication and difficulty.
- Test touch controls, safe areas, pause/resume, audio interruption, offline cold start and low-memory recovery on physical Android/iOS devices.
- Record FPS, p95 frame time, memory and loading on low/mid/high devices; inspect feedback dialog, report copying and opt-in metrics.
- Confirm developer identity/support contact, privacy policy hosting, asset licenses, store privacy disclosures, age rating, signing and tester support channel. No public distribution until resolved.

## Executed tests

> eraborn-wild-origins@4.7.0 test
> python3 tools/test_perf_42.py && node tools/test_diag_43.js && node tools/test_assets_44.js && node tools/test_security_45.js && node tools/test_balance_46.js && node tools/test_beta_47.js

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

Browser smoke: blocked by ERR_BLOCKED_BY_ADMINISTRATOR on localhost; no gameplay result. Native builds, dependency installation and CI not executed.

## Preflight
BLOCKED: privacy identity/contact
BLOCKED: dependency lock
BLOCKED: Android project
BLOCKED: iOS project
Manual gates: device QA, asset licenses, store disclosures, signing, age rating, tester consent and support channel.

# ERABORN 4.3 — Diagnostics and adaptive performance
Base: 4.2. All original archive entries retained. No new dependencies or assets.

## Features
F8 toggles a local diagnostic overlay (desktop keyboard); on mobile remote developer console use `ERABORN_DIAGNOSTICS.toggle()`. `ERABORN_DIAGNOSTICS.snapshot()` returns a detached report. No upload, persistent identifiers, error messages or URLs collected. FPS, p95 and worst frame interval use up to 240 accepted gameplay samples; JS time is a single frame measurement. Heap is Chromium-specific and null when unavailable; renderer object counts are not GPU memory bytes. Script initialization timestamp is relative to the performance time origin, not total cold startup. Loading durations measure deployment gate transitions, not individual asset downloads. Background transitions reset sampling. Event history capped at 64, load history at 32. Long frames, caught errors, uncaught errors and WebGL context loss/restoration are recorded. Hard process crashes cannot be captured by this JS monitor.

Existing dynamic resolution controller remains responsible for recovery. In auto preset/auto resolution only, three consecutive one-second evaluations with p95 above 1.65 times target frame budget trigger an additional 0.125 resolution reduction, floor 0.5. Manual presets and explicit no-auto override exclude this new policy. No new graphics effects. Monitoring cost is bounded but not measured on hardware.

## Executed tests
See tools/qa_43_results.txt. Browser smoke test attempted; localhost navigation blocked by ERR_BLOCKED_BY_ADMINISTRATOR. No native builds, real gameplay, actual FPS/heap/battery measurements or native crash collection verified. Existing signing/privacy prerequisites remain. For beta, compare 4.2 and 4.3 on same devices, verify overlay, deployment timing, background/resume, WebGL recovery, low-memory conditions and 20-minute missions. Use Android Studio/Xcode native profilers for process memory and crash reports.

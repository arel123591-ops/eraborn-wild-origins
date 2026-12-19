# ERABORN 6.2.0 — Cinematic Experience QA

Executed 2026-12-19. Base archive verified by SHA-256, ZIP integrity and filename: 6.1.0.
Node 24.24.0; Python 3. All automated checks below are local, not on a physical mobile device.

| Test | Result | Scope |
|---|---|---|
| Inherited regression suite | PASS | npm test, all existing scripts retained; combat 98, living world 308, time revolution 347 assertions plus earlier regressions. |
| Cinematic presentation tests | PASS | 5,168 assertions (many repeated numeric samples, not 5,168 independent scenarios): event detection, priority, deduplication, timeout, stage/extraction, boss, shift, relay, completion, pause, hidden state, load gate, disabled setting, sniper/minigame/arena exclusion, low-power/post/reduced-motion behavior, bounded smooth camera, cue mute/unlocked checks, UI ID and pointer-event wiring. |
| Assembled game simulation | PASS (DOM/canvas stub) | Actual generated index script, original level generation, main frame and mission update. Deploy, objectives, extraction, pause/resume, time-watch commit, preference off, hub cleanup, no recorded runtime errors. |
| Story playback | PASS (DOM/canvas stub) | Actual story intro via playCut; 8 procedural fallback frames; no recorded runtime errors. |
| Seven regional relay scenarios | PASS (DOM/canvas stub) | Existing 6.1 actual mission tests, including 35 additional scenarios from 5 repeated whole-game runs. Save archive and active era geometry retained. |
| Audio | PASS (logic/mocked) | Cue scheduling, opt-out, suspended context, track/synth mix factor, radio priority. Audible balance and sound on device NOT verified. |
| Build and launcher | PASS | npm run build creates dist, generated index equals source, local HTTP launcher checks exact index/asset and version. |
| Desktop/mobile browser smoke | BLOCKED | Chromium wrapper exists, but executable /usr/lib/chromium/chromium is absent. See qa_62_browser.txt. |
| Native release preflight | BLOCKED | Privacy identity/contact, dependency lockfile, Android/iOS native projects. See qa_62_preflight.txt. |
| Physical-device, touch layout, FPS/GPU, thermal/battery, audible audio | NOT RUN | No working desktop render/browser or physical devices; cannot honestly claim measured FPS, visual or audio quality parity. |
| Full archive / patch equivalence | VERIFIED | SHA-256 per file, ZIP CRC, unchanged asset files, no removed original files, merge 6.1+patch equals full. PACKAGE_6.2.json records package delta. |

## Follow-up
- On actual Android/iOS and desktop: assess story-plate and procedural camera framing; movement in 2D, boss intro camera in 3D, skip, pause, defeat, HUD and touch overlap at small landscape/portrait sizes.
- Verify title cards for time shifts including denies/refunds (no success card on denial), forced boss shifts, extraction, and relay completion. Verify no blocking of controls and no extra progression or economy benefits.
- Listen to audio cue and music ducking when user changes music/SFX preferences, app becomes hidden, radio plays, and audio context resumes. Check no extra audio timers or leaks.
- Measure frame time and memory against 6.1 at identical settings on representative low/mid/high devices, then run native store gates. No new texture/model/render target or persistent per-world event queue added; performance is a design goal rather than a measured claim.

### Reproduce
Unzip full archive. Run `npm test` then `npm run build`. Run live `CHROMIUM=/path/to/chromium npm run test:browser` on a machine with Playwright/Chromium, and `npm run beta:preflight` when native prerequisites are present. Logs: qa_62_results.txt, qa_62_build.txt, qa_62_browser.txt, qa_62_preflight.txt.

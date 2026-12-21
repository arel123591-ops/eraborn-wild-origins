# ERABORN 6.8.0 — QA and regression report
Date: 2026-12-21 | Base: 6.7.0 | Existing HTML/JavaScript/Three r128/Capacitor project upgraded in place.

## Summary
- Full `npm test`: PASS (61 PASS output groups plus inherited physics checks; groups are not individual test counts).
- 3,870 new deterministic visual timing/pose samples across all nine fictional weapons and 20/30/60/120 Hz simulation sampling.
- Three new real-assembled integration groups: actual arsenal/reload, Three.js photo view/muzzle and pose, and all nine actual weapon dispatch paths. Existing real swept-bullet cover regression now also verifies confirmed vs shield-blocked impact labels.
- Prior 6.7 motion tests (12,584 arithmetic/state samples), 6.6 story, 6.5 destruction/physics, 6.4 visual, 6.3 AI, 6.2 cinematic, temporal, save/economy, launcher, asset, and lifecycle regressions retained.
- Real GPU gameplay/browser and mobile device gates are not verified. No FPS, memory or battery benchmark is claimed.

| Area | Result | Evidence |
|---|---|---|
| Weapon state / visual timing | PASS | Distinct fictional profiles; equal-time recovery, bounded impulses, flash expiry, one fresh effect token, no backlog, weapon/era/death/clock reset; 3,870 samples. |
| Actual game weapon dispatch | PASS | All nine existing game weapons through assembled fireWeapon; expected projectile counts, one magazine resource consumed per accepted shot, reserve unchanged, finite data. Locked relics exercised using QA-only fixture state; no release unlock changes. |
| Actual ammo / reload | PASS | Manual + automatic reload; progress and pose from real timer; magazine/reserve conservation; cancel on switch; failed shot produces no bullet; default weapon fallback; mission restart clean. |
| Actual bullet outcomes | PASS | Existing swept-bullet/destruction integration verifies post-cover accepted hit and shield-blocked hit with unchanged shield HP, plus feedback state. Existing hit/kill reward paths preserved. |
| Muzzle origin (visual only) | PASS | Eleven focused assertions including previous-era and distant-position invalidation. Real Three r128 matrix math with photo test image; actual fire retains visualStart, reconstructed visual origin equals rendered cached anchor; no changes to collision trajectory. |
| Photo and canvas fallback | PASS (data-level) | Real Three r128 scene graph/instanced cosmetic mesh with synthetic image + DOM/canvas test doubles. Finite muzzle position; no duplicate particles under multiple render calls; fresh second shot; flash expiry; exit cleanup; shake=false disables optional effects; no scope-reference errors in fallback. Not rendered gameplay. |
| Character poses | PASS (data-level) | Actual generated Three hero animated through new reload/equip sequence, finite world matrices and settling. Existing rig gait and scanned shader state regressions retained. No new skeletons or mocap. |
| Build and local integrity | PASS | npm run build; python3 tools/build_web.py --check; local asset/launcher tests. |
| Shader regression | PASS | Eleven representative shader pairs compiled and linked on real software EGL/GLES and pixel readback verified inherited fused/legacy grade behavior. Not a complete gameplay render. |
| Browser E2E | BLOCKED | Playwright browser executable missing; explicit /usr/bin/chromium wrapper also fails with exit 127 because /usr/lib/chromium/chromium is missing. No visual or touch pass claimed. |
| Store beta preflight | BLOCKED | Existing privacy identity/contact, dependency lock, Android/iOS native projects; physical device QA, licenses, disclosures, signing, age rating, tester consent and support gates. |
| ZIP integrity | Verified during packaging | CRC of both archives, base SHA-256, inherited file presence, all 291 original assets byte-identical, exact patch overlay vs full package; PACKAGE_6.8.json. |

## Repeated assembled runtime
Two additional full assembled runtime executions passed all inherited and new gameplay integration groups; see qa_68_repeated_runtime.txt.

## Design decisions / limits
- Simulation state uses one bounded mission-local record per current weapon; no new timers/intervals, saved fields or render-loop allocations for the state itself. A late eligible render may intentionally skip old visual effects. Existing particle lifetimes remain render-driven, but duplicate spawn is prevented via a shot token. Existing capacities of 14 cosmetic shell instances and 8 smoke sprites remain unchanged.
- Reload progress derives from the existing timer and is displayed in 10% steps; the animation blends through the existing procedural or scanned-model retarget path. No new animation assets, custom rig or detailed per-weapon hand skeleton. If a photo is unavailable, legacy procedural/canvas fallback remains.
- Impact status follows actual bullet outcome; confirmed and defeat feedback take precedence over subsequent blocked events briefly. Reload and low-ammo status have existing HUD priority. The new status does not change damage, economy, AI or mission objectives.
- Visual profiles are abstract artistic game units, not real-world weapon parameters. No actual weapon rates, damages, projectile spread, mag sizes, reload durations, hit geometry, unlock requirements or ammo prices intentionally changed. Any unlocks in tests are test-only. The 2D palette does not modify geometry.
- Comfort preference suppresses new optional photo light/particles, photo recoil displacement and shot camera kick. Not all legacy camera/game effects are removed.
- Existing missing-namespace/missing-comfort bugs were verified by exercising the original paths; the code fixes are tested at scene-graph/Canvas-stub level.
- The new actual nine-weapon dispatch fixture initially lacked initialized magazines; fixture fixed using the game's ammo initializer. Final full regression and repeated runtime runs are the acceptance criteria.
- Real FPS, GPU memory, visual continuity, native lifecycle, battery usage and store acceptance require working browser/mobile hardware. All original content files (assets and native assets) are preserved bit-for-bit; prior source files retained and targeted code edited only.

## Reproduction
Extract full ZIP. Run `npm test`, `npm run build`, `python3 tools/build_web.py --check`, `python3 tools/test_shader_64.py`, `CHROMIUM=/path/to/chromium npm run test:browser`, and `npm run beta:preflight`.
Logs: qa_68_results.txt, qa_68_repeated_runtime.txt, qa_68_build.txt, qa_68_shader_regression.txt, qa_68_browser.txt, qa_68_preflight.txt.

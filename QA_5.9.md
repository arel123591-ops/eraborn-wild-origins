# QA report — ERABORN 5.9.0
Executed 2026-12-18; base 5.8.0.

| Test | Result | Evidence |
|---|---|---|
| Complete regression suite | PASS | npm test exit 0; qa_59_results.txt |
| Combat/gameplay assertions | PASS | 98 checks, tools/test_combat_59.js |
| 3D stepped height and collision | PASS (mocked) | correct height interpolation, first-hit ordering, no repeated pierce hits, body extent |
| Piercing and expiration | PASS (mocked) | multihit, wall priority, boundary, zero-life, grenade/split behavior |
| Friendly exclusion and immunity | PASS (mocked) | friends/allies untouched, shielded heads do not trigger headshot or stun |
| Direction and contact | PASS (mocked) | actual source angle, post-movement contact and missed contact |
| Marker and shield | PASS (mocked) | one animation, kill priority, shield absorption, actual HP lost |
| Ammo and reload | PASS (mocked) | bounded ammo, malformed pickup, capacity redirection, weapon switch |
| Cooldown remainder | PASS (mocked) | continuous trigger across 30/60 Hz simulation, no idle-time carry |
| Boss cues | PASS (mocked/static) | expected states and HTML/HUD wiring |
| Native save wrapper | PASS (mocked) | reports success/failure, only mirrors success |
| Previous 5.8 stability checks | PASS | all 43 save/asset/diagnostics assertions retained |
| Local launcher/web payload | PASS | HTTP response verification, embedded JavaScript syntax, reproducible build, 11 bundled engine hashes |
| Live desktop/mobile browser | BLOCKED | Chromium executable missing; qa_59_browser.txt |
| Strict beta preflight | BLOCKED | privacy identity/contact, dependency lockfile, Android and iOS project folders |
| Native builds/device play | NOT RUN | Android/iOS build tools/project setup and physical devices unavailable |
| Live FPS/visual/thermal measurements | NOT RUN | headless renderer not available; no FPS gain claimed |

## Reproduce
`npm test` and `npm run build`. With a working Chromium installed, `npm run test:browser`; review visible boss cue layout and test full combat, muzzle alignment in all views, touch controls and frame rate on representative devices. Run native preflight before release. The ZIP is source code and assets, not an installable APK or IPA.

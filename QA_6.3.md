# ERABORN 6.3.0 — Advanced Enemy & Boss Intelligence QA
Executed 2026-12-19. Base verified 6.2.0 SHA-256 and ZIP CRC. Node 24.24.0, Python 3.

| Verification | Result | Scope |
|---|---|---|
| Entire inherited regression suite | PASS | npm test preserves all scripts, including 5.9 combat 98, 6.0 living world 308, 6.1 time travel 347 and 6.2 cinematic 5,168 assertions. |
| New intelligence tests | PASS | 1,101 assertions (including repeated numeric and pattern-cycle checks, not 1,101 independent scenarios). Test actual functions with mocks: blocked LOS, reaction, memory expiration, stunned actor, range/death/invalid inputs, active geometry invalidation, budget, 65-actor fairness, 30/60 Hz reaction parity, pattern coverage, support allowance, safe placement, charge collision, cloak validation, temporal tell, core exposure, phase idempotence and diagnostic snapshot isolation. |
| Real assembled game perception | PASS (DOM/canvas VM) | Original mission generator, actual LOS/collision functions, inserted test rock and actors; turret does not fire while occluded, becomes active when clear, stops on topology invalidation; unverified trooper alert has no hidden player coordinate. |
| Real assembled boss simulations | PASS (DOM/canvas VM) | Actual five boss types in original generated missions; 580 updates at 0.05 s per boss. Scripted objective, health and invulnerability manipulation isolates the states; Koko is placed on a valid arena point and residual actors from skipped stages removed. Verify finite positions/timers, phase 2, legal support spawns and cap, distinct states, core exposure, and Koko's temporal phase. These are not completed human playthroughs. |
| Repeated runtime runs | PASS (DOM/canvas VM) | Five extra whole-game runs (25 additional boss simulations, 35 additional original regional relay sequences); assembled startup, previous cinematic intro and mission transitions, no recorded runtime errors. |
| AI load bounds | PASS (logic) | At most ten scheduled new perception rays per update, round-robin reservations, finite memory and bounded support. Managed enemy types use new budget; other legacy game collision/visibility work is not included in that count. F8 counters local only. |
| Reproducible web build and launcher | PASS | npm run build returns 0, generated index matches source, launcher HTTP/asset regression. |
| Desktop/mobile Chromium smoke | BLOCKED | Chromium wrapper exists but actual executable absent. See qa_63_browser.txt. |
| Native preflight | BLOCKED | Privacy identity/contact, dependency lockfile, Android and iOS project folders; see qa_63_preflight.txt. |
| Device FPS/GPU/battery, real touch, visual/audio feel and player balance | NOT RUN | No live renderer or physical mobile devices. No measured FPS or commercial-release readiness claim. |
| File integrity | VERIFIED | Full + delta CRC; file SHA-256; all original assets and files preserved; exact merge of 6.2 plus update equals full 6.3. See PACKAGE_6.3.json. |

## Important follow-up
- Real playthrough on every difficulty, including long encounters, moving into/out of cover, mission stealth checkpoints and dense action. Not all standard enemy roles are changed; mines, relays and other objective devices retain their special behaviors. Sniper, hunt and minigames retain independent AI/rendering.
- Confirm distinct boss tells are visible in 2D/third-person/first-person, collision recovery feels fair, Koko's forced shift and desync are still understandable, and Crown can be cleared without a soft lock.
- Compare 6.2 vs 6.3 survival time, hit rates, support-derived rewards, memory, CPU/GPU frame time and thermals on representative Android/iOS models. Reduced target tracking, reaction windows and support caps can change encounter difficulty; content, weapon/HP values and payout tables are unchanged.
- Real device native release gates remain open.

## Reproduction
Extract full ZIP; run `npm test`, `npm run build`. Run `CHROMIUM=/path/to/chromium npm run test:browser` on a machine with a real Chromium binary, then native preflight. All source and logs included (qa_63_results.txt, qa_63_build.txt, qa_63_browser.txt, qa_63_preflight.txt).

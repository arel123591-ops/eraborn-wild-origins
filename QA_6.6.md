# ERABORN 6.6.0 — Advanced Mission & Story Experience
## QA & integration report
Executed 2026-12-19. Base 6.5.0 full source ZIP SHA-256:
`5849fff28f3c95fa6fbde683bc2e4675f632b6d86d012530abda7975dcffaaed`
Node 24.24.0, Python 3, bundled Three.js r128.

| Test | Result | Evidence / scope |
|---|---|---|
| Full inherited regression suite plus 6.6 | PASS | `npm test` exits 0; 52 PASS summary lines plus separate assertions. Tests include saved-data normalization/recovery, security, retention, ammunition/muzzle, combat, historical world, timelines, animation, 5 actual boss types, shaders/materials and actual physics 6.5. |
| Actual campaign generation | PASS (assembled DOM/canvas VM) | Started all 36 campaign Mission entries. 15 eligible, 21 protected; 12 safe routes in the final full suite. 3 eligible maps were skipped because no legal route was found (m1, af5, af2). Successful routes checked actual geometry and walkable segments. Numbers may vary with spawn positions. Boss-kind/mini/hunt/sniper entries are excluded by design. |
| Escort branch | PASS | Real generated route; choice rejected during gameplay and invalid choice rejected; one branch per run; courier waits for nearby hostile, resumes movement after threat clears, completes two legs; HP benefit capped to 10; mission objective, collected scrap and player save unchanged before commit. |
| Evidence branch | PASS | Hold order and leaving/firing reset, successful recording, final timer, two-target maximum, 0.75 s stun and no damage. Replay enables other branch. |
| Timeline interplay | PASS | Actual time-watch transitions and energy system; operation markers vanish during other era, hold clears, route resumes on return; abandonment closes the operation without archive. Existing 7 regional temporal relay sequences pass. |
| Narrative / persistence | PASS | True mission debrief victory saves both outcomes across replays, actual local stored record verified, duplicate commit prevented. Failed main mission does not store completed side operation. Earlier outcome changes subsequent same-campaign dispatch text; base Intel archive uses sanitized existing flags and escaped authored copy. |
| 2D / 3D model data and UI | PASS (VM / Three classes) | Actual assembled tactical menu and branch buttons, debrief strings, 2D frame execution; bundled Three.js constructs shared marker/courier meshes, stable object reuse; no recorded game errors. No actual visual WebGL or touchscreen review. |
| Impossible placement | PASS | Artificial collision-only tiny arena: no route, exactly 40 probes, no markers, no forced placement. |
| 6.5 radar bug fix | PASS | Physical cover hit removes the actual deck and invalidates static tactical-map raster. Prior firing/collision/debris/kill/economy assertions continue passing. |
| Build and offline web staging | PASS | `npm run build` and `python3 tools/build_web.py --check`. Existing launcher tests also pass. |
| Real shader regression | PASS | Actual software GLES compiled/linked 11 representative shader pairs; disabled-grade pixel output matches legacy, active grade changes RGB while preserving alpha. Not actual rendered gameplay. |
| Browser E2E | BLOCKED | Chromium wrapper is present but actual binary is missing; exits 127 before any page opens. |
| Android/iOS release preflight | BLOCKED | Missing privacy identity/contact, dependency lock, Android/iOS native project folders; manual device, licensing, signing, disclosures, age rating and consent gates remain. |
| Device FPS / mobile visual QA / thermal / memory benchmarks | NOT RUN | No physical device or working Chromium runtime. No performance or publication guarantee. |
| Archive integrity | VERIFIED during packaging | SHA-256 of base, CRC validation of archives, byte-level original asset reconciliation, patch overlay recomposition and missing-file check; see PACKAGE_6.6.json. |

## Design and performance boundaries
- Search is lazy, uses simulation time and processes at most 3 of 40 candidate routes every 0.12 s; path sampling uses actual collision methods (including intact cover). No per-frame planning on render; no new solid collider. Failed placement leaves main quest alone.
- Markers limited to two; uses shared Three geometry/material; one simple procedural unarmed courier model with arm/leg movement. No new external art, motion capture or voice recording. No new draw calls when operation inactive.
- Proximity danger check runs once per 0.25 s. Escort may wait even when a close enemy is occluded. A dynamic obstruction can stall the courier; the player can decline/abandon and continue the main quest. A route may not be offered on every replay.
- Weather sampled at dispatch; light conditions use 1.2 s final transmit, heavy haze/snow/rain (fog >= 1.16) use 1.7 s. Clue holds 0.9 s each. No gameplay timer changes outside the branch.
- Benefits intentionally small and local to mission; existing combat damage, rewards, enemy HP, progression gates and economy formulas unchanged. No branch-specific cash, scrap, XP, kills, or unlocks. Base save schema unchanged. Saving can fail on a device; debrief reports pending instead of claiming a durable write.
- Choice archive changes optional later radio/dialogue only; not an alternate campaign ending or fully authored new historical mission. Branch progress is transient until main mission victory. No additional native release capability claimed.
- Manual acceptance recommended: touch controls, portrait/landscape, text clipping, both 3D views, real low-end mobile frame profiling, replay between eras, and an uninterrupted campaign playthrough.

## Reproduction
Extract full ZIP. Run `npm test`, `npm run build`, `python3 tools/build_web.py --check`, `python3 tools/test_shader_64.py` (Linux Mesa EGL/GLES), `CHROMIUM=/path/to/chromium npm run test:browser`, `npm run beta:preflight`. Open `play.command` on Mac or serve repository with its existing launcher; use map > Operations during compatible missions.

Logs: qa_66_results.txt, qa_66_repeated_runtime.txt, qa_66_build.txt, qa_66_shader_regression.txt, qa_66_browser.txt, qa_66_preflight.txt.

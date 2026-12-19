# ERABORN 6.7.0 — Advanced Character Animation & Movement
## QA & integration report

Executed 2026-12-19. Base full 6.6.0 ZIP SHA-256:
`e426faed7fa7df87330280e3e665c3e8da0d766e3f045a357bc54a8b4e5c3944`
Node 24.24.0, Python 3, bundled Three.js r128.

| Verification | Result | Scope |
|---|---|---|
| Full inherited and new suite | PASS | npm test exit 0; 57 PASS summary lines plus separate regression assertions. Includes 5.7–5.9 security/stability/combat, 6.0 world, 6.1 temporal, 6.2 cinematic, 6.3 five bosses, 6.4 graphics, 6.5 collisions/destruction, 6.6 story. |
| New arithmetic and state QA | PASS | 12,584 checks/deterministic samples in tools/test_motion_67.js, not 12,584 separate gameplay scenarios: 30/60/120 Hz steady steering convergence parity, analog radial response, diagonal cap, reversal/braking, actual distance and bounded gait phase, no step while blocked/airborne/dashing, landing, crouch, climb, portal/era reset, shader gait weights/finite angles, bounded footstep events. |
| Actual assembled player logic | PASS (DOM/canvas VM) | Use actual generated 6.5 cover, press movement into solid deck; actual speed stops, phase and steps freeze. Release/reverse, jump and land via existing gameplay update. 2D frame and diagnostic snapshot verified. |
| Actual height-aware physics path | PASS (DOM/canvas VM) | Set real simulation to 3D mode with bundled Three classes: ground cover stops forward movement; jump and land through actual vertical physics. No renderer. |
| Time travel | PASS | Real watch shift between eras resets animation discontinuity without extra steps. All seven inherited regional relay sequences and Koko time mechanics pass. |
| Actual Three r128 models and poses | PASS (data-level) | Generate full procedural shark hero and horse from the original game's functions, verify finite world matrices and joints across new cycles; simulation phase unchanged when renderer called repeatedly; expected air knee angles; landing/crouch/climb blends; checked warp reset. |
| Scanned-creature shader animation path | PASS (data-level) | Call actual glbAnim on real Three Vector4 uniforms and Group across speed ramp; finite and continuous gait weights/angles. Does not load or visually render a complete scanned model. Existing shader/material regression tests pass. |
| Prior optional story system | PASS | Actual generated missions, escort/evidence, archive and temporal suspension. Final full test: 12/15 eligible maps accepted routes; 21 protected missions skipped. Route counts may vary. Replay preparation permits up to four actual generated attempts if an optional route safely skips, rather than assuming any random replay is guaranteed. |
| Repeated assembled integration | PASS | Two additional whole-game runs passed all inherited assembled tests and new movement/rig scenarios. See qa_67_repeated_runtime.txt. |
| Real software GLES shader regression | PASS | Existing 11 representative shader pairs compiled and linked; actual pixel readback verified unchanged disabled-grade output and active grade RGB/alpha behavior. Not rendered gameplay. |
| Build / offline source reproducibility | PASS | npm run build; python3 tools/build_web.py --check; existing launcher and local dependencies/assets integrity tests. |
| Browser E2E | BLOCKED | Chromium wrapper exists but /usr/lib/chromium/chromium missing, exits 127. Browser launch failed before the first page. |
| Android/iOS strict beta preflight | BLOCKED | Privacy identity/contact, dependency lock, native Android/iOS projects and manual device/signing/disclosure/age rating/license gates remain. |
| Real gameplay FPS and touch/visual QA | NOT RUN | No working browser renderer or physical Android/iOS devices in this environment. Arithmetic, DOM simulation, Three data and shader tests are not actual device benchmarks. |
| ZIP integrity | VERIFIED during packaging | SHA-256 and CRC, exact overlay comparison, no missing inherited files, all 291 original game/native assets byte-identical; see PACKAGE_6.7.json. |

## Implementation notes and intentional decisions
- Player steering now uses frame-rate-independent exponential response (10.9/s initial acceleration, 13/s reversal, 14.5/s braking) instead of frame-linear response. Max speed and existing power/weapon/crouch multipliers are preserved. No-fire/footvolley acceleration uses the old formula; touch dead-zone smoothing applies to both general input modes. Existing jump, gravity, collisions, dash and damage formulas remain.
- Mission-local motion state counts only accepted grounded movement, wraps phase, and uses bounded arithmetic; no extra collider, scene object, texture, model or save field. The hero's physical render root is not offset by the old render-position smoothing. Step count is diagnostic only and does not affect rewards or AI. Portal/era/large teleports clear motion. Motion state sampled after the player update; other systems that teleport between updates can trigger reset at the next update.
- Gait stride adapts to scale, speed and crouch. Air tuck/landing compression/dash/climb are procedural leg/pelvis blends (climb cycle is driven by vertical displacement). Existing hand IK and weapon origins kept, no new ladder hand IK, detailed terrain foot-contact inverse kinematics, new motion-capture clips or new scan models. Scanned humanoids keep the proxy-retarget pipeline, not a new skeleton.
- First-person and 2D camera/weapon stride effects share ground phase. Reduced-motion/shake setting suppresses newly synchronized view bob. Existing combat camera/reload logic otherwise unchanged.
- Footstep sound uses existing cached noise/audio controls and a 150 ms throttle. One sound per update at most; close time intervals may intentionally skip playback. Surface category is inferred from biome or structure/platform, not a per-foot surface probe. Player footsteps use the direct effects bus so they don't occupy enemy spatial-audio slots. No new AI hearing rules.
- Animal gait weights use smooth transition curves, skip negligible blend weights, and reuse mission/actor animation state. Max three blend components per leg; no extra per-frame geometry/texture creation. New operations do bounded arithmetic but no real-device FPS or memory improvement is claimed.
- One inherited replay test initially hit the legitimate optional-route skip; improved test retries only actual generated layouts. Existing older knee nonnegative-angle source assertion is retained; new blended knee uses the same safety clamp.

## Reproduction
Extract the full ZIP. Run `npm test`, `npm run build`, `python3 tools/build_web.py --check`, `python3 tools/test_shader_64.py`, `CHROMIUM=/path/to/chromium npm run test:browser`, `npm run beta:preflight`. Use the existing launcher (play.command on Mac).

Logs: qa_67_results.txt, qa_67_repeated_runtime.txt, qa_67_build.txt, qa_67_shader_regression.txt, qa_67_browser.txt, qa_67_preflight.txt.

# ERABORN 6.5.0 — Advanced Physics & Environmental Destruction QA
Executed 2026-12-19. Base 6.4.0 full ZIP verified by SHA-256 and CRC. Node 24.24.0, Python 3, bundled Three.js r128.

| Verification | Result | Scope |
|---|---|---|
| Entire inherited suite | PASS | npm test includes all earlier scripts, existing physics 3.6 (3 checks), 6.3 AI (1,101), 6.4 graphics (7,001), and all existing assembled mission/relay/boss regressions. 46 PASS summary lines plus separate 3.6 check line. |
| New physics logic and real Three classes | PASS | 1,100 checks, including repeated trajectory samples rather than independent scenarios. Safe deterministic placement, protected maps, real deck collision/shot/height tests, invalid damage and duplicate hits, occluded blast, 30/60 Hz debris parity, gravity/rebound/expiration, quality caps, finite extreme speed, thin wall sweep, ceiling guard, impulse cap and refresh-rate parity, real instanced geometry transforms, shared geometry/material disposal and instance-buffer dispose events. |
| Real assembled game placement | PASS (DOM/canvas VM) | Start every campaign Mission in actual engine. In final regression, 42 cover props across 12 compatible missions; 23 protected special/temporal maps received no cover. Actual collision and objective/spawn clearance checked. Placement count varies with spawns. |
| Actual projectile sweep | PASS (DOM/canvas VM) | Multiple gun impacts damage cover without firing through it; breaking shot leaves enemy behind it unharmed, the next shot reaches the exposed enemy. Verify physical deck removal, no collision after destruction, topology-array replacement, real grenade blast, no kill/currency/mission/save changes, expiry and replay reset. |
| Repeated assembled runtime | PASS | Three additional whole-game runs; placement counts 41, 43, 45 across 12 maps each; actual seven regional relay sequences and five boss simulations per run, no recorded runtime errors. These are scripted tests, not human playthroughs. |
| Real 6.4 GLSL regression | PASS | Mesa software GLES compiled/linked 11 representative existing shader pairs and pixel readback preserved disabled-grade output. New cover material reuses existing PBR material hook. This is not an actual game WebGL render. |
| Build / offline staging | PASS | npm run build and generated source reproducibility check; existing launcher regression passes. |
| Chromium browser test | BLOCKED | Wrapper exists, executable /usr/lib/chromium/chromium missing, exits 127. See qa_65_browser.txt. |
| Android/iOS strict beta preflight | BLOCKED | Privacy identity/contact, dependency lockfile, native projects and manual release gates (see qa_65_preflight.txt). |
| Actual touchscreen gameplay, device FPS/GPU memory/thermals, visual review | NOT RUN | No physical devices or working Chromium binary. Data-level 3D and headless shader QA are not a device benchmark. |
| ZIP integrity | VERIFIED | Base digest and CRC, both ZIP CRCs, 291 original assets (286 game + 5 native assets) byte-identical; exact 6.4 + update merge matches full 6.5. No missing inherited files. |

## Performance and known limitations
No new downloadable assets or textures; max four props per eligible mission, 24 desktop / 12 mobile / 6 low-power active fragment slots, none in reduced-motion, max eight impulse actors. Two instanced batches at most with shared geometry/material; debris non-shadow-casting. Cover transforms only update on damage/topology, fragment simulation 30 Hz with at most three catch-up steps. Existing collision methods are reused and add bounded CPU work. No fixed FPS or memory guarantee without actual device comparisons. Only new cover is destructible; no collapse of landmark/building geometry. Protected time-travel and scripted maps intentionally retain original layout. Re-run all authored objectives and explore both camera modes before release.

## Reproduction
Run `npm test`, `npm run build`, `python3 tools/build_web.py --check`, `python3 tools/test_shader_64.py` (Linux Mesa EGL/GLES), `CHROMIUM=/path/to/chromium npm run test:browser`, `npm run beta:preflight`. Logs: qa_65_results.txt, qa_65_repeated_runtime.txt, qa_65_shader_regression.txt, qa_65_build.txt, qa_65_browser.txt, qa_65_preflight.txt.

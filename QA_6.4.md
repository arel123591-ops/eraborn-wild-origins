# ERABORN 6.4.0 — Visual Realism QA
Executed 2026-12-19 against exact 6.3.0 source archive. Node 24.24.0, Python 3, bundled Three.js r128, Mesa EGL 1.5 / llvmpipe OpenGL ES 3.2.

| Verification | Result | Scope |
|---|---|---|
| Entire inherited regression suite | PASS | All scripts in npm test including real assembled game simulation; all earlier features intact in regression scope. 43 PASS summary lines including new QA. |
| New visual logic and material integration | PASS | 7,001 assertions/checks (includes repeated numeric cases, not independent scenarios). Budget gates, DRS monotonicity, malformed weather inputs, regional looks, shelter, shadows, setting, mission reset, real bundled Three.js material classes, authored map preservation, wrapper idempotence, cache separation and texture-read equality. |
| Headless real GPU-API shader checks | PASS | Linux Mesa software GLES compiles and links 11 representative expanded shader pairs: procedural terrain, rock, photographic terrain with cloud shadow, photographic instanced architecture, city masonry, interior, character materials, water, environment-reflective water, fused post and baseline post. Uses representative r128 shader prefixes rather than complete browser-generated variants. |
| Rendered pixel readback | PASS | Actual GLSL fused pass rendered on deterministic 4x4 RGBA tile. With enhancement disabled, pixels equal the pre-6.4 post shader exactly; enabled grade changes RGB while preserving alpha. This is not a live gameplay screenshot. |
| Inherited runtime | PASS | DOM/canvas VM executes built game: seven real generated regional relays, existing time-watch, cinematic and story playback, mission transitions, enemy perception and five boss simulations; no recorded game errors. This does not run real 3D browser renderer. |
| Build reproducibility / offline package staging | PASS | npm run build; source build check passes. All 291 inherited asset files remain byte-identical. |
| Desktop/mobile Chromium automation | BLOCKED | Actual executable /usr/lib/chromium/chromium absent; wrapper exits 127. See qa_64_browser.txt. |
| Native beta strict preflight | BLOCKED | Privacy identity/contact, dependency lock, Android project, iOS project. Existing manual gates remain. See qa_64_preflight.txt. |
| Actual device FPS / p95 GPU time, battery, memory, heat, visual and touch feel | NOT RUN | No physical devices or working Chromium executable in this workspace. No FPS or visual fidelity guarantee. |
| File integrity | VERIFIED | Full and delta ZIP CRC, base SHA-256, all original files present, exact byte-wise merge of 6.3 + update equals full 6.4. See PACKAGE_6.4.json. |

## Performance design, not benchmarking
No new draw calls, texture reads, assets, framebuffers or post passes from the optional feature. Shader arithmetic and uniform updates add some cost; real game GPU frame time remains unmeasured. Existing texture anisotropy, shadow sizes and refresh, adaptive resolution, AO/bloom, streaming and cleanup remain. Changes use bounded per-frame scalar updates, small local material arithmetic and a WeakMap, not new scene scans. All old textures/GLBs/audio retained unchanged.

## Remaining visual/device acceptance
- Compare identical mission/camera positions on 6.3 and 6.4 at all quality presets, with/without photo mode. Check rain transitions, indoor/outdoor, snow/desert/night, water banks, high-frequency distant water, shadow acne or detachment, character gloss, muzzle flash, HUD and cinematic sequence readability. Inspect historic landmark texture alignment.
- Profile 10+ minutes and multiple mission/era switches at 30/60 FPS targets on lower-tier/mid-tier Android and iPhone; compare frame-time p95, memory, temperature and sustained battery load. Confirm optional toggle and native suspend/resume. Disable enhancement if needed.
- Complete Android/iOS build, signing, real-device QA, privacy/store compliance and asset-license review separately. Store readiness not asserted.

## Reproduction
`npm test`, `npm run build`, `python3 tools/build_web.py --check`, `python3 tools/test_shader_64.py` (Linux Mesa EGL/GLES), `CHROMIUM=/path/to/chromium npm run test:browser`, `npm run beta:preflight`. Logs included: qa_64_results.txt, qa_64_shader.txt, qa_64_build.txt, qa_64_browser.txt, qa_64_preflight.txt.

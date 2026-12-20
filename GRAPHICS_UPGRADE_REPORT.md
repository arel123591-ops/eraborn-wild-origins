# ERABORN 6.8 graphics upgrade report

**Scope and honesty note.** The directive asked for a very large range of improvements. This pass implemented the ones that could be built, measured and verified in this environment (three.js r128, single file, no physical devices). Everything listed under "Done" was checked as follows:

- in a real browser;
- with the unit suite;
- with `qa_kit.py`, the bot playthrough of every mission.

Items that were not done, or only prepared, are listed separately and are not claimed. All frame times are SwiftShader (CPU) numbers, not device FPS.

**Checkpoints (git tags):**

| Tag | What it marks |
|---|---|
| `pre-aaaaa-graphics` | before any change |
| `aaaaa-stage3` | AAAAA preset and Washington |
| `aaaaa-stage9` | flashing setting, merging, docs |

## Done

| Stage | Change | How it was verified |
|---|---|---|
| 1 Audit | `GRAPHICS_AUDIT.md`: pipeline inventory, baseline across 3 scenes and 5 presets, prioritised findings. `tools/bench_gfx.py` added. | `PERFORMANCE_BENCHMARKS.csv` (30 rows) |
| 2 Rendering / presets | **AAAAA** preset inside the existing `GFX_P` system (desktop: grass x1.45, world detail x1.6; phone caps kept; never auto-picked). The save validator accepts it, and the buttons wrap on 390 px phones. | Bench: m1 AAAAA 476k triangles vs 429k on Cinematic, 0 errors. Phone screenshot `dev/screenshots_6.8/settings_presets_phone.jpg` |
| 3 Environment (Washington) | Clean marble capital style (no boarded or broken windows, street trees). Fictionalised executive-mansion exterior (portico, pediment, balustrade, windows with caps, lawn, gravel drive, fountain, railings, trees), obelisk with a ring of flags, domed capitol on the skyline. Exteriors only. | Visual regression: om1 street, north and roof shots (`dev/screenshots_6.8/om1_*_compare.jpg`) |
| 5 Combat | 6.7.2 shot-origin fix kept: no glow behind the gun, and the streak is joined to the barrel for about 50 ms. **Third-person stance:** the weapon is carried on the right-shoulder line instead of the chest centre, so the over-the-shoulder camera sees the barrel and the shot leaving it (on screen the muzzle moved from x≈444 to ≈510 at 1280 px, clear of the body). | Frame-stepped 60 Hz captures, before/after. QA bot pass in third-person view (below) |
| 6 Time travel (6.9) | Temporal distortion post pass for every time jump: ripple from the hero, chromatic split along the ripple, slice tearing at the swap and an era-coloured edge glow. Off outside jumps and with reduced motion; toned down by Reduce flashing or with screen shake off. | Frame-stepped captures at the Colosseum and the Sphinx (`dev/screenshots_6.8/time_jump_*.jpg`). QA in first- and third-person views on all 8 time-travel missions: 16 runs, 0 failed |
| 8 Accessibility | **Reduce flashing** setting: muzzle flash sprites at 60% size, muzzle and explosion lights at 40% brightness, first and third person. | Code path plus unit and QA runs (the setting is off by default) |
| 9 Performance | City landmarks merged into one mesh per material (all 8 sniper cities and Washington). AO depth pre-pass skips meshes beyond its fade distance. | om1 High draw calls: 1030 before merging, **941 after**, with the new skyline (baseline without the skyline: 936). om1 Low: 541 → 522. The AO cull showed no measurable change in the benchmark scenes, so no gain is claimed |
| 10 QA and tools | `tools/visual_regression.py` (seeded, frame-stepped, fixed cameras, pixel diff) and `tools/asset_manifest.py` (wrote `ASSET_MANIFEST.md`). | See `VISUAL_REGRESSION_REPORT.md` |

## Test results

- **`npm test`** (full unit and regression chain): PASS.
- **`qa_kit.py`, top-down and first-person views, all 94 mission runs:** 94 runs, **0 failed, 0 security findings**. The 3D hit test was clean. This was run on the stage-9 build.
- **`qa_kit.py`, third-person view (final build, after the stance change):** 47 missions, **0 failed, 0 security findings**.
- **Visual regression:** 7 shots, 0 page errors in either build. The only large differences are the intended Washington changes.

## Not done or not claimed (remaining limitations)

- **Rendering engine.** It stays on three.js r128, as CLAUDE.md requires. The following do not exist here and were not added:
  - hardware ray tracing;
  - screen-space reflections;
  - volumetric lighting;
  - cascaded shadow maps;
  - temporal anti-aliasing;
  - light probes and baked GI.

  The existing substitutes are ACES tone mapping, bloom, SSAO, PMREM reflections, fog and haze, FXAA and MSAA. Going further needs an engine upgrade, which needs approval.
- **Characters** (Shark, Koko, enemies, skins). Geometry, faces, eyes, fur and cloth were not remodelled; that needs new art assets. Only the third-person weapon stance changed.
- **Animation.** IK foot placement, climbing, facial animation and blinking were not added in this pass.
- **Living-world additions.** Birds, civilians, flags and snow were not added.
- **Washington day and night.** Not added.
- **Environment overhaul of every level.** Only Washington and the landmark draw-call merging were done.
- **Asset compression.** Converting JSON models to binary glTF with meshopt or Draco would save roughly 25–30 MB. It needs a tool chain and a re-export of every model.
- **Unused archive.** `assets/music_old/` (2.4 MB) is unused but was kept.
- **Devices.** No physical phone or GPU was tested. The targets in `DEVICE_COMPATIBILITY.md` are unverified.

## Files changed in this pass

**Source**
- `src/sections/05-save.js`
- `src/sections/07-canvas.js`
- `src/sections/29-v76-home-screen-cinematic-key-art.js`
- `src/sections/30-3d-view-first-person-third-person.js`
- `src/sections/31-v71-gunfire.js`
- `src/sections/32-v75-screen-space-ambient-occlusion.js`
- `src/sections/33-v73-urban-warfare-enterable-city-blocks.js`
- `src/sections/36-v68-living-water-and-the-amazon-riverbank.js`
- `src/sections/42-v74-operation-midnight-rescue-a-five-mission-campaign-in-present-.js`
- `src/sections/46-diagnostics.js`
- `src/sections/48-beta.js`
- `src/sections/51-world-detail.js`
- `src/styles/ui-3.7.css`

**Generated:** `index.html`, `package.json` (version 6.8.0).

**New tools:** `tools/bench_gfx.py`, `tools/visual_regression.py`, `tools/asset_manifest.py`.

**New docs:**
- `GRAPHICS_AUDIT.md`
- `GRAPHICS_UPGRADE_REPORT.md`
- `GRAPHICS_PRESETS.md`
- `DEVICE_COMPATIBILITY.md`
- `PERFORMANCE_BENCHMARKS.csv`
- `VISUAL_REGRESSION_REPORT.md`
- `ASSET_MANIFEST.md`
- `CHANGELOG.md`
- `dev/screenshots_6.8/`

**Updated:** `CLAUDE.md`, `dev/daily_log.txt`.

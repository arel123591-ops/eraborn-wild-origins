# ERABORN changelog

Detailed notes for each earlier release are in the root `RELEASE_*.md` and `QA_*.md` files. This file starts with 6.7.x.

## 6.9.0 — temporal distortion (2026-12-20)

- **Time jumps get a screen-space signature.** One extra post pass, `src/sections/61-temporal-fx.js`, is enabled only while a jump charges and its wave spreads:
  - a ripple rings out from the hero;
  - colour splits along the ripple;
  - thin horizontal slices tear for a few frames at the swap;
  - the screen edges glow in the destination era's colour (the era's accent for the past, cyan for 2380 CE).
- It works for the Colosseum watch, the 6.1 regional relays and Koko's forced shifts.
- It is off with reduced motion, and toned down by Reduce flashing, by turning screen shake off and by the light-effects fallback.
- **Cost:** none outside a jump. During a jump it is one full-screen pass with three texture reads.

## 6.8.0 — graphics pass (2026-12-20)

- **Presets.** New experimental **AAAAA** preset, the sixth entry in the existing `GFX_P` quality system.
  - On computers it is Cinematic plus about 45% more grass and 60% more world detail.
  - On phones it is capped like Cinematic.
  - Auto never picks it.
  - The save validator accepts it, and the settings buttons wrap on narrow phones.
- **Washington (om1).**
  - Clean neoclassical capital style: marble facades with no boarded or broken windows, plus street trees.
  - New skyline: a fictionalised executive-mansion exterior with portico, pediment, balustrades, tall windows, lawn, fountain, iron railings and trees; the obelisk with a ring of flags; a domed capitol.
  - Public exteriors only. No interiors or security layout are modelled.
- **Performance.**
  - City landmarks are merged into one mesh per material (all sniper-ops cities and Washington). This kept om1 High at 941 draw calls with the new skyline, against 936 before it.
  - The AO depth pre-pass skips meshes wholly beyond its fade distance. The measured effect in the benchmark scenes was neutral, so no gain is claimed.
- **Accessibility.** New **Reduce flashing** setting: muzzle flash sprites at 60% size, muzzle and explosion lights at 40% brightness.
- **Tools.**
  - `tools/bench_gfx.py`: per mission and preset, draw calls, triangles, memory and frame time.
  - `tools/visual_regression.py`: fixed-camera before/after shots with pixel diff.
  - `tools/asset_manifest.py`.
- **Docs.** `GRAPHICS_AUDIT.md`, `GRAPHICS_PRESETS.md`, `DEVICE_COMPATIBILITY.md`, `PERFORMANCE_BENCHMARKS.csv`, `VISUAL_REGRESSION_REPORT.md`, `ASSET_MANIFEST.md`, `GRAPHICS_UPGRADE_REPORT.md`.

## 6.7.2 (2026-12-20)

- The player tracer glow no longer pokes out behind the gun.
- The streak stays joined to the barrel for about 50 ms.

## 6.7.1 (2026-12-19)

- Merged the 6.7.0 archive.
- Re-applied the first-person crash fix, vivid home buttons, strafe lean and bullets from the barrel.
- Fixed the 6.5 destruction instanced-colour render crash.
- Ported the live artifact edits.

# 72.0: open libraries in the browser game

Asked for: Wicked Engine, Jolt Physics, Effekseer, Terrain3D, Voxel Tools, Material Maker, Recast Navigation, Ozz Animation, Meshoptimizer, FastNoise Lite.

| Tool | In the game | Where |
|---|---|---|
| Recast Navigation 0.44.0 (MIT) | Routes for enemy soldiers | `assets/vendor/recast/`, `navTick72`, `route72`, `walk72` |
| Jolt Physics 1.1.2 (MIT) | Rigid-body debris of broken cover, desktop | `assets/vendor/jolt/`, `joltAdd72`, `joltTick72`, `joltBlast72` |
| Effekseer for WebGL 1.70 (MIT) | Light column on the extraction point, flash ring on a destroyed machine; cities, desktop | `assets/vendor/effekseer/`, `assets/fx72/`, `efkFrame72` |
| Meshoptimizer 1.3.0 (MIT) | Build step only: triangle and vertex order, 16-bit indices | `tools/mesh_opt.mjs` |
| FastNoise Lite 1.1.1 (MIT) | Build step only: baked 128^3 noise for the city materials | `tools/bake_noise.mjs`, `assets/noise3d.png` |
| Wicked Engine | No: a complete C++ engine for desktop and console; using it means rewriting the game | |
| Terrain3D, Voxel Tools | No: C++ extensions of the Godot engine | |
| Material Maker | No: a desktop authoring program. Textures exported from it can be used | |
| Ozz Animation | No: a C++ library without an official browser package; three.js already plays the skeletons | |

## Rules
- `src/sections/95-libs720.js` holds everything. `lib72(name, load)` loads a library once, on first use, from `assets/`. No new external address.
- Every library is optional. If WebAssembly is blocked, a file is missing or the page is opened from `file://`, 71.0 behaviour stays.
- The page policy (`installCSP` in `src/game.js`) allows `'wasm-unsafe-eval'` (WebAssembly only). `'unsafe-eval'` stays forbidden.
- Changes to vendor files: only the two import paths in `recast-core.js` / `recast-generators.js` (npm names became relative file names).
- Effects: `efkUse72` needs `fxCity690(g)`, so protected levels never get them. Off with Reduce flashing, reduced motion, battery saver, phones, and below the High level.

## Behaviour change to know about
Soldiers used to walk straight at the last place they saw the player and got stuck on walls. Now they walk round buildings and through doors, in every mission with soldiers. In a fixed test (same 14 start points per mission, 16 seconds) they found the player 52 of 56 times instead of 31 (Old Quarter c1, c3, m1, eu9). A search that needs a detour lasts up to 5 seconds longer. Damage, accuracy, health and numbers did not change.

## Limits
- The route map is built once at the start of a mission (sampled in slices of 2.5 ms per frame, then one step of about 50 ms for a normal map in Node on the build machine) and again when new solid things appear. Breaking cover does not rebuild it.
- `detailSampleDist: 0` crashes this Recast build with large cells. Keep it above zero.
- Jolt pieces never block shots, soldiers or the player.
- Effekseer effects are made in the Effekseer editor. The two here are samples from the Effekseer project's repository.
- No phone, tablet or real-GPU testing.

## Hooks to re-apply when merging owner kits
`walk72` / `route72` in `trooperAI` (section 30), `navTick72` in section 14, `joltAdd72` / `joltTick72` / `joltBlast72` / `p.j72` in section 58, `efkKill72` in section 11, `libs72Frame` after `fx70Frame` in section 38, `uNt72` / `uNk72` in `NOISE70` (section 94), the script policy in `src/game.js`. After new models arrive, run `node tools/mesh_opt.mjs --write`.

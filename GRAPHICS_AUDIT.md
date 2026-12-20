# ERABORN graphics audit (stage 1 of the 6.8 graphics pass)

Checkpoint before changes: git tag `pre-aaaaa-graphics`, on commit 0131867 (6.7.2).

**Measurement method.** All numbers come from `tools/bench_gfx.py`:

- third-person view at 1280x720;
- 20 frames stepped at a virtual 60 Hz;
- the GPU synced after every frame.

They were taken on **SwiftShader, a CPU software renderer, on a 2-core cloud VM**. Frame times are therefore 10–100x slower than any real GPU and are only useful for comparing one build or preset with another. Draw calls, triangles, geometries, textures, shader programs and heap do not depend on the GPU and are directly meaningful.

## 1. Architecture and pipeline (verified in code)

**Engine and source**
- three.js **r128**, bundled locally in `assets/vendor/three/` with SRI checks.
- One generated `index.html` (1.9 MB), built from `src/sections/*.js` (60 sections sharing one closure).

**Renderer**
- WebGLRenderer with ACES filmic tone mapping, exposure 1.10, and sRGB output.
- PCF soft shadows (plain PCF on phones), with shadow maps of 1024–4096 depending on the preset.

**Post-processing**
- EffectComposer → RenderPass → UnrealBloom → colour grade / vignette / grain (ShaderPass) → FXAA.
- MSAA render target on WebGL 2.

**Ambient occlusion**
- Screen-space AO (v75): a half-resolution depth pre-pass, 12-tap Alchemy AO and a depth-aware blur.
- Computers only.

**Materials and lighting**
- PBR MeshStandardMaterial throughout, with normal maps for city surfaces and characters (`*_n` textures) and metal/roughness maps (`*_mr`).
- Environment reflections come from a PMREM sky.
- Photographic skies, procedural grass with GPU wind and frustum-culled cells, river and water shaders.

**Lighting by region**
- Regional colour and weather looks (6.4 `visual64Look`), weather (6.0), time-travel eras (v80 / 6.1).

**Quality system**
- `GFX_P` presets Low–Cinematic, auto recommendation, dynamic resolution (`V3.drs`), FXLOW fallback, battery saver and frame cap.

**Assets**
- 286 files, 132 MB (see `ASSET_MANIFEST.md`).
- 3D models are JSON meshes (37.6 MB).
- Textures are JPG/WebP (62.6 MB).
- Music is MP3 plus AAC (28 MB including video).

## 2. Baseline (6.7.2)

| Scene | Preset | Pixel ratio | Draw calls | Triangles | Geometries | Textures | Programs | Heap MB | SwiftShader ms/frame (median) |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| m1 Yellowstone | Low | 0.75 | 364 | 237k | 295 | 51 | 64 | 25 | 390 |
| m1 | Medium | 0.875 | 352 | 329k | 291 | 63 | 75 | 54 | 876 |
| m1 | High | 1 | 803 | 415k | 290 | 62 | 76 | 30 | 865 |
| m1 | Ultra | 1 | 819 | 424k | 198 | 53 | 76 | 38 | 1022 |
| m1 | Cinematic | 2 | 793 | 417k | 198 | 53 | 76 | 41 | 2781 |
| om1 Washington | Low | 0.75 | 541 | 560k | 299 | 67 | 74 | 52 | 847 |
| om1 | Medium | 0.875 | 547 | 553k | 308 | 82 | 83 | 45 | 1278 |
| om1 | High | 1 | 936 | 843k | 316 | 85 | 86 | 53 | 1746 |
| om1 | Ultra | 1 | 952 | 845k | 309 | 87 | 86 | 61 | 1996 |
| om1 | Cinematic | 2 | 868 | 820k | 293 | 83 | 86 | 64 | 5825 |
| eu2 Colosseum | Low | 0.75 | 146 | 625k | 125 | 49 | 80 | 57 | 365 |
| eu2 | Medium | 0.875 | 189 | 705k | 128 | 63 | 96 | 91 | 696 |
| eu2 | High | 1 | 214 | 782k | 81 | 49 | 94 | 66 | 844 |
| eu2 | Ultra | 1 | 402 | 849k | 173 | 57 | 94 | 39 | 941 |
| eu2 | Cinematic | 2 | 216 | 783k | 82 | 49 | 94 | 46 | 2680 |

Every run had 0 page errors. Time to the first 3D frame was 30–45 s, or 56–88 s on Cinematic because of supersampling. These are SwiftShader numbers, not device loading times.

## 3. Findings, by priority

1. **Draw calls double from Medium to High (352 → 803 in the forest, 547 → 936 in the city).** The cause is the AO depth pre-pass, which redraws all opaque geometry. It is computer-only and AO is a High+ feature, but on integrated GPUs it is the largest single CPU cost.
   - *Target:* fewer pre-pass draws without changing the image.
2. **Washington (om1) looked like a war-zone town.** It had plaster facades with broken and boarded windows, wrecked cars and no landmarks, which is inconsistent with a present-day capital.
   - *Target:* a clean neoclassical capital style and a recognisable skyline (an executive mansion, the obelisk and a capitol dome), all exteriors only and fictionalised.
3. **Landmark set pieces are built from many separate meshes** (about 25–60 per city landmark), and each costs a draw call in the colour, shadow and AO passes.
   - *Target:* one mesh per material.
4. **No preset above Cinematic, and no way to scale world density on strong computers.**
   - *Target:* an experimental AAAAA preset inside the existing `GFX_P` system, not a second quality system.
5. **No "reduce flashing" accessibility option.** Shake could already be turned off, but muzzle and explosion flashes could not.
6. **The settings preset buttons would clip on 390 px phones once a sixth preset exists.**
7. **Third-person aiming.** The hero holds the gun in front of the chest, so with the default over-the-shoulder camera the muzzle is hidden by the body. Shots therefore appear to come from behind the shoulder.
   - *Not changed in 6.8:* fixing it needs an aim-pose and IK change and testing on device (see the remaining limitations).
8. **Models are stored as JSON meshes (37.6 MB).** Binary glTF with meshopt or Draco would cut download size by roughly 3–6x.
   - *Not changed:* it needs the converter tool chain and a re-export of every model, and a decoder would have to be bundled locally because no new external origin is allowed.
9. **`assets/music_old/` (2.4 MB) is not referenced by the game.** It could be dropped from the app package.
   - *Not deleted:* it is kept as an archive until the owner decides.
10. **Engine limits (r128).** There is no WebGPU, no hardware ray tracing and no built-in SSR, volumetrics or cascaded shadow maps. The existing lightweight substitutes (bloom, SSAO, fog and height haze, PMREM reflections) are the practical ceiling without an engine upgrade. That upgrade needs approval (CLAUDE.md: r128 stays the default).

## 4. Measurable targets set for 6.8

| Target | Measure |
|---|---|
| AO pre-pass reduction | draw calls on High, same scene, compared with the baseline |
| Washington overhaul | before/after shots from fixed cameras (`tools/visual_regression.py`) |
| Landmark merging | om1 High draw calls with the new skyline at or below the baseline (936) |
| AAAAA preset | runs with 0 errors; extra triangles reported |
| No regressions | `qa_kit.py`: all missions, 0 failed, 0 security findings; `npm test` passes |

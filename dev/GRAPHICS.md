# Graphics and performance (v84)

## What already existed (kept, not duplicated)
- Renderer: three.js r128 WebGL, physically based materials (MeshStandardMaterial), ACES filmic tone mapping, sRGB output,
  anisotropic filtering (`v3Aniso`), FXAA, bloom (UnrealBloomPass), sharpening pass, ambient occlusion option, sun-scattered fog.
- Resolution: `resMode()` (Auto / Max / Ultra), `RSMAX` canvas cap, dynamic 3D render scale `V3.drs` driven by frame time,
  then bloom off, grass off, shadow refresh halved (`V3.shEvery`) as further steps. `FXLOW` light mode on weak Android.
- The HUD and menus are a separate 2D canvas plus DOM, so they stay sharp at native resolution while the 3D scale changes.
- Instancing for props, trees, era props (v80) and the city sprawl (v82).

## Added in v84 (one manager, in `index.html`, block "v84 graphics manager")
- `GFX_P`: five presets (Low, Medium, High, Ultra, Cinematic). Each sets the existing knobs (`hq`, `post`, `ao`, `grain`, `res`)
  and adds a render-scale ceiling and a shadow-map size, read by `v3Quality()`.
- `gfxRecommend()`: Auto preset from device hints (touch device, `deviceMemory`, `hardwareConcurrency`, `FXLOW`).
  New players start on it; existing saves keep their own settings (`S.set.gq=9`, shown as custom).
- Hysteresis: the live controller now also restores quality. After 16 s of fast frames at full scale it turns back on,
  one step at a time, the shadow refresh, then the grass, then the bloom. It lowers quality after 0.5 s (phones) or 1.2 s of slow frames.
- Frame-rate limit (`S.set.fcap`: screen max / 30 / 60 / 90 / 120). 90 and 120 are only offered when the measured display
  refresh rate reaches them (`REFRESH`, medians of 30-frame windows, never below 60).
- Battery saver (`S.set.batt`): 30 FPS cap and Medium or lower.
- Performance monitor (`S.set.pmon`, off by default): average FPS, 1% low, frame-time graph, draw calls, triangles,
  geometries, textures, JS heap (Chrome only), preset, display Hz, loading count. Draw calls come from wrapping
  `renderer.render` once; the wrapper only counts while the monitor is on.
- Settings: "Graphics quality" card (Auto + presets, frame-rate limit, restore recommended), battery saver, monitor.

## Measured (development machine, headless Chromium with SwiftShader software rendering)
SwiftShader runs at 1-3 FPS, so these numbers only compare presets with each other. They say nothing about phone FPS.
The Colosseum (eu2), third-person view, 1280x720, automatic controller disabled:

| Preset | Avg frame | 1% low frame | Draw calls | Triangles | 3D pixel ratio | Shadow map |
|---|---|---|---|---|---|---|
| Low | 289 ms | 650 ms | 73 | 403k | 0.75 | 1024 |
| High | 412 ms | 950 ms | 164 | 705k | 1.0 | 2048 |
| Cinematic | 456 ms | 950 ms | 164 | 705k | 2.0 | 4096 |

Frame limiter checked in the hub on the same machine: uncapped 49.8 frames/s, 10 cap gave 10.0, 5 cap gave 5.0.

## Not done / limitations
- No physical-device testing (iPhone, iPad, Android): presets, the limiter and the controller need checking on real phones.
- Thermal and battery state are not readable from a web page or the Capacitor WebView without a native plugin,
  so the "sustainable mode" is the frame-time controller plus the battery saver.
- No SMAA, TAA or MSAA-with-post: r128's bundled post-processing files are FXAA and bloom only, and adding passes would add files
  and GPU cost; FXAA plus supersampling (Cinematic) is the current anti-aliasing.
- No GPU texture compression (ASTC / ETC2 / Basis): it needs an encoder step and a KTX2 loader, which r128's bundle here does not include.
- Character models are the scanned GLB files; better faces, fur or facial animation need new source models (see dev/TIME_FRACTURE.md).
- No motion blur exists in the game, so there is no toggle for it.

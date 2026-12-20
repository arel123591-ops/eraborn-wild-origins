# ERABORN graphics presets (6.8)

There is one quality system: `GFX_P` in `src/sections/07-canvas.js`, read through `gfxP()` / `gfxLevel()` and applied by `gfxApply()`. Version 6.8 adds a sixth preset, **AAAAA**, to that same table. It does not add a second system.

| # | Preset | 3D resolution ceiling | Supersampling (`res`) | Shadow map | Bloom and grade (`post`) | Contact AO (computers) | Film grain | Grass density | World detail | Texture filtering (desktop / phone) |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | Low | 0.75 | off | 1024 | off | off | off | 1x | 240 props | 4x / 2x |
| 1 | Medium | 0.90 | off | 1536 | on | off | off | 1x | 600 | 8x / 4x |
| 2 | High | 1.00 | off | 2048 | on | on | off | 1x | 1400 | 16x / 8x |
| 3 | Ultra | 1.00 | native (`res:1`) | 4096 (phones 2048) | on | on | off | 1x | 1400 | 16x / 8x |
| 4 | Cinematic | 1.00 | 1.5x supersampled (`res:2`) | 4096 (phones 2048) | on | on | on | 1x | 1400 | 16x / 8x |
| 5 | **AAAAA** (experimental) | 1.00 | 1.5x supersampled | 4096 (phones 2048) | on | on | on | **1.45x (desktop)** | **2240 (desktop)** | 16x / 8x |

The other ingredients are shared by every preset and adapt on their own:

- **Dynamic resolution** (`V3.drs`) lowers and restores the render scale to protect frame rate.
- **Automatic fallback.** The game drops to light effects (`FXLOW`) after about 3 s over budget and recovers after about 20 s under budget.
- **Cascade-like shadow refresh throttling** (`V3.shEvery`).
- **Battery saver** caps play at 30 FPS and Medium.
- **Frame-rate cap**: 30, 60, 90 or 120 FPS, offered when the display supports the higher rates.
- **Phone pixel budget per preset** (`v3Quality`): 2.5, 3.5, 5, 7, 9 and 9 megapixels.

## Auto

`gfxRecommend()` picks the preset at start-up from the device class:

- **Phones:** Low or Medium.
- **Computers:** High, or Ultra on 8+ cores with 8 GB or more.
- **Never picked by Auto:** Cinematic and AAAAA. Players can always choose a preset by hand in Base → Settings → Graphics quality.

## What AAAAA really adds

AAAAA is Cinematic plus a denser world on computers:

- about 45% more grass clumps;
- 60% more world-detail props (pebbles, debris, flowers);
- the same 16x texture filtering and supersampling as Cinematic.

On phones and tablets its extra density is switched off: the phone pixel budget and the 2048 shadow cap still apply, so choosing it there behaves like Cinematic. It does not enable ray tracing, screen-space reflections or volumetric lighting. The r128 engine in this project has none of these, and they are not claimed.

## Accessibility settings that affect visuals

- **Screen shake** (existing): turns off camera shake, head bob, weapon roll and landing kicks.
- **Reduce flashing** (new in 6.8): muzzle flash sprites at 60% of their size and muzzle and explosion lights at 40% brightness, in both first and third person.
- The film grain, ambient occlusion, cinematic effects and high-detail toggles each stay available on their own.

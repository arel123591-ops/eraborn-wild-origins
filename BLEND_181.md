# ERABORN 181: one picture

## Hooks to re-apply when merging owner kits
| File | Hook |
|---|---|
| `93` `fxCity690` | last resort `na181(g)`: colour profile of the eight `na98_*` cities |
| `30` `V3.grass` | none where `na181(g)` |
| `92` `fx700Frame` | `soft181(on)` in the first line: sharpening of the final pass |
| `69` `solar142` | `white181` after `v.hemi.color` is written |
| `94` `envHdr70` | white balance of the sky picture before it lights the scene |
| `103` `GOLD155.d` | m1, m3, m4 |
| `58` `phys65Build3D` | `box181(mat)` |
| `38` living-world points, `54` resonance point and stones | `gem181`, `stone181` |
| `66` `surface73`, `face73Material` | the shark's rim, glint, fill and sheen are neutral; the fox keeps his own |
| `33` `M.rail` | `wrapT` repeats |

## Rules
- Historic sites and nature stay protected: no city effect runs there. What does change everywhere: the hero's coat and the time markers.
- `three` r128 defines `r0`, `r1`, `v0`, `m0` (cube map lookup) and `X`/`Y` style macros in its shader chunks. Use numbered names.
- Textures: change `tools/textures/make_street181.py`, never the pictures by hand. Brick, concrete and pavement need the originals of 180.0.0 (commit e1d1a23) as the source folder, or the clean-up runs twice.
- Strengths still come from the graphics level (`budget70`, `budget152`, `budget154`, `budget155`, `budget700`). There is no second quality system.

## Limits
- On phones the heavy effects stay off as before (reflection, occlusion, volumetric light, soft shadows, path light). Phones do get the new textures, the coat, white balance, colour grade, crates, crystals, railings and cars.
- Checked with software rendering only, not on a real phone or graphics card. The frame rate there is not known.

# ERABORN 70.0.0 Preview: the twelve graphics effects

| Switch | Setting | How | Where | From level |
|---|---|---|---|---|
| Procedural noise | `noise70` | 3D value noise in world space: colour, stains, shine, fine relief on kits | cities | Medium, computer |
| Normal maps | `nrm70` | live strength for photo relief and wall relief | everywhere that has them | Medium |
| Roughness | `rgh70` | live strength for height and noise based shine | everywhere that has it | Medium |
| Ambient occlusion | `ao` | v75 screen-space pass | everywhere | High, computer |
| HDRI sky | `hdri70` | the 8-bit sky photo is expanded into a half-float panorama with a real sun, then filtered for lighting | cities | Medium |
| Soft shadows | `soft70` | PCSS inside three's `getShadow`; chosen by `shadow.radius>=40` | cities | High, computer |
| Planar reflection | `mir700` | 68.0 mirrored camera | cities | Medium, computer |
| Particles | `motes70` | one GPU point cloud: dust, pollen, leaves, ash, sand, drizzle | cities | Medium |
| Subsurface scattering | `sss70` | wrapped and transmitted sun light, thickness from the shadow map | characters everywhere, leaves in cities | Medium (phones: High) |
| Volumetric light | `vol700` | 68.0 shadow-map march | cities | High, computer |
| Motion blur | `mblur70` | camera reprojection from depth, hero and weapon excluded; off with reduced motion, in the scope and in cinematics | everywhere | High, computer |
| Color grade | `grade700` | 68.0 / 69.0 profiles | cities | Medium |

"Cities" = `fxCity690(g)`: districts c1..c8, Sniper Ops s1..s8, om1, eu9, as9, af9, sa9.

The HDRI sky is an expansion of the game's own sky photos, not captured HDR files.

Hooks to re-apply when merging an owner kit: 05 (defaults, load), 29 (panel, `ao` no longer resets the preset), 30 (`installSoft70`, `blur70Pass`, `hdri70`, `sss70` x3, old view model removed), 32 (`depth70`, `A.live`, `A.ch70`), 38 (`fx70Frame`), 69 (`sky70`), 89 (`noise70`, `uNrm69`, `uRgh69`), 91 (`mat700`), 92 (`A.live`, `A.ch70`, weapon depth stamp), 93 (leaf `sss70`).

Rollback: `git checkout checkpoint-pre-fx12`.

## 71.0 quality pass

`ao71`, `probe71`, `dress71`, `city71` at the end of section 94; `par71` in 89; `V71_N` in 92; `AO71_BLUR` is used by section 32. `V3.ao.pro` selects the city version (full-resolution depth, GTAO); protected levels keep the v75 pass and half resolution. `dusk71` (hook in 30, two places) sets the night of Hong Kong. The street probe is taken once per mission. Sections run before three.js is loaded: no `new THREE...` at top level.

Rollback: `git checkout checkpoint-pre-fx12-pro`.

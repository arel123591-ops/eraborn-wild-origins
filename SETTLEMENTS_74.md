# 74.0: cities, towns and villages

**Hills are off.** The owner asked to keep the mountains as in 72.0, so the horizon photo is back in all eight districts (`TERR73.*.amp` is 0; `hill` keeps the 73.0 height, one number per district brings it back). The height map `assets/terrain73.png` is only loaded when a district has hills.

| Asked for | What was added |
|---|---|
| Cities, towns and villages | A place on every side of a district (`SIDE74`): skylines, towns with a clock tower, villages with a church or a windmill; roads, rivers, bridges, ponds, fields, woods. `src/sections/97-settlements740.js` |
| Procedural instancing | Buildings, roofs, trees, fences, hedges, wheat, poles and lamps are instances, split by side so a side behind the camera is skipped |
| Procedural noise | Streaks, damp and moss on walls, moss or snow on roofs, tile colours, wind in trees and wheat |
| PBR textures, normal maps, roughness | Facades computed per pixel over the game's brick, plaster and concrete photos and their normal maps: frames, sills, shutters, shops, smooth glass on rough walls; relief of the ground photo |
| Ambient occlusion | Contact shade and sun shade of every building and tree, baked once per mission into one picture (`shade74`) |
| Planar reflection | Rivers and ponds read the street mirror (same plane), the sky where the mirror is off |
| Emissive bloom | Lit windows, shop fronts, street lamps, red beacons on towers, clock faces (c6, c7, c8) |
| Volumetric light | A cone of lit air under each lamp at night |
| Motion blur | Rockets and other fast things leave their own smear, also when the camera stands still (up to 4 at once) |
| Color grading | Split tone: cool shadows, warm lights, exposure unchanged. It runs in the real cities too |

Switch: `land73` in the Graphics effects panel ("Cities, towns and villages"). The other effects follow their existing switches.

## Rules
- Scenery only: outside the playable area, no collision. Only through `terr73(g)` (districts).
- All still water shares the street mirror's plane (y .5). Do not put water at another height.
- By day the skyline stays low, so the photo's hills stay in view.
- `OUT74` may hold 30 tiles at most (one bit per tile in the solver).

## Cost (counted, not timed)
Up to about 56 draw calls and 110,000 triangles on a computer, 49 and 20,000 on a phone, before sides behind the camera are skipped. Phones get a narrower ring, fewer trees, no wheat, fences or light cones.

## Limits
- No phone, tablet or real-GPU testing. The eight real Sniper Ops cities keep the surroundings they had.

## Hooks to re-apply when merging owner kits
`settleFrame74` and `settle74` from section 96; `fast74`, `movers74` in section 94; `uGT7` in section 92.

Rollback: `git checkout checkpoint-pre-towns`.

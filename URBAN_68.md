# ERABORN 68.0.0 Preview: urban districts and graphics

## Which levels changed
| Level | District | Character | Sky | Reflections | Sun shafts | Bloom sources |
|---|---|---|---|---|---|---|
| c1 Lockdown | Old Quarter | residential streets, trees, open court | day | after-rain puddles | yes | traffic lights |
| c2 Kragg at the Geysers | Geyser Works | power works, chimneys, steam, arena square | day | puddles | yes | beacons |
| c3 Canyon Kennels | Canyon Row | shops and market under the canyon | day | none (dry) | yes | traffic lights |
| c4 Tower Sabotage | Relay Yards | cranes, containers, elevated road | dusk haze | none (dry) | yes | traffic lights, beacons |
| c5 Bunker Line | Checkpoint Nine | snowbound garrison, watchtowers | snow | none | weak | beacons |
| c6 White Wolf | White Square | frozen town at night, arena square | aurora | none | off (night) | lamps, signs |
| c7 Eye of the Storm | Neon Mile | high-rise downtown in the rain, elevated road | storm | strong | weak | neon, lamps, tunnel lights |
| c8 Heart of the Storm | Thunderhead Core | dark fortress city, arena square | storm night | strong | off (night) | neon, lamps, beacons |

Protected and unchanged (39): m1-m9 (real North American sites), all sa/af/eu/as/oc/an missions, the four heritage ghost towns
(eu9 Pripyat, as9 Hashima, af9 Kolmanskop, sa9 Humberstone) and Operation Midnight Rescue (om1-om5, Washington). Sniper Ops, Arena and
Hunting are classified "uncertain", which also means protected.
The table is `ENV700_ID` / `env700(m)` in `src/sections/90-urban700.js`; an id that is not listed is protected.

## Files
- `src/sections/89-pbr690.js` surface maps, `90-urban700.js` table, districts, layout and collision, `91-urban-build700.js` 3D kits and light sources,
  `92-urban-fx700.js` reflections, sun shafts, bloom, grading. Assets: `assets/surf_*.webp`, `assets/u_*_h.webp` from `tools/make_pbr_maps.py`.
- Hooks in older sections (re-apply when merging an owner kit): 05 (settings), 29 (settings switches, `m.chap`), 30 (`pbr69Shader`, `pbr69Reset`,
  `grade700`, `vol700Pass`, `volFree700`), 32 (`userData.depth7`), 33 (`open700`, `setup700`, `unseal700`, `build700`, `pbr69City`, `mirU700`),
  38 (`pbr69Frame`, `furn700`, `fx700Frame`), 58 and 59 (breakable cover and field operations also in districts).

## What each graphics level pays for (computers; `budget700`, `pbr69Budget`)
| | Low | Medium | High | Ultra | Cinematic | AAAAA |
|---|---|---|---|---|---|---|
| Surface maps | off | ground | all | all | all | all |
| Mirror resolution / every n frames | off | 1/4, 3 | 1/2, 3 | 1/2, 2 | 0.6, 1 | 0.75, 1 |
| Sun-shaft samples | off | off | 14 | 20 | 26 | 34 |

Phones and tablets never run the mirror or the shaft pass: they keep the painted puddle reflection, the lamp beams and the layered fog.

## Limits
- No phone or tablet was tested, and no frame rate was measured on a real graphics card.
- Upper floors are facades; ground floors, yards, stairs and container roofs are playable. No underground car park or multi-floor interior.
- Districts have no time-travel eras: the story missions had none, and the time system is defined per site.
- No KTX2 textures (would need a new decoder), no LUT files, no temporal reprojection for the shafts.

## Measured (development machine, software renderer: draw calls and triangles are real, frame rates would not be)
Main scene pass, third-person view at the mission start, level Ultra. The mirror adds a second, smaller scene pass on the frames it updates.
| Level | 67.1 draws / k-triangles | 68.0 draws / k-triangles |
|---|---|---|
| c1 | 467 / 468 | 556 / 476 |
| c2 | 234 / 268 | 268 / 282 |
| c3 | 191 / 408 | 274 / 717 |
| c4 | 284 / 434 | 366 / 661 |
| c5 | 288 / 373 | 339 / 714 |
| c6 | 173 / 233 | 216 / 308 |
| c7 | 430 / 456 | 490 / 917 |
| c8 | 177 / 256 | 229 / 436 |

GPU objects after three rounds of switching between c4 and c7: geometries 327, 609, 606; textures 88, 152, 160.

## Rollback
`git checkout backup/pre-urban` (67.1.0), or restore the previous version of the artifact from its version history.

# 73.0: land, light and sky around the cities

> 74.0 turned the raised hills off and replaced the outskirts, see `SETTLEMENTS_74.md`.

| Technique | What it does here | Where |
|---|---|---|
| Hydraulic erosion | 1.4 million water droplets carved the hills. Baked once by `tools/bake_terrain.mjs` into `assets/terrain73.png` | districts c1..c8 |
| Runs it to the horizon | One ring of land from the edge of town to 13,400 units, finer near the town | districts |
| Grass, rock and snow | Chosen per pixel by slope, height, running water and noise, from the game's own ground photos | districts |
| Rayleigh scattering | Wavelength-dependent haze on the land; clear parts of the sky photo take the Rayleigh colour for the real sun height | cities (land part: districts) |
| Image-based lighting | Existed since 70.0/71.0 (`hdri70`, `probe71`). Now it also lights the land and the outskirts | cities |
| Crepuscular rays | The sun shafts of 68.0 now pass through moving cloud gaps; the same clouds shade the hills | cities, High and above, computer |
| Shock diamonds | Exhaust of Vex's aircraft (c6) and of homing rockets | cities |
| Wave function collapse | One solver, two uses: roads, houses, fields and woods around the districts, and the furniture of 16 rooms | districts / cities |
| Interior mapping | Window panes compute a box room per pixel | cities |
| Quaternion rotation | Rockets and Vex's aircraft follow course and bank with slerp (Jolt debris has used quaternions since 72.0) | cities |

Everything is in `src/sections/96-horizon730.js`. Switches: `land73`, `ray73`, `crep73`, `room73`, `jet73` in the Graphics effects panel (17 switches).

## Rules
- `fxCity690(g)` gates every strength; `terr73(g)` allows land only in the eight districts. Protected levels stay as they were.
- Pictures only. The player cannot leave the district, and nothing here has collision.
- `skyCode`: the sky shader is shared with protected levels, where `uSky73` is 0 and the code is skipped.
- Do not set `userData.depth7` on the outskirts: coloured instances must not enter the depth pass in levels that had none before (r128 reuses the override program).
- Window centres (`mid73`, instance origin) must reach the shader as they are; never derive the room number from screen derivatives.

## Cost (counted, not timed): 5-6 extra draw calls; about 120,000 triangles on a computer, 30,000 on a phone. The outskirts pattern takes about 0.1 s once per mission on the build machine.

## Limits
- No phone, tablet or real-GPU testing. Hills and houses outside the town are scenery.
- Interior mapping in the districts shows only through dark or broken panes; curtains and shutters are part of the window photo.

## Hooks to re-apply when merging owner kits
05 (defaults, load), 33 (`roomMat73(M.win)`, `mid73`), 38 (`horizon73Frame`), 69 (`SKY73`, `uSky73`), 92 (`CLOUD73`, `gap73`), 93 (`roomMat73` for panes and lit windows), 94 (panel list).

Rollback: `git checkout checkpoint-pre-terrain`.

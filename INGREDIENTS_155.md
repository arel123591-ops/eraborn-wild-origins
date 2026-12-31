# 155.0.0: ten ingredients in the city levels and the Open World

Main game: `src/sections/103-cityride1550.js`. Open World: `assets/openworld/ride.js` and `game.js`.

| Ingredient | City levels | Open World |
|---|---|---|
| Kitbashing | pipes, meters, canopies, roof machines (`KIT155`) | cars, wall and roof parts for three eras |
| Clearcoat | cars (since 152), loose metal, roof machines | cars and buggy |
| Crowd system | up to 16 street people, pairs, flee from crashes | up to several hundred, pavements, red lights, pairs, talking |
| Traffic paths | `net155`: lanes searched per street, one-way where tight | grid with signals, queues, overtaking |
| Golden hour | `gold155` raises the dusk of `solar142` | key H, SUN button |
| Puddle mask | `puddle155`: one picture of the level, read by the road shader and the wheel spray | 512 px repeating mask |
| Suspension rig | no (Open World only, owner's request) | four springs, grip, drift, ramps |
| Crash rig | `smash155`, `wreck155` | `smash`, `wreck`, `dentBuggy` |
| Particles | `emit155`, one draw call | one draw call |
| Slow motion | `slow155`, after a crash the player caused nearby | hard crash, long jump, or hold Q |

## Rules
- City levels only: everything goes through `fxCity690(g)`. Protected levels get no puddle (`uPu155` = 0), no parts, no cars and no golden hour.
- The cars are scenery. Hits, collision, aim, AI and routes never read them: bullets pass through a car (they leave sparks and dents), and the hero can walk through a car. Cars stop for people.
- `slow155` is the only thing that reaches the mission clock. It is off with reduced motion and for the QA bot.
- c2, c6 and c8 have no cars, because their city style says so (`cars:0`: geyser works, frozen town, fortress). The same goes for Istanbul and Hashima. c3 is so full of barricades that only one car fits.
- Moving cars must never get `userData.depth7`.
- Golden hour does not add a second sun. It holds the day cycle near dusk; night still comes.

## Hooks to re-apply when merging owner kits
`05-save.js` (7 defaults and the clean-up list), `11` `boom155` in `explode`, `14` `tick155` after `walk90`, `30` `build155` after `disp154Build`, `33` `pudU155`, `PUDGL155` in the road shader and `b.tile155`, `38` `fx155Frame` after `fx154Frame`, `41` `slow155` in the update scale, `68` `crowd155`, `mate155`, `walk155`, `69` `gold155` in `solar142`, `94` `FX155_LIST`, `101` crowd capacity (`cap`).

## Budget per graphics level (`budget155`)
| | Low | Medium | High | Ultra | Cinematic | AAAAA | Phone |
|---|---|---|---|---|---|---|---|
| Moving cars | 0 | 2 | 4 | 6 | 8 | 9 | 2 |
| Street people | 6 | 6 | 8 | 12 | 14 | 16 | 6 |
| Particles | 0 | 140 | 260 | 420 | 560 | 760 | 110 |

Battery saver turns the traffic off. A device under pressure lets far cars leave and does not replace them.

## Limits
- Tested with software rendering in a desktop browser and an emulated phone view. Not tested on a real phone or a real graphics card, so the frame rate there is not known.

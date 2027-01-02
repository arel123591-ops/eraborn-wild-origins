# 260.0.0 Preview: orders, engineers, Second Wind, the Time Core, the order of the day, a house and a sand yacht

## Missions (`src/sections/121-frontier2600.js`)
| No. | What | How it works |
|---|---|---|
| 251 | Orders for the partner | Comma, crouch + R1, or ORDER on a phone. With a soldier in view: attack that one. Otherwise: hold this place, and again: come back. |
| 252 | Engineer | A new role (yellow tool pack). 150 to 580 units away they kneel and set up a gun in 3.2 s. Stun or stop them and the work is lost. Kick the finished gun (F, Square, KICK) and it fights for you for 32 s; it counts like a takedown. |
| 253 | Second Wind | Once in a mission, at zero armour with a soldier in view: six slow seconds. Take one down and you are up with 40 %. Otherwise the mission ends as before. Not in the lab, sniper cities or minigames (`roles240`). |
| 254 | Time Core | Arena tab. Walk beside the rolling core; soldiers next to it stop it. Three gates, 80 s and 45 s more for each of the first two. The way is searched on a grid (`path254`), so it goes round whatever stands in the arena. |
| 255 | Order of the day | World Map page: one open mission and two cards, the same for everybody, new at midnight UTC. 300 scrap, every fifth 1000 more. A missed day costs nothing. |
| 260 | Hero card | Chronicle tab, in the Legend card: a 1200 x 675 picture with skin, rank, medals and progress. Saved like the photo mode. It holds no name of the player. |

## Open World (`assets/openworld/home.js`, tests `window.__OW.HM`)
| No. | What |
|---|---|
| 256 | Your own house in four steps (300, 500, 900, 1500 coins): house with a room, garden with palms and a well, terrace with stairs and telescope, wind tower. Sleep until evening, night or morning (full boost), pick dates once a day. |
| 257 | Sand yacht at its camp: fastest across the wind (`HOME.polar`). Regatta round six flags: gold 57 s, silver 68 s, bronze 90 s. During the regatta the wind stands still, so times compare. |
| 258 | Eight star figures. On foot, at night, outside the city: look at one for 1.6 s. 40 coins each, 600 more for all. |
| 259 | Footprints, hoof prints and tyre tracks that fade, lizards that run away, and people who wave when you walk up to them (`ride.js`). |

Places are in `HOME.sites`, kept free by `keep240` through `HOME.near`. The yard of a city stays until you are 690 m away, because the regatta goes past the middle between two cities. `TR.on` is wrapped so that all other parts leave somebody on a yacht alone. `WG.floor` is wrapped for stairs and terrace.

## Saved keys
`S.stats`: `order251`, `stop252`, `turn252`, `wind253`, `cart254`, `ord255` (day), `ord255n`; Open World `home256`, `fig258` (bits), `reg257` (hundredths), `dates256` (day). Address letters: F G H I.

## Hooks to re-apply when merging owner kits
`src/game.js` include 121; `frontier2600(g,dt)` after `alliance2500` in `14-main-update.js`; `engineer` in `roleOf240` and `toolGeo260` in `gear240` (117); in 119 `ord251` in `fighterTick250`, the shared walk `press250`, `engineer` in `mayGiveUp250`; `data-arena="cart"` twice in 29; `padOrder251` in 86; saves in 88; the last block of `style-3.css`. Open World: script tag, `#home` page and its CSS, `HM` wiring in `game.js`, `home` in `more.js`, `shy` / `greet` in `ride.js`.

Tests: `node tools/test2600.js`, `python3 tools/test_frontier260.py`.

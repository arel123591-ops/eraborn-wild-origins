# 270.0.0 Preview: perfect dodge, radio operators, payback, Arsenal Run, veteran stars, challenge codes, archery, a fox, a caravan, drums

## Missions (`src/sections/122-rivals2700.js`)
| No. | What | How it works |
|---|---|---|
| 261 | Perfect dodge | Dash when a shot, grenade, charge or mine is about to hit (`danger261`, a third of a second). Short slow motion (not with Reduced motion), the next dash is ready at once, and the next hit within 3 s counts double. |
| 262 | Radio operator | A new role, one in thirty soldiers (pack with an aerial and orange light). With five soldiers or fewer left they stand still for 3.8 s and call two more, at most twice in a mission. Any hit or stun breaks the call. Take them down and every enemy is marked for 12 s. |
| 263 | Payback | After a fail the page says who stopped you and what helps. In the next try of the same mission the first enemy of that kind pays 60 scrap and a fifth of your armour. |
| 264 | Arsenal Run | Arena tab. Eight weapons, three takedowns with each, against the clock. Gold 2:00, silver 2:50, bronze 4:00. Weapons you do not own yet are lent. |
| 265 | Veteran missions | A switch in the briefing of every finished mission: 25 % more health, hits 35 % harder, every second soldier a specialist, no Second Wind. The first win brings a gold star on the map and half of the reward again. |
| 270 | Challenge codes | After a win the page shows a code of eight letters. Typed in under the world map it opens the same mission with the same cards, veteran or not, and the time to beat. 150 scrap once a day. |

The code is 40 bits: 7 mission, 4 cards, 1 veteran, 12 seconds, 16 check bits that also depend on the id of the mission. Nothing is sent anywhere. New missions go at the end of `M`, otherwise old codes stop working (they are refused, never opened as another mission).

## Open World (`assets/openworld/fair.js`, tests `window.__OW.FR`)
| No. | What |
|---|---|
| 266 | Archery range: twelve arrows, three targets (18, 32, 48 m; two of them slide), wind that pushes the arrow. Gold 78, silver 56, bronze 32 points. Arrows fly exactly along the sight, only the wind moves them. |
| 267 | Desert fox: three dens in the desert. Walk there and stand still. After the third visit it follows you, rides along in the buggy and digs up coins. |
| 268 | Caravan: six camels with loads walk about 480 m. Raiders in buggies take loads; ram them, also afterwards to get a load back. 25 coins for each load, 60 more for all. |
| 269 | Drums by the fire: three songs, left and right hand. Best score of each song in percent. |

Places are in `FAIR.sites`, kept free by `keep240` through `FAIR.near`. `TR.on` is wrapped so that all other parts leave somebody at the range or the drums alone. Use `WG.ground`, not `height`, near the pyramid: sand lies against it. `point()` turns a bone towards a place; `X.bend(n,0,0,0)` first, so that the old pose comes back.

## Saved keys
`S.stats`: `dodge261`, `cut262`, `back263`, `arms264` (seconds), `vet_<mission id>`, `beat270`, `chDay270`; Open World `bow266`, `fox267`, `cara268`, `drum269` (three times 7 bits). Address letters: A J K L.

## Hooks to re-apply when merging owner kits
`src/game.js` include 122; `rivals2700(g,dt)` after `frontier2600` in `14-main-update.js`; in 117 `radio` and the veteran line in `roleOf240`, `radio` in `mayGiveUp250` (119), `radioGeo262` in `gear240`; `data-arena="arms"` twice in 29; saves in 88; the last block of `style-3.css`. Open World: script tag, the four elements after `#say` and their CSS, `FR` wiring in `game.js`, `fair` in `more.js`, `M.kit` in `wing.js`, six sounds in `sound.js`.

Tests: `node tools/test2700.js`, `python3 tools/test_rivals270.py`.

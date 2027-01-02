# 280.0.0 Preview: perfect reload, marksmen, Koko's safes, One Bullet, skills, the Long Road, the stone game, a kite, hide and seek, thieves

## Missions (`src/sections/123-road2800.js`)
| No. | What | How it works |
|---|---|---|
| 271 | Perfect reload | Press reload again while the light is in the field: the reload is done at once and this magazine hits 20 % harder. A miss costs nothing but the chance (`press271`). |
| 272 | Marksman | A new role, one in thirty soldiers (boonie hat, leaves, long barrel). A red line follows you, stops for 0.42 s and then the shot comes along that line. Any hit breaks the aim. Only one aims at a time. |
| 273 | Koko's safes | One in most missions. Kick key beside it, then three times while the light is in the yellow field. A miss alarms the soldiers near by. Scrap, ammunition and one of twelve pages (Chronicle tab). |
| 274 | One Bullet | Arena tab. One bullet kills, every takedown gives one back (three at most), a kick needs none, three hits end it. Gold 28, silver 16, bronze 8. |
| 275 | Skills | Chronicle tab. Eight small passive skills, opened by 1 to 20 missions. Two at a time, a third with ten gold stars. Not in the arena, in sniper cities or in the Training Camp exercises (`lev275`). |
| 280 | The Long Road | Arena tab. Four missions already won, one after the other, drawn at random. Armour comes along (30 % back at each stop), enemies get 12 % more health and hit 10 % harder at each stop, and after each win one of three skills can be taken for the rest of the road; the same one counts again. |

## Open World (`assets/openworld/games.js`, tests `window.__OW.LN`)
| No. | What |
|---|---|
| 276 | The stone game (kalah, 48 stones) on a page of its own, against three players who look 1, 3 and 6 moves ahead. |
| 277 | Kite on two lines: left and right turn it, 60 seconds, as many rings as possible. Gold 24, silver 16, bronze 8. |
| 278 | Hide and seek in the ruins: five rounds, 3 to 5 children, 45 seconds each. They giggle and look over the wall. Nobody is found through a wall (`GAMES.cross`). |
| 279 | Thieves: now and then somebody runs past in the city. On foot, cut the corners. 40 coins and more. |

Places are in `GAMES.sites`, kept free by `keep240` through `GAMES.near`.

## Saved keys
`S.stats`: `rel271`, `aim272`, `file273` (12 bits), `one274`, `skill275` (8 bits), `road280`, `roadT280` (seconds), `roadN280`; Open World `stone276` (3 bits), `kite277`, `hide278`, `thief279`. Address letters: M N O P.

## Hooks to re-apply when merging owner kits
`src/game.js` include 123; `road2800(g,dt)` after `rivals2700` in `14-main-update.js`; in 117 `marksman` in `roleOf240` (also for the Long Road) and `markGeo272` in `gear240`; `marksman` in `mayGiveUp250` (119) and in the payback texts (122); `near273` in the kick button (111), the F key (107) and Square (86); `data-arena="one"` and `"road"` in 29; saves in 88; the last block of `style-3.css`. Open World: script tag, page `#stone` and its CSS, `LN` wiring in `game.js`, `games` in `more.js`, `M.point` in `fair.js`.

Tests: `node tools/test2800.js`, `python3 tools/test_road280.py`.

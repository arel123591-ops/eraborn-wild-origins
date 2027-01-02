# 250.0.0 Preview: arrests, grenadiers, a partner, Three Flags, the slide, and a museum

## Missions (`src/sections/119-alliance2500.js`)
| No. | What | How it works |
|---|---|---|
| 241 | Surrender | A soldier with little armour left and nobody near may give up: rifle down, on the knees, hands behind the head. It counts like a takedown. Walk up to arrest: scrap, and the prisoner marks up to five others through walls. |
| 242 | Grenadier | A new role. Throws at 170 to 540 units; a red ring shows where it lands and a yellow one how long. A kick (F, Square, KICK) sends it back. |
| 243 | The fighter | In every second story or world mission somebody from the resistance is tied up. Set free, they follow you and shoot. Enemies never aim at them. |
| 244 | Three Flags | Arena tab. Stand beside a flag to take it, one point a second for each, first to 100. A partner helps. |
| 245 | Slide | Crouch while running (C, HIDE, Circle): under bullets, and it knocks soldiers over. |
| 250 | Legend | Chronicle tab: one percentage for the whole game, six ranks with scrap, and the weapon finish Legend Gold at 60%. |

Rules: every rule for missions goes through `roles240(g)`; prisoners and the fighter are `e.friend` / `e.ally`, which `combatTarget59` already leaves alone. The reinforcement count in `14-main-update.js` must skip both.

## Open World (`assets/openworld/trade.js`, tests `window.__OW.TD`)
| No. | What |
|---|---|
| 246 | Three traders, each in one era at another side of the city. Buy at home, sell in another era. Six crates, seen on the buggy. New prices every day. |
| 247 | Museum of the Three Ages: 51 pedestals for capsules, fish, photos, stories, obelisk lights and race cups. What is missing says where to look. Full sets pay once. |
| 248 | Falling stars at night: reach the crater before the stone is cold. |
| 249 | The hero: an edge of light, breath, a head that follows the camera, lean in turns, bent knees on landing. |

Everything stands on the level ring between the houses and the high line (`TRADE.sites`); `keep240` in `game.js` keeps palms and ramps away.

## Saved keys
`S.stats`: `arrest241`, `back242`, `free243`, `flags244`, `slide245`, `sweep245`, `leg250`, and from the Open World `bag246` (3 bits for each good), `made246`, `muse247` (bits), `stars248`. Address letters: B C D E.

## Hooks to re-apply when merging owner kits
`src/game.js` include 119; `alliance2500(g,dt)` after `front2400` in `14-main-update.js`; `grenadier` in `roleOf240` and the two gear shapes in `gear240` (117); `throw` in `gesture240` (118); `kickBtn184` in 111; pad Square in 86; `data-arena="flags"` twice in 29; friend / ally in `18-landmarks.js` (radar, markers); saves in 88; CSS `.leg250`. Open World: script tag, `#market` page, `TD` wiring in `game.js`, `GA.pay` in `garage.js`, records in `more.js`.

Tests: `node tools/test2500.js`, `python3 tools/test_alliance250.py`.

# ERABORN 201 to 210: smoke, supply drop, trip mines, grades, mastery, balloon, treasure, taxi, fireworks, Grand Tour

| Version | What | Where |
|---|---|---|
| 201 | Smoke grenade on O, three in a mission. Soldiers do not see through the cloud for about 11 seconds | `114` `smoke201`, `smokeCut201`, wrap of `losSee` |
| 202 | Supply drop on I, two in a mission: ammunition, health, 2 smoke, 1 trip mine. Patrols near the flare come to look. Not in caves | `114` `drop202` |
| 203 | Trip mine on 0, three in a mission. Arms after 1.5 s, also hurts the hero who stands too near | `114` `mine203` |
| 204 | A grade C, B, A or S after every mission: armour 50, headshots 20, combo 20, intel 10 | `114` `gradeOf204`, `grade204` |
| 205 | Weapon mastery: 25, 100, 250 kills with a weapon add 3, 6, 10% damage. List in the Armory | `114` `mast205`, wraps of `hitEnemy`, `killEnemy` |
| 206 | Open World: a hot air balloon between town and pyramid (E). Wind grows with height | `town.js` `fly`, `balloon` |
| 207 | Open World: a detector beeps near buried treasure, E digs. Every fifth one is big | `town.js` `dig`, `TOWN.chest` |
| 208 | Open World: taxi on X, five passengers in a shift, tips for a smooth and quick ride | `town.js` `taxi` |
| 209 | Open World: fireworks over the town at night | `town.js` `works` |
| 210 | Open World: Grand Tour on N, six things in any order in ten minutes, medals at 4:30, 6:40, 10:00 | `town.js` `tour` |

Controller, crouched: triangle smoke, L3 supply drop, R3 trip mine. In the Open World, taxi and Grand Tour are in the pause menu. Touch: TOOLS in missions, HELP in the Open World.

Also fixed: headlight pools and street lamp cones in the Open World had opacity 0 with additive blending and were never drawn.

## Hooks to re-apply when merging an owner kit
- `14`: `field2100(g,dt)` after `tools2000`, `g.hs204` after the bullet hit. `29`: `grade204` in the debrief, `gradeTag204` in the briefing, `masteryHTML205` in the Armory, help lines. `86`: `padField2100(down)` before the jump line. `112`: three buttons in TOOLS.
- `88`: `dig`, `taxi`, `tour` in `ow160Best` and `x`, `y`, `z` in the frame address.
- Open World `game.js`: `TW` (`makeTown`), `TW.use` before `WG.use`, the balloon branch in `step`, `TW.reach`, the map marks.

## Rules
- Section 114 stays after 112 and 113. Everything of a mission is in `g.f201` and leaves the scene with it.
- Additive shader materials must end with opacity 1, not 0.
- Records: `S.stats.grade_<mission>` 1 to 4, `wk_<weapon>`, `dig207`, `taxi208`, `tour210` (1/100 s).

## Limits
- Smoke, drop and mines need a 3D view, like the torch and the drone. Checked on a computer without a graphics card: no frame rate on a phone, no real controller, no sound by ear.

# ERABORN 191 to 200: tools, mission cards, sky, camels, Operation Two Hundred

| Version | What | Where |
|---|---|---|
| 191 | Torch on L. Dark levels already carry a light on the camera; there L switches that one. Crouching does not hide a hero with a torch | `112` `torch191`, wrap of `pStance` |
| 192 | Scout drone on U: 20 seconds, 950 units from the hero. Soldiers it sees stay marked for 25 seconds, also through walls. A hit ends the flight | `112` `drone192`, `droneTick192`, `droneCam192`, `marks192` |
| 193 | Whistle on K: soldiers on patrol within 470 units walk to the sound | `112` `whistle193` |
| 194 | Mission cards in the briefing: four handicaps, each pays a part of the mission reward extra | `112` `CARDS194`, `cardPay194` |
| 195 | Open World: the pyramid can be climbed, houses have roofs to stand on | `wing.js` `floor`, `push`, `slope`, `top` |
| 196 | Open World: a glider (jump again in the air) and columns of warm air | `wing.js` `fly`, `warm` |
| 197 | Open World: camels stroll beside the pyramid and can be ridden (E) | `wing.js` `herd`, `ride` |
| 198 | Open World: a flock that flies up, large birds that show the warm air | `wing.js` `birds` |
| 199 | Open World: eight rings round the pyramid against the clock, medals at 27, 33 and 44 s | `wing.js` `rings`, `course` |
| 200 | Operation Two Hundred in the Arena tab: five gates, five bosses, Koko last | `113` |

Controller, crouched: D-pad up whistle, left torch, right drone. Touch: TOOLS at the lower left.

## Hooks to re-apply when merging an owner kit
- `14`: `tools2000(g,dt)` after `street1900`. `38`: `droneCam192(g)` before `photoCam183`. `86`: `padTools2000(down)` before the D-pad lines.
- `29`: `cardHTML194(m)` in `showBrief`, the `cb194` line in `endMission`, `data-arena="200"`, restart of `g.op200`, two help lines.
- `88`: `sky` in `ow160Best`, `['i','sky199']` in the frame address.
- Open World `game.js`: `WG` (`makeWing`) before RD in `step`, the two branches for glider and camel, `WG.push` and `WG.floor` on foot, `WG.top` and `WG.ground` in the camera, the camel model goes to `WG.herd`.

## Rules
- Sections 112 and 113 wrap functions of older sections (`startMission`, `newWorld`, `mkEnemy`, `hurtPlayer`, `inputVec`, `pStance`, `doJump`, `drawRadar`, the arena functions). Keep them after section 111.
- The roof height in `WING.top` is the formula `eH` of the house shader. Change both together.
- Records: `S.stats.sky199` (1/100 s, only better), `S.stats.op200` (seconds). The survival record `S.arenaBest` does not change in the operation.

## Limits
- Checked with pictures, simulated input and bots on a computer without a graphics card. Not checked: frame rate on a phone, a real controller, the sound by ear.
- Roofs are flat for the hero: roof huts and tanks have no walls. Camels walk round houses.

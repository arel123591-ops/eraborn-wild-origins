# ERABORN 211 to 220: decoy, barrels, streak rewards, Weapon Ladder, contracts, dust devils, oasis, camera, camel race, Explorer ranks

| Version | What | Where |
|---|---|---|
| 211 | Hologram decoy on the full stop key, two in a mission, nine seconds. Soldiers who see it aim and shoot at it | `115` `decoy211`, `fooled211`, wrap of `trooperAI` |
| 212 | Red barrels beside soldiers in the city missions (`fxCity690` only). One lights the next | `115` `barrels212`, `barrelTick212`, wrap of `explode` |
| 213 | 5, 10, 15 soldiers in a row without a hit: ammunition, shield, air strike on three soldiers | `115` `streak213`, wrap of `multiKill` |
| 214 | Weapon Ladder in the Arena tab: four kills for each weapon, against the clock | `115` `startLadder214`, wraps of the arena functions |
| 215 | Contracts in the Chronicle tab, three at a time, paid in scrap | `115` `CT215`, `contract215` |
| 216 | Open World: dust devils push the buggy and lift the glider | `wild.js` `devils` |
| 217 | Open World: an oasis for each city with fishing (E), nine kinds, three in each era | `wild.js` `pool`, `cast`, `pull`; the hollow is in `height` (`poolOf`) |
| 218 | Open World: camera on V, ten subjects | `wild.js` `M.look`, `M.take` |
| 219 | Open World: camel race on Z, three rivals, breath for the gallop | `wild.js` `race` |
| 220 | Open World: thirty marks, ten Explorer ranks, the golden buggy for the last one | `wild.js` `WILD.marks`, `garage.js` bit 23 |

Controller: crouched, L1 sets the decoy. Camera and camel race are in the pause menu. Touch: DECOY in TOOLS, FISH and PULL on the RIDE button.

## Hooks to re-apply when merging an owner kit
- `14`: `arsenal2200(g,dt)` after `field2100`. `29`: `data-arena="ladder"`, restart, help lines. `86`: `padArsenal2200` before `padField2100`. `112`: DECOY button.
- `88`: `camel`, `devil` in `ow160Best`; `fish`, `foto` in `OW189`; `gar` up to 16777215; letters `l`, `n`, `a`, `h` in the frame address.
- Open World `game.js`: `WL` (`makeWild`), `WL.use` first in `ride`, `WL.late` after the camera, `WL.breath` for the camel. `wing.js`: `M.tempo`, `c.rv`. `town.js`: `M.shells`.

## Rules
- Inside the wrap of `trooperAI` the hero stands where the decoy stands for one call. `hurtPlayer` does nothing meanwhile.
- `explode` does not hurt a soldier who stands exactly in its middle: never use his own position.
- Section 115 stays after 113 and 114, whose functions it wraps.

## Limits
- Checked on a computer without a graphics card: no frame rate on a phone, no real controller, no sound by ear. The times for the medals are estimates.

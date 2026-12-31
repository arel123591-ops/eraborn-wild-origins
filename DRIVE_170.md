# ERABORN 161 to 170

## Hooks to re-apply when merging owner kits
| File | Hook |
|---|---|
| `12-player.js` `updPlayer` | `car170(g,P,v,dt)` in place of `movePlayerPhysics` and `unstick`; `!g.car170` in `wantFire`; `doDash` returns early; `killFeed` prints CAR for the weapon `ram` |
| `09`, `34`, `37` | `doJump`, `toggleCrouch`, `diveOK`, `doHook` return early while driving |
| `11-combat-helpers.js` `hurtPlayer` | `armor170(g,d)` after the immunity check |
| `24-hud.js` `updHUD` | `hud170(g)` (the Drive / Get out button) |
| `30-…js` `trooperAI` | `cover166` after `urbanCover98`; `gone166` ends a cover that drove away |
| `38-…js` `v3Frame` | `cam170` and `shade167` after the dive camera |
| `86-gamepad.js` | left on the cross: `toggle170`; R3: `horn170` while driving |
| `103` | `c.me` and `c.park` in `tick155`, `dodge169`, reset fields in `spawn155` |
| `104` | `hit156` and `touch156` skip `c.me`; `push156` stops at `g.raw170` |
| `88-openworld680.js` | frame address `b`, `c`, `d` (best times) and `j` (courier record); `ow160Best` accepts four message names |

## Rules
- Driving needs `solid156(g)`: city traffic, a 3D view, not Sniper Ops. Not in the lab, minigames, stealth or footvolley. No protected level changes.
- Everything that ends a drive goes through `exit170`; it restores `P.r`.
- Street people are never run over; soldiers are (`hitEnemy(e, d, 'ram')`).
- `S.stats`: `race160`, `race160_1`, `race160_2` (1/100 s), `jobs163`. Only better and believable values are taken.
- The ghost lives in `localStorage` under `eraborn-ow-ghost-0..2`, not in the save.
- Open World files stay offline; `life.js` loads before `game.js`.

## Limits
- The hero cannot shoot while driving. In the first-person view the car is still driven from behind.
- No moving cars means nothing to drive: that is the case on phones below graphics level 2 (phones start at level 0 or 1), at the lowest level on computers, and with the battery saver on.
- Checked in a software-rendered browser, not on a real phone or graphics card. Sounds were not checked by ear.

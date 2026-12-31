# ERABORN 156 to 160: street life

| Step | Where | What |
|---|---|---|
| 156 | `104-solidcars1560.js` | solid city cars |
| 157 | `assets/openworld/ride.js`, `game.js` | Open World people |
| 158 | `106-lean1580.js`, `101`, `game.js` | less to draw |
| 159 | `105-streetsound1590.js`, `06-audio.js`, `assets/openworld/sound.js` | sound |
| 160 | `assets/openworld/race.js`, `88-openworld680.js` | race and best time |

## Hooks to re-apply when merging owner kits
- `09`: `shotBlock`, `pHit`, `pPush`, `pGround` ask `hit156`, `touch156`, `push156`, `floor156`.
- `14`, `updBullets`: a bullet stopped by a car carries `b.car156` and calls `shot156`.
- `103`, `tick155`: `before156` and `after156` round the driving step; `voice159` in `drive155`; `splash159` with the wheel spray.
- `06`: sfx cases `metal159`, `horn159`, `skid159`, `splash159`; `engines159` at the end of `mixTick`.
- `33`, `urbProps`: `lean158(g,sc,im)` after a prop is placed. `38`: `lean158Frame` before `fx155Frame`.
- `101`: single hair strands only for street people near the hero.
- `88`: options in the frame address, `ow160Best` for the message back.

## Rules
- Solid cars only behind `solid156(g)`: 3D view, live traffic, not in Sniper Ops. Protected levels have no cars.
- The enemy route planner does not know the cars, because they move. A soldier picks one way round per car.
- `lean158` must never drop a copy that the camera can see. The test turns the camera a full circle to prove it. Not used for the painted cars of the ghost towns, whose list other code reads.
- The Open World hands back one thing only: `eraborn-world-best:<hundredths of a second>`. `ow160Best` takes it from the Open World frame alone, checks the form, and keeps only a better time. It lives in `S.stats.race160`; the save key is unchanged.
- No sound files and no outside address in the Open World.

## Limits
- Measured only with a software renderer. Not tried on a real phone or graphics card.
- A test driver finishes the race in about 78 seconds. A person has not raced it yet, so the medal times (72, 85, 105 seconds) are an estimate.
- The sound was checked for errors and levels, not by ear.
- Cars are two boxes each (body and cabin), so the small gap under a car also stops a bullet.

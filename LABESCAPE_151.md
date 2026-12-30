# 151.1.0: escape from Koko's lab

The first World Map mission (m1, North America) now opens inside the lab. Code: `src/sections/98-labescape151.js`.

1. MerfShark wakes up in a glass tank with no weapons. Five blows (a kick counts double) break the glass.
2. Two guards, bare hands. Jab, cross, kick is the combo; a kick is also its own move.
3. A guard who goes down drops the weapon he carried. Walk over it to take it. Only taken weapons can be used; out of ammo means fists again.
4. Guard station (3), loading dock (3), then smash or shoot the exit shutter.
5. The normal city mission starts, unchanged, with the whole arsenal.

| | Punch | Kick |
|---|---|---|
| Mouse and keyboard | click / J | F or right click |
| Touch | FIRE | KICK (also RELOAD) |
| Controller | R2 | Square |

Fall in the lab and Lena brings you back at the last door, twice. Retrying after falling in the city restarts the city, a fresh launch starts in the lab. Saves are unchanged.

## How it is built
- The lab is a small carved level of its own (`INTERIORS.kokolab`, `g.lab`). `launchMission151(idx)` is the way in; `startMission(m1)` still opens the city directly, so every city test is untouched.
- `fists` is a pseudo weapon that exists only while `g.lab` does.
- First-person hands and boot: `assets/fp151.json`, sculpted by `tools/sculpt_fists151.py` (own work, no outside model). Leather, weave and skin relief are in the shader (`labFpMat`). They carry no light: one more light would rebuild every shader when the first weapon is taken.

## Hooks to re-apply when merging an owner kit
- 29: the three mission buttons call `launchMission151`.
- 30: `v3Landmark` condition and `labBuild3D` in `v3Build`. 38: `lab3D` next to `omr3D`. 18: `drawLandmarkGround` condition and `labDraw2D`.
- 12: `I.kick151>g.t` in `wantFire`. 05: Echo does not shoot in the lab. style-3.css: `#tKick`.
- `qa_kit.py`: the mission bot plays the lab with real punches and follows the change of level.

Test: `node tools/test_labescape151.js`. Not tested on a real phone, tablet or graphics card.

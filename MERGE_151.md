# ERABORN 151.0.1 Preview: how the 40 -> 151 kit was merged

The kit (`ERABORN_40_151`, parts 1 and 2) expects an untouched 40.0.0. This repository was at 73.0.0 and already contained the owner's 40 -> 67 line, so `prepare.py` could not be used.

## Method
1. Ancestor: 67.0.0, rebuilt from the 67.0.1 merge commit (`92d0676`) by removing the repository's own delta over 40.0.0 (`base40` against `9293c5c`) and the daily-task edits of that commit.
2. Three-way merge per file: ours = 73.0.0, theirs = `update151`. By line first, by token inside a conflict, because many source lines are thousands of characters long.
3. Every line of either side was then checked to be present in the result. The exceptions are the joined lines below.
4. `m_hero`, `m_hero2`, `m_hero3`, `m_koko`: 151 ships the files that 67.0.1 already had. The repository keeps its reordered copies (`tools/mesh_opt.mjs`), same shapes.

## Joined by hand
| Section | What |
|---|---|
| 30 `phApplyWorld` | `skyEnv98` (151) first, then `hdri70` (70.0) replaces the light in districts and real cities |
| 33 `v3City` | windows recorded for puddles (69.0), then the gallery annexes (151) |
| 33 `mirU700` / `mirror210` | the 68.0 mirror wraps the 151 road shader, which has its own `mirror88` |
| 38 frame | `capture88` is skipped while the 68.0 mirror is on: one mirror per frame |
| 65 `atmosphere170` | `urban89` grade and bloom are off where `fxCity690(g)` is true; the default bloom is restored before a 151 city stores its base values |
| 58 `phys65Eligible` | breakable cover in districts and in `city98` levels |

`tools/test_merge151.js` checks these joints.

## Tests that were changed
- `test_bootstrap_61.js`: the walk test picked the first mission with four covers; that is now a map whose first cover stands near the border, so the player reached the border. It now asks for free ground in front of the cover.
- `test_graffiti151.js`: in the real cities the 69.0 kits draw windows and balconies, so the procedural balcony and air-conditioner counters of 91 are expected to be zero there.

## Known, not caused by the merge
In an3 (Vostok) a history piece can appear inside an ice wall (10 of 261 layouts in 73.0.0, 4 of 256 here). The player breaks the wall and takes it; the QA bot does not and reports the mission as not won.

## Not in the kit
22 preview images and clips of the owner's line, and the notes of 26.0.

## Added after the first merge commit

* `05-save.js`: the live page had one edit that was not in the repository (the save check split into `saveInt`, `saveNum`, `saveCleanLevels`, `saveCleanStars`, `saveCleanWorldMap`, `saveCleanSettings`). It is now in `src/`.
* `findSpot` (`10-game-state.js`) no longer puts a history piece or an enemy inside the ice wall of Vostok Station (an3). It happened in about 3 of 100 runs, also in 73.0.0, and made the test bot lose the mission now and then.

## Test results

* `npm test`: all 114 commands pass. Build check passes.
* Mission bot: all 47 missions in the top, first-person and third-person views. The only loss was an3, for the reason above; after the fix it wins 100 of 100.
* Not tested: a real phone, a real graphics card, the Android and iOS apps.

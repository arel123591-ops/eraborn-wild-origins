# ERABORN 153.0.0 Preview: motion

Everything here is visual. Hits, collision, aim, AI and mission timing never read it back. Code: `src/sections/101-motion1530.js`.

## What changed
- **Planted steps** (`step153`, `plant153`): the foot that carries the weight moves back under the body at exactly the body's speed, so it stands still on the ground. Heel lands first, toe leaves last, hips drop a little when a leg is too short for the step. A figure that turns on the spot takes real steps. Slip of the carrying foot, measured with the shipped models: hero 23-44% before, 3% now; trooper 29-62% before, 4-12% now.
- **Physical falls** (`fallStart153`, `fallTick153`, `fallPose153`): 15 points with fixed lengths, started from the soldier's own pose and speed and pushed along the shot. Different for head, chest, hips, legs and blasts. The rifle leaves the hands. Walls stop the body. At most 7 bodies at once (4 at Medium and below, 3 on phones).
- **Street people** (`crowd153`): up to 6 shaped figures in 11 instanced meshes named `crowd153_*`, on the same planted steps.
- **Ground flicker** (`sheet153`): paved cities had two ground sheets .4 apart; the hidden one goes 1.6 lower.
- **24-bit depth** (`depth153`) for the effect buffers (they used 16 bits).

## Where it stays off
Planted steps: reduced motion, battery saver, performance pressure, air, dash, climb, hook, dive, scope, football volley. Falls: battery saver, and heroes, bosses and the fox (they keep their own ending).

## Hooks to re-apply when merging owner kits
- `30-3d-view…`: `depth153(r)` in `v3Init`; `sheet153(g,sc)` after `cl68Build`; `m.dir153` / `m.stride153` in `v3AnimHuman2`; `ank153` in `u.sold`; `plant153` and the `S0.fall153` early return in `soldPose`; `fall153` in `v3Corpse`.
- `38-v57…`: `V3.corpses.push({o,t:0,k})`. `76-combat250.js`: `hit153` in `react240` when `e.dead`. `78-footwork270.js`: `lock` is off while `pl153.on`. `68-world90.js`: `crowd153` first in `draw90`.

## Tests
`tools/test1530.js`: no slip in any step, 48 falls that stay finite, above the ground, keep limb lengths and come to rest, walls, hooks. `tools/test_world90.js` now expects the new street people. `tools/test_rig26.js` allows .35 instead of .1 between the planted and the airborne ankle, because the planted sole sits exactly on the ground.

## Results (2026-12-31)
npm test 118/118 commands; qa_kit 47/47 missions top view, 4 first-person and 4 third-person samples won, 0 security findings; historic level eu1 compared old/new: no visible change; phone-size view checked.

## Limits
Checked in a desktop browser with software rendering only: not on a real phone or graphics card.

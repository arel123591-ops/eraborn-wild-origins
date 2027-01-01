# ERABORN 182: less work per picture

| Technique | State |
|---|---|
| Frustum culling | three.js does it per mesh; impostors and part culling skip what is behind the camera |
| Occlusion culling | new: `hidden182`, 10 lines to every group plus 4 to its shadow; every line must meet a wall piece (`walls182`) |
| Draw call batching | existing merges (`mergedDraws`, `lmMergeStatic`, one mesh per city material); new: frames and ledges share `sheet182`, impostors share one call |
| Level of detail | existing for soldiers, people and shadows; new: parts under 0.8 pixel are left out |
| Billboard impostors | new: `impost182`, 64 photos of 64x64 in one texture, at most two new photos per picture (phones: one) |
| Light baking | existing for computers (path-traced light of 152); new: `bake182` for the others |
| Object pooling | existing for effects and debris; new: `rec182` for points |
| Mesh quantization | new: `tools/quantize182.py`, `unpack182` |
| Trim sheets | new: `tools/textures/make_trim182.py`, `strip182` |
| Tree shaking | checked: one unused top-level function, removed; the test keeps it at zero |
| Audio synthesis | existing for most effects; new: `echo182` (computers only) |
| Procedural generation | existing (cities, kit parts); the trim sheet is generated too |

## Hooks to re-apply when merging owner kits
- `38`: `speed182` before the passes, `show182` before the last render, `free182` first in `finally`; `rec182` in the point lists. `66` `buffers77`: `PT182.n=0`.
- `33`: `city182`/`sky182` above `tint`, the factor in `quad`, the branch in `fbox`, `M.mk182`, `'sheet182'` in the light list. `47`: `unpack182`, `glb182`, `loader182`. `06` `mixTick`: `room182`. `05`: settings `speed182`, `echo182`.

## Rules
- A part with children must never be hidden alone: its children disappear with it. A skinned mesh is larger than its stored shape.
- A wall that the camera touches hides nothing.
- Bosses, groups with lights or see-through materials, Sniper Ops, kill cam, diving and the warm-up pictures are left alone.
- Proof to repeat after changes: paint the hidden groups pure green, draw the scene without the culling, count green pixels. It was 0 at 32 random places (213 hidden groups, Seattle and Miami); the control with visible groups gave 292 and 11496.

## Limits
Draw calls are measured, frame rate is not: only software rendering was available. There, a picture of a district at the High level took the same time with and without the culling (10.4 s for 4 pictures), because the light and mirror passes dominate; the gain is on the draw-call side. The echo was not checked by ear.

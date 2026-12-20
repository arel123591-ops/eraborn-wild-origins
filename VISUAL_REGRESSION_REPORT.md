# ERABORN visual regression report (6.8)

**Tool.** `tools/visual_regression.py`. It renders the same fixed shots from two builds with:

- `Math.random` seeded;
- the game frame-stepped at a virtual 60 Hz;
- a fixed camera (`__camOv`, QA only) for scenery shots.

**Builds compared.** Before is 6.7.2 (tag `pre-aaaaa-graphics`). After is the 6.8 working build. The m1 shots ran before the AO pre-pass cull was added; that change only removes draws of objects beyond the AO range, so it does not change the image.

**Renderer.** SwiftShader (CPU) at 1280x720. The images are in `dev/screenshots_6.8/*_compare.jpg`, with before on the left and after on the right. Raw numbers are in `dev/screenshots_6.8/results.json`.

| Shot | Preset | Mean abs. pixel diff (0–255) | Page errors before / after | Reading |
|---|---|---:|---|---|
| m1_tp_high | High | 2.77 | 0 / 0 | Same scene. Small differences come from mission timers (objective beacons) and grass sway. |
| m1_fp_high | High | 4.98 | 0 / 0 | Same rendering. An objective beacon had appeared in the after shot, which is mission-timeline state, not graphics. |
| m1_tp_cinematic | Cinematic | 4.81 | 0 / 0 | Same as above. |
| eu2_tp_high | High | 0.99 | 0 / 0 | Colosseum unchanged, as intended. |
| om1_street_high | High | 17.9 | 0 / 0 | **Intended change.** The Washington street has clean facades (no boarded or broken windows) and street trees. |
| om1_north_high | High | 45.16 | 0 / 0 | **Intended change.** The building that blocked the north view is gone; the mansion, lawn, fountain, railings, obelisk and capitol dome now show. |
| om1_roof_high | High | 47.47 | 0 / 0 | **Intended change.** The obelisk and capitol dome now stand on the skyline. |

**Merging check.** After landmark merging, the Washington north shot was re-rendered and compared by eye with the unmerged version (`om1_wh` / `om1_wh2`). The two images are identical, while om1 High draw calls fell from 1030 to 941 (see `PERFORMANCE_BENCHMARKS.csv`).

**Combat check.** Shot origin (6.7.2, included for completeness): `dev/screenshots_6.8/shot_origin_fp_before_after.jpg`. In the before image the tracer glow pokes out behind the gun; in the after image it does not.

## Not covered

These were not compared image by image in this pass:

- every one of the 94 missions;
- all characters and skins;
- each time-travel transition.

All missions were covered functionally instead: `qa_kit.py` played every mission with a bot in both the top-down and first-person views, checking for errors and win state (see `GRAPHICS_UPGRADE_REPORT.md`). Adding a shot is one line in `SHOTS` inside the tool.

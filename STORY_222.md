# ERABORN 222: story from the lab, Training Camp

- **Story**: m1, m2, m3, m4, m6, m7, m8, m9. m1 opens in Koko's lab (`98-labescape151.js`). The story scenes `pre0` to `post7` were written for these eight; the number is the place in the story (0 to 7), not the place in `M`.
- **Training Camp**: c1 to c8, the first `SN` entries of `M`, in the hub tab `missions` (the key keeps its name). Ids, rewards, allies and saves are unchanged.
- `26-world-map-ui.js`: `STORY222`, `storyPos(i)` (-1 for everything outside the story), `nextIdx()` (a place in `M`, or -1), `nextDrill222()`.
- `storyGo(-1)` plays the ending. The end of the story is m9; c8 ends the training only.
- The Missions button on the home screen opens the World Map. Training Camp is in its first row and among the tabs (`#trainBtn`, moved by `renderHub` like the other `#extras152` buttons).
- Leaving a mission goes back to where it came from: Training Camp, World Map, Arena, Sniper Ops or Hunting.
- Old saves: training progress, allies and open continents stay. A player who never cleared m1 starts the story in the lab.

Checks: `npm test`, `python3 tools/test_story222.py` and `python3 tools/test_layout152.py` (Playwright, set `CHROMIUM`).

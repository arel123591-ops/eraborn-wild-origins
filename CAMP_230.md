# ERABORN 223 to 230

Training Camp (`src/sections/116-camp2300.js`, tuning in `CAMP2300`). The exercises use the arena map without its waves; `g.camp` marks them.
- **223 Shooting Range**: 60 seconds. Boards are the enemy type `board223` (never shoots, one hit). Distance, gold boards and five in a row count more.
- **224 Agility Run**: twelve gates; light bars turn at knee height (jump or dash, otherwise 2 s).
- **225 Sparring**: one commander alone, against the clock.
- **226 Drill stars**: cleared, grade A or better, inside `CAMP2300.PAR`. Gifts at 8, 16 and 24 stars.
- **227 Story board**: the eight missions in order on the Story page, and `Story n` on the World Map.
- Saved in `S.stats`: `rng223` (points), `run224`, `spar_hammer|crab|vex` (seconds), `star226` (gifts given).

Open World (`assets/openworld/trail.js`).
- **228 Sand board**, K or BOARD: dunes and the pyramid. Up to 60 coins a ride.
- **229 Storytellers' fire** at the oasis, at night: nine stories, three in each era.
- **230 Falcon**, U or pause page: leads to the nearest capsule circle, shard or treasure area.
- Saved: `sand228` (metres, address letter p), `tale229` (bits, letter r).

Hooks to keep when a kit is merged: `campHTML223`, `starRow226`, `g.camp` in abort and restart (section 29), `campFrame2300` (section 14), `TR` in `game.js` (movement, step, late, reach, hud, `ride`).

Checks: `tools/test2300.js` (in `npm test`), `python3 tools/test_camp230.py` (Playwright, set `CHROMIUM`).

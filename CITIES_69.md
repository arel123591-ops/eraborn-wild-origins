# ERABORN 69.0.0 Preview: real-city architecture

`CITY690[style]` in `src/sections/93-cities690.js` describes each city: wall finish (`WALL69`), window/balcony set (`SET69`, `FIX69`), cornice, roof items (`ROOF69`), cars (`CAR69`), trees, wires, sign words and font, and the colour/effects profile (`G700`).

Flow: `v3City` asks `arch690(g,st)` for a recorder; `window3` and `shell` report windows and buildings to it; `build690` draws them as instanced kits. The layout random stream is not touched: only `pal`, `roof` (Kolmanskop) and the Hong Kong sky changed in the style tables.

Hooks to re-apply when merging an owner kit: 05 (`city690` setting), 19 (`m.base`, `snOver`/`clampSnipeCam`), 29 (switch), 33 (`A7` recorder, tile flags, `panes210` from recorded windows, `build690`, `urbProps`, `cityTrees`), 89 and 92 (`fxCity690` gate), 91 (`shadowSide`).

Not touched: `cityLandmark` geometry, the White House plaza, eu2, all Egyptian monuments, castles, the Amazon, layout and collision everywhere.

Limits: the buildings are typical of each city, not copies of real streets. Building heights and street grids are the old ones. The lettering uses system fonts, so its look depends on the device.

Off switch: Settings, City architecture. Rollback: `git checkout checkpoint-pre-cities`.

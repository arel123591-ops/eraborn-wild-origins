# 154.0.0 — displacement, skin, hair curves, global illumination

Code: `src/sections/102-surface1540.js`. Test: `tools/test1540.js`. Visual only: hits, collision, aim, AI and timing never read it.
Switches (Settings, "Graphics effects"): `disp154`, `hair154`, `gi154`; skin uses the existing `sss70`. Strength: `budget154(level, phone)`.

| Part | What it does | Where |
|---|---|---|
| Displacement | A fine sheet of the same road (3-unit cells) follows the camera in whole cells. Its points sink up to 3.4 units into cracks, read from the road's height picture, and flatten out at the edge. The large road, and any other wide sheet right under it (`hole154`), leaves a hole there. The sun marches through the relief, so stones cast small shadows. Planted feet follow the stones (`ground154`). | Paved cities, High and above, computers |
| Skin | `sss70` now treats red, green and blue separately: red sees the smooth form, blue the pores; curved parts (nose, ears, fingers) let more light round. Street people use it too. | City levels (`uSk154`), old formula elsewhere |
| Hair curves | Every strand is a ribbon grown from the surface: root, rise, comb direction, bend; light runs along it with two highlights. Strands never get thinner than about half a pixel. 900 per street person (600 on phones, High and above, full or none); 15,000 for Koko. | Street people in cities. Koko: see below |
| Global illumination | The occlusion pass also collects the light of what surrounds each pixel (`GI154`, half resolution, light in rgb, occlusion in alpha). People and clothes read the path-traced street light of 152. | City levels; live part Ultra and above, computers |

## Koko (154.0.1)
Koko appears only in the Colosseum and Vostok (`eu2`, `an3`), which are protected levels. The owner allowed his fur there on 2026-12-31 (`FOX154.on=true`); all other new effects stay off in those levels.
`assets/era38/m_koko.json` used to bind its pictures in the wrong order, which made him purple above Low graphics. Right order: baseColor 1, metallicRoughness 2, normal 0. Check this again when an owner kit replaces the file.

## Hooks to re-apply when merging owner kits
`game.js` include; 30 `disp154Build` after `sheet153`, `foxHair154` in `attachFox65`; 33 `userData.road154`, `a.d154` in the mirror; 92 `hide(DISP154.mesh)`; 38 `fx154Frame` before `path152Frame`; 05 settings and clean-up list; 94 `FX154_LIST`, `SKIN154`, `person154`, `uSk154`, `GI154`/`GS`, blur and composite of `ao71`; 101 sheet at -5, `ground154`, strands in `crowd153`, skin through `sss70`.

## Limits
The live light only knows what is on the screen. The road's collision stays flat, so relief is limited to 3.4 units. Not measured on a real phone or graphics card.

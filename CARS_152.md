# 152.0: cars and path-traced light

## Cars (`src/sections/99-cars1520.js`)
| What was asked | How it is done |
|---|---|
| Procedural instancing | `KIND152` holds one set of numbers per kind (sedan, hatch, wagon, suv, classic). `body152` lofts the body from them, `wheel152` the wheel. One `InstancedMesh` for the bodies and one for the wheels of each kind; colour, kind, wheel angle, steering and dirt differ per car. |
| PBR textures | `sheet152` paints three sheets per kind from the same numbers: colour, height + roughness + metal, paint + glass + lamp. Clear coat from the High level. Relief comes from the height, so no tangents are needed. Dust, rain marks and flakes are noise in the shader. |
| Planar reflection | `plan152` reads the street mirror that already exists (`MIR7` in cities, `mirror88` in the North America cities) for panels that face up. The cars are also in the mirror, so wet ground shows them. |
| Colour grading | `PAINT152`: dust, bleaching and gloss for each city. `grade152` tints shade and sun with the gain of the city's own grade; it follows the `grade700` switch and keeps the brightness. |

Where: parked cars in the eight Sniper Ops cities and Washington (`parked152`), moving traffic in the North America cities (`traffic152`). The scanned wreck in the other urban levels keeps its model; `wreck152` makes rust, old paint, glass and rubber answer light differently.
Positions, footprints, collision and the layout random stream are unchanged.

## Path-traced light (`src/sections/100-pathlight1520.js`)
Thousands of points in the streets send out rays that bounce up to three times on ground and houses and ask at each hit whether the sun is visible. The result (share of sky seen, coloured light received) is one small 3D texture, read by streets, walls, kits and cars. Traced once per mission on the processor in slices of about 2.6 ms, then faded in. Switch: `path152`, "Path-traced light". City levels (`fxCity690`), computers, from High.
This is baked path tracing. It is not a path tracer for every pixel of every frame: a browser cannot run that at a playable speed. Moving things receive the light and do not change it. Rooms keep the light they had.

## The other effects asked for
HDRI sky and environment map (`hdri70`, `probe71`), planar reflection (`mir700`), textures and normal maps (`pbr69`, `nrm70`), soft shadows (`soft70`), ambient occlusion (`ao`), particles (`motes70`), volumetric light (`vol700`), colour grade (`grade700`) and water (`v3WaterMat`, `waterMat74`) were already in the game. They were checked, not built twice.

## Hooks to re-apply when merging owner kits
- `src/game.js`: the two includes. `05-save.js`: `path152` in the defaults and in the clean-up list.
- `33-…`: `wreck152(mt)` in `urbProps`; `mir152` round the render in `capture88`. `92-…`: `mir152` round the render in `mirror700`.
- `38-…`: `path152Frame` and `cars152Frame` after `fx700Frame`.
- `68-world90.js`: `traffic152` before the box cars in `streetView103`. `93-cities690.js`: `parked152` before the box cars in `build690`.
- `94-effects700.js`: `PTGLSL152`/`PTUSE152` in `noise70`, the extra list in `fxPanel70`, `car152` in `dress71` (skip) and `probe71` (include).

## Rules
- Traffic meshes must not have `userData.depth7`.
- A mirror may not read itself: `mir152(1)` before drawing it, `mir152(0)` after.
- The box cars stay in the code as the fallback.

## Limits
- No real phone and no real graphics card was tested. Phones get simpler bodies, smaller sheets and no path-traced light.
- Levels that are protected in `ENV700_ID` do not get path-traced light.

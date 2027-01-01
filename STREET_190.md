# ERABORN 183 to 190: photos, kicks, help, street life, garage, map

| Version | What | Where |
|---|---|---|
| 183 | Photo mode: pause menu, "Photo mode". Free camera, lens, tilt, six looks, hide the hero, save a PNG | `111` `PH183`, `LOOK183` |
| 184 | A front kick in every mission; a silent takedown when a soldier on patrol looks away. F, controller Square (enemy within reach), touch KICK | `111` `kick184`, `behind184`, `strike184` |
| 185 | Colour help for three kinds of colour blindness, sound captions with a direction. Both in Settings, both off at first | `111` `help185`, `cap185` |
| 186 | About seven of ten street people open an umbrella when it rains | `111` `brolly186`, drawn by `101` `crowd153` |
| 187 | Working traffic lights at every inner junction; cars wait at red | `111` `light187`, `stop187`, hook in `drive155` |
| 188 | Hydrants open after three shots, a kick, a car or a blast. 22 seconds of water: lifts the hero, throws soldiers down, puts out burning cars | `111` `tick188`, `hydrant188` |
| 189 | Open World coins and garage: 8 paints, 4 rims, engine, tyres, boost tank | `assets/openworld/garage.js` |
| 190 | Open World map (M) with a way point and 12 time capsules, four for each era | `assets/openworld/atlas.js` |

## Hooks to re-apply when merging an owner kit
- `14`: `street1900(g,dt)` after `tick155`. `38`: `photoCam183(g)` after `eye180`. `103`: `stop187` in the give-way line of `drive155`, `streetDraw1900` after `draw155`, `hydrant188` at the start of `boom155`.
- `107`: F = near car first, except when an enemy is within kick reach. `86`: Square, `photoPad183` in `padMenu`, `padHelp`. `101`: umbrella mesh, arm pose, `w.um`.
- `98`: the kick pose moved into `kickLeg151`, used by the lab and by 184.
- `29`: pause button `data-photo`, settings `cap185`, `cb185`. `05`: `sig187`, `cap185`, `cb185`. `88`: `ow189Save`, letters `o`, `g`, `t` in the frame address.
- Open World: `X.up(k)` in `ride.js` and `life.js`, `X.won` in `race.js`, `X.stunt` and `X.pages` in `more.js`.

## Rules
- Street changes only where `fxCity690(g)` or `here155(g)` already allow them. Protected levels get the kick and the photo mode, no new street effects.
- Saved photos use the same 3x4 matrix as the filter on screen. Do not write a look twice.
- Colour help: `SEE185` is the eye model of Machado, Oliveira and Fernandes (2009), full strength. `tools/test1900.js` checks that the sample pairs end at least twice as far apart and that greys stay grey.
- Garage parts do nothing during a race or in a borrowed car, so race records stay comparable.
- Save fields: `S.stats.coin189` (0 to 99999, may fall), `gar189` (23 bits, `GARAGE.pack`), `caps190` (12 bits, only ever grows), `quiet184`.

## Saving photos inside Claude
A page there cannot download by itself. The artifact must declare the capability `downloads` (next to `db` and `user` on the live one); `shoot183` then uses `claude.use('downloads')`. Elsewhere it is an ordinary download, or the share sheet on phones.

## Limits
- Traffic lights and hydrants are in the city levels with driving cars, not in the Sniper Ops cities.
- A capsule's map circle is 42 m wide around a point near it, on purpose.
- Not tested: a real phone, a real controller, sound by ear.

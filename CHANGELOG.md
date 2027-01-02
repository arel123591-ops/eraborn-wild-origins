# ERABORN changelog

Detailed notes for each earlier release are in the root `RELEASE_*.md` and `QA_*.md` files. This file starts with 6.7.x.

## 280.0.0 Preview (2027-01-02): perfect reload, marksmen, safes, One Bullet, skills, the Long Road, a stone game, a kite, hide and seek and thieves
- 271 perfect reload, 272 marksmen with a red line, 273 Koko's safes with twelve pages, 274 One Bullet in the Arena tab, 275 eight skills in the Chronicle tab.
- Open World: 276 the stone game against three players, 277 a kite on two lines, 278 hide and seek in the ruins, 279 thieves in the streets.
- 280 the Long Road: four missions in a row with one armour and a gift after each. Notes: `ROAD_280.md`.

## 270.0.0 Preview (2027-01-02): perfect dodge, radio operators, veteran stars, challenge codes, archery, a fox, a caravan and drums
- 261 perfect dodge, 262 radio operators who call for help, 263 payback for whoever stopped you, 264 Arsenal Run in the Arena tab, 265 veteran missions with gold stars.
- Open World: 266 archery range, 267 a desert fox that becomes a friend, 268 a caravan to guard against raiders, 269 drums with three songs.
- 270 challenge codes: beat a friend's time in the same mission with the same rules. Notes: `RIVALS_270.md`.

## 260.0.0 Preview (2027-01-02): orders, engineers, Second Wind, Time Core, a house and a sand yacht
- 251 orders for the partner, 252 engineers whose gun can be kicked round, 253 Second Wind once in a mission, 254 Time Core in the Arena tab, 255 order of the day on the World Map.
- Open World: 256 your own house, 257 sand yacht and regatta, 258 eight star figures, 259 tracks, lizards and people who wave.
- 260 a hero card to save as a picture. Notes: `FRONTIER_260.md`.

## 250.0.0 Preview (2027-01-02): arrests, grenadiers, a partner, Three Flags, museum
- 241 surrender and arrests, 242 grenadiers whose grenades can be kicked back, 243 a fighter to set free who fights beside you, 244 Three Flags in the Arena tab, 245 a slide out of the run.
- Open World: 246 traders in three eras, 247 Museum of the Three Ages, 248 falling stars, 249 clearer and livelier hero.
- 250 Legend page in the Chronicle tab. Notes: `ALLIANCE_250.md`.

## 240.1.0 Preview (2027-01-02)
- The eight North America cities have a far skyline of their own (`120-skyline2410.js`) instead of the Pripyat dusk photo.
- The live page's check of `assets/fp151.json` is now in `src/`.

## 240.0.0 Preview (2027-01-02): front line, high line, mirrors, sand worm
- 231 shield bearers, 232 medics, 233 Hold the Line in the Arena tab, 234 field choices between waves, 235 twelve wanted captains with an album.
- People: detailed soldiers in every mission on computers, camouflage for each land, clearer cloth and light for the hero and soldiers, hands on the real grips, the stock rifle the right way round, and living poses with hand signals.
- Open World: 236 high line (boat, train or pod), 237 sun mirrors, 238 sand worm (J), 239 three tasks a day, 240 obelisk of the three ages. Notes: `FRONT_240.md`.

## 230.0.0 Preview (2027-01-02): Training Camp exercises, story board, sand board, fire, falcon
- 223 shooting range, 224 agility run, 225 sparring, 226 drill stars, 227 story board.
- Open World: 228 sand board, 229 storytellers' fire, 230 falcon. Notes: `CAMP_230.md`.

## 222.0.0 Preview (2027-01-01): the story starts in Koko's lab, Training Camp
- The story is now the eight North America missions and opens with the escape from the lab. The eight missions that are not on the World Map (c1 to c8) are the Training Camp. Notes: `STORY_222.md`.

## 221.0.0 Preview (2027-01-01): new home screen
- Owner kit 151 to 152 merged onto 220.0.0: new home screen, Skins and Store tabs, layouts for upright and sideways phones. Open World is now in Missions. Notes: `HOME_221.md`.

## 220.0.0 Preview (2027-01-01): decoy, barrels, streaks, Weapon Ladder, contracts, oasis, camera, camel race, Explorer ranks
- 211 Hologram decoy (full stop key). 212 Explosive barrels in the cities. 213 Rewards for 5, 10 and 15 soldiers in a row.
- 214 Weapon Ladder in the Arena tab. 215 Three open contracts in the Chronicle tab.
- Open World: 216 dust devils. 217 oasis with fishing. 218 camera (V). 219 camel race (Z). 220 Explorer ranks and a golden buggy.
- Notes: `ARSENAL_220.md`.

## 210.0.0 Preview (2027-01-01): smoke, supply drop, trip mines, grades, mastery, balloon, treasure, taxi, fireworks, Grand Tour
- 201 Smoke grenade (O). 202 Supply drop (I). 203 Trip mine (0). Controller and touch included.
- 204 A grade from C to S after every mission. 205 Weapon mastery with up to 10% more damage.
- Open World: 206 hot air balloon. 207 buried treasure with a detector. 208 taxi (X). 209 fireworks at night. 210 Grand Tour (N).
- Fixed: headlight pools and street lamp cones in the Open World were never drawn.
- Notes: `FIELD_210.md`.

## 200.0.0 Preview (2027-01-01): tools, mission cards, sky, camels, Operation Two Hundred
- 191 Torch (L). 192 Scout drone that marks soldiers (U). 193 Whistle that lures soldiers on patrol (K). Controller and touch included.
- 194 Mission cards: four handicaps in the briefing for up to 120% extra mission reward.
- Open World: 195 climb the pyramid and stand on roofs. 196 glider and warm air. 197 camels to ride. 198 birds. 199 sky rings with medals.
- 200 Operation Two Hundred in the Arena tab: five time gates, five bosses, Koko last. New medal.
- Fixed: the ambient occlusion pass could fail on a mesh without instance colours (seen in two first-person missions of the QA run for 190). Fixed: the static scan counted the SVG name address of the colour help as an outside origin.
- Notes: `FLIGHT_200.md`. New: `src/sections/112-tools2000.js`, `src/sections/113-operation2000.js`, `assets/openworld/wing.js`, `tools/test2000.js`.

## 190.0.0 Preview (2027-01-01): photos, kicks, street life, garage and map
- 183 Photo mode in the pause menu: free camera, lens, tilt, six looks, save as a picture.
- 184 Front kick in every mission, silent takedown from behind.
- 185 Colour help for colour-blind players and sound captions with a direction (Settings, off at first).
- 186 Street people open umbrellas in the rain. 187 Working traffic lights, cars wait at red. 188 Fire hydrants burst.
- 189 Open World: coins and a garage with paint, rims and three parts. 190 Open World: big map, way point, twelve time capsules.
- Notes: `STREET_190.md`. New: `src/sections/111-street1900.js`, `assets/openworld/garage.js`, `assets/openworld/atlas.js`, `tools/test1900.js`.

## 182.0.0 Preview (2027-01-01): less work per picture
- Occlusion culling with the real wall pieces, billboard impostors for small distant groups, level of detail for parts smaller than a pixel. Miami: 947 to 524, 824 to 650 and 687 to 360 draw calls at three places.
- Mesh quantization: bundled models 37.5 MB to 24.0 MB, unpacked while loading.
- Trim sheet for window frames, sills and ledges of the cities (`u_trim182`), in one shared draw.
- Baked sky light in the vertex colours for phones and low settings.
- Record pooling for bullets, sparks and smoke; a calculated street echo on computers; an unused function removed.
- Notes: `SPEED_182.md`. New: `tools/test1820.js`, `tools/quantize182.py`, `tools/unpack182.js`, `tools/textures/make_trim182.py`.

## 181.0.0 Preview (2027-01-01): one picture
- The eight World Map cities of North America (Seattle, Chicago, Phoenix, Mexico City, Montreal, Toronto, Miami, New York) get every city effect: displacement, hair curves, global illumination, path-traced light, planar reflection, puddle map, volumetric light, soft shadows, occlusion, HDR sky, environment map, clearcoat cars on traffic paths, crash rig, crowd, kit parts, particles, slow motion, golden hour and a colour grade for each city.
- New asphalt, and new relief for brick, concrete and pavement. The old height maps were picture brightness, so oil stains became holes and dirty bricks became gaps.
- MerfShark wears black leather again. Several painted-on blue lights were brighter than the coat and made him look like teal plastic. This one shows in every level.
- White balance: shadows in the cities are no longer blue.
- Crates have boards, frames and nails; blocks are cast concrete; time markers are cut crystals.
- Fixed: every balcony railing was a solid black box. No more grass on paved city roads, and less sharpening in the cities.
- Notes, hooks and limits: `BLEND_181.md`. New: `tools/test1810.js`, `tools/textures/make_street181.py`.

## 180.0.0 Preview (2027-01-01)
- 171 Shoot while driving a city car: left mouse button or J, the SHOOT button on touch, L1 on the controller. The weapon picks the nearest open target on the side you look at.
- 172 Moving cars on phones from the second graphics level (level 1) up, so driving works there too. Not with the battery saver.
- 173 The camera glides in and out of the car instead of jumping (not with reduced motion).
- 174 Soldiers who know about you send a dark car with a red light after you while you drive. It finds the shortest way through the streets, shoots when it sees you and gives up after a while. Wrecking it pays 60 scrap, three times per mission at most.
- 175 Fourth Open World race, Through time: gates change the era.
- 176 Stunt points for drifts, jumps and near misses; different tricks multiply, a crash loses them, points fill the boost. The best chain is saved.
- 177 Dusk, night and day follow each other by themselves. H still changes them at once.
- 178 Lightning and thunder in heavy rain, and rings where the drops land. No flashes with Reduce flashing or reduced motion.
- 179 Pause (P, Esc, HELP, Options) with every control and your records.
- 180 Take any vehicle from the street in the Open World (E beside it). It is a car in the present, an ox cart in the past and a hover pod in the future, each with its own speed.
- Notes, hooks and limits: `PURSUIT_180.md`. New: `tools/test1800.js`.

## 170.0.0 Preview (2026-12-31)
- 161 Three Open World races: City and desert, City sprint, Desert rally. Press R again during the countdown for the next one. Each has its own medals and saved best time.
- 162 Ghost: a see-through buggy drives your best run. It is kept in this browser only.
- 163 Courier jobs (C, JOB button, right on the controller's cross): fetch and bring parcels against the clock. Hard hits break the parcel, a clean run gives extra seconds. The best shift is saved.
- 164 Night in the Open World (H): stars, lit windows, lamp light on the street, headlights.
- 165 Weather in the Open World (Y, or by itself): rain with wider puddles and less grip, sandstorms with wind.
- 166 Soldiers take cover behind wrecks and standing cars in the city levels.
- 167 Speed: soldiers, drones and mines more than 850 units away cast no shadow (about 240 fewer parts in the shadow map in one test view).
- 168 Boost for the buggy (Shift, BOOST, cross button), filled by blue bottles and by drifting.
- 169 Street people jump aside when a car comes at them.
- 170 Drive a city car (F, the Drive button, or left on the controller's cross when a car is near) in the city levels, 3D views only. The car takes most of the damage, runs soldiers over and can be wrecked.
- Notes, hooks and limits: `DRIVE_170.md`. New: `tools/test1700.js`.

## 160.0.0 Preview (2026-12-31)
- 156 Solid cars: in the city levels cars stop bullets from both sides and nobody walks through them. Crouch behind one for cover, stand on its roof and ride along. Many hits wreck it. Soldiers and street people walk round.
- 157 Open World people: shaped bodies with different clothes, hair, hats and bags for each time. They walk round the buggy, cars, ramps and shops.
- 158 Speed: sandbags, stalls and other heavy props are drawn only where the camera looks and cast their shadow from a light stand-in. About 19% fewer triangles in the test view of the fourth story mission. Far Open World people use a light body.
- 159 Sound: engines, horns, brakes and spray of the city traffic. The Open World has a buggy engine with gears, wind, tyres, city sound, crashes and a horn (F). Everything is made in code, with no sound files.
- 160 Race: a checkpoint race for the buggy in the Open World (R, RACE button, or down on the controller's cross), with a countdown, gold/silver/bronze times and a saved best time.
- Notes, hooks and limits: `STREETLIFE_160.md`. New: `tools/test1560.js`, `tools/test1600.js`.

## 155.0.0 Preview (2026-12-31)
City levels (nine ingredients):
- Traffic paths: cars drive the street grid of the districts that have cars (c1, c3, c4, c5, c7), Washington and the Sniper Ops cities. Lanes bend around barricades and parked cars, tight streets become one-way, one car at a time crosses a junction, and cars stop for people.
- Crash rig: explosions and many hits dent a car, throw off sheet metal and a wheel, spin it, and let it smoke and burn. Wrecks push into other cars.
- Particles, a puddle map (water along kerbs, in wheel tracks and low corners), clearcoat on cars, loose metal and roof machines, and building parts put together from a kit (pipes, meters, canopies, roof machines).
- Golden hour in the sunny cities. It holds the game's own day cycle near dusk.
- Crowd: more street people on High and above, some of them in pairs.
- Slow motion for about half a second after a crash you caused close by. Off with reduced motion.
Open World (all ten): the same list plus a suspension rig for the buggy with four springs, drift, ramps, damage and repair. See `INGREDIENTS_155.md`.
- Seven new switches in Graphics effects. New: `tools/test1550.js`.

## 154.0.1 Preview (2026-12-31)
- Ported from the live game: a gentle first-person side sway while walking.
- Koko is a red fox again: his detailed model bound its pictures in the wrong order and looked purple. His fur is on in the Colosseum and Vostok.

## 154.0.0 Preview (2026-12-31)
- Displacement: the road of the paved cities has real shape near the camera. Points sink into cracks, stones shade each other, feet follow the stones.
- Skin: red light spreads further than blue, and curved parts let more light through. Street people have it too.
- Hair curves: the hair of street people is drawn strand by strand. Fur for Koko is ready but off, because he only appears in protected levels.
- Global illumination: live bounce light between everything on the screen, and people now stand in the path-traced light of the street.
- Notes, hooks and limits: `SURFACE_154.md`. New: `tools/test1540.js`.

## 153.0.0 Preview (2026-12-31)
- Planted steps: the hero and the soldiers no longer slide their feet. The foot that carries the weight stays on its spot, heels land first, toes push off, and a turning figure takes real steps.
- Physical falls: a defeated soldier falls from the pose and speed of that moment, away from the shot, with a different fall for head, chest, hips, legs and blasts. The rifle drops to the ground. Walls stop the body.
- Street people: shaped figures with clothes, faces and hair, walking and running on the same planted steps (they were ten plain balls each).
- Fixed: the ground in the paved cities flickered between road and sand (two sheets at almost the same height). The effect buffers now also use 24-bit depth.
- Notes, hooks and limits: `MOTION_153.md`. New: `tools/test1530.js`.

## 152.0.0 Preview (2026-12-30)
- New cars: five procedural bodies (sedan, hatchback, station wagon, SUV, fifties classic) replace the box cars parked in the eight Sniper Ops cities and Washington, and the moving traffic of the North America cities. The rusty wreck keeps its model and gets new surfaces.
- Instancing, PBR sheets (colour, relief, roughness, metal), planar reflections on hoods and roofs, and a paint grade for each city.
- Path-traced light in the city levels: a new switch in Graphics effects. Notes, hooks and limits: `CARS_152.md`.
- New: `tools/test1520.js`.

## 151.1.1 Preview (2026-12-30)
- The lab escape (151.1.0) and the 74.0 settlements (151.0.2) merged into one build. The lab is now section 98.

## 151.1.0 Preview (2026-12-30)
- The first World Map mission starts in Koko's lab: no weapons, inside a glass tank. Break the glass, beat the guards with fists and kicks, take their weapons, smash the shutter, and the city mission begins. Details and hooks: `LABESCAPE_151.md`.
- New first-person fists (the usual tactical gloves, muscular forearms) and a kicking boot, sculpted for this game; punches and a front kick in third person and in the top view.
- New: `tools/test_labescape151.js`; the QA bot plays the lab.

## 151.0.1 Preview (2026-12-30)
- Merged the owner's 40.0 -> 151.0 Preview kit onto 73.0.0. Three-way, with 67.0.0 rebuilt as the common ancestor because 73.0.0 already contained the 40 -> 67 part. Details and hooks: `MERGE_151.md`.
- New from 68-151: the eight World Map missions of North America (m1-m4, m6-m9) take place in Seattle, Chicago, Phoenix, Mexico City, Montréal, Toronto, Miami and New York, with a rooftop route, breakable gallery glass and walls, street art and cover; urban rain, wet roads with a mirror, window recesses, lamp glow; reload and recoil poses, soldier motion, wear map on weapons. Scope per version in `QA_80.md` ... `QA_151.md`.
- Kept from 67.1-73.0: districts c1-c8, real-city architecture, effects panel, Recast/Jolt/Effekseer, land and horizon, controller, Sniper Ops recon, open world preview, saves and native identifiers.
- Joined by hand: districts and real cities keep their own mirror, bloom and colour profile, so the reflection is drawn once per frame.
- Tests adapted: two older tests assumed facts the merge changed (reasons in `MERGE_151.md`). New: `tools/test_merge151.js`.
- No phone, tablet or real-GPU testing.
- Live save-check edit ported into `src/`; nothing spawns inside the Vostok Station ice wall any more.
## 151.0.2 Preview (2026-12-30): the 74.0 graphics work on top of 151.0.1
Details, limits and hooks in `SETTLEMENTS_74.md`.
- The horizon photos of 72.0 are back: no more raised hills round the districts.
- Cities, towns and villages round the eight districts, with roads, rivers, fields and woods, lit at night.
- Facades with frames, shutters, shops and wear; contact and sun shade; reflecting water; lamp light in the air.
- Rockets leave a motion smear. Split-tone colour grade in all cities.
- Includes the daily task's save-sanitizer cleanup of 2026-12-30.

## 73.0.0 Preview (2026-12-29)
Ten techniques in the cities; details, limits and hooks in `HORIZON_73.md`.
- The districts now stand in a landscape: eroded hills to the horizon with grass, rock and snow, and outskirts with roads, houses, fields and woods (wave function collapse).
- Rayleigh scattering for distant land and clear sky. Sun shafts and cloud shade move with gaps in the clouds.
- Rooms with depth behind the windows (interior mapping). Shock diamonds in rocket and jet exhaust. Rockets and Vex's aircraft bank smoothly (quaternions).
- Five new switches in Graphics effects. No phone, tablet or real-GPU testing.

## 72.0.0 Preview (2026-12-29)
Five open libraries, local files, MIT. Details, and why five others do not fit a browser game: `LIBRARIES_72.md`.
- Enemy soldiers find their way round buildings and through doors (Recast Navigation).
- Pieces of broken crates and barriers tumble, stack and are pushed by the hero and by blasts (Jolt Physics, desktop).
- A column of light on the open extraction point and a flash ring on destroyed machines, in the cities (Effekseer, desktop).
- 45 models reordered for the graphics card, shapes unchanged: 2.42 to 0.97 vertices processed per triangle (calculated for a 16-entry cache), 40.1 to 37.5 MB (Meshoptimizer).
- City noise is read from a baked volume instead of being calculated per pixel; same look (FastNoise Lite).
- No phone, tablet or real-GPU frame-rate testing.

## 71.0.0 Preview (2026-12-28)
Quality pass on the twelve effects, in the districts and real cities. Details: `EFFECTS_70.md`.
- Procedural noise: gradient noise with domain warp instead of value noise; rain streaks and street dirt on walls; worn crossing paint; props (sandbags, stalls) included.
- Normal maps: parallax depth on streets and walls, finer relief on kits, relief eases off at grazing angles. Roughness: relief smaller than a pixel becomes roughness, so asphalt no longer sparkles.
- Ambient occlusion: horizon search (GTAO) with full-resolution depth, characters and trees included, sunlit areas protected. Fixes the stair-stepped edges around poles.
- HDRI sky: the street, not the photo's landscape, lights from below; bounce and sky fill in shade; windows and cars reflect the real street. Hong Kong is a cool night.
- Soft shadows: penumbra closer to the real sun, more samples. Reflections: blur from mip levels, ripples, corrected Fresnel.
- Volumetric light: shafts toward the sun instead of a veil over the whole picture. Particles shine in the sun and fade in the shade.
- Subsurface scattering per colour channel. Motion blur keeps the aim point readable. Color grade: hue-preserving contrast and highlights, vibrance, detail kept in the dark.
- Fixed (older bug): window and door frames of cool-coloured buildings were treated as ivy: they turned yellow or pink and swayed in the wind.
- No phone, tablet or real-GPU frame-rate testing.

## 70.0.0 Preview (2026-12-28)
- Settings has one Graphics effects panel with twelve live switches (`src/sections/94-effects700.js`). New: procedural noise, HDR sky light, contact-hardening soft shadows, air particles per city, subsurface scattering, camera motion blur. Already there, now in the same panel: normal maps, roughness, ambient occlusion, planar reflection, volumetric light, color grade. Details: `EFFECTS_70.md`.
- Fixed (older bug): the stand-in first-person weapon of the previous mission stayed on the camera and showed next to the real one.
- Fixed: switching ambient occlusion no longer resets the chosen graphics preset; light shafts no longer depend on it.
- Ported the daily task's edits of 2026-12-28 (sharper weapon wear map, gear weave filtering).
- Historic sites and nature keep their look (pixel comparison at noise level); layout of all 55 levels unchanged.
- No phone, tablet or real-GPU frame-rate testing.

## 69.0.0 Preview (2026-12-28)
- Thirteen real places now have their own architecture (`src/sections/93-cities690.js`): Havana, Marseille, Istanbul, Cairo, Mumbai, Hong Kong, Buenos Aires, Berlin (Sniper Ops), Washington (om1), Pripyat, Hashima, Kolmanskop, Humberstone. Instanced window, balcony, cornice, roof and car kits, one wall finish per city, signs in the local language, leafy street trees, crossings, overhead wires. Hong Kong is now a wet neon night.
- Surface maps, puddle reflections, source-only bloom, sun shafts and one colour profile per city run there through the existing graphics levels. New switch: City architecture. Details and hooks: `CITIES_69.md`.
- Fixed (older bug): an enemy sniper on a high roof at the far edge of a city could not be aimed at, so the mission could not be finished.
- Unchanged: layout, collision, targets and routes of all 55 levels; monuments, historical sites and the Amazon (pixel comparison at noise level).
- No phone, tablet or real-GPU frame-rate testing.

## 68.0.0 Preview (2026-12-27)
- The eight story missions c1..c8 are now eight different urban districts (`90`/`91-urban*.js`); objectives, rewards, ids and saves are unchanged. 39 other missions, Sniper Ops, Arena and Hunting are protected by `env700` and unchanged (level data identical, rendered frames within noise of 67.1).
- Urban graphics (`89`, `92`): surface maps, planar puddle reflections, shadow-aware sun shafts, bloom from light sources only, one colour profile per district. Scaled by the existing graphics levels; switches in Settings.
- Fixed in districts: rooms the block generator left without a door, furniture and cars standing in doorways.
- Tests: npm test (214 PASS), build, qa_kit 47 missions x top/fp/tp 141/141, security 0, flood-fill reachability of every objective and room, boss arena simulation. No phone or tablet testing. Details: `URBAN_68.md`.

## 67.1.0 Preview (2026-12-27)
- Ground detail (procedural instancing) in every open mission: 10 climates, up to 6 instanced meshes per mission, placed by hash around the player, refilled as he moves (`src/sections/87-instancing680.js`). Follows the graphics level; switch "Ground detail" in Settings (`S.set.clut68`). Visual only, no collision. Plants sway and lean away from the hero.
- Open World preview button on the home screen: `assets/openworld/` in a same-origin frame (`88-openworld680.js`). It does not share missions, money or the save yet.
- Tests: `tools/test680.js`, npm test (213 PASS), build, qa_kit 47 missions x top/fp/tp 141/141, security 0. No phone or tablet testing.

## 67.0.1 Preview — 2026-12-27
- Merged the owner's 40.0 -> 67.0 Preview kit onto 40.0.2 (three-way, ancestor 40.0.0): smoothed normals on the three hero models and Koko, skin/fur/eye shading, watch arm motion and energy dial, late-loading Koko fix, foot contact shading, lamp streaks on wet streets, lit window curtains, cheaper bone solving. Scope in `QA_67.md`.
- Ported three daily-task edits from the live artifact: one save-string gate (`parseSaveRaw`), wooden supply caches (`v3SupplyCache`), quieter screen-reader HUD on the Operation missions.
- Tests: npm test, build, shader pairs, qa_kit 47 missions x top/fp/tp 141/141, security 0, simulated controller, Sniper Ops.

## 40.0.2 Preview — 2026-12-24
- Ported the edits the daily task made on the live 25.1.0 artifact: shot-down drones fall and crash in 3D (`v3Wreck`), corpse material clones are freed, unused functions removed.

## 40.0.1 Preview — 2026-12-24
- Merged the owner's cumulative 26.0 -> 40.0.0 Preview kit onto 25.1.0 with a three-way merge (ancestor 25.0.0). The repo never had 26.0: its sources were restored from the kit's 26.0 `index.html` and verified against the manifest SHA-256.
- New from 26-40: weight and lean (`77-direction260`), foot placement on slopes (`78-footwork270`), film archive (`80-gallery380`, `assets/era38/`), baked motion blending (`81`/`82-motion390`), era props and mission films (`83-props400`), hit-direction reactions, HUD compass, boss camera shots, PBR textures for MerfShark, Koko and the mercenaries.
- All 25.1.0 work kept. Section files renumbered: temporal fx 84, sniper recon 85, controller 86.
- Weapon hold: 40.0's closer first-person/neutral hold is used; third person still ends on the right-shoulder line.
- Fixed: archive showed animated characters about 100x too large, and running clips left the frame.
- Fixed: the controller can navigate and close the new dialogs (Circle closes).
- Tests: `test_lighting170.js` loads the 26.0 era-lighting helper (26.0's own version was not in the kit); `qa_kit.py` refreshes its asset copy so a reused output folder cannot report false 404s.

## 25.1.0 — 2026-12-23
- PlayStation DualSense (PS5) / DualShock 4 (PS4) controller support and console mode (`src/sections/86-gamepad.js`, notes in `CONTROLLER_25.1.md`): connect/disconnect/reconnect detection (disconnect pauses), full play / Sniper Ops / menu mapping, analog triggers, dead zone, sensitivity, response curve, acceleration, smoothing, subtle aim assist, invert Y, rumble, Settings card. Touch and keyboard unchanged.

## 25.0.1 — sync with the owner's 25.0.0 (2026-12-22)

- **Merged the owner's 15.1–25.0 releases:**
  - light, sky and streets 17.0;
  - interiors 19.x;
  - weather 22.0;
  - combat 25.0;
  - new skin portrait images.
- **The 25.0 line started from 15.1.0, so Claude's work was re-applied on top.**
- **Temporal distortion and Sniper Ops recon moved to sections 77 and 78.**

## 15.1.1 — sync with the owner's 15.1.0 (2026-12-22)

- **Merged the owner's 11.0–15.1 releases:** crossroads, voice, lighting and environment, character and graphics passes 14.3–15.0, and city murals 15.1.
- **That line started from 11.0.0 again, so the 11.0.1 work was re-applied on top.** Claude's temporal distortion and Sniper Ops recon moved to sections `74-temporal-fx.js` and `75-sniper-recon.js`, because 72 and 73 are now the owner's.
- **The flash setting covers the new muzzle-flash burst**, so Reduce flashing also tones it down.

## 11.0.1 — sync with the owner's 11.0.0 (2026-12-21)

- **Merged the owner's 6.8–11.0 releases:** weapon presentation, audio director, engine and archive 7.0, landscape 7.1, presentation 7.7, visual lab 8.0, world 9.0, integration 10.0, guidance 10.1 and expedition 11.0.
- **That line started from 6.7.0, so all of Claude's work since then was re-applied on top:**
  - bullets leave the barrel, and the tracer glow ends at the gun;
  - strafe lean, vivid home buttons, and instance colours for destruction pieces;
  - the AAAAA preset, the Washington skyline and landmark merging;
  - AO cull, Reduce flashing and the third-person shoulder stance;
  - the SRI guard and the camo turret bustle on the tank boss;
  - temporal distortion (now `72-temporal-fx.js`);
  - Sniper Ops enemy snipers and CAMO SCAN (now `73-sniper-recon.js`).
- **Calls from older sections into the new helpers are guarded**, so the isolated unit tests still load each section on its own.

## 7.0.0 — Sniper Ops: enemy sniper teams and CAMO SCAN (2026-12-20)

- **Enemy sniper teams.** Every Sniper Ops city now hides Iron Fang counter-snipers on the rooftops facing the perch: 1 in Havana and Marseille, 2 in Istanbul, Cairo and Mumbai, 3 in Hong Kong and Buenos Aires, 4 in Berlin.
  - They wear ghillie camouflage and carry no rank tags.
  - Each one waits, then aims. A scope glint flashes on his rooftop for 2–3.5 s; he then fires for 24 damage, scaled by difficulty.
  - When a sniper outside the scope is aiming, a red arrow on the scope ring points to him.
  - New objective: "Find and eliminate the enemy snipers". Each kill pays a $12,000 bounty and also counts as a marked target.
- **CAMO SCAN (thermal).** Press C, or the SCAN button on touch screens.
  - The scope turns cold blue and every enemy glows as a heat signature. Enemies behind walls show as a dashed, fainter signature.
  - Snipers seen in thermal, or given away by their glint or muzzle flash, keep an "ENEMY SNIPER" tag.
  - The battery lasts about 6 s, recharges in about 12 s and can be switched on again from 30%.
- Rooftop hits use the target's real height for the scope ray and the wall check.

## 6.9.0 — temporal distortion (2026-12-20)

- **Time jumps get a screen-space signature.** One extra post pass, `src/sections/61-temporal-fx.js`, is enabled only while a jump charges and its wave spreads:
  - a ripple rings out from the hero;
  - colour splits along the ripple;
  - thin horizontal slices tear for a few frames at the swap;
  - the screen edges glow in the destination era's colour (the era's accent for the past, cyan for 2380 CE).
- It works for the Colosseum watch, the 6.1 regional relays and Koko's forced shifts.
- It is off with reduced motion, and toned down by Reduce flashing, by turning screen shake off and by the light-effects fallback.
- **Cost:** none outside a jump. During a jump it is one full-screen pass with three texture reads.

## 6.8.0 — graphics pass (2026-12-20)

- **Presets.** New experimental **AAAAA** preset, the sixth entry in the existing `GFX_P` quality system.
  - On computers it is Cinematic plus about 45% more grass and 60% more world detail.
  - On phones it is capped like Cinematic.
  - Auto never picks it.
  - The save validator accepts it, and the settings buttons wrap on narrow phones.
- **Washington (om1).**
  - Clean neoclassical capital style: marble facades with no boarded or broken windows, plus street trees.
  - New skyline: a fictionalised executive-mansion exterior with portico, pediment, balustrades, tall windows, lawn, fountain, iron railings and trees; the obelisk with a ring of flags; a domed capitol.
  - Public exteriors only. No interiors or security layout are modelled.
- **Performance.**
  - City landmarks are merged into one mesh per material (all sniper-ops cities and Washington). This kept om1 High at 941 draw calls with the new skyline, against 936 before it.
  - The AO depth pre-pass skips meshes wholly beyond its fade distance. The measured effect in the benchmark scenes was neutral, so no gain is claimed.
- **Accessibility.** New **Reduce flashing** setting: muzzle flash sprites at 60% size, muzzle and explosion lights at 40% brightness.
- **Tools.**
  - `tools/bench_gfx.py`: per mission and preset, draw calls, triangles, memory and frame time.
  - `tools/visual_regression.py`: fixed-camera before/after shots with pixel diff.
  - `tools/asset_manifest.py`.
- **Docs.** `GRAPHICS_AUDIT.md`, `GRAPHICS_PRESETS.md`, `DEVICE_COMPATIBILITY.md`, `PERFORMANCE_BENCHMARKS.csv`, `VISUAL_REGRESSION_REPORT.md`, `ASSET_MANIFEST.md`, `GRAPHICS_UPGRADE_REPORT.md`.

## 6.7.2 (2026-12-20)

- The player tracer glow no longer pokes out behind the gun.
- The streak stays joined to the barrel for about 50 ms.

## 6.7.1 (2026-12-19)

- Merged the 6.7.0 archive.
- Re-applied the first-person crash fix, vivid home buttons, strafe lean and bullets from the barrel.
- Fixed the 6.5 destruction instanced-colour render crash.
- Ported the live artifact edits.

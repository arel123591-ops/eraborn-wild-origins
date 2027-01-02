# ERABORN: Wild Origins — project guide for terminal / coding agents

This folder IS the game. Start here.

| Path | What it is |
|---|---|
| `index.html` | The whole game (single-file three.js r128 page). Since 4.0 it is **generated** from `src/`: edit `src/` and run `python3 tools/build_web.py`, then `python3 tools/build_web.py --check`. |
| `src/` | Game source: `src/sections/*.js` (ordered fragments sharing one closure, not modules), `src/styles/*.css`, `src/index.template.html`, `src/graphics/`. See `ARCHITECTURE_3.0.md`. |
| `assets/` | Models, textures, music, bundled fonts and three.js (`assets/vendor/three/`). Loaded by relative path. |
| `play.command` | Runs a local web server on 127.0.0.1:8765 and opens the game in the browser. |
| `ios_setup.command` | Mac: double-click to check Xcode/Node, build the game, create/update `ios/` and open it in Xcode (uses `tools/ios_prepare.sh`). |
| `qa_kit.py` | Automated QA: plays every mission with a bot + security scan. `python3 qa_kit.py --html index.html --assets assets --out qa_out` (needs `pip install playwright` + `playwright install chromium`). |
| `privacy.html` | Privacy policy page (fill in `[DEVELOPER NAME]` and `[SUPPORT EMAIL]`). |
| `store/` | App Store / Google Play images: icon, splash, feature graphic, screenshots. |
| `tools/` | Build, test and history scripts. `tools/build_web.py` assembles `index.html` from `src/`; `tools/package_web_39.py` builds `dist/` for the app and Pages; `npm test` runs `tools/test_native_40.py` (build check, physics/audio/save regressions, payload integrity). |
| `package.json`, `capacitor.config.json` | Capacitor wrapper for iOS/Android (app id `com.eraborn.wildorigins`). |
| `.github/workflows/` | GitHub Actions: Android build (`android.yml`), iOS build + TestFlight upload (`ios.yml`), Pages, QA. |
| `dev/` | Daily log, music licence record, helper tools. |

Rules: hero is **MerfShark**; game name is **ERABORN: Wild Origins**; stay on three.js r128; never add API keys or secrets;
never add a new external origin; keep the QA hook gated (`if(window.__QA)window.__NS=...`). The save key
`nerfshark-deepstrike-v1` is intentionally unchanged (renaming it would wipe players' progress). In the app (Capacitor), the save is
mirrored to native Preferences and restored if iOS purges localStorage; the Android back button pauses / resumes / goes back
(module `v64 app shell` in index.html, plugins `@capacitor/preferences` and `@capacitor/app`; v67 adds `@capacitor/haptics` and `@capacitor-community/in-app-review`, called through the native bridge).
Hero skins (`HSKINS`): `m_hero` (classic, default), `m_hero2` (Bronze Warlord, unlocks when every Africa mission is cleared) and `m_hero3` (Midnight Tactical, unlocks when every Asia mission is cleared).
Operation Midnight Rescue (`cont:'om'`, missions om1, om2, om3, om5; code under `v74`/`v75` in index.html) adds escort, scanner, checkpoint and time-shift systems; `__V75.bot(g)` (QA only) gives the QA bot its next target there.
Time Fracture System (v80, `dev/TIME_FRACTURE.md`): the time watch (key T / clock button) switches a mission between eras of the same place; first site is the Colosseum (`eu2`: Koko's temporal boss stage + the Arch of Titus gate puzzle). Era solids are swapped in `L.decks`; add sites in `TF_SITES`.

Sniper Ops (v81): 8 urban rank-sniping cities (`SM`, `RANKS`, `snSetup`/`snRankKill`/`v3SnipeCam` in index.html): over-the-shoulder intro pushing into the scope, bounty cash per rank, chain bonus for lowest-rank-first, 3D occlusion (`snBlocked`).
Story vs World Map (v81): story missions are `STORY_M` (ids c1..c8, first `SN` entries of M); the original m1..m9 keep their ids and are World Map North America (`NA_CLASSIC`, cont:'na').
Saves (v81): `persist()` stamps `S.ts`; inside Claude the save is mirrored to the viewer's private artifact db doc `data/users/<id>/save` (`csInit`/`csPush`, needs the db + user capabilities); absent elsewhere.

City looks (v82): `URB_ST.sn*` styles carry `pal`/`win`/`roof`/`trees`/`neon`/`lm`; `cityLandmark` (Capitolio, Notre-Dame de la Garde, mosque, Cairo minarets + pyramids, Mumbai clock tower + gateway, Hong Kong towers, Obelisco + Bombonera, Fernsehturm + Brandenburg Gate), `citySprawl`, `cityTrees`.
Radar + tactical screen (v82): `drawRadar` draws a real minimap (`radarMap`) with icons (`rIcon`); `#radarBtn` / M / Tab opens `#tac` (`openTac`/`renderTac`: map, objectives, weapon mods via `workshopHTML`/`wmClick`, hero skins with live swap `heroSkinLive`). Objectives (#objs) are hidden on screen outside Sniper Ops (`body.tacOn`).

Graphics manager (v84, `dev/GRAPHICS.md`): presets `GFX_P` (Low..Cinematic) over the existing knobs, `gfxRecommend`/`gfxLevel`/`gfxApply`, read by `v3Quality()`; frame-rate limit `S.set.fcap`, battery saver `S.set.batt`, performance monitor `S.set.pmon` (extends the FPS counter). Do not add a second quality system: extend this one.

ERABORN 4.0 (native beta, merged 2026-12-17): Graphics 2.0-2.5, engine staging 3.1 (r129 only with `?engine=r129`, files not shipped; r128 stays the default and promoting needs approval), models 3.2 (detail normal maps), animation 3.3, AI 3.4, time 3.5, physics 3.6, UI 3.7, audio 3.8, release 3.9, native 4.0. Notes are in the root `*_x.y.md` files.
If the live artifact is edited directly, port the change into `src/` too, or the next build will drop it (`build_web.py --check` fails when index.html and src/ disagree).

ERABORN 5.x (merged 2026-12-17 as 5.7.3): native lifecycle 4.1, performance 4.2, diagnostics 4.3 (F8), asset queue 4.4, save resilience 4.5, balance 4.6, beta dialog 4.7, combat 5.1, world 5.2/5.2.1, time travel 5.3/5.3.1 (regional timelines, Y key), character 5.4, retention 5.5 (Chronicle tab), integration 5.6, audit 5.7 (`AUDIT_5.7.csv`), muzzle 5.7.2. Notes in root `RELEASE_*.md`.
ERABORN 6.x (merged 2026-12-19 as 6.7.1): stability/save recovery 5.8, combat polish 5.9 (`b.td` = travelled distance), living world 6.0, time travel revolution 6.1 (7 regional relays), cinematic director 6.2, enemy/boss intelligence 6.3, visual realism 6.4, physics and destruction 6.5, field operations 6.6, character motion 6.7. Notes in root `RELEASE_*.md` / `QA_*.md`.
ERABORN 6.8 (2026-12-20, graphics pass): sixth preset `AAAAA` in `GFX_P` (manual only; desktop grass `gd`/world detail `wd` multipliers; phones capped like Cinematic), Washington skyline `cityLandmark` 'washington' + clean `URB_ST.capital`, `lmMergeStatic` merges landmark meshes per material, AO pre-pass distance cull, `S.set.flashLo` (Reduce flashing, `flashK()`), third-person weapon carried on the right-shoulder line (`S0.tpK`). Dev tools: `tools/bench_gfx.py`, `tools/visual_regression.py`, `tools/asset_manifest.py`. Reports: `GRAPHICS_*.md`, `PERFORMANCE_BENCHMARKS.csv`, `CHANGELOG.md`.
ERABORN 6.9 (now `src/sections/84-temporal-fx.js`):  adds the temporal distortion post pass `V3.tfx` (`tfxMakePass` in `v3SetupPost`, driven by `tfxUpdate(G,t)` from the frame loop; amount from `g.tf` charge/wave).
ERABORN 7.0 (now `src/sections/85-sniper-recon.js`): Sniper Ops enemy sniper teams (`SNP_N` per city, `snpSetup` on rooftops with `e.snp`/`e.zH`, `snpTick` glint then shot, `snpKill`, objective `snpr`) and CAMO SCAN thermal (`thermToggle` key C / `#sScan`, `thermTick` battery `g.snpT`, `snThermal` overlay in `v3ScopeOverlay`, CSS filter on `#v3` cleared by `thermClear`). `snRayHit`/`snBlocked` take the target height `e.zH`.
ERABORN 11.0.1 (merged 2026-12-21): the owner's 6.8–11.0 line (weapon presentation 6.8 `61-weapon-presentation.js`, audio director 6.9 `62-audio-director.js`, engine 7.0, archive 7.0, landscape 7.1, presentation 7.7, visual lab 8.0, world 9.0, integration 10.0, guidance 10.1, expedition 11.0; notes in root `QA_*.md`/`RELEASE_*.md`) was built on 6.7.0, so Claude's 6.7.1–7.0 work was re-applied on top: tracer from the barrel + exact glow, strafe lean, vivid home buttons, destruction instance colours, AAAAA preset, Washington skyline, landmark merging, AO cull, Reduce flashing, third-person shoulder stance, SRI guard, tank turret bustle, temporal distortion (72) and Sniper Ops enemy snipers + CAMO SCAN (73). Cross-section calls from older sections into newer helpers use `typeof fn==='function'` guards because the unit tests load sections in isolation.
ERABORN 15.1.1 (merged 2026-12-22): the owner's 11.0→15.1 line (crossroads 14.0 `72-crossroads140.js`, voice 13.5 `73-voice135.js`, lighting/environment 14.2, graphics 14.3–15.0, city murals 15.1; notes `QA_14.*`/`QA_15.*`) was again built on 11.0.0, so the 11.0.1 delta was re-applied; Claude's temporal fx and sniper recon moved to sections 74 and 75. Owner builds keep starting from old zips: always diff the incoming src against the archive it was based on and re-apply the repo delta.
ERABORN 25.0.1 (merged 2026-12-22): the owner's 15.1→25.0 line (light/sky/streets 17.0, interiors 19.x `74-interiors190.js`, weather 22.0 `75-weather220.js`, combat 25.0 `76-combat250.js`; notes `QA_17.0`…`QA_25.0`) was built on 15.1.0, so the 15.1.1 delta was re-applied; Claude's temporal fx and sniper recon are now sections 77 and 78.
ERABORN 25.1.0 (2026-12-23): PlayStation controller support + console mode in `src/sections/86-gamepad.js` (Gamepad API only; hooks: `I.padA` in `aimAngle`, `padSettingsHTML()` in the hub Settings page, `body.padOn` CSS in style-3.css). Notes: `CONTROLLER_25.1.md`. When merging owner zips, re-apply these hooks too.
ERABORN 40.0.2 Preview (merged 2026-12-24; 40.0.2 also ports the daily task's live-artifact edits): the owner's 26.0-40.0 kit (sections 77-83, `assets/era38/` ~55 MB, `tools/test38*.js`, `tools/test400.js`; scope in `QA_40.md`) three-way merged onto 25.1.0; Claude's temporal fx, sniper recon and controller are now sections 84, 85, 86. The archive page `assets/era38/index.html` runs in a same-origin iframe (CSP `frame-src 'self'`). Next owner kit: the common ancestor is 40.0.0.
ERABORN 67.0.1 Preview (merged 2026-12-27): the owner's 40-67 kit (scope in `QA_67.md`) three-way merged onto 40.0.2, plus the daily task's live edits up to 2026-12-27. Next owner kit: the common ancestor is 67.0.0 (rebuild it as 40.0.0 + the kit's `update67`).
The whole game is ONE closure: it opens in the first section and closes at the end of `src/game.js` (`goTitle();requestAnimationFrame(frame);})();` after the last include). Add new sections before that line, never after it. `npm test` runs the unit suite; it loads sections in isolation with stubs, so also run `qa_kit.py` in a real browser (it caught the 6.5 shared-material crash and the first-person `T` crash that unit tests missed).
Version strings in `46-diagnostics.js` and `48-beta.js` must match `package.json` (checked by `test_audit_57.js`).

Run the game: `./play.command`  ·  Build for the app: `npm install && npm run build` (Capacitor 8: Node 22+, Java 21, Android target API 36, iOS needs Xcode 26)  ·  Android: see `.github/workflows/android.yml`.

ERABORN 67.1.0 Preview (2026-12-27): `87-instancing680.js` = ground detail per climate (`CL68_BIOME`, kits in `CL68_KIT`; hook `cl68Build` after `v3Grass` in `v3Build`, `cl68Frame` after `tfxUpdate`), `88-openworld680.js` = home-screen Open World preview (`assets/openworld/`, `OW680.open` parks the main loop and the gamepad). Re-apply these hooks when merging owner kits. Planned next, one at a time: PBR textures, planar reflection, emissive bloom, volumetric light, colour grading; extend `GFX_P`, do not add a second quality system.

ERABORN 68.0.0 Preview (2026-12-27): urban districts for c1..c8 and district-only graphics, see `URBAN_68.md` (table, hooks to re-apply when merging owner kits, limits). Protected levels are everything not marked 'urban' in `ENV700_ID`: never let a new effect run there; check with a pixel comparison against the previous build. ShaderPass clones its uniforms: change them through the pass.

ERABORN 69.0.0 Preview (2026-12-28): real-city architecture for the eight Sniper Ops cities, om1 and the four ghost towns, see `CITIES_69.md`. `fxCity690(g)` is the one gate for the urban effects (districts and real cities). Never change `fac` length, `fl`, `win` or `shop` in `URB_ST`: the layout random stream reads them.

ERABORN 70.0.0 Preview (2026-12-28): twelve graphics-effect switches in one settings panel, see `EFFECTS_70.md`. `fx70Frame` sets every strength from `budget70` (extends the graphics levels); a ShaderPass has no scene `cameraPosition`, pass the eye position yourself. 71.0.0: quality pass, last part of the same file.

ERABORN 72.0.0 Preview (2026-12-29): Recast (enemy routes), Jolt (debris), Effekseer (two city effects), meshoptimizer and FastNoise Lite (build steps), see `LIBRARIES_72.md` (hooks to re-apply when merging owner kits). Libraries load lazily through `lib72` and must keep a fallback; allow `'wasm-unsafe-eval'` only, never `'unsafe-eval'`.

ERABORN 73.0.0 Preview (2026-12-29): land to the horizon, outskirts, Rayleigh sky, cloud-gap rays, interior mapping, shock diamonds, see `HORIZON_73.md` (hooks, rules). Land only through `terr73(g)` (districts), everything else through `fxCity690(g)`.

ERABORN 74.0.0 Preview (2026-12-30): cities, towns and villages round the districts (`97-settlements740.js`), hills off at the owner's request (keep the horizon photos in view), see `SETTLEMENTS_74.md`.

ERABORN 151.0.1 Preview (merged 2026-12-30): the owner's cumulative 40-151 kit three-way merged onto 73.0.0, see `MERGE_151.md` (ancestor, joint hooks, limits). `m.city98` marks the owner's eight North America cities (m1-m4, m6-m9); `st.d7` marks Claude's districts (c1-c8). They are separate systems: `fxCity690(g)` stays false on `city98` levels, and the owner's `capture88` mirror / `urban89` bloom stay off where `fxCity690(g)` is true. Next owner kit: the common ancestor is 151.0.0 (this kit's `update151` files over 40.0.0).

ERABORN 151.0.2 Preview (2026-12-30): 74.0.0 merged onto 151.0.1. Both lines stay separate: settlements (section 97) and horizon run only where `terr73(g)`/`fxCity690(g)` is true, never on `m.city98` levels.

ERABORN 151.1.0 Preview (2026-12-30): m1 opens with the escape from Koko's lab (`98-labescape151.js`: tank, fists, kicks, taken weapons, then the unchanged city), see `LABESCAPE_151.md` (hooks to re-apply). Launch m1 through `launchMission151`; `startMission(m1)` is the city alone.

ERABORN 151.1.1 Preview (2026-12-30): 151.0.2 (settlements, section 97) and 151.1.0 (lab escape, now section 98) merged; `main` is where other sessions push, so fetch it and compare the live page before every update.

ERABORN 152.0.0 Preview (2026-12-30): cars (`99-cars1520.js`) and path-traced light (`100-pathlight1520.js`), see `CARS_152.md` (hooks to re-apply when merging owner kits, limits). Traffic meshes must never get `userData.depth7`. Everything that reads the street mirror must be switched off while the mirror is drawn (`mir152`). The next free section number is 101.

ERABORN 153.0.0 Preview (2026-12-31): `101-motion1530.js` = planted steps, physical falls, street people, ground-sheet and depth fix, see `MOTION_153.md` (hooks to re-apply when merging owner kits, limits). Visual only: never read hits, aim, AI or timing back from it.

ERABORN 154.0.0 Preview (2026-12-31): `102-surface1540.js` = road displacement, per-channel skin, hair strands, live bounce light, see `SURFACE_154.md` (hooks to re-apply when merging owner kits, limits, Koko's fur and picture order). In `ao71` the buffer now holds light in rgb and occlusion in alpha.

ERABORN 155.0.0 Preview (2026-12-31): `103-cityride1550.js` = city traffic, crash rig, particles, puddle map, building parts, golden hour, crash slow motion; Open World `ride.js` = the same plus the buggy suspension rig. See `INGREDIENTS_155.md` (hooks to re-apply when merging owner kits, rules, limits). The cars were scenery until 156.0.

ERABORN 160.0.0 Preview (2026-12-31): `104-solidcars1560.js` = city cars stop bullets and people, `105-streetsound1590.js` = traffic voices, `106-lean1580.js` = heavy props drawn only in view with light shadow stand-ins; Open World `ride.js` people, `sound.js`, `race.js` (best time comes back by message into `S.stats.race160`). See `STREETLIFE_160.md` (hooks to re-apply when merging owner kits, rules, limits). Solid cars exist only behind `solid156(g)`; routes and the Sniper Ops shots never read them. The next free section number is 107.

ERABORN 170.0.0 Preview (2026-12-31): `107-drive1700.js` (car cover, far shadows, dodging, driving a city car), Open World `life.js` (courier, night, weather, boost) and three races with a ghost in `race.js`. Hooks, rules and limits: `DRIVE_170.md`.

ERABORN 180.0.0 Preview (2027-01-01): `108-pursuit1800.js` (drive-by shooting, camera glide, pursuit car), Open World `more.js` (stunts, day cycle, storm, pause) and street vehicles in `ride.js` (`take`/`undress`). Hooks, rules and limits: `PURSUIT_180.md`.

ERABORN 181.0.0 Preview (2027-01-01): `109-blend1810.js`. The eight `na98_*` cities pass the `fxCity690` gate through `na181`; new street textures from `tools/textures/make_street181.py`; neutral leather for the hero; `box181`/`gem181`. Shader names `X`, `Y`, `r0`, `r1` are macros in three r128: never use them. Hooks, rules, limits: `BLEND_181.md`.

ERABORN 182.0.0 Preview (2027-01-01): `110-speed1820.js`: `speed182` hides groups only between the start of the passes and `free182` (never change game state there); `show182` adds the impostors to the last pass. Models in `assets/m_*.json` are 16-bit packed (`extras.q182`): new or edited models need `python3 tools/quantize182.py`, tests that parse them need `tools/unpack182.js`. Hooks, rules, proof method: `SPEED_182.md`. Next free section number: 111.

ERABORN 190.0.0 Preview (2027-01-01): `111-street1900.js` (photo mode, kicks, colour help, captions, umbrellas, traffic lights, hydrants) and `assets/openworld/garage.js`, `atlas.js` (coins, garage, map, time capsules). Coins may fall, the capsule mask only grows. Hooks, rules, limits: `STREET_190.md`. Next free section number: 112.

ERABORN 200.0.0 Preview (2027-01-01): `112-tools2000.js` (torch, scout drone, whistle, mission cards), `113-operation2000.js` (five-boss operation in the Arena tab) and `assets/openworld/wing.js` (pyramid, roofs, glider, camels, birds, sky rings). Hooks, rules, limits: `FLIGHT_200.md`. Next free section number: 114.

ERABORN 210.0.0 Preview (2027-01-01): `114-field2100.js` (smoke, supply drop, trip mines, mission grades, weapon mastery) and `assets/openworld/town.js` (balloon, treasure, taxi, fireworks, Grand Tour). Hooks, rules, limits: `FIELD_210.md`. Next free section number: 115.

ERABORN 220.0.0 Preview (2027-01-01): `115-arsenal2200.js` (decoy, barrels, streak rewards, Weapon Ladder, contracts) and `assets/openworld/wild.js` (dust devils, oasis, camera, camel race, Explorer ranks). Hooks, rules, limits: `ARSENAL_220.md`. Next free section number: 116.

ERABORN 221.0.0 Preview (2027-01-01): owner home screen kit (151 to 152) merged onto 220.0.0: `deck152.css`, `#deck152`, `#extras152`, Skins and Store tabs. Hooks: `HOME_221.md`. Also run `python3 tools/test_layout152.py`.

ERABORN 222.0.0 Preview (2027-01-01): the story is the North America missions (m1 to m9, from the lab escape on), c1 to c8 are the Training Camp; this replaces the v81 split above. Use `storyPos(i)`, never `i<SN`, to ask whether a mission belongs to the story. See `STORY_222.md`; run `python3 tools/test_story222.py`.

ERABORN 230.0.0 Preview (2027-01-02): Training Camp exercises (`116-camp2300.js`), drill stars, story board, and the Open World module `assets/openworld/trail.js`. See `CAMP_230.md` (hooks, saved keys); run `python3 tools/test_camp230.py`.

ERABORN 240.0.0 Preview (2027-01-02): shield bearers, medics, wanted captains and Hold the Line (`117-frontline2400.js`), and the Open World module `assets/openworld/ages.js`. See `FRONT_240.md` (hooks, saved keys); run `python3 tools/test_front240.py`. People: `118-figures2400.js` (detailed soldiers, camouflage shader, weapon grips, living poses).

ERABORN 250.0.0 Preview (2027-01-02): surrender, grenadiers, a rescued fighter, Three Flags, the slide and the Legend page (`119-alliance2500.js`), and the Open World module `assets/openworld/trade.js` (traders, museum, falling stars, hero). See `ALLIANCE_250.md` (hooks, saved keys); run `python3 tools/test_alliance250.py`.

ERABORN 240.1.0 Preview (2027-01-02): `120-skyline2410.js` = far skyline of the `city98` levels, hook in section 33 (`skyline241` before the Pripyat ring).

ERABORN 260.0.0 Preview (2027-01-02): partner orders, engineers, Second Wind, Time Core, order of the day and the hero card (`121-frontier2600.js`), and the Open World module `assets/openworld/home.js` (house, sand yacht, star figures, tracks). See `FRONTIER_260.md` (hooks, saved keys); run `python3 tools/test_frontier260.py`.

ERABORN 270.0.0 Preview (2027-01-02): perfect dodge, radio operators, payback, Arsenal Run, veteran gold stars and challenge codes (`122-rivals2700.js`), and the Open World module `assets/openworld/fair.js` (archery, desert fox, caravan, drums). See `RIVALS_270.md` (hooks, saved keys); run `python3 tools/test_rivals270.py`. Next free section number: 123. A challenge code holds the place of a mission in `M`: add missions at the end.

ERABORN 280.0.0 Preview (2027-01-02): `123-road2800.js` and `assets/openworld/games.js`, see `ROAD_280.md` (table, saved keys, hooks to re-apply). Next free section number: 124.

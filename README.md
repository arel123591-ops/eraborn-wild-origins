# ERABORN: Wild Origins — 6.7.0

Mobile-oriented original first-/third-person and top-down action game. The web engine is Three.js r128, bundled in `assets/` with the existing models, sounds and visual assets. This repository is the Capacitor-ready web source, not an Expo project or a signed installable app.

## Play the web version

Extract the complete ZIP before running. On a Mac, open `play.command` (or run `bash play.command` in Terminal). On other systems, use Python 3:

```sh
python3 -m http.server 8080
```

Open http://localhost:8080/index.html. To edit the project, modify `src/` and regenerate the packaged HTML:

```sh
python3 tools/build_web.py
```

The web game is designed to use bundled assets without external requests when served locally; a live offline device test is still required.

## Tests and web packaging

Node.js 22+ and Python 3 with Pillow are required for the regression suite.

```sh
python3 -m pip install Pillow
npm test
npm run build
python3 -m http.server -d dist 8080
```

`npm test` runs static integrity, build reproducibility and JavaScript unit/regression tests; it does not require npm dependencies. The browser smoke suite is separate and needs a real Chromium installation:

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
npm run test:browser
```

Set the environment variable `CHROMIUM` to use a system Chromium executable instead. The native-beta CI workflow is configured to run the browser smoke suite before its native build jobs, but the workflow itself was not executed during this release.

## Native development (not Expo Go)

```sh
npm install
npm run native:init -- android
npm run android
```

On macOS with Xcode, run `npm run native:init -- ios` and `npm run ios`. Use `npm run native:sync -- android` or `npm run native:sync -- ios` after web edits. The native project folders, lockfile and signing certificates are not included. Review the resulting native permissions, current store requirements and asset licenses before distribution.

`npm run beta:preflight` checks release blockers. It intentionally fails until the required local artifacts and developer/support details are available. See [RELEASE_5.9.md](RELEASE_5.9.md), [QA_5.9.md](QA_5.9.md) and [ROADMAP_6.0_PLUS.md](ROADMAP_6.0_PLUS.md).

## Architecture

See [ARCHITECTURE_3.0.md](ARCHITECTURE_3.0.md) for source assembly and the prior release documents for historical changes.

## 6.0 Living Historical World

Weather changes gradually in ordinary campaign missions and restarts with the mission; time-fracture maps maintain separate active-era weather time. Find mint diamond survey markers in historical missions, stop moving and firing for 1.5 seconds, and review records through the tactical map **Journal** tab or the hub **Intel** tab. Surveys are optional and do not change the existing unlocks, mission goals, rare collectibles or economy. Historical contextual text is reused from the existing campaign; field surveys are fictional game observations. Existing Serengeti herd models now react to nearby players.

## 6.1 Time Travel Revolution
In the Nazca, Sphinx, Great Wall, Grand Canyon, Stonehenge, Rapa Nui and South Pole missions, follow a violet resonance marker and stop moving and shooting for 1.2 seconds. Align the ancient signal, shift using the watch (T or tap), recover the future signal, and return to the past to seal the relay. The first step physically removes a future gate; the relay is optional, fictional, and independent of mission objectives and economy. Open the tactical map (M or tap radar) for Timeline status and era records, or the hub Intel tab for saved completions. The original Rome time gate and Koko time mechanics are retained. The watch now checks real collision radius and shared-world geometry before correcting landing positions. A denied jump refunds energy; no new paid advantage or resource reward.

## 6.2 Cinematic Experience

In Settings, enable **Cinematic presentation** (on by default) for mission location cards, objective/extraction milestones, boss encounter and victory cards, and successful time-watch/relay moments. The cards do not block controls or pause the simulation. Existing boss and kill-camera behavior remains separate. Low-quality, battery, post-effects-off and reduced-motion modes suppress the added edge treatment. The story camera uses the existing artwork; the new deployment sound is synthesized locally, and the existing score ducks slightly beneath cinematic moments. No new asset downloads are required.

Run `npm test` and `npm run build` for the regression suite and web payload. See QA_6.2.md for verification and limits.

## 6.3 Advanced Enemy & Boss Intelligence

Standard mission enemies now have clearer arcade awareness, a short reaction window and bounded last-observation memory. Walls and active timeline geometry invalidate or interrupt awareness; support enemies obey a per-difficulty population cap. Existing boss attack animations have varied non-repeating cycles, clearer tells, recovery windows and safe reappearance checks. Koko's ordinary attacks respect the timeline warning and Thunderhead's shield-node puzzle remains intact.

Press F8 for the existing diagnostics panel, which now includes the mission-local AI sight-check budget, peak and deferrals. No telemetry or new assets are required. See QA_6.3.md for test coverage and device limitations.

## 6.4 Next-Gen Graphics & Visual Realism
Enable **Enhanced visual realism** in Settings (default on). Existing 3D materials now react to regional weather: damp outdoor terrain/stone/asphalt has bounded roughness and diffuse darkening, interior materials remain dry, and character material refinement preserves authored PBR maps, skinning and textures. Distant water ripples and caustics attenuate to reduce shimmer; Fresnel opacity and roughness transition with the existing environment reflection. Photographic triplanar mapping correctly transforms normals for non-uniformly scaled instances. The existing final post pass applies a gentle, region-aware grade and exposure; high-resolution shadow maps reduce normal offset slightly. The 2D fallback retains its fog opacity with biome-aware colour. Low graphics, battery saver, low device capability or low dynamic resolution suppress the optional enhancement. There are no new mesh assets, reflection render targets or texture lookups. Existing graphics and quality controls remain intact.

Run `npm test`, `npm run build`, and optionally `python3 tools/test_shader_64.py` on Linux with Mesa EGL/GLES installed. See QA_6.4.md for measured scope and remaining hardware tests.

## 6.5 Advanced Physics & Environmental Destruction
On eligible ordinary outdoor campaign missions, wooden and masonry cover can be damaged by both projectile impacts and explosions. Intact cover participates in existing 2D and 3D movement, height-aware fire, navigation, visibility and tactical-map geometry. A destroyed prop removes the actual blocker, updates AI's visibility cache, and scatters finite, bouncing, friction-damped debris; it never awards progress, scrap or kill credit. Some maps have fewer than four props if safe placement is unavailable. Temporal puzzles, bosses, scripted interiors/urban operations, water routes, stealth and other protected scenarios do not receive the new cover, preserving their original geometry. The debris are non-damaging visual physics, not additional solid gameplay objects. Ordinary affected actors can be pushed slightly by real blast damage, without modifying health, weapon stats, or invulnerability. All 3D play also has a ceiling-crossing guard and finer bounded movement steps. F8 reports current intact/broken cover and active/peak fragments. See QA_6.5.md.

## 6.6 Advanced Mission & Story Experience
During eligible outdoor campaign missions, a fictional field dispatch can appear after 7–11 seconds of active play (plus a bounded route search). Open the tactical map and choose **Operations**. Choose one optional branch per run: escort a noncombat courier to refuge (up to 10 HP restored) or recover two field records and transmit them (briefly disrupt up to two nearby ordinary enemies). Weather at the time of dispatch can extend transmission time. The markers, HUD, radio, tactical panel and debrief reflect progress. In temporal missions, travel resumes in the origin era; the operation pauses in the other era and any unfinished evidence hold resets. Completing the main mission archives the chosen outcome under Base → Intel; later dispatch dialogue can reference earlier same-campaign/continent outcomes. Replay to discover both outcomes. No new currency, XP payout, mandatory objectives or enemy kills are credited. Some maps are deliberately excluded and a dispatch is skipped if no safe route exists. See QA_6.6.md for verified results and remaining limitations.

## 6.7 Advanced Character Animation & Movement
Movement now uses exponential acceleration/braking with a continuous thumbstick dead zone. Existing max speeds, dash/crouch/jump/ability parameters and collision systems are retained; special footvolley and no-fire zones keep their previous acceleration rules. The player uses actual accepted ground displacement for a shared gait phase across the 2D view, 3D character and camera/viewmodel. Standing against a blocker does not create fake walking steps; era changes, portals and large repositioning clear stale motion. Airborne, landing, crouch, dash and climb leg poses blend through the existing rig/retarget path, while guns and existing arm IK remain intact. Ordinary quadrupeds blend walk, trot and gallop instead of switching abruptly; special animal motions remain. Courier steps follow distance too. Soft, biome/structure-inspired synthesized footsteps use the existing sound settings and rate-limited audio bus. F8 diagnostics report movement state, measured speed and step count. No new model/texture/voice assets or saved data. See QA_6.7.md for test scopes and manual device limitations.

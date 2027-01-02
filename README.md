# ERABORN: Wild Origins — 250.0.0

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

## 6.8 Advanced Weapon Handling & Combat Realism
Simulation-timed fictional weapon presentation profiles, a three-phase reload pose synchronized with existing ammo timers, visual equip transitions, bounded shot feedback, and hit/blocked/defeat status. Photo and procedural 3D views retain the existing muzzle anchor calculation. One cosmetic emission per fresh shot in the photo view; no backlog, no extra assets or gameplay balancing. Reduced-motion/shake preference quiets camera kick and optional emissions. F8 reports the current weapon state. See QA_6.8.md.

## 6.9 Advanced Audio & Immersive Sound Design
A bounded Web Audio director preserves the existing soundtrack, introduces readiness-aware explore/combat/boss crossfades, independently controlled sound and music paths, camera-relative stereo positioning with distance and approximate obstruction filtering, a short shared reflection, low-power voice caps, and a two-layer generated stereo ambience for weather/interior/era/flight. Actual reload, equip, impact and time-watch events use the shared FX path. Backgrounding immediately silences and suspends audio; returning requires a user gesture. Local diagnostics expose stream and voice counts. See QA_6.9.md for test scope and device limitations.

## 7.0 Engine and visual upgrade
See QA_7.0.md for test limits and validation. Automatic resolution now considers late frames. History pickups use black leather dossiers in both camera systems. The existing save IDs and rarity colors are unchanged.

## 7.1 Environmental graphics
Open Rome (eu2) in 3D with high quality on, battery saving off and the visual enhancement enabled. Restart the level after changing detail settings. See QA_7.1.md for scope and test limits.

## 7.7.0 Presentation and performance
See QA_7.7.md and qa_77_results.txt. Use high detail and the photographic models in third-person mode to see character shading and motion. Run npm test, then python3 tools/test_shader_64.py on Linux with Mesa EGL.

## 8.0.0 — Graphics lab and quick profiles
This build includes the 7.7 presentation systems. Choose Balanced or Detail in Settings and start a 3D mission in first or third person. Pause outside cutscenes and select Compare graphics. Select A and B in turn and wait for each counter to finish. Back returns to the pause menu. The samples include frame pacing and the current frame-rate cap. Use the normal live FPS display for combat.

## 9.0.0 — World and combat integration

Use the full archive for a fresh install or overlay Update_Only on the 8.0.0 project. Start Red Canyon on Detail to see the travellers. Battery mode removes them. The opt-in feedback preview includes profile and frame pressure. See QA_9.0.md and qa_90_results.txt for coverage and beta blockers.

Run python3 tools/build_web.py after editing src, then npm test and npm run build. The optional python3 tools/test_shader_64.py needs Mesa EGL/GLES.

## 10.0.0 — Echo trail

For a fresh copy extract the Full archive. Update_Only requires the 9.0.0 distribution. Run python3 -m http.server 8080 from the project root. Try Red Canyon, finish the relay, shift forward and stand still at the violet receiver. Cross the opened gate and align the other marker. Return to the past at that marker before the countdown expires. The chronicle records the optional challenge. See QA_10.0.md for limitations.

After source changes run python3 tools/build_web.py before npm test and npm run build.

## 10.1.0 — Time watch guidance and combat HUD

Use the full package or apply the patch to 10.0.0. On Red Canyon the arrow beside the watch points directly to the active pad relative to your view in 3D or relative to the map in 2D. Obstacles still apply. Stand still and release fire inside the circle. The final ten seconds of the echo challenge are highlighted. In 3D, the central ring shows reload progress. A diamond means blocked and a check mark means defeated.

## 11.0.0 — Expedition

Use Full for a fresh copy or overlay Update_Only on 10.1.0. Run python3 -m http.server 8080 in the root directory and open http://localhost:8080. Try Detail in Rome, and dash straight through a nearby exposed trooper to trigger a single short stagger. Crouching beside breakable cover shows its condition. See QA_11.0.md for test scope and limitations.

## 14.1.0
See QA_14.1.md for the 11.0 upgrade path, Courier Trail instructions and release limitations. Run npm test and npm run build from this directory.

## 14.2.0
See QA_14.2.md for lighting changes, checks and installation.

## 15.0.0
See QA_15.0.md for the cumulative graphics update from 14.2, installation and validation limits.

## 15.1.0
See QA_15.1.md for street art locations, installation and validation.

## 15.2.0
See QA_15.2.md for field equipment, B/N controls, skin unlocks, installation and validation.

## 15.3.0
See QA_15.3.md for installation and verification. Cycle nearby gear with Next or Z, equip with B or fit parts only with N.

## 15.4.0
See QA_15.4.md for weapon finishes, reload animation and test coverage.

## 15.5.0
See QA_15.5.md for facial animation, character shading and support hand tracking.

## 15.6.0
See QA_15.6.md for city materials, wet pavement, vegetation and verification.

## 17.0.0
See QA_17.0.md for the cumulative 15.6 update. In supported 3D missions, pause and open Compare graphics to preview Day, Dusk and Night.

## 19.0.0
See QA_19.0.md for the cumulative update from 17.0.0. Look for gold briefcases on the tactical map. Stop nearby to collect or reconstruct their contents.

## 20.0.0
Character lighting, recoil and speaker-specific facial animation. Read QA_20.0.md for setup and test coverage.

## 21.0.0
This release updates the 3D city renderer from 20.0.0. See QA_21.0.md and qa_210_results.txt for coverage. To recreate the static Pripyat view on Linux with Mesa, Node, NumPy and Pillow, run `python3 tools/test_shader_64.py --city` from this directory.

## 22.0.0
Weather and lighting update for 21.0.0. Open Graphics and toggle Distant lightning to disable storm flashes independently. QA_22.0.md describes the changes. Run `python3 tools/test_shader_64.py --storm-clip` with the Mesa test dependencies and FFmpeg to reproduce the four-second preview.

## 25.0.0 • Combat presentation

This cumulative release covers 23.0 through 25.0. The update archive overlays the unmodified 22.0.0 tree. Use the full archive for a fresh checkout. The changes are in the existing Three.js game. See QA_25.0.md for the test scope and known limitations.

- 23.0 aligns weapon support and ejection, animates shotgun grip travel and stabilizes casing physics.
- 24.0 derives material effects and pose feedback from projectile and blast resolution.
- 25.0 shares one dynamic mesh for contact effects, adds localized blast lighting to street surfaces and reduces batch size on touch devices.

The new simulation tests run inside npm test. For a controlled 4-second preview, run `python3 tools/test_shader_64.py --combat-clip` with Linux EGL, GLES, NumPy, Pillow and FFmpeg. This renders a fixed street camera with timed test events.

## 26.0.0 • Character motion and time transitions

This release overlays unmodified 25.0.0. The full archive works on its own. The update archive requires the files from 25.0.0. The existing web launcher, Three.js r128, Capacitor setup, progression and campaign remain in place.

Use the third-person camera to see the new body motion. Approach the time gate in the Colosseum mission and activate the watch while moving. The gate still respects the existing safe-destination and refund rules. The new stones, sentries and foliage are visual details and grant no rewards. The other seven temporal sites use the regional variant.

For QA, run npm test, then npm run build. The optional Mesa review runs with `python3 tools/render260.py --clip`. It uses a controlled camera, lighting and movement sequence with the shipped rig and gate. To compare local CPU pose time, run `python3 tools/rig_compare260.py /path/to/ERABORN_25.0.0_Full.zip`. This does not measure game FPS.

A reverse patch restores the code and generated web entry point on a clean copy of the 26.0 project. Check with `git apply --check RESTORE_25.patch` before applying `git apply RESTORE_25.patch`. The release-specific video, report, manifest and test log remain as independent records.

## 27.0.0 • Ground contact and weapon handling

The third-person scanned player reuses the existing two-link solver and deckFloor collision data for each foot. Ordinary sampling is capped at 40 Hz or 20 Hz under load. Fire, peek and aim take priority over the new eased sprint and cover poses.

From the project root run npm test and npm run build. For the staged Colosseum steps capture use python3 tools/render260.py --steps --clip with the existing EGL test environment. See QA_27.0.md for scope.

For rollback keep a copy of the original 26 archive. On a clean 27 tree use git apply --check RESTORE_26.patch followed by git apply RESTORE_26.patch to revert source and index. The additional release documentation, captures and logs can stay in place.

## 30.0.0 • Combat, temporal effects and character detail

Apply the cumulative update to a clean copy of 27.0.0 or extract the full archive in a new folder. Use npm test and npm run build from this directory. The staged review can be reproduced with python3 tools/render260.py --review --clip on the configured EGL test host.

Checkpoints 28 and 29 are development snapshots. The diagnostic panel version was synchronized in 30. From the clean 30 source tree run git apply --check RESTORE_27.patch then git apply RESTORE_27.patch to revert source and generated index to 27. For intermediate snapshots apply FROM_27_TO_28.patch and then FROM_28_TO_29.patch on the restored tree. New logs and review media can remain. Use the unmodified original 27 archive for a byte-identical clean installation.

## 32.0.0 • Character close-ups

Apply the cumulative patch to a clean copy of 30.0.0 or extract the full project separately. See QA_32.0.md for test conditions. The three portrait renders share a camera, pose and lighting setup. On a clean tree use git apply --check RESTORE_30.patch followed by git apply RESTORE_30.patch for the previous source. Apply FROM_30_TO_31.patch to restored sources to inspect the intermediate checkpoint. Additional documentation and renders can remain.

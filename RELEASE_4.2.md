# ERABORN 4.2 — Performance and native readiness
Base: 4.1 Native Integration. No assets removed from the source archive.

## Changes
- Main frame loop stops on hidden documents and schedules one restart with fresh timing on visibility restoration. Existing pause/save logic remains intact.
- Intro video preload disabled; 4K selection avoids battery mode and reported <=4 GB memory. Release media source after one-shot intro completes to permit decoder reclamation. Actual memory savings are not measured.
- Native engine loading uses bundled r128 assets without CDN fallback; offline browser mode also avoids CDN fallback. Existing online browser fallback remains. This is not a full offline browser cache or proof that all gameplay works offline.
- Web staging removes stale dist files before copying, rejects a symlink at dist. Do not store personal files in generated dist.
- npm test runs existing regression suite plus new frame lifecycle, local SHA384 integrity and clean staging checks. npm run test:browser invokes existing browser smoke test.

## Executed QA
PASS: reproducible build, inline JS syntax, 14 save assertions, 3 physics tests, 5 audio assertions, lifecycle mock tests, 5 native artwork files, web payload hashes, 11 engine SRI hashes, hidden frame / single resume / clock reset, deferred preload static check, stale staging removal.
BLOCKED: Chromium smoke test (ERR_BLOCKED_BY_ADMINISTRATOR on localhost). No real gameplay, battery, memory, FPS or native build measurement. No dependency installation or signing performed. Existing native CI not executed.

## Native build and device validation
Node 22+, Python 3 with Pillow, Android SDK and JDK compatible with Capacitor 8; macOS/Xcode for iOS. Run npm install, npm test, npm run native:init -- android (or ios), npm run native:assets, npm run native:sync -- android (or ios). Open via npm run android or npm run ios. Verify app ID, signing, privacy and store requirements before beta. Preserve generated lockfile in source control after successful installation.
On each physical device (low/mid/high Android and iPhone/iPad), record cold/warm launch time, 10-minute mission frame times and memory, 20-minute battery drain under fixed brightness, background/resume 10 times, repeated mission transitions, airplane-mode cold launch and 3D mission, audio interruption, rotation and touch safe areas. Compare with 4.1 on same hardware/settings; investigate regressions before release. Use Android Studio profiler or Xcode Instruments. No measured improvements claimed.

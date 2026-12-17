# ERABORN 4.1 — native beta preparation

Existing game assets and gameplay systems retained. Native lifecycle bridge pauses active play, clears input and persists progress on background/pause; it never resumes automatically. Existing browser visibility handlers remain. Native artwork derived from the existing icon: opaque 1024px icon, adaptive foreground/background and 2732px light/dark splash sources. These are source assets, not installed native resources.

## Build on developer workstation
Install Node 22+, Python 3 and Pillow (`python3 -m pip install Pillow`), Android Studio/SDK and JDK 21, and on macOS Xcode for iOS. Run `npm install`, `npm test`, `npm run native:init -- android` (or `ios` on Mac), `npm run native:assets`, then `npm run native:sync -- android` (or ios). Inspect generated icons and launch screens in the native IDE; Android 12+ uses system splash behavior. Commit a reviewed package-lock.json after dependency resolution. Build Android debug first, then signed AAB using Android Studio; archive iOS in Xcode and distribute via TestFlight. Keep signing secrets outside repository.

## Privacy and beta gate
Privacy draft explicitly marked incomplete. Replace developer and support placeholders, verify actual network traffic including CDN fallback, review Apple privacy manifests for all resolved dependencies and complete App Privacy and Google Data Safety declarations. No claims of compliance. Preferences/Haptics remain declared dependencies, not a new save migration. Verify existing bundle ID before registering. Review asset licenses and age ratings.

## QA results

> eraborn-wild-origins@4.1.0 test
> python3 tools/test_native_41.py

Build reproducibility OK
3 physics regression tests passed (mocked collision and real pushOut)
5 audio spatial assertions passed
14 save assertions passed
Build reproducibility OK
Web payload staged in dist; native signing and store submission not included.
PASS: config, dependencies declaration, regression tests, JS syntax, web payload integrity
PASS lifecycle: browser, active, background, duplicate pause, no auto-resume
PASS: five native artwork files and lifecycle tests

Chromium smoke test attempted: ERR_BLOCKED_BY_ADMINISTRATOR on localhost. No real gameplay, FPS, native plugin integration, SDK builds, signing or store submission verified. Native SDKs and npm dependencies not installed in this environment. Asset generator not executed. Existing safe-area CSS retained; verify notches, landscape/portrait, low-memory devices, audio interruptions, background/foreground, process kill and save recovery on real devices. Run offline startup, every mission, boss and time transition before public release. Test Android back navigation and iOS gestures; no new back interception added.

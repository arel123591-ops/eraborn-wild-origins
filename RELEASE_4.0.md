# ERABORN 4.0 — native beta scaffold
Base: 3.9. All existing archive entries are preserved byte-for-byte. No gameplay or asset changes. This is a scaffold, not a compiled or signed app.

## Setup
Node 22+, Python 3, Android Studio with the SDK/JDK required by the resolved Capacitor 8 release; macOS with compatible Xcode for iOS. Run `npm install`, review and commit the generated package-lock.json, then use npm ci for subsequent builds. Capacitor 8 dependency ranges are provisional; registry resolution was not tested. Confirm the proposed app ID `com.eraborn.wildorigins` before first native generation (use existing store ID if registered).

- `npm test`: local static and regression gate.
- `npm run native:init -- android` or `npm run native:init -- ios`: generate missing native project and sync local web payload. Existing projects are not regenerated.
- `npm run native:sync -- android` (or ios): rebuild and sync after changes.
- `npm run android` / `npm run ios`: open native IDE.
- Android debug: `cd android && ./gradlew assembleDebug`. For Play internal testing configure release signing and use Android Studio Generate Signed Bundle / APK. Never commit signing credentials.
- iOS: set team, bundle identifier, version and build number in Xcode; configure signing, archive on a real-device target and distribute via TestFlight.
- CI template runs web QA and attempts Android debug build; not executed here. No iOS build job; Xcode signing remains manual.

## Native bridge
Existing game already calls App, Preferences and Haptics. These are declared dependencies. InAppReview is not supplied; existing optional call catches failures but review prompts will not work until a compatible plugin is integrated and tested. Existing save mirroring, back navigation and pause behavior are unchanged and need native tests. No remote server URL or broad navigation allowlist configured. Local web payload contains all original assets. Existing CDN fallback remains. No new network permissions explicitly requested by this scaffold.

## Executed checks
`python3 tools/test_native_40.py`: PASS — configuration assertions, declared plugin alignment, reproducible build, 3 physics, 5 audio, 14 save assertions, Node syntax checks, byte-for-byte staged asset verification. Native SDK build, dependency installation, CI execution and device tests not performed. No lockfile or generated android/ios projects in archive. No FPS measurements.

## Beta gates (not yet passed)
- Verify SDK/store target requirements, native app ID, version 4.0.0 and unique build numbers in generated projects; package.json version does not set native versions automatically.
- Replace default native icons/splash with approved art (existing icons are in assets/icons); verify safe areas and orientation on phones/tablets.
- Test cold launch offline, WebGL, every mission, background/resume, save restore, back button, haptics, audio interruption, thermal/FPS and memory on real devices.
- Complete privacy policy placeholders, verify data disclosures and asset rights, include iOS privacy manifest declarations for required-reason APIs (including Preferences/UserDefaults, approved reason as applicable), verify Android permissions and store age ratings.
- Confirm signed AAB/IPA, internal testing/TestFlight feedback, crash-free behavior before production. No store compliance or security certification.

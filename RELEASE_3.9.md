# ERABORN 3.9 — release preparation (not certified for store submission)
Base: 3.8 Audio. Changes: validate persisted graphics resolution, FPS cap, preset and boolean settings; clear right mouse state on input reset; handle rejected pointer-lock promises; place title/meta/styles inside HTML head. Existing gameplay and assets retained. Added web packaging and regression tests. No native dependencies installed.

## Executed checks
- Modular build and reproducibility: pass.
- Node syntax check of assembled inline JavaScript: pass.
- Existing physics: 3 assertions pass; audio: 5 assertions pass.
- Save validation: 14 assertions pass (valid save retained, malformed settings repaired, broken JSON handled).
- SHA-384 integrity of 11 packaged Three.js files against loader SRI: pass.
- Web payload packaging: pass.
- Chromium desktop/mobile smoke test: blocked by environment (ERR_BLOCKED_BY_ADMINISTRATOR on localhost); no gameplay assertions executed. No measured FPS, shader compilation, audio listening or device validation.

## Release blockers / manual gates
- Native Capacitor project, package.json, Android/iOS projects, CI and legacy 54-mission QA suite referenced in original README are absent. Obtain originals or create a separately configured native wrapper. No signed AAB/IPA produced.
- Run `python3 tools/package_web_39.py` to stage dist; use dist as native wrapper webDir. Run `python3 tools/test_release_39.py` with Playwright and Chromium installed (set CHROMIUM if needed).
- Test every mission and boss, save migration and restart, time transitions, all weapons and skins, touch cancellation, pause/resume, offline launch, WebGL context loss, audio interruption, low-memory devices, portrait/landscape, thermal and FPS behavior on actual iOS and Android hardware.
- Confirm bundle identifiers, version/build numbers, signing, icons, screenshots, store metadata, content/age ratings and asset/music rights. Verify current store requirements before submission.
- Privacy policy still contains developer/support placeholders; complete them and verify claims. The Claude artifact integration can mirror progress to a remote user document when available; disclose that separately if distributing that mode. Verify native Preferences and CDN fallback disclosures. No privacy compliance certification.
- Three.js r128 remains default; r129 candidate not installed or verified. Do not enable candidate in production until tested.

# ERABORN: Wild Origins

Mobile third-/first-person shooter (three.js r128) — single-file game in `index.html`; models, textures, music, fonts and a copy of three.js in `assets/` (the game runs offline). Hero: MerfShark.

## Run locally
```
python3 tools/build_web.py && python3 -m http.server -d dist 8080
```
Open http://localhost:8080.

## Quality gate
`.github/workflows/qa.yml` runs on every push, pull request and nightly:
54 bot-played missions (2D + first person), touch/robustness tests (stick takeover, Safari pointer-cancel, wedge/NaN recovery, Ram Tank charge loop), a 3D hit test, and a static security scan. Report: the `qa-report` artifact.

## Web build
`.github/workflows/pages.yml` publishes `dist/` to GitHub Pages after QA passes on `main`
(Settings → Pages → Source: GitHub Actions).

## App Store / Google Play
Store texts, images and step-by-step instructions: `store/` and the ERABORN store kit document.
- Android: `.github/workflows/android.yml` (Actions › Android build) builds a signed `.aab` when the four `ANDROID_*` signing secrets are set, otherwise a debug `.apk`.
- Privacy policy: `privacy.html` (published with the web build).

The web build is wrapped with Capacitor:
```
npm install
npx cap add ios && npx cap add android
npm run ios        # opens Xcode (Mac)
npm run android    # opens Android Studio
```

## Tools
- `dev/qa_kit.py` — the QA bot and security scan.
- `tools/glb2json.py` — converts a GLB model into the game's asset format (glTF JSON + JPEG textures).
- `dev/CHANGELOG.txt` — version history.

## How changes ship

1. Work on a branch, never directly on `main`: `git checkout -b v79-short-name`.
2. Push the branch and open a pull request into `main`. The **QA** check runs on the PR automatically.
3. Review the diff and wait for QA to go green. `main` is protected: a PR can only merge once QA passes.
4. Merge the PR. QA runs again on `main`, and when it passes the web build deploys to GitHub Pages.
5. For a new app build, push a `vNN` tag on `main`; that runs the Android and iOS / TestFlight workflows.

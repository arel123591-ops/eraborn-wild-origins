#!/bin/bash
# Double-click on a Mac to prepare the iOS app and open it in Xcode.
# Checks Xcode and Node, installs Capacitor, builds the game, creates/updates the iOS project and opens Xcode.
cd "$(dirname "$0")" || exit 1
say() { printf '\n\033[1;36m%s\033[0m\n' "$1"; }
fail() { printf '\n\033[1;31m%s\033[0m\n' "$1"; read -r -p "Press Enter to close." _; exit 1; }

say "1/5  Checking Xcode"
if ! xcodebuild -version >/dev/null 2>&1; then
  open "macappstore://apps.apple.com/app/xcode/id497799835"
  fail "Xcode is not installed (or not selected). Install Xcode from the App Store window that just opened, open it once to finish setup, then run this again.
If Xcode is installed already, run:  sudo xcode-select -s /Applications/Xcode.app"
fi
xcodebuild -version | head -1

say "2/5  Checking Node.js (22 or newer)"
NODE_MAJOR=$(node -p 'process.versions.node.split(".")[0]' 2>/dev/null || echo 0)
if [ "$NODE_MAJOR" -lt 22 ]; then
  if command -v brew >/dev/null 2>&1; then
    brew install node@22 && brew link --overwrite --force node@22 || fail "Could not install Node 22 with Homebrew."
  else
    open "https://nodejs.org/en/download"
    fail "Node.js 22 or newer is needed. Install the macOS package from the page that just opened, then run this again."
  fi
fi
node -v

say "3/5  Installing Capacitor"
npm install --no-audit --no-fund || fail "npm install failed (check your internet connection)."

say "4/5  Building the game and the iOS project"
bash tools/ios_prepare.sh || fail "Preparing the iOS project failed. Copy the red lines above into Xcode's assistant or to Claude."

say "5/5  Opening Xcode"
npx cap open ios
cat <<'TXT'

Done. In Xcode:
  1. Click "App" in the left column -> Signing & Capabilities -> Team: choose your Apple Developer team.
  2. At the top, pick your iPhone (connected by cable) or a simulator, then press the Play button.
  3. To publish: Product -> Archive -> Distribute App -> App Store Connect.
After changing the game, just double-click this file again.
TXT
read -r -p "Press Enter to close." _

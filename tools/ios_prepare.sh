#!/bin/bash
# Prepares the iOS (Xcode) project from the web build. Used by ios_setup.command on a Mac and by .github/workflows/ios.yml.
# Safe to run again: it rebuilds dist/, syncs it into ios/, and re-applies the Info.plist settings the game needs.
set -euo pipefail
cd "$(dirname "$0")/.."

python3 tools/package_web_39.py
[ -d ios ] || npx cap add ios
npx @capacitor/assets generate --ios --assetPath store/resources \
  --iconBackgroundColor '#001e20' --iconBackgroundColorDark '#001e20' \
  --splashBackgroundColor '#001e20' --splashBackgroundColorDark '#001012'
npx cap sync ios

# Info.plist: full-screen game, no status bar, and no export-compliance question on every TestFlight upload
# (the app uses only Apple's standard HTTPS, which is exempt).
P=ios/App/App/Info.plist
pb() { /usr/libexec/PlistBuddy -c "Set :$1 $3" "$P" 2>/dev/null || /usr/libexec/PlistBuddy -c "Add :$1 $2 $3" "$P"; }
pb ITSAppUsesNonExemptEncryption bool false
pb UIRequiresFullScreen bool true
pb UIStatusBarHidden bool true
pb UIViewControllerBasedStatusBarAppearance bool false
pb CFBundleDisplayName string ERABORN
echo "iOS project ready: ios/App/App.xcodeproj"

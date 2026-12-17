from pathlib import Path
import json,sys
r=Path(__file__).resolve().parents[1]
checks={'privacy identity/contact': '[DEVELOPER NAME]' not in (r/'privacy.html').read_text() and '[SUPPORT EMAIL]' not in (r/'privacy.html').read_text(),'dependency lock':(r/'package-lock.json').is_file(),'Android project':(r/'android/app/build.gradle').is_file(),'iOS project':(r/'ios/App/App.xcodeproj/project.pbxproj').is_file()}
for k,v in checks.items(): print(('PASS' if v else 'BLOCKED')+': '+k)
print('Manual gates: device QA, asset licenses, store disclosures, signing, age rating, tester consent and support channel.')
if '--strict' in sys.argv and not all(checks.values()):sys.exit(1)

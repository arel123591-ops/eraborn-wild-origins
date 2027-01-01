# ERABORN 221: new home screen (owner kit 151 to 152)

The kit `ERABORN_152_UI` was made for 151.0.0 and was merged by hand onto 220.0.0. The project already had its own 152.0.0 (cars), so this is 221.0.0. The kit's file names keep the number 152.

## What changed
- Home screen `#deck152`: level and XP, scrap, settings, story button, Missions, Armory, Skins, Store. Style in `src/styles/deck152.css`, font Barlow (SIL OFL, `assets/fonts/barlow152-OFL.txt`).
- New tabs Skins (`workshopHTML('skins')`) and Store (the existing upgrades, paid with scrap).
- The buttons in `#extras152` are moved by `renderHub`: Open World, World Map, Sniper Ops, Arena into Missions; Difficulty, Beta feedback, Film archive into Settings. `renderHub` must put them back into `#extras152` before it replaces the page, or they are lost.

## Kept from this project
- `owBtn` (Open World) moved from the home screen to the first place in Missions. `thermClear()` in `goTitle`. Weapon mastery at the end of the Armory only.

## Next owner kit
The common ancestor for the home screen is the kit's 152.0.0: clean 151.0.0 plus `delta.json`.

## Checks
`npm run build`, `npm test`, `python3 tools/test_layout152.py` (needs Playwright; set `CHROMIUM`). No test on a real phone.

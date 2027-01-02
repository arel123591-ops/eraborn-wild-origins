# 240.0.0 Preview: front line, high line, mirrors, sand worm

## Missions and Arena (`src/sections/117-frontline2400.js`, numbers in `FRONT2400`)
- **231 Shield bearer.** Every sixth soldier. The shield takes all shots from the front (arc 1.05 rad each way, 14 points). A kick opens the guard for 3.5 s, a launcher hits through it, and it breaks.
- **232 Medic.** Every ninth soldier. Every 3 s gives a hurt soldier in sight 35% of full health.
- **233 Hold the Line** (Arena tab). Keep a generator running for eight waves; about half of the soldiers go for it. Gold 75%, Silver 40%.
- **234 Field choices.** After waves 1, 3, 5 and 7: one of three helps out of seven (click, touch, or keys 1 to 3).
- **235 Wanted captains.** One captain with a gold pennant in many missions, twelve in all, album in the Chronicle tab. First arrest 150 scrap, later 50.
- Roles are for ordinary soldiers only: not in the lab (`m1`), the first two camp lessons, hunts, Sniper Ops, camp exercises, the Weapon Ladder or Operation Two Hundred.
- Hooks: `front2400(g,dt)` in `14-main-update.js`, `data-arena="hold"` in section 29, wraps of `hitEnemy`, `killEnemy`, `v3Enemy`, `drawEnemy`, `trooperAI`, `hurtPlayer`, `beginWave`, `waveClear`, `updArena`, `endArena`, `arenaTab`, `retTab`, `objTargets`, `drawIndicators`.
- Saved: `S.stats.want235` (12 bits), `S.stats.hold233` (% of the generator left). Medals `hold233`, `want235`.

## People (`118-figures2400.js`)
- **Detailed soldiers everywhere.** On a computer at Medium or higher, the two 20,000-triangle scans (helmet, beret) now walk in every mission, not only in Midnight Rescue, Asia and the cities. At most ten at once (six at Medium); phones, battery saver and low levels keep the light soldier.
- **Camouflage for the land** (`DYES240`): woodland, jungle, desert, winter, night. Written in the shader (`CAMO240`); face, beret and mask keep their colour. Asia, Midnight Rescue and the cities keep the original suits.
- **Clearer cloth** (`fig240`, on the hero, villains, soldiers and their kit): a little sharpening of the picture, soft sky light on dark folds, a thin light edge. The coarse thread and leather patterns that looked like a net are finer, and the grey-blue glow is mostly gone.
- **Weapons held right.** The stock rifle was mounted back to front; `soldRifleLoad` now finds the barrel by where the magazine hangs. Every weapon has its own grips and muzzle (`GUN_GRIP`), elbows hang down, hands turn with the grip (`handAim240`), and a soldier who arrives before the rifle model takes it later.
- **Life** (`life240`): weight from leg to leg, breath, eyes along the street on watch, a slump when badly hurt, and three signals: point (sees the hero), wave (goes round), radio (on watch). The hero breathes and shifts weight too, not through the sight. Off with Reduce motion. Only pictures: aim, speed and health are the same.
- A mission opens only when the detailed figures are loaded (`figWait240` in `v3Busy`, 20 s at most).
- Hooks: `figLight240(g)` in `14-main-update.js`, wraps of `heroSkin`, `soldSkin`, `sgMat`, `mercOn`, `mercAttach`, `lean240`, `soldHands`, `v3AnimHuman2`; `userData.key240` in `carry152`.

## Open World (`assets/openworld/ages.js`)
- **236 High line.** A viaduct round each city, open beside the pyramid, four stops. A reed boat, a train or a glass pod, by era. E on a pad calls it and gets on. All stops in one ride: 100 coins for each era, later 25.
- **237 Sun mirrors** beside the pyramid. E turns a mirror; lead the light to the gate. Another field for each city and era. 150 coins for each era, later 20.
- **238 Sand worm** (J, in the buggy, far from the city). Start three drums to lead it away. Gold 30 s. Two bites and it is over. 200 coins at first, later 40 to 60.
- **239 Today:** three tasks a UTC day, the same for everybody, in the pause menu. 60 coins each, 100 more for all three.
- **240 Obelisk of the three ages.** Seven lights: the line and the mirrors in three eras, and the worm. Then 1000 coins and a ray of light.
- Hooks in `game.js`: `AG` beside `TR` (use, on, ride, step, late, hud, label, reach, spots), `keep240` (no ramps or palms on the line or between the mirrors). No race route comes nearer than 16 m to a pier.
- Saved (address letter, key): `u` `ages240` (bits), `w` `day239` (day times 8 plus bits), `W` `worm238` (hundredths of a second).

## Tests
`node tools/test2400.js`, `CHROMIUM=... python3 tools/test_front240.py [folder for pictures]`. Not tested: a real phone or graphics card, a real controller, sound by ear.

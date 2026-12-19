# ERABORN 6.0.0 — Living Historical World

Base: ERABORN 5.9.0 Combat & Gameplay Polish. This is a source-compatible upgrade, not a rebuilt game.

## Implemented
- Four deterministic biome atmosphere profiles (temperate mist/overcast, dry haze/dust, snow, rain); gradual transitions on game time, not real time. The 3D exterior fog/sun/cloud system uses bounded multipliers and the existing weather draw budget. Top-down weather uses the existing particles and a subtle atmospheric tint. Indoor/dark carved scenes retain their existing lighting controls. Weather freezes with the game, and time-fracture maps use existing per-era active time. No new weather assets or particle buffers.
- Historical exploration: up to two optional survey points per eligible ordinary historical mission and per era where there is a safe direct approach from the entrance. Bounded deterministic candidate search, clearance checks, live obstruction checks, 1.5 seconds of grounded stillness/no firing to discover. Survey points are not mission pods, targets, loot, or combat objectives. No new rewards, XP, currency, abilities or paid advantages.
- Survey indicators on top-down world, 3D view, radar and tactical map; a small contextual HUD for atmosphere and survey progress; tactical Journal tab and a persistent expedition archive on the existing hub Intel tab. Existing historical context from the campaign is reused; the actual survey records are fictional.
- Each era maintains its own survey point set while playing; returning to the same era restores its recorded points, while discovered flags survive replay in the existing sanitized local-save schema. No change to time travel costs, puzzles or mission state. An interrupted/forced transition cancels survey progress. Save failure preserves the session observation and does not claim it was saved.
- Existing Serengeti herd accelerates/veers near the player and settles gradually after separation. Same position calculation in 2D and 3D; decorative only. Fixed stale 3D herd references on non-herd maps.
- Earlier game versions, reports, assets, and launch/build workflows retained. Updated package/diagnostic/feedback version to 6.0.0.

## Bounds and limitations
Survey placement is optional: it may provide fewer points if obstruction or mission layout prevents safe placements. Not added to boss, stealth/no-fire, arena, demo, sniper, mini-game, footvolley or OMR missions. Weather is an atmospheric simulation and not a new full climate, NPC society, traffic, historical accuracy or fluid simulation. Existing interiors/dark lighting, snow/rain effects and quality limits remain in control. The existing herd runs on its decorative background route; it is not pathfinding wildlife or a new killable enemy. No live device/FPS claims.

See QA_6.0.md for results and remaining gates. For future upgrades, retain original 5.9 and use the complete 6.0 archive.

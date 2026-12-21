# ERABORN 6.8.0 — Advanced Weapon Handling & Combat Realism
Base: ERABORN 6.7.0 (unchanged archive retained). Release prepared 2026-12-21.

## Scope
- Nine existing weapons receive individual fictional visual response profiles, bounded recoil recovery and brief shot flashes driven by game simulation time.
- Reload pose follows the existing ammo timer, with smoothly blended lower/hold/return phases; weapon selection has a short visual equip transition without imposing a new gameplay cooldown. Manual and automatic reload use the same state and existing ammo transfer rules.
- The existing photo-based first-person presentation emits optional cosmetic particles at most once for each newly observed shot. No backlog of old emissions. Inactive views, weapon changes and eras clear stale particles. Existing particle pools retained.
- Patched two inherited first-person display errors: missing Three namespace binding in the photo renderer and missing comfort preference binding in the canvas fallback.
- Visual muzzle anchors retain the previous same-mission, same-weapon and finite/fresh checks and additionally reject cached positions from previous eras or a distant player position. Projectile collision coordinates, velocity, damage and spread are unchanged.
- Procedural and scanned character pose paths use the synchronized reload/equip envelope; 2D weapon colors differentiate existing game archetypes without changing hit geometry. Existing photo/scan assets reused.
- HUD reports reload progress and confirmed/blocked/defeat feedback; diagnostics expose current weapon presentation state. No new progression rewards.
- Comfort setting reduces optional camera kick and photo-view light/effects. Existing other camera and gameplay effects remain.
- No added asset, network service, save schema, economy changes, toolchain migration, or Expo dependency.

See QA_6.8.md, qa_68_* logs and PACKAGE_6.8.json.

## Run
Extract the full archive. Run the existing launcher (play.command on Mac) or follow README.md. For the update-only archive, extract over a copy of the exact 6.7.0 full archive, keeping the ERABORN-Wild-Origins directory. Replace matching files. Use the full archive if unsure of the installed version.

No native binaries, signing or real-device performance certification are provided.

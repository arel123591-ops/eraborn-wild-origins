# ERABORN 5.9.0 — Combat & Gameplay Polish
Date: 2026-12-18
Base: ERABORN 5.8.0 Stability & Save Recovery, complete saved ZIP.

## Changes implemented
1. Projectile sweep: fixed the distance being counted twice in 3D height interpolation; collision and tracer rendering now use the same traveled-distance state. A single frame can resolve the existing allowed piercing budget without losing the rest of the segment. Resolve blockers, map exit, cages and enemy impacts in travel order; already canceled/invalid projectiles are removed without unintended damage. Expiry still clips flight time.
2. Gameplay fairness: ignore friendly and allied entities in standard hit, lock-on, sonar and enemy update paths. Headshot feedback and stun only follow accepted damage, not immunity. Clear the rifle-context flag even if a hit handler throws.
3. Impact presentation: preserve the 5.7.2 camera/world muzzle anchors and visual convergence. A single hit-marker animation with kill priority replaces overlapping animations. Haptic calls use the existing vibration preference. Reduced-motion mode uses a static opacity fade. Direct-projectile kill feed uses the weapon at launch instead of the current weapon.
4. Accurate player damage feedback: projectile or contact source is passed to the existing direction indicator; nearest foe remains fallback for sources without attribution. Contact is evaluated after enemy movement; damage accounting caps recorded health lost to remaining HP. Absorbed shield damage no longer resets a kill streak.
5. Ammo and input: clamp magazine and reserve to legal integer capacities; reject unusable pickup amounts, redirect pickups and supply crates to owned weapons with space, avoid a full reserve blocking a valid refill. Preserve intended sustained firing cadence across frame lengths by carrying limited cooldown remainder only under continuous input. Clear carry on weapon swap/input reset. No magazine sizes, base weapon damage, cooldown values, reward rates, difficulty multipliers or shop prices changed.
6. Boss presentation: compact state cues in the existing boss health bar for recognized active states (shield, exposure, recovery, incoming attack and cloak). Do not display guesses for unknown states. Prevent an outdated kill-banner dismissal from hiding a newer banner.
7. Native compatibility: corrected the existing native persist wrapper to forward the 5.8 success result and mirror only a successful save; native bridge remains unverified on hardware.
8. QA: 98 new assertions, including actual source methods invoked with deterministic mocks. Existing 5.8 restore/loader tests, generated HTML checks and local launcher remain active.

No new art, maps, character models, audio, dependencies, economy multipliers or content. Existing visual muzzle fix is retained and its traveled-distance calculation is corrected; per-weapon visual alignment remains to be verified live.

## Limits
No real browser or 3D render was available in this environment (Chromium executable missing). Collision/feedback tests simulate deterministic gameplay code; they are not live device tests. No measured FPS, FPS gain, visual calibration, native APK/IPA, signed release or store compliance claim. The 9-unit wall sampling and existing game balance remain, with bounded work in extreme/invalid frames. Boss cues support the existing known state names only.

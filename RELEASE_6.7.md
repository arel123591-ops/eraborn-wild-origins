# ERABORN 6.7.0 — Advanced Character Animation & Movement

Incremental upgrade from 6.6.0. The original game, assets, progression, campaign and native configuration remain.

- Ground-travel locomotion state shared by player rig, 2D foot placement, camera and photographed first-person viewmodel. Stops while blocked, airborne, dashing, or changing timeline; turn-in-place when stationary remains animated.
- Exponential acceleration, faster braking/reversal and a continuous radial touch-stick response. Existing speed/ability modifiers, collisions and scripted no-fire/footvolley acceleration intact.
- Blended lower-body jump tuck, landing compression, crouch, dash and climb cycles. Animation does not move the actual collision body or modify the projectile simulation. Hero render root stays at the authoritative position; weapon hand IK remains.
- Continuous ordinary quadruped transitions in both procedural rigs and shader-animated creature path. Retain fish, penguin, hop and pillar-specific procedural behavior.
- Optional 6.6 courier uses real route distance for leg/arm swing.
- Soft surface-inspired ground footsteps, no added sound files; one event at most per simulation update and 150 ms audio throttle. Existing sound settings respected. These sounds are cosmetic (they do not alter enemy hearing).
- Diagnostic state, measured speed, step count, travel and reset count in snapshot; live panel shows current motion.

The release improves procedural animation, not motion capture, full terrain-following foot IK or re-meshing. See QA_6.7.md.

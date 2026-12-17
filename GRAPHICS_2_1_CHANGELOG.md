# Graphics 2.1 — Characters and weapon visuals

Based on Graphics 2.0. No gameplay values, models, rig data, or progression changed.

- Character PBR sampling helper
- Hero and Koko PBR materials
- Villain materials
- Soldier materials
- Scanned weapon surface detail
- Rifle surface detail
- Adaptive first-person texture budget
- First-person material balance
- Reduce artificial self illumination
- Attach visual flash to animated overlay
- Flash follows overlay depth
- Light follows overlay transform
- Fix stale viewmodels and texture disposal on skin changes
- Avoid clearing new texture cache during shader initialization

Visual tuning is unverified on physical devices. Existing weapon art and model orientation are retained.

- Preserve procedural weapon fallback while selected scanned asset is unavailable.

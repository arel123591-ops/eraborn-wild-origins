# Physics 3.6
- Bounded horizontal movement substeps (1–8), including crouch edge and ice-wall checks. Portal updates remain once per frame.
- Resolve exact-center rock overlaps in 2D and 3D.
- Constant-acceleration vertical integration and apex tracking, retaining gravity and jump impulse.
- Pickup drag uses exponential decay and collection checks the updated position.
- Debris contact damping uses elapsed time; low-speed bounce settles.
- No external dependencies or new assets. Extra collision checks can increase CPU cost during fast movement.
- Tests: build reproducibility, JavaScript syntax, three targeted Node regression tests. No browser/device gameplay or FPS verification.

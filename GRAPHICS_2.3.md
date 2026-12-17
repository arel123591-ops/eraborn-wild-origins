# Graphics 2.3 — Performance
- Frame-budget-aware adaptation for capped 30 FPS and other targets up to 60 FPS.
- Use real frame intervals; reset adaptation timers during loading, hidden tabs and long stalls.
- Recovery thresholds permit recovery at stable target FPS.
- Dynamic resolution changes in eighth steps.
- Respect pixel and texture limits even on large screens.
- Avoid redundant renderer and composer resize calls.
- Existing gameplay and assets retained.
Validation: inline JavaScript syntax and ZIP integrity; no live GPU or device benchmark performed.

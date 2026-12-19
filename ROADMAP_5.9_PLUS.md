# Next release roadmap (proposed)
These versions are planned, not implemented in the 5.8.0 release. Advance only on a successful QA gate.

| Version | Focus | Acceptance gate |
|---|---|---|
| 5.8.1 | Real browser/mobile verification | Chromium desktop and touch viewport; verify existing muzzle fix, control cancellation, mission transitions, restore UX; record actual errors and correct regressions |
| 5.9 | Performance & asset budgets | Representative low/mid/high Android and iOS device profiling; compare p95 frame time, startup time, repeat-level GPU object counts and thermal behavior to a recorded 5.8 baseline; no degradation of input or visual correctness |
| 5.9.1 | Graphics and gameplay polish based on measured defects | Fix visual/animation, hit feedback, UI and level defects discovered during actual play; preserve campaign and progress |
| 6.0 | Commercial beta candidate | Reproducible dependency lock; Android and iOS builds; device lifecycle, recovery, offline, signed distribution, support identity, privacy and asset licensing checks |
| 6.1+ | Content improvements | Expand missions/retention only after stability and fairness gates; offline rewards cannot be called server-protected |

The project owner must provide genuine developer identity, support contacts, store account access/signing configuration, and asset-license evidence for the public-release gates. These are not fabricated or inferred.

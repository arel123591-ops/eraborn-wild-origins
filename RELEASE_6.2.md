# ERABORN 6.2.0 — Cinematic Experience

Base: verified 6.1.0 Time Travel Revolution archive.
Release date: 2026-12-19.

## Actual changes
- Added a single presentation director in the private engine scope. It observes the actual current mission state after the main frame: deployment, stage/extraction, active boss, defeated boss or mission completion, successful time shifts (including forced shifts), and restored temporal relays. No separate simulation, progression or reward logic.
- Priority selection prevents minor events from interrupting important ones; events are observed once, not stacked. Loading, foreground/background, pause, hub, defeat and exclusive cinematics cancel the active presentation. Existing radios, HUD, controls, boss attack cues, kill-cam and dive retain priority.
- New compact English mission and timeline title cards, a subdued edge gradient and short entrance animation. Pointer-transparent; no full-screen filter, extra 3D pass, render target, models, or downloaded images. Cards remain readable without visual effects; edge treatment/entrance motion disabled on low quality, reduced motion, post disabled and battery mode.
- Story plates and procedural fallback use a shot-dependent eased camera move. Existing 3D boss reveal orbit uses smooth acceleration/deceleration; paused boss reveal no longer activates its camera overlay. Existing headshot camera remains separate. Top-down camera impact movement changes to bounded smooth world-time motion; reduced-motion/disabled shake is respected. No aim or physics state modified.
- Original locally synthesized two-note deployment cue only when audio is unlocked and enabled; no cues duplicated for boss alarm, time-watch shift or stage advancement. Existing music tracks and fallback synth smoothly lower their gain during presentation; radio takes precedence. No new music files.
- Added a default-on, saved **Cinematic presentation** setting, validated through existing save normalization. Existing music/sound, kill-cam, battery, quality and accessibility options remain.
- Updated web release version, diagnostic and beta report version. Existing native packaging still has unresolved prerequisites.

Existing assets, missions, story, economy, retention, combat, time travel, progression and native work retained. New cinematic treatment covers standard combat missions, not sniper/hunt/arena/mini games; these retain their own rendering and controls. The cinematic changes are presentation-level, not a new film or character model package. QA limitations are in QA_6.2.md.

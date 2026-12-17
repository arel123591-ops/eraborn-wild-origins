# ERABORN 3.8 — Audio
- Existing music tracks retained. Radio dialogue ducks music; synthesized fallback follows visibility and dialogue.
- Bounded 12-slot stereo spatial pool for selected world effects, with distance attenuation. When unavailable or saturated, falls back to centered effects.
- Low-volume procedural ambient bed varies with existing act base; fades outside active gameplay and when sound is disabled.
- Effects bus compression and transient node cleanup. Distinct procedural projectile sound profiles for relics, SMG and launcher. Existing shotgun/rifle effects retained.
- Speaker-specific radio cues for Koko and MerfShark; not recorded speech or full voice acting.
- No new external dependencies or media assets. Existing soundtrack files unchanged.
- Tests: reproducible build, JS syntax checks, five mocked spatial assertions, three existing physics regressions, ZIP integrity. No real browser/audio playback, subjective mix review, mobile FPS or full gameplay test performed. Stereo panning is not full HRTF spatialization. Engine remains r128 by default.

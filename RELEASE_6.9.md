# ERABORN 6.9.0 — Advanced Audio & Immersive Sound Design
Base: ERABORN 6.8.0, exact SHA-256 recorded in PACKAGE_6.9.json. Prepared 2026-12-21.

## Implemented
- The existing four soundtrack themes are retained in their original MP3 and AAC/MP4 formats. Only the requested music stream starts; exploration, combat and boss themes transition when the replacement is ready. Prior music fades, then pauses; obsolete media playback is stopped even if a play() promise resolves late. The existing original synthesized score remains as a fallback, and either bundled encoding can be retried on a media failure.
- Shared effects bus, dynamic compressor, master limiter and a short feedback-free reflection return. Camera-relative stereo pan, distance attenuation and frequency rolloff; approximate obstacle filtering with a capped probe budget. At capacity, distant/positioned sounds are skipped instead of jumping to loud center.
- A generated two-channel ambience texture is reused across two filtered layers. Scene mix responds to the existing forest/dry/snow/storm weather state, interiors, time-era changes and flight. Low-power mode disables optional texture/reflective layers and reduces transient voice admission.
- Original abstract sound cues for accepted reload start/completion, equip, blocked/world impact, and time-watch charge/swap/warning/denial. Existing character radio motifs remain, augmented with a short identity cue (not recorded dialogue). Shooting sounds vary across existing game weapons, including relics. Audio cues do not change damage, trajectory, ammunition, difficulty, AI or economy.
- Removed the separate direct-destination flight audio context/LFO path, and the time-watch direct master path. Both share sound mute and voice limits. Native and document backgrounding stop transient voices, pause streams and suspend the context. Foreground activation alone does not resume sound; explicit interaction does. Sound and music settings remain independent.
- Diagnostics report context state, ambience, track, active voices/streams, peaks, dropped events and obstruction probes. No network, save schema or external player dependency added.

## Usage
Extract full ZIP; run the existing launcher or follow README.md. The update-only archive overlays the exact 6.8.0 directory, retaining ERABORN-Wild-Origins as the root. Replace matching files; no deletions. Use the full ZIP if your local base is uncertain.

See QA_6.9.md. This is source/web delivery, not a signed native app, device audio certification, or full HRTF system.

# ERABORN 6.6.0 — Advanced Mission & Story Experience

Base: ERABORN 6.5.0 (full source archive). This is an incremental original-game upgrade, not a rebuild.

## Player-facing
- New OPTIONAL field operations appear in eligible campaign gameplay after 7–11 seconds of simulation plus safe-route search.
- Open the tactical map and select Operations. Accept one route, or decline; the main mission continues independently.
- Escort: meet a distinct unarmed courier; follow the gold marker and stay within range. The courier waits when enemies are close, when the player is not on foot, or when a route is blocked. The courier never becomes a combat target or counts as a kill.
- Evidence: recover two fictional field records in order, then transmit; stand still on foot and stop firing. Transmission time depends on weather at dispatch. Markers, contextual radio and progress text guide each stage.
- Consequences: the escort restores at most 10 missing HP once, while a successful transmission briefly disrupts at most two nearby ordinary enemies for 0.75 s without doing damage. These are intentional small mission-local benefits, not new loot, XP, currency or a purchase.
- In supported time-fracture maps, operations pause outside the origin era. Returning resumes the route; incomplete evidence holds reset rather than completing across a shift.
- Completed operations are added to the existing local/remote save archive on main mission victory. Replay for the second outcome. Earlier outcomes can alter later dispatch dialogue on the same campaign/continent.
- Debrief, Base > Intel, 2D / 3D signs, map legend, mobile-friendly choice buttons and diagnostics expose operation state.
- Fixed a 6.5 tactical-map issue: destruction of cover now invalidates the previously cached map image.

## Integration
No downloaded content or native dependency changes. Existing story missions, rewards, temporal gates, bosses, graphical assets and previous player save fields are preserved. Protected maps and impossible layouts do not force field operations. New story events are fictional; historical reference content and campaign endings are unchanged. See QA_6.6.md.

# ERABORN 25.1.0 — PlayStation controller support / console mode

Source: `src/sections/79-gamepad.js` (+ one-line hooks: `aimAngle` in `12-player.js` reads `I.padA`; the hub Settings page in `29-…js` renders `padSettingsHTML()`; CSS at the end of `styles/style-3.css`).

## How it works
- Browser **Gamepad API** only. On iPadOS, Safari/WKWebView receives DualSense (PS5) and DualShock 4 (PS4) through Apple's Game Controller framework, so no Capacitor plugin, permission or new origin is needed.
- Detects connect, disconnect and reconnect (`gamepadconnected` / `gamepaddisconnected`, plus a 1 s poll for browsers that only report a pad after a button press). Disconnecting during play pauses the game.
- **Console mode:** while the pad is in use, `body.padOn` hides the touch layout. Touching the screen brings it back right away; touch and keyboard keep working.
- All input goes through the existing paths: the left stick fills the same virtual stick as the touch joystick (`I.stick`, id -2); R2/L2 set `I.fire` / `I.steady` only on change; the right stick turns `G.yaw/G.pitch` (3D) or sets `I.padA` (top-down aim). Actions call the same functions as the keys.

## Mapping (standard layout)
| Input | Play | Sniper Ops | Menus |
|---|---|---|---|
| Left stick | move | move scope | move focus |
| Right stick | camera (3D) / aim direction (top-down) | move scope | — |
| R2 (analog, hysteresis .30/.15) | fire | shoot | — |
| L2 (analog) | steady aim | hold breath | — |
| ✕ | jump | — | select |
| ○ | dodge roll (shootdodge; dash where a dive is not possible) | — | back / resume |
| □ | pick up field weapon if one is offered, otherwise reload | CAMO SCAN | — |
| △ | swap to last weapon | — | — |
| L1 | time watch; grapple on missions without one | — | — |
| R1 | grenade launcher in / out | — | — |
| L3 | sprint burst (dash) | — | — |
| R3 | frenzy (close-range bite) | — | — |
| D-pad ↑ | shock pulse | — | move focus |
| D-pad ↓ | crouch / hide | — | move focus |
| D-pad ← / → | cycle weapons | — | move focus |
| Create | camera view | — | — |
| Touchpad click | map / tactical screen | pause | resume |
| Options | pause (hold ½ s = map, for pads whose touchpad click is not reported) | pause | Settings (home) / resume |

**Adapted to existing mechanics** (the game has no such actions yet): no healing items → D-pad ↑ is the shock pulse; no melee → R3 is frenzy; no separate sprint → L3 is the dash burst; no thrown grenade → R1 toggles the grenade launcher.

## Feel
- Radial dead zone (Small .08 / Normal .14 / Large .20) rescaled to the rim; response curve m^1.7 on the camera; smoothing (1−e^(−20·dt)); optional acceleration (+70 % after holding full tilt ~0.45 s); sensitivity Low/Normal/High/Max, multiplied by the existing look sensitivity and reduced while aiming down sights.
- Aim assist Off / Light / Standard: friction and a gentle pull toward the closest live enemy in a narrow cone (~9°), only while a stick is moving. Never locks on.
- Invert camera Y, vibration on/off. Rumble uses `vibrationActuator.playEffect('dual-rumble')` where the browser supports it (Chrome does; Safari support depends on the iPadOS version). Adaptive triggers, the light bar and the touchpad surface are not available to web pages.

## Settings keys (`S.set`, kept by the save sanitizer)
`padSens` 0–3, `padDz` 0–2, `padAssist` 0–2, `padInv`, `padNoAccel`, `padNoVib` (booleans; the "No" keys keep the defaults on).

## Tests
Simulated DualSense in Chromium (mock `navigator.getGamepads`): connect toast + console mode, D-pad menu focus, movement, top-down aim, R2 fire on/off, rumble call, Options pause / ○ resume, Options-hold map / ○ close, △ and D-pad weapon swaps, right-stick yaw/pitch in first person, Sniper Ops scope move / R2 shot / □ CAMO SCAN / L2 breath, disconnect → pause, Settings card. **Not yet tested with a real controller on an iPad.** QA hook: `window.__PAD` (only with `window.__QA`).

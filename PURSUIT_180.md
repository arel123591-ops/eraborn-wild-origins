# ERABORN 171 to 180

## Hooks to re-apply when merging owner kits (on top of `DRIVE_170.md`)
| File | Hook |
|---|---|
| `103` `budget155` | phone level 1 has 2 cars; `tick155` keeps phones with the battery saver at none (`low155`) |
| `103` `drive155` | `c.hunt`: next street from `way180`, higher top speed, `past` lets it squeeze by people |
| `103` `tick155` | `hunt180(g,st)` after `dodge169` |
| `103` `draw155` | red roof light for `a.hunt` |
| `107` | `gun180` inside `car170`; `near170` ignores a hunter that moves |
| `24-hud.js` | `hudGun180(g)` after `hud170` |
| `38` | `eye180` after `shade167`, every frame |
| `49` `combatMuzzle572` | returns null while driving (the hero's hand is not drawn) |
| `86-gamepad.js` | L1 does nothing else while driving |
| `88-openworld680.js` | frame address `e` (fourth race), `k` (stunts), `f1` (reduce flashing); messages `best3` and `stunt` |

## Rules
- The pursuit car is one of the traffic cars, not a soldier: it never counts for an objective. It only comes while the hero drives.
- `S.stats.race160_3` (1/100 s) and `S.stats.stunt176` (1 to 60000).
- Race way points: third number 1 = gate, fourth number = the era that gate opens.
- A taken vehicle is only a look and two factors (`TOP180`, `ACC180`) on the buggy's own physics. A race always puts the hero back in the buggy, so times stay comparable.
- Lightning is two beats in half a second at most, never a flicker.

## Limits
- On touch, FIRE is the gas pedal while driving; SHOOT is its own button.
- The car's glass is dark, so the driver is not visible in city cars.
- Checked in a software-rendered browser, not on a real phone or graphics card. Sounds were not checked by ear.

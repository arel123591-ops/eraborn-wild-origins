# ERABORN device compatibility (6.8)

**Status of this document.** Everything below comes from the code and the build configuration. No physical phone, tablet or GPU was available while preparing 6.8. The frame times in `PERFORMANCE_BENCHMARKS.csv` were measured on SwiftShader, a CPU software renderer, on a 2-core cloud machine. Use them only to compare presets and builds with each other, never as device FPS.

## Requirements (from the code)

| Area | Requirement | Where |
|---|---|---|
| Graphics API | WebGL 1 minimum. WebGL 2 enables MSAA render targets and screen-space AO. | `v3Quality`, `v3AOSetup` |
| Engine | three.js r128, bundled in `assets/vendor/three/` with integrity checks. | `src/graphics/engine-loader.js` |
| Browser | Current Chrome, Safari 15+, Firefox and Edge. Fonts are bundled, and the game works offline once loaded. | `index.html` |
| iOS app | Capacitor 8, built with Xcode 26. | `package.json`, `ios_setup.command` |
| Android app | Capacitor 8, target API 36, Java 21. | `.github/workflows/android.yml` |
| Memory | The JS heap measured 25–91 MB across all presets and scenes (see the CSV). GPU texture memory comes on top. | bench |

## How the game protects weak devices

1. **Preset choice.** Auto picks Low or Medium on phones. Cinematic and AAAAA are never picked automatically.
2. **Pixel budget.** Each preset caps the phone pixel budget at 2.5 to 9 megapixels, and phones are always limited to 2048 shadows.
3. **Dynamic resolution.** The render scale drops before frame rate suffers, and comes back up afterwards.
4. **Light-effects fallback.** After about 3 s over budget the game falls back to light effects, and it recovers after about 20 s under budget.
5. **Battery saver and frame cap.** Battery saver plays at 30 FPS on Medium. The frame cap also offers 90 and 120 FPS on displays that support them.
6. **Phone-specific limits.** On phones AO is off, PCF shadows replace soft PCF, grass and props are reduced, and AAAAA's extra density is disabled.

## Targets (not yet verified on hardware)

| Device class | Target | Preset Auto chooses |
|---|---|---|
| Entry-level phone | stable 30 FPS | Low |
| Mid-range phone | 45–60 FPS | Medium |
| High-end phone or tablet | 60 FPS | Medium (High by hand) |
| Desktop / laptop with a discrete GPU | 60 FPS, or 90–120 with a frame cap on high-refresh screens | High / Ultra |

**What still needs doing.** Run the in-game Performance monitor (Base → Settings) on real devices and record:

- average FPS;
- 1% low FPS;
- draw calls;
- triangles;
- memory.

Then add those rows to `PERFORMANCE_BENCHMARKS.csv` with the device name.

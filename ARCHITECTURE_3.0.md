# ERABORN 3.0 — source architecture

Baseline: Graphics 2.5. The generated index.html is byte-for-byte identical to the baseline. All original assets and launch files are retained.

## Development
Edit src/sections/ for gameplay, src/styles/ for CSS, src/index.template.html for markup, src/utilities.js for shared helpers, and src/graphics/ for the engine loader and sun-fog shader patch. Run `python3 tools/build_web.py` from the project folder, then `python3 tools/build_web.py --check`. Launch using the original play.command or `python3 -m http.server 8080` from the project root.

The numbered sections are ordered source fragments, not independently executable ES modules. They intentionally share the original closure and initialization order. Do not load them separately in the browser. The generated HTML is the deployable artifact; edit source fragments rather than generated HTML.

## Engine migration boundary
Engine loader, local vendor path mapping and SRI configuration are in src/graphics/engine-loader.js. The shader-chunk customization is in src/graphics/sun-fog.js. The renderer initialization, postprocessing and remaining Three.js calls are in the numbered sections. Keep r128 pinned until a separate migration branch validates renderer color management, shader chunks, render targets, postprocessing, local vendor integrity, model loading and 2D fallback. No engine upgrade is included here.

## Validation
Build reproducibility and byte identity against Graphics 2.5 verified; generated JavaScript passed node --check. Full mission QA and mobile FPS testing are not included. The README references CI, Capacitor and QA files absent from the supplied archive; this release does not recreate those systems.

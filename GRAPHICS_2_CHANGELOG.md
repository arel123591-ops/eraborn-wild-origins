# Graphics 2.0 — rendering refinement pass
- Reduced exposure, bloom, excessive contrast, vignette and sharpening; retained existing tone mapping and post-processing pipeline.
- Adjusted ambient and hemisphere lighting and directional shadow bias/radius.
- Refined brick, plaster and concrete roughness and normal strength.
- Tier-aware anisotropic filtering; mobile pixel budgets; hardware texture-size limits; live shadow resolution changes.
- Existing missions, assets, characters, save schema and gameplay logic retained. No new models or animations.
- JavaScript syntax checked with Node. Full gameplay, shader compilation and mobile FPS not verified. Original QA/build tools are absent from supplied archive.
- Run from extracted folder: python3 -m http.server 8080 ; open http://localhost:8080/index.html .

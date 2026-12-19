# ERABORN 6.4.0 — Next-Gen Graphics & Visual Realism

Base: exact full 6.3.0 Advanced Enemy & Boss Intelligence archive. No gameplay, save schema version, currency, missions, assets or native scaffolding removed.

## Implemented in the actual game
- Regional colour and exposure for temperate regions, arid regions, snow, storms, darkness and sheltered areas. A gentle grade runs once after the existing sharpen, not on every tap or in a new pass. Film grain, bloom, ambient occlusion, DRS, cinematic cue system and motion settings remain separate. Independent optional toggle in Settings.
- Rain-sensitive roughness and subtle diffuse darkening using the existing 6.0 weather intensity. Outdoor terrain, photographic masonry, procedural rocks, asphalt, pavement and roofs are affected; indoor materials do not become wet. Local detail fades with camera distance. World materials keep authored textures and normal/bump maps.
- Existing character GLB materials receive bounded, texture-driven roughness variation only if no authored roughness map exists. No rig, texture, facial animation or mesh restructuring; the original materials still control metallic and base colour properties.
- Fix photographic triplanar world normals under non-uniform instance scales (inverse scale correction for the existing orthogonal transforms). Preserve cloud shadows, existing material hooks, and distinct shader cache keys. This correctness fix is always applied, even if optional enhancement is off.
- Modify water's existing PBR shader for distance-dependent wave/caustic attenuation, roughness and grazing Fresnel alpha. Existing five texture accesses, current, shoreline and environment reflection remain. This is not screen-space reflection, ray tracing, or water-body simulation.
- Use a bounded shadow-normal offset at higher shadow resolutions to reduce receiver separation; preserve texel stabilization, shadow budget, PCF policy and update schedule.
- Tint old 2D fog by biome, with unchanged opacity and no extra overlay.
- Default-on per-player setting validated with existing save normalization; no new persistent state except the optional boolean. Shared uniforms, weak material-hook ownership, no new textures, mesh allocations, render targets or draw calls. Low graphics/battery saver/weak device disable enhancement, and DRS attenuates it between scale .48 and .80.

## Install, update, rollback
Full ZIP contains the entire project. Extract it into a new directory and use the existing launcher or npm build; do not overwrite a working installation unless backed up. The Update Only ZIP is for **6.3.0 full**: overlay onto the parent containing ERABORN-Wild-Origins, replace matching source files. No deletes. Restore original 6.3 archive to roll back. Progress is stored by the existing app, not inside these ZIPs; back up progress separately.

## Known limitations
No newly generated photoreal model or texture assets, no gameplay-sized WebGL render, no live mobile FPS/thermal measurement, no store-ready binary or native signing. Rendering was validated with real r128 source and headless GLES for representative programs, but actual appearance and performance must be tested on physical devices. See QA_6.4.md.

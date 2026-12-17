# Graphics 2.5 — Visual QA

- Remove previous explosion flash before replacing it
- Give debris independent material ownership
- Release unused debris template material
- Release expired debris GPU resources
- Centralize flash cleanup
- Add cleanup helpers
- Release debris on level reset
- Reset cinematic state and flash resources
- Release boss glow material on reset
- Fade stale boss warning even after boss disappears
- Restore render target after AO composite failure
- Restore render target after AO depth failure

Static fixes only. No device, gameplay or GPU validation. Shared textures retained.

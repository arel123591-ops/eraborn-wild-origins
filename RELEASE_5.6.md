# ERABORN 5.6 — Integration & Final QA
Base: 5.5.1. Targeted integration audit of frame loop, diagnostics, progression, portal validation, rendering and post-processing resource ownership; not an exhaustive line-by-line audit of all 52 sections.

## Changes
- Main frame controller is sole dynamic-resolution writer; diagnostics records sustained pressure without a second reduction. Frame budgets respect display refresh as well as FPS cap (up to 60 Hz target). Existing adaptive quality policies remain.
- Validate saved skill IDs, level requirements and prerequisite chain; valid prior progress retained, invalid unlocks removed. No economy price changes.
- Reject missing, malformed, nonnumeric and nonfinite portal destinations before collision checks.
- Correct world-space rock normals for nonuniform orthogonal instance scaling; shader cache key changed. Actual GPU compilation/visual result unverified.
- Dispose composer targets, AO materials/quad geometry, copy and shader pass materials, bloom resources on post-processing teardown; deduplicate disposal and clear stale references. This addresses one resource lifecycle path, not all scene/asset memory leaks.
- No added dependencies, textures, models or per-frame progression work.

## Verification
`npm test`: exit 0; all existing suites plus 15 new assertions (12 integration, 3 mocked disposal). Build reproducibility, JS syntax, local engine integrity and web staging checked. See qa_56_results.txt.
`npm run test:browser`: exit 1; Chromium navigation to localhost blocked by administrator, before gameplay. See qa_56_browser.txt.
`npm run beta:preflight`: exit 1; privacy identity/contact, dependency lock, Android and iOS projects missing. See qa_56_preflight.txt.
No native build, real-device test, shader rendering verification, measured FPS or memory benchmark. No claim of commercial readiness. Remaining gameplay/visual gaps from prior releases remain. Device QA, licenses, signing, disclosures, age rating, tester consent and support are manual release gates.

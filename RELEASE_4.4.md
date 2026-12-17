# ERABORN 4.4 — Asset loading and map cleanup

Base: 4.3. All original entries retained. Model loads now pass through a FIFO scheduler with at most two concurrent GLTF loads. Existing demand triggers and fallback models remain intact; independent GLTF instances are retained to avoid sharing mutable rigs. Map rebuilds release the previous scene via the existing disposal routine, stop retaining it in V3.freed, clear renderer render lists, and clear the optional Three raw cache if enabled. Existing decoded model and texture caches are retained intentionally to avoid invalidating shared resources. No art, texture resolution or model quality changes. Developer API: window.ERABORN_ASSETS.snapshot() reports active, queued, done, failed, peak and map count.

## Validation
Passed: reproducible web build, inline JS syntax, all six prior JS test scripts (audio, diagnostics, lifecycle, performance, physics, save), test_perf_42.py including native configuration, local engine hashes, staging and artwork checks; new test_assets_44.js (mocked scheduler and map cache). ZIP CRC and entry comparison performed during packaging.

## Limitations
No actual browser/device gameplay, native builds, memory or FPS measurements. This is a concurrency and cleanup upgrade, not a full reference-counted asset manager. No LRU eviction of decoded shared assets, no cancellation of in-flight requests, no new per-map streaming or texture compression. FIFO may delay some assets; existing fallback rendering remains. Queue is not size-limited; current call sites have finite asset sets. Browser/device validation should include repeated map transitions, skin switching, low-memory devices and loading latency.

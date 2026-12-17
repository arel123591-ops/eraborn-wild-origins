# ERABORN 5.3 — Time Travel 2.0
Base: 5.2.1. Existing Colosseum ancient/future geometry, puzzle prompts, Koko phases and mission progression retained.

Changes: bounded finite energy; recharge only outside active transition; finite coordinates and valid era checks; simulation delta capped at 100 ms; per-era mission-local hazard queues, visit counters and elapsed time; successful shift counter and detached diagnostic snapshot via ERABORN_TIME.snapshot(); six active rifts per era maximum; low effects/reduced motion suppress shift flash and camera shake. Existing safe-ground search and refund retained. No new assets or dependencies.

Design decisions: inactive era hazards freeze and resume when revisited, rather than damaging the player across timelines. Shared enemies, pickups, objectives and health remain shared. State is mission-local, not persisted across restart. No new historical sites, third era, new puzzle geometry or full world serialization. Existing Koko phase logic retained. No measured FPS improvement claimed.

QA: npm test passed including 12 new assertions (energy, era queue restoration, snapshot isolation, invalid position). Existing regression suite and generated build checks passed; see qa_53_results.txt. Browser attempt blocked by administrator (qa_53_browser.txt). No real device, native build or visual gameplay validation. Test scenarios still needed: both gate crossings, Koko forced shifts and return, hazard re-entry, low graphics and pause/resume.

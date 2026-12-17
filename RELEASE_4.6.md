# ERABORN 4.6 — balance and regression report
Base: 4.5 Security. No asset replacement or new dependencies.

## Changes
- Recruit fire cooldown multiplier 1.35 -> 1.45; Apex damage 1.5 -> 1.4 and HP 1.3 -> 1.25. Commando unchanged. Boss HP additionally multiplied by .9 on Recruit and .96 on Apex. Apex reward multiplier remains 1.25.
- Arena regular enemy count and HP growth unchanged through wave 20; slower growth thereafter, capped at wave 60 (51 regular enemies per wave, 3.6x HP before difficulty). Boss scaling slows after wave 30 and caps at 60. Wave bonus caps at 370 scrap; duplicate wave clear guarded.
- Reject nonfinite/nonpositive player damage. Guard duplicate sniper, hunt and arena payouts. Validate collected scrap and bounty inputs, cap individual computed payouts at 1 billion. Existing first-clear, replay and failure rates, shop prices and unlock conditions unchanged.

## Executed checks
- All nine tools/test_*.js suites passed: assets, audio, balance, diagnostics, lifecycle, performance, physics, save, security. Balance suite has 16 assertions, including static guard presence (not end-to-end payout simulation).
- tools/test_perf_42.py passed including native configuration, five artwork files, 11 local engine hashes, web packaging integrity, inline JS syntax, reproducible build, clean staging and prior regression suites.
- tools/test_release_39.py attempted: Chromium navigation blocked by environment (ERR_BLOCKED_BY_ADMINISTRATOR). No desktop/mobile gameplay smoke result.
- No native build, physical device FPS, full mission playthrough, or empirical difficulty tuning performed. Balance values are provisional design choices, not measured player outcomes. Arena caps limit growth, not simultaneous live enemy count. Local payout guards are not server anti-cheat.

## Reproduce
From project root: `node tools/test_balance_46.js`, `python tools/test_perf_42.py`, `python tools/test_release_39.py` (requires browser access). Test Recruit/Commando/Apex on same boss, repeat mission rewards, hunt/arena exit, waves 20/30/60, save/reload and all mission unlocks on real devices before beta.

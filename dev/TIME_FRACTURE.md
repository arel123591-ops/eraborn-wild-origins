# Time Fracture System (v80)

MerfShark's time watch switches the current mission between two versions of the same place, without a loading screen
and without leaving the map. The first (and for now only) site is the Colosseum, mission `eu2`.

## Where the code is

Everything is in `index.html`, in the block that starts with `/* ===================== v80 TIME FRACTURE SYSTEM`.
It sits just before the `window.__V75` QA hook. Small hooks elsewhere:

| Hook | What it does |
|---|---|
| `update()` next to `fvTick` | `tfTick(g,dt)` every frame in a mission with `tf`; clears the colour grade in other missions |
| `v3Frame()` next to `v3FvFrame` | `v3TfFrame(g,get,DT,t)` draws the era props and the transition |
| 2D draw next to `fvDraw2D` | `tfDraw2D(g)` draws walls, gate, grid and rifts on the top-down board |
| keydown | `T` activates the watch |
| `heroIK()` | raises MerfShark's left hand to his face while the watch charges |
| mission `eu2` | `tf:'colosseum'`, a new stage 3 (Koko) and the Arch of Titus puzzle on the extract stage |

## How the pieces map to the brief

| Responsibility in the brief | Implementation |
|---|---|
| TimeFractureManager | `tfInit`, `tfTick`, `tfActivate`, `tfSwap` |
| TimelineState / TimelineEnvironment | `TF_ERAS` (name, year, colour grade), `TF_SITES.colosseum` (shared and per-era solids, props) |
| SpatialAnchorSystem | Both eras share one map and one coordinate system. The player keeps x/y, camera, health, weapons, ammo, objectives and pickups. |
| TemporalCollisionValidator | `tfFree` / `tfSafe`: test the destination against the target era's solids and rocks. If needed, move to the nearest free spot (rings out to 260 units). If there is none, cancel the jump and refund the energy. Enemies standing in new solids are pushed out. |
| TemporalEnergySystem | `TF_CFG`: 100 energy, 40 per jump (20 against Koko). Recharges 11/s (18/s against Koko), with a cooldown. Jumps are free inside puzzle zones (`free`). Energy always recharges, so it can never block progress. |
| TemporalTransitionController | 1.25 s total. The watch charges and the numerals light up. The swap happens at 52% of the way through. A ground wave and a time wall sweep out from the player, and props of the new era appear as the wave passes them. The colour grade fades. |
| TimelineMissionController | Mission stages: Koko is stage 3, then the extract stage needs the gate/grid puzzle. |
| KokoTemporalAI | `tfBoss`, `tfDesync`, `tfHazards`, and a `hitEnemy` wrapper for Koko's damage |
| TemporalSaveState | Missions are not saved part-way through, so the era resets at mission start. The save format and the save key are unchanged. |

## The Colosseum

The Arch of Titus precinct is a walled square with one gate, facing the Colosseum.

- **80 CE:** the gate is barred with iron and has banners on the piers.
- **2380:** the gate is gone and a holographic arch frames the opening. A red security grid crosses the precinct just inside the gate.

How to solve it:

1. Walk to the gate in 80 CE. It is blocked.
2. Switch to 2380 and walk through the open gateway.
3. The grid blocks you. Switch back to 80 CE: the grid does not exist yet, and the gate is now behind you.
4. Walk to the arch and extract.

Jumps are free inside the precinct, so there is no softlock.

In the arena, 80 CE has four wooden gladiator barricades (low cover). 2380 has six energy pylons (full cover, different lanes).

How 2380 changes the Colosseum itself:

- light bands on every storey
- a glowing velarium made of a light membrane
- light pillars around the outside
- four giant SPQR holograms on the facade and six inside the arena
- dust or data motes in the air
- a cool colour grade, where 80 CE is warm

## Koko (stage 3, eu2)

| HP | What happens |
|---|---|
| 100–70% | Ancient arena. Koko uses his usual moves while the player learns the layout. |
| 70–35% | Koko's device: a violet ring tightens round him, a warning sound plays and a banner says KOKO IS BENDING TIME. The watch is locked for 1.5 s, then he forces the other era. This repeats about every 9.5 s. If the player switches back against him, he is out of phase: stunned and taking double damage for 3.2 s. Otherwise his own era shields him (half damage). |
| 35–0% | Temporal collapse. Props from both eras flicker into each other. He flips about every 6 s. Telegraphed time rifts open around the player (1.3 s warning, 8 damage). |

Every forced flip has a visual warning, an audio cue, a 1.5 s reaction window and a validated safe position.
Nothing deals unavoidable damage.

## Adding a new site

1. Write `TF_SITES.mysite(g)`. It returns:
   - `common`: solids that exist in both eras
   - `era`: `[ancient solids, future solids]`
   - `free`: zones where jumps cost nothing
   - `prompts`: hint spots
   - any coordinates its props need

   Solids are decks: use `mkDeck(...,{solid:true})` for walls and a deck with a `top` for low cover.
2. Build that site's 3D props in `tfBuild`. Put era props in `K.anc` / `K.fut` and shared props in `K.com`. The wave reveal works automatically.
3. Add `tf:'mysite'` to the mission and use the watch in its stages.
4. For a third era, add an entry to `TF_ERAS` and a third list to `era`. `tfActivate` currently toggles between two eras; change `T.to` to step through more.

## Testing

- Automated QA: `python3 qa_kit.py --html index.html --assets assets --out qa_out`. It plays all missions, including eu2's new stages.
- QA hooks, active only with `window.__QA` set:
  - `__TFQ.stage(i)` jumps to a stage
  - `__TFQ.act()` presses the watch
  - `__TFQ.get()` returns the state
  - `__TFQ.safe(era,x,y)` runs the collision validator
- Manual test:
  1. Play The Colosseum to the Koko stage. Watch the warnings, and switch back right after each forced flip.
  2. Beat Koko.
  3. Walk to the Arch of Titus and solve the gate.
  4. Press `T` repeatedly, pause during a transition, and switch tabs or the app in and out. Pausing freezes the transition, and resuming continues it.

## Not done / needs assets

- **Facial animation:** blinking, expressions and jaw movement need a face rig or blend shapes on MerfShark's scan, and the current scan has neither.
- **Orange scarf:** the brief calls it MerfShark's signature, but the current hero model (classic trench coat and fedora) has no scarf. It needs a decision and a model, not just code.
- **Real device testing:** on iOS and Android, including frame rate, has not been done here. All tests ran in headless Chromium with software WebGL.

## Performance (measured, not on a phone)

Measured in headless Chromium with SwiftShader (software GPU), 640x360. These numbers show relative cost only. They are not device numbers.

| View | Before v80 (calls / triangles) | v80, 80 CE | v80, 2380 |
|---|---|---|---|
| Arch of Titus gate | 181 / 714k | 215 / 721k | 214 / 651k |
| Colosseum exterior | 425 / 692k | 485 / 705k | 446 / 603k |
| Arena floor | 346 / 728k | 335 / 730k | 322 / 658k |

- Static era props are instanced: one draw per material group.
- Geometries and textures stay level after 6 era switches (480 / 131), so nothing leaks per switch.

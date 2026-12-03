# 20-Phase / 40-Commit Development Segregation

This repository is structured into **20 logical engineering phases**, each split into **2 focused commits** (**40 commits total**).

| Phase | Commit # | Commit Summary | Scope |
| :--- | :---: | :--- | :--- |
| **Phase 01** | 1 | `chore(phase-01): initialize repository structure and base HTML shell` | `.gitignore`, `index.html` |
| **Phase 01** | 2 | `style(phase-01): add responsive canvas layout and dark monsoon theme CSS` | `styles/main.css` |
| **Phase 02** | 3 | `feat(phase-02): define physics, pressure band, and 10s tide constants` | `src/core/constants.js` |
| **Phase 02** | 4 | `feat(phase-02): implement centralized game state and entity store` | `src/core/state.js` |
| **Phase 03** | 5 | `feat(phase-03): add Web Audio API context and valve/lever SFX` | `src/audio/sound.js` |
| **Phase 03** | 6 | `feat(phase-03): add steam hiss, tide surge warning, and win/lose chimes` | `src/audio/sound.js` |
| **Phase 04** | 7 | `feat(phase-04): implement keyboard movement, interact, and shortcut bindings` | `src/core/input.js` |
| **Phase 04** | 8 | `feat(phase-04): add canvas mouse coordinates, hover detection, and click-to-interact` | `src/core/input.js` |
| **Phase 05** | 9 | `feat(phase-05): build terrace platform, ladder, and boundary geometry helpers` | `src/engine/collision.js` |
| **Phase 05** | 10 | `feat(phase-05): add AABB/circle sprite collision and runoff knockback physics` | `src/engine/collision.js` |
| **Phase 06** | 11 | `feat(phase-06): implement technician movement, gravity, and ladder climbing` | `src/entities/player.js` |
| **Phase 06** | 12 | `feat(phase-06): add interaction range targeting, invulnerability frames, and sprite state` | `src/entities/player.js` |
| **Phase 07** | 13 | `feat(phase-07): implement 4-state cyclic steam valves (OFF/LOW/HIGH/VENT)` | `src/entities/controls.js` |
| **Phase 07** | 14 | `feat(phase-07): implement lower control levers with submergence lockouts` | `src/entities/controls.js` |
| **Phase 08** | 15 | `feat(phase-08): implement autoclave pressure thermodynamics and safe band tracking` | `src/entities/autoclave.js` |
| **Phase 08** | 16 | `feat(phase-08): add sealed tray sterilization progress, overpressure burst, and venting` | `src/entities/autoclave.js` |
| **Phase 09** | 17 | `feat(phase-09): implement 10-second periodic water level oscillation engine` | `src/engine/monsoon.js` |
| **Phase 09** | 18 | `feat(phase-09): wire water submergence checks to lower levers and player hazard` | `src/engine/monsoon.js` |
| **Phase 10** | 19 | `feat(phase-10): add telegraphed runoff chute scheduler and active stream particles` | `src/engine/runoff.js` |
| **Phase 10** | 20 | `feat(phase-10): integrate runoff sprite collision, slip physics, and flood meter` | `src/engine/runoff.js` |
| **Phase 11** | 21 | `feat(phase-11): render layered monsoon sky, rain, and stepped paddy terraces` | `src/render/environment.js` |
| **Phase 11** | 22 | `feat(phase-11): render stone sluice channels, ladders, and rising floodwater waves` | `src/render/environment.js` |
| **Phase 12** | 23 | `feat(phase-12): render autoclave chambers, gauges, sealed trays, and steam pipes` | `src/render/entities.js` |
| **Phase 12** | 24 | `feat(phase-12): render technician sprite, cyclic valves, levers, and steam/splash FX` | `src/render/entities.js` |
| **Phase 13** | 25 | `feat(phase-13): implement top/bottom HUD for pressure, tide timer, and tray status` | `src/render/hud.js` |
| **Phase 13** | 26 | `feat(phase-13): add contextual interaction tooltips, tutorial callouts, and warnings` | `src/render/hud.js` |
| **Phase 14** | 27 | `feat(phase-14): define Level 1 layout, single autoclave node, and starter valves` | `src/levels/level1.js` |
| **Phase 14** | 28 | `feat(phase-14): add Level 1 guided logic hints and calm 10s tide calibration` | `src/levels/level1.js` |
| **Phase 15** | 29 | `feat(phase-15): define Level 2 dual-autoclave layout and cross-linked steam network` | `src/levels/level2.js` |
| **Phase 15** | 30 | `feat(phase-15): tune Level 2 10s lower-lever submergence and active runoff chutes` | `src/levels/level2.js` |
| **Phase 16** | 31 | `feat(phase-16): define Level 3 three-tier terrace and coupled diversion sluice` | `src/levels/level3.js` |
| **Phase 16** | 32 | `feat(phase-16): add alternating terrace runoff cascades for Level 3` | `src/levels/level3.js` |
| **Phase 17** | 33 | `feat(phase-17): define Level 4 three-node shared boiler and relief lever topology` | `src/levels/level4.js` |
| **Phase 17** | 34 | `feat(phase-17): calibrate narrow pressure bands and dual-sump flood hazards` | `src/levels/level4.js` |
| **Phase 18** | 35 | `feat(phase-18): define Level 5 four-autoclave complex and emergency spillway` | `src/levels/level5.js` |
| **Phase 18** | 36 | `feat(phase-18): add multi-lane cloudburst runoff waves and final win pacing` | `src/levels/level5.js` |
| **Phase 19** | 37 | `feat(phase-19): assemble level registry, progression unlock, and instant restart` | `src/levels/index.js`, `src/main.js` |
| **Phase 19** | 38 | `feat(phase-19): build title screen, level select, win/lose modals, and pause menu` | `src/render/screens.js`, `src/main.js` |
| **Phase 20** | 39 | `docs(phase-20): add comprehensive README and 20-phase/40-commit roadmap guide` | `README.md`, `PHASES.md` |
| **Phase 20** | 40 | `test(phase-20): add integrity verification script and validate all 5 levels` | `tests/verify_integrity.py` |

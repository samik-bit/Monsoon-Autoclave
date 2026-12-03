# Monsoon Autoclave

**Genre:** Logic (Cycle-Driven Terrace-Sluice Puzzle)  
**Difficulty:** Medium  
**Tech Stack:** Single-screen 2D HTML5 Canvas + Vanilla JavaScript + Procedural Web Audio API

---

## Overview

In hillside paddy sluices, you play as a terrace technician cycling steam valves around **terrace-sluice autoclave mechanisms** to sterilize sealed trays within **safe pressure bands** while water levels rise and submerge lower control levers every **10 seconds**, forcing rapid repositioning to avoid overflowing monsoon runoff.

---

## Core Mechanics

1. **Cycle-Driven Steam Valves (`OFF -> LOW -> HIGH -> VENT`)**
   - `OFF`: `0 PSI/s` (gentle passive cooling holds inside the green safe band)
   - `LOW`: `+7.5 PSI/s`
   - `HIGH`: `+16.0 PSI/s`
   - `VENT`: `-15.5 PSI/s` (rapidly bleeds overpressure)
2. **10-Second Monsoon Tide Cycle**
   - Every **10.0 seconds**, floodwater surges up the lower paddy sluice terrace, submerging lower control levers (`SEAL`, `SLUICE-ROUTE`, `SPILLWAY`) for ~4 seconds before draining.
   - Submerged levers cannot be flipped, and lingering waist-deep in floodwater raises **Flood Exposure** to `100%` (failure).
3. **Overflowing Monsoon Runoff Chutes**
   - Telegraphed vertical cascade chutes erupt periodically across terrace corridors. Colliding with active runoff knocks the technician back and adds `+36%` Flood Exposure.
4. **Safe Pressure Band Sterilization & Win/Lose States**
   - Keep each autoclave sealed and within its green PSI band until its tray reaches `100%`.
   - Sustained pressure above `102 PSI` ruptures the chamber (`Game Over`).

---

## 5 Playable Levels

| Level | Name | Focus |
| :--- | :--- | :--- |
| **1** | **Calm Paddy Terrace** | Guided starter stage: practice lower seal lever timing, climbing, and steam valve cycling across a calm terrace. |
| **2** | **Dual-Sluice Surge** | Advanced multi-node stage: 2 autoclaves, shared manifold + individual trim valves, 10s lower submergence, and active runoff chutes. |
| **3** | **Cross-Terrace Cascade** | Three-tier terrace with `SLUICE-ROUTE` West/East steam diversion and `SPILLWAY` flood/chute relief. |
| **4** | **Monsoon Bottleneck** | 3 autoclaves fed by a single central high-output boiler (`V-BOILER`), narrow `60–82 PSI` safe bands, and separated dual lower sumps. |
| **5** | **Cloudburst Summit** | 4-node master gauntlet combining interlocked West/East routing, lower mid-bank seals, emergency spillway, and 3-lane cloudburst runoff waves. |

---

## Controls

- **Move / Climb Ladders:** `W` `A` `S` `D` or Arrow Keys
- **Cycle Valve / Flip Lever:** `E`, `Space`, or Left-Click (`Q` or Right-Click reverses valve cycle)
- **Quick Level Switch:** `1`–`5`
- **Instant Restart:** `R`
- **Pause / Audio Mute:** `P` (or `Esc`) / `M`

---

## Running Locally

- **Option A:** Open `index.html` directly in any modern browser.
- **Option B:** Serve locally with Python:
  ```bash
  python -m http.server 8080
  ```
  Then open `http://localhost:8080`.

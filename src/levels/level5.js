(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});
  MA.Levels = MA.Levels || {};

  MA.Levels.level5 = {
    number: 5,
    name: "Cloudburst Summit",
    subtitle: "4-Node Master Gauntlet — Interlocked Sluices & Cloudburst Runoff",
    objectiveHint: "Seal lower bank, flip SLUICE-ROUTE & SPILLWAY at low tide, balance all 4 autoclaves!",
    spawn: { x: 545, y: 331 },
    baseWaterY: 590,
    peakWaterY: 462,
    initialTideOffset: 0.4,
    submergeHazardRate: 28,
    platforms: [
      { x: 60, y: 525, w: 1000, h: 20 },
      { x: 90, y: 375, w: 940, h: 20 },
      { x: 120, y: 215, w: 320, h: 20 },
      { x: 680, y: 215, w: 320, h: 20 }
    ],
    ladders: [
      { x: 160, topY: 375, bottomY: 525, w: 34 },
      { x: 430, topY: 375, bottomY: 525, w: 34 },
      { x: 690, topY: 375, bottomY: 525, w: 34 },
      { x: 960, topY: 375, bottomY: 525, w: 34 },
      { x: 350, topY: 215, bottomY: 375, w: 34 },
      { x: 770, topY: 215, bottomY: 375, w: 34 }
    ],
    autoclaves: [
      {
        id: "ac1",
        label: "TRAY-A",
        x: 145,
        y: 141,
        safeMin: 58,
        safeMax: 82,
        targetHold: 7.5,
        initialPressure: 26,
        initialSealed: true
      },
      {
        id: "ac2",
        label: "TRAY-B",
        x: 300,
        y: 301,
        safeMin: 58,
        safeMax: 82,
        targetHold: 7.5,
        initialPressure: 20,
        initialSealed: false
      },
      {
        id: "ac3",
        label: "TRAY-C",
        x: 735,
        y: 301,
        safeMin: 58,
        safeMax: 82,
        targetHold: 7.5,
        initialPressure: 20,
        initialSealed: false
      },
      {
        id: "ac4",
        label: "TRAY-D",
        x: 890,
        y: 141,
        safeMin: 58,
        safeMax: 82,
        targetHold: 7.5,
        initialPressure: 26,
        initialSealed: true
      }
    ],
    valves: [
      {
        id: "v_west",
        label: "V-WEST",
        x: 265,
        y: 185,
        initialState: 0,
        targets: ["ac1", "ac2"],
        requiresLever: "l_route",
        routeKey: "WEST",
        flowScale: 0.95
      },
      {
        id: "v_east",
        label: "V-EAST",
        x: 845,
        y: 185,
        initialState: 0,
        targets: ["ac3", "ac4"],
        requiresLever: "l_route",
        routeKey: "EAST",
        flowScale: 0.95
      },
      {
        id: "v_mid_l",
        label: "V-TRIM-B",
        x: 495,
        y: 342,
        initialState: 0,
        targets: ["ac2"],
        flowScale: 0.85
      },
      {
        id: "v_mid_r",
        label: "V-TRIM-C",
        x: 625,
        y: 342,
        initialState: 0,
        targets: ["ac3"],
        flowScale: 0.85
      }
    ],
    levers: [
      {
        id: "l_route",
        label: "SLUICE-ROUTE",
        x: 270,
        y: 505,
        role: "divert",
        routeA: "WEST",
        routeB: "EAST",
        initialActive: false
      },
      {
        id: "l_spill",
        label: "SPILLWAY",
        x: 560,
        y: 505,
        role: "drain",
        initialActive: false
      },
      {
        id: "l_seal",
        label: "SEAL-MID",
        x: 850,
        y: 505,
        role: "clamp",
        initialActive: false,
        targets: ["ac2", "ac3"]
      }
    ],
    runoffChutes: [
      {
        id: "r5_1",
        x: 410,
        topY: 110,
        bottomY: 525,
        width: 40,
        period: 6.0,
        offset: 0.4,
        warnDuration: 1.4,
        activeDuration: 2.1,
        pushDir: -1
      },
      {
        id: "r5_2",
        x: 560,
        topY: 110,
        bottomY: 525,
        width: 44,
        period: 5.8,
        offset: 2.8,
        warnDuration: 1.4,
        activeDuration: 2.1,
        pushDir: 1,
        suppressedBy: "l_spill"
      },
      {
        id: "r5_3",
        x: 710,
        topY: 110,
        bottomY: 525,
        width: 40,
        period: 6.0,
        offset: 4.5,
        warnDuration: 1.4,
        activeDuration: 2.1,
        pushDir: 1
      }
    ]
  };
})(window);

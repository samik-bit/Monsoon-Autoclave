(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});
  MA.Levels = MA.Levels || {};

  MA.Levels.level3 = {
    number: 3,
    name: "Cross-Terrace Cascade",
    subtitle: "Interlocked Sluice Routing Across 3 Terraces",
    objectiveHint: "Flip DIVERT-AB at low tide to route steam between West & East banks!",
    spawn: { x: 240, y: 481 },
    baseWaterY: 590,
    peakWaterY: 468,
    initialTideOffset: 0.2,
    submergeHazardRate: 24,
    platforms: [
      { x: 60, y: 525, w: 1000, h: 20 },
      { x: 100, y: 375, w: 920, h: 20 },
      { x: 130, y: 215, w: 340, h: 20 },
      { x: 650, y: 215, w: 340, h: 20 }
    ],
    ladders: [
      { x: 165, topY: 375, bottomY: 525, w: 34 },
      { x: 560, topY: 375, bottomY: 525, w: 34 },
      { x: 955, topY: 375, bottomY: 525, w: 34 },
      { x: 345, topY: 215, bottomY: 375, w: 34 },
      { x: 775, topY: 215, bottomY: 375, w: 34 }
    ],
    autoclaves: [
      {
        id: "ac1",
        label: "TRAY-A",
        x: 175,
        y: 141,
        safeMin: 56,
        safeMax: 84,
        targetHold: 7.0,
        initialPressure: 18,
        initialSealed: true
      },
      {
        id: "ac2",
        label: "TRAY-B",
        x: 518,
        y: 301,
        safeMin: 54,
        safeMax: 82,
        targetHold: 7.5,
        initialPressure: 26,
        initialSealed: true
      },
      {
        id: "ac3",
        label: "TRAY-C",
        x: 860,
        y: 141,
        safeMin: 56,
        safeMax: 84,
        targetHold: 7.0,
        initialPressure: 18,
        initialSealed: true
      }
    ],
    valves: [
      {
        id: "v_west",
        label: "V-WEST",
        x: 295,
        y: 185,
        initialState: 0,
        targets: ["ac1", "ac2"],
        requiresLever: "l_divert",
        routeKey: "WEST",
        flowScale: 0.9
      },
      {
        id: "v_east",
        label: "V-EAST",
        x: 820,
        y: 185,
        initialState: 0,
        targets: ["ac2", "ac3"],
        requiresLever: "l_divert",
        routeKey: "EAST",
        flowScale: 0.9
      },
      {
        id: "v_mid",
        label: "V-CENTER",
        x: 645,
        y: 342,
        initialState: 0,
        targets: ["ac2"],
        flowScale: 0.85
      }
    ],
    levers: [
      {
        id: "l_divert",
        label: "SLUICE-ROUTE",
        x: 410,
        y: 505,
        role: "divert",
        routeA: "WEST",
        routeB: "EAST",
        initialActive: false
      },
      {
        id: "l_drain",
        label: "SPILLWAY",
        x: 720,
        y: 505,
        role: "drain",
        initialActive: false
      }
    ],
    runoffChutes: [
      {
        id: "r3_1",
        x: 455,
        topY: 120,
        bottomY: 525,
        width: 44,
        period: 6.8,
        offset: 0.8,
        warnDuration: 1.5,
        activeDuration: 2.3,
        pushDir: -1
      },
      {
        id: "r3_2",
        x: 685,
        topY: 120,
        bottomY: 525,
        width: 44,
        period: 6.8,
        offset: 4.2,
        warnDuration: 1.5,
        activeDuration: 2.3,
        pushDir: 1,
        suppressedBy: "l_drain"
      }
    ]
  };
})(window);

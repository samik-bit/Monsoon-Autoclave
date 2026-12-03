(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});
  MA.Levels = MA.Levels || {};

  MA.Levels.level2 = {
    number: 2,
    name: "Dual-Sluice Surge",
    subtitle: "Multi-Node Autoclaves, 10s Lower Submergence & Runoff Chutes",
    objectiveHint: "Lock both lower seals before surge, avoid runoff chutes, sterilize TRAY-A & TRAY-B!",
    spawn: { x: 545, y: 331 },
    baseWaterY: 590,
    peakWaterY: 472,
    initialTideOffset: 0,
    submergeHazardRate: 22,
    platforms: [
      { x: 70, y: 525, w: 980, h: 20 },
      { x: 110, y: 375, w: 900, h: 20 },
      { x: 150, y: 215, w: 320, h: 20 },
      { x: 650, y: 215, w: 320, h: 20 }
    ],
    ladders: [
      { x: 200, topY: 375, bottomY: 525, w: 34 },
      { x: 560, topY: 375, bottomY: 525, w: 34 },
      { x: 920, topY: 375, bottomY: 525, w: 34 },
      { x: 310, topY: 215, bottomY: 375, w: 34 },
      { x: 810, topY: 215, bottomY: 375, w: 34 }
    ],
    autoclaves: [
      {
        id: "ac1",
        label: "TRAY-A",
        x: 195,
        y: 141,
        safeMin: 55,
        safeMax: 84,
        targetHold: 7.0,
        initialPressure: 22,
        initialSealed: false
      },
      {
        id: "ac2",
        label: "TRAY-B",
        x: 840,
        y: 141,
        safeMin: 55,
        safeMax: 84,
        targetHold: 7.0,
        initialPressure: 30,
        initialSealed: false
      }
    ],
    valves: [
      {
        id: "v_main",
        label: "V-MANIFOLD",
        x: 560,
        y: 342,
        initialState: 0,
        targets: ["ac1", "ac2"],
        flowScale: 0.75
      },
      {
        id: "v_left",
        label: "V-LEFT",
        x: 380,
        y: 185,
        initialState: 0,
        targets: ["ac1"],
        flowScale: 1.0
      },
      {
        id: "v_right",
        label: "V-RIGHT",
        x: 740,
        y: 185,
        initialState: 0,
        targets: ["ac2"],
        flowScale: 1.0
      }
    ],
    levers: [
      {
        id: "l_a",
        label: "SEAL-A",
        x: 340,
        y: 505,
        role: "clamp",
        initialActive: false,
        targets: ["ac1"]
      },
      {
        id: "l_b",
        label: "SEAL-B",
        x: 780,
        y: 505,
        role: "clamp",
        initialActive: false,
        targets: ["ac2"]
      }
    ],
    runoffChutes: [
      {
        id: "r2_1",
        x: 470,
        topY: 135,
        bottomY: 525,
        width: 42,
        period: 7.5,
        offset: 1.5,
        warnDuration: 1.7,
        activeDuration: 2.2,
        pushDir: -1
      },
      {
        id: "r2_2",
        x: 650,
        topY: 135,
        bottomY: 525,
        width: 42,
        period: 7.5,
        offset: 5.2,
        warnDuration: 1.7,
        activeDuration: 2.2,
        pushDir: 1
      }
    ]
  };
})(window);

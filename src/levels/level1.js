(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});
  MA.Levels = MA.Levels || {};

  MA.Levels.level1 = {
    number: 1,
    name: "Calm Paddy Terrace",
    subtitle: "Guided Starter — Master Valve Cycling & 10s Tide Window",
    objectiveHint: "Flip Lower Seal Lever -> Climb Up -> Cycle Valve V1 to hold 55-85 PSI!",
    spawn: { x: 160, y: 481 },
    baseWaterY: 590,
    peakWaterY: 486,
    initialTideOffset: 0.5,
    submergeHazardRate: 12,
    platforms: [
      { x: 90, y: 525, w: 940, h: 20 },
      { x: 170, y: 375, w: 780, h: 20 },
      { x: 340, y: 215, w: 440, h: 20 }
    ],
    ladders: [
      { x: 260, topY: 375, bottomY: 525, w: 34 },
      { x: 840, topY: 375, bottomY: 525, w: 34 },
      { x: 560, topY: 215, bottomY: 375, w: 34 }
    ],
    autoclaves: [
      {
        id: "ac1",
        label: "TRAY-A",
        x: 610,
        y: 141,
        safeMin: 55,
        safeMax: 85,
        targetHold: 6.5,
        initialPressure: 20,
        initialSealed: false
      }
    ],
    valves: [
      {
        id: "v1",
        label: "VALVE-1",
        x: 430,
        y: 185,
        initialState: 0,
        targets: ["ac1"],
        flowScale: 1.0
      },
      {
        id: "v2",
        label: "BLEED-1",
        x: 430,
        y: 342,
        initialState: 0,
        targets: ["ac1"],
        flowScale: 0.75
      }
    ],
    levers: [
      {
        id: "l1",
        label: "SEAL-A",
        x: 560,
        y: 505,
        role: "clamp",
        initialActive: false,
        targets: ["ac1"]
      }
    ],
    runoffChutes: [],
    guides: [
      {
        x: 560,
        y: 445,
        text: "Step 1: Flip SEAL-A lever [E/Click] before the 10s surge!",
        condition: (s) => s.autoclaves[0] && !s.autoclaves[0].sealed
      },
      {
        x: 430,
        y: 112,
        text: "Step 2: Climb up & cycle VALVE-1 to LOW/HIGH to enter green band",
        condition: (s) =>
          s.autoclaves[0] &&
          s.autoclaves[0].sealed &&
          !s.autoclaves[0].inSafeBand &&
          s.autoclaves[0].pressure < s.autoclaves[0].safeMin
      },
      {
        x: 650,
        y: 112,
        text: "Step 3: Cycle to OFF or VENT to hold 55-85 PSI until 100%!",
        condition: (s) =>
          s.autoclaves[0] &&
          (s.autoclaves[0].inSafeBand ||
            s.autoclaves[0].pressure > s.autoclaves[0].safeMax)
      }
    ]
  };
})(window);

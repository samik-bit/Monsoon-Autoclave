(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});
  MA.Levels = MA.Levels || {};

  MA.Levels.level4 = {
    number: 4,
    name: "Monsoon Bottleneck",
    subtitle: "Shared High-Output Boiler & Dual Lower Sump Seals",
    objectiveHint: "Seal both lower sumps before surge, then balance V-BOILER against V-A/B/C!",
    spawn: { x: 545, y: 331 },
    baseWaterY: 590,
    peakWaterY: 465,
    initialTideOffset: 0.5,
    submergeHazardRate: 26,
    platforms: [
      { x: 60, y: 525, w: 390, h: 20 },
      { x: 670, y: 525, w: 390, h: 20 },
      { x: 85, y: 375, w: 950, h: 20 },
      { x: 130, y: 215, w: 860, h: 20 }
    ],
    ladders: [
      { x: 170, topY: 375, bottomY: 525, w: 34 },
      { x: 400, topY: 375, bottomY: 525, w: 34 },
      { x: 720, topY: 375, bottomY: 525, w: 34 },
      { x: 950, topY: 375, bottomY: 525, w: 34 },
      { x: 310, topY: 215, bottomY: 375, w: 34 },
      { x: 810, topY: 215, bottomY: 375, w: 34 }
    ],
    autoclaves: [
      {
        id: "ac1",
        label: "TRAY-A",
        x: 165,
        y: 141,
        safeMin: 58,
        safeMax: 84,
        targetHold: 7.5,
        initialPressure: 24,
        initialSealed: false
      },
      {
        id: "ac2",
        label: "TRAY-B",
        x: 518,
        y: 141,
        safeMin: 58,
        safeMax: 84,
        targetHold: 7.5,
        initialPressure: 34,
        initialSealed: false
      },
      {
        id: "ac3",
        label: "TRAY-C",
        x: 870,
        y: 141,
        safeMin: 58,
        safeMax: 84,
        targetHold: 7.5,
        initialPressure: 20,
        initialSealed: false
      }
    ],
    valves: [
      {
        id: "v_boiler",
        label: "V-BOILER",
        x: 560,
        y: 342,
        initialState: 0,
        targets: ["ac1", "ac2", "ac3"],
        flowScale: 0.72
      },
      {
        id: "v_a",
        label: "V-TRIM-A",
        x: 270,
        y: 185,
        initialState: 0,
        targets: ["ac1"],
        flowScale: 0.9
      },
      {
        id: "v_b",
        label: "V-TRIM-B",
        x: 635,
        y: 185,
        initialState: 0,
        targets: ["ac2"],
        flowScale: 0.9
      },
      {
        id: "v_c",
        label: "V-TRIM-C",
        x: 840,
        y: 185,
        initialState: 0,
        targets: ["ac3"],
        flowScale: 0.9
      }
    ],
    levers: [
      {
        id: "l_west",
        label: "SEAL-AB",
        x: 285,
        y: 505,
        role: "clamp",
        initialActive: false,
        targets: ["ac1", "ac2"]
      },
      {
        id: "l_east",
        label: "SEAL-C",
        x: 835,
        y: 505,
        role: "clamp",
        initialActive: false,
        targets: ["ac3"]
      }
    ],
    runoffChutes: []
  };
})(window);

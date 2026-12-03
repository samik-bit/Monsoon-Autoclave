(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});
  const PROGRESS_KEY = "monsoon_autoclave_progress_v1";

  MA.loadProgress = function () {
    try {
      const raw = root.localStorage && root.localStorage.getItem(PROGRESS_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return {
        unlockedLevels: Math.max(1, Math.min(5, Number(parsed.unlockedLevels) || 1)),
        completedLevels: parsed.completedLevels || {},
        levelBestTimes: parsed.levelBestTimes || {}
      };
    } catch (_err) {
      return null;
    }
  };

  MA.saveProgress = function (state) {
    try {
      if (!root.localStorage) return;
      root.localStorage.setItem(
        PROGRESS_KEY,
        JSON.stringify({
          unlockedLevels: state.unlockedLevels,
          completedLevels: state.completedLevels,
          levelBestTimes: state.levelBestTimes
        })
      );
    } catch (_err) {
      // Ignore storage errors in restricted environments
    }
  };

  MA.createInitialState = function () {
    const saved = MA.loadProgress();
    return {
      screen: MA.SCREENS.TITLE,
      currentLevelIndex: 0,
      unlockedLevels: saved ? saved.unlockedLevels : 1,
      completedLevels: saved ? saved.completedLevels : {},
      levelBestTimes: saved ? saved.levelBestTimes : {},
      elapsedLevelTime: 0,
      totalCampaignTime: 0,
      failReason: "",
      muted: false,
      hoveredControlId: null,
      nearestControlId: null,
      activeHint: "",
      rainDrops: [],
      particles: [],
      level: null,
      player: null,
      autoclaves: [],
      valves: [],
      levers: [],
      runoffChutes: [],
      monsoon: {
        cycleTimer: 0,
        waterY: MA.MONSOON.BASE_WATER_Y,
        phase: "LOW_TIDE",
        surgeWarning: false,
        spillwayTimer: 0,
        wavePhase: 0
      },
      stats: {
        valveCycles: 0,
        leverFlips: 0,
        runoffHits: 0
      }
    };
  };

  MA.buildLevelRuntime = function (state, levelDef) {
    state.level = levelDef;
    state.elapsedLevelTime = 0;
    state.failReason = "";
    state.activeHint = "";
    state.hoveredControlId = null;
    state.nearestControlId = null;
    state.particles = [];
    state.stats = {
      valveCycles: 0,
      leverFlips: 0,
      runoffHits: 0
    };

    state.player = {
      x: levelDef.spawn.x,
      y: levelDef.spawn.y,
      vx: 0,
      vy: 0,
      w: MA.PHYSICS.PLAYER_WIDTH,
      h: MA.PHYSICS.PLAYER_HEIGHT,
      facing: 1,
      onGround: false,
      onLadder: false,
      inWater: false,
      floodExposure: 0,
      knockbackTimer: 0,
      invulnTimer: 0,
      animTime: 0,
      interactFlash: 0,
      targetMoveX: null
    };

    state.autoclaves = levelDef.autoclaves.map((a) => ({
      id: a.id,
      label: a.label,
      x: a.x,
      y: a.y,
      w: 84,
      h: 74,
      pressure: a.initialPressure || 15,
      safeMin: a.safeMin,
      safeMax: a.safeMax,
      targetHold: a.targetHold,
      sterilizeProgress: 0,
      sterilized: false,
      sealed: a.initialSealed !== undefined ? a.initialSealed : true,
      overpressureTimer: 0,
      inSafeBand: false,
      netFlow: 0,
      steamPulse: 0
    }));

    state.valves = levelDef.valves.map((v) => ({
      id: v.id,
      kind: "valve",
      label: v.label,
      x: v.x,
      y: v.y,
      stateIndex: v.initialState || 0,
      targets: v.targets.slice(),
      requiresLever: v.requiresLever || null,
      routeKey: v.routeKey || null,
      flowScale: v.flowScale !== undefined ? v.flowScale : 1.0,
      submerged: false,
      spinAnim: 0
    }));

    state.levers = levelDef.levers.map((l) => ({
      id: l.id,
      kind: "lever",
      label: l.label,
      x: l.x,
      y: l.y,
      role: l.role,
      active: Boolean(l.initialActive),
      targets: (l.targets || []).slice(),
      routeA: l.routeA || "A",
      routeB: l.routeB || "B",
      submerged: false,
      flipAnim: 0
    }));

    state.runoffChutes = (levelDef.runoffChutes || []).map((c) => ({
      id: c.id,
      x: c.x,
      topY: c.topY,
      bottomY: c.bottomY,
      width: c.width || 44,
      period: c.period || 8.0,
      offset: c.offset || 0,
      warnDuration: c.warnDuration || 1.6,
      activeDuration: c.activeDuration || 2.3,
      timer: c.offset || 0,
      state: "IDLE",
      pushDir: c.pushDir || 1,
      suppressedBy: c.suppressedBy || null
    }));

    const startWaterY = levelDef.baseWaterY || MA.MONSOON.BASE_WATER_Y;
    state.monsoon = {
      cycleTimer: levelDef.initialTideOffset || 0,
      waterY: startWaterY,
      phase: "LOW_TIDE",
      surgeWarning: false,
      spillwayTimer: 0,
      wavePhase: 0
    };

    if (state.rainDrops.length === 0) {
      for (let i = 0; i < 85; i++) {
        state.rainDrops.push({
          x: Math.random() * MA.CANVAS.WIDTH,
          y: Math.random() * MA.CANVAS.HEIGHT,
          len: 10 + Math.random() * 14,
          speed: 380 + Math.random() * 200
        });
      }
    }
  };
})(window);

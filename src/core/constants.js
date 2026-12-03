(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});

  MA.CANVAS = {
    WIDTH: 1120,
    HEIGHT: 660,
    HUD_TOP: 68,
    BASIN_FLOOR_Y: 604
  };

  MA.TIERS = {
    UPPER_Y: 215,
    MID_Y: 375,
    LOWER_Y: 525
  };

  MA.PHYSICS = {
    PLAYER_WIDTH: 28,
    PLAYER_HEIGHT: 44,
    MOVE_SPEED: 245,
    SUBMERGED_SPEED_MULT: 0.56,
    CLIMB_SPEED: 205,
    GRAVITY: 1150,
    MAX_FALL_SPEED: 620,
    INTERACT_RADIUS: 68,
    KNOCKBACK_DURATION: 0.38,
    INVULN_DURATION: 1.05
  };

  MA.VALVE_STATES = [
    { key: "CLOSED", label: "OFF", rate: 0, color: "#64748b", angle: -Math.PI * 0.5 },
    { key: "LOW", label: "LOW", rate: 7.5, color: "#38bdf8", angle: 0 },
    { key: "HIGH", label: "HIGH", rate: 16.0, color: "#f59e0b", angle: Math.PI * 0.5 },
    { key: "VENT", label: "VENT", rate: -15.5, color: "#3dd68c", angle: Math.PI }
  ];

  MA.AUTOCLAVE = {
    MIN_PSI: 0,
    MAX_PSI: 120,
    CRITICAL_PSI: 102,
    OVERPRESSURE_FAIL_TIME: 3.6,
    PASSIVE_COOLING_UNSEALED: 4.5,
    PASSIVE_COOLING_SEALED: 1.8
  };

  MA.MONSOON = {
    CYCLE_SECONDS: 10.0,
    LOW_TIDE_END: 4.4,
    SURGE_END: 5.9,
    HIGH_TIDE_END: 8.8,
    BASE_WATER_Y: 590,
    PEAK_WATER_Y: 470,
    SPILLWAY_DROP_PX: 32,
    SUBMERGE_DAMAGE_RATE: 22.0,
    EXPOSURE_RECOVERY_RATE: 10.5
  };

  MA.PALETTE = {
    SKY_TOP: "#0b1821",
    SKY_BOTTOM: "#1b3340",
    MOUNTAIN_FAR: "#132630",
    MOUNTAIN_NEAR: "#18333e",
    PADDY_TERRACE: "#2d5a43",
    PADDY_TERRACE_TOP: "#3f7d58",
    STONE_SLUICE: "#465863",
    STONE_HIGHLIGHT: "#687f8d",
    WATER_DEEP: "rgba(21, 94, 117, 0.78)",
    WATER_FOAM: "rgba(125, 211, 252, 0.85)",
    RUNOFF_CORE: "#38bdf8",
    SAFE_GREEN: "#3dd68c",
    WARN_AMBER: "#f5b942",
    DANGER_RED: "#f87171",
    BRASS: "#d4a656",
    IRON: "#364652"
  };

  MA.SCREENS = {
    TITLE: "title",
    PLAYING: "playing",
    PAUSED: "paused",
    LEVEL_CLEAR: "level_clear",
    GAME_OVER: "game_over",
    CAMPAIGN_WIN: "campaign_win",
    LEVEL_SELECT: "level_select"
  };
})(window);

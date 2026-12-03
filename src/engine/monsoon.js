(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});

  function smoothstep(t) {
    const c = Math.max(0, Math.min(1, t));
    return c * c * (3 - 2 * c);
  }

  MA.Monsoon = {
    updateTide(state, dt) {
      const m = state.monsoon;
      const level = state.level;
      const prevWarn = m.surgeWarning;

      m.cycleTimer = (m.cycleTimer + dt) % MA.MONSOON.CYCLE_SECONDS;
      m.wavePhase += dt * 3.2;

      if (m.spillwayTimer > 0) {
        m.spillwayTimer = Math.max(0, m.spillwayTimer - dt);
        if (m.spillwayTimer === 0) {
          for (let i = 0; i < state.levers.length; i++) {
            if (state.levers[i].role === "drain") {
              state.levers[i].active = false;
            }
          }
        }
      }

      const baseY = (level && level.baseWaterY) || MA.MONSOON.BASE_WATER_Y;
      let peakY = (level && level.peakWaterY) || MA.MONSOON.PEAK_WATER_Y;
      if (m.spillwayTimer > 0) {
        peakY = Math.min(baseY - 12, peakY + MA.MONSOON.SPILLWAY_DROP_PX);
      }

      const t = m.cycleTimer;
      let ratio = 0;

      if (t < MA.MONSOON.LOW_TIDE_END) {
        m.phase = "LOW_TIDE";
        ratio = 0;
      } else if (t < MA.MONSOON.SURGE_END) {
        m.phase = "SURGE";
        ratio = smoothstep(
          (t - MA.MONSOON.LOW_TIDE_END) / (MA.MONSOON.SURGE_END - MA.MONSOON.LOW_TIDE_END)
        );
      } else if (t < MA.MONSOON.HIGH_TIDE_END) {
        m.phase = "HIGH_TIDE";
        ratio = 1;
      } else {
        m.phase = "EBB";
        ratio =
          1 -
          smoothstep(
            (t - MA.MONSOON.HIGH_TIDE_END) /
              (MA.MONSOON.CYCLE_SECONDS - MA.MONSOON.HIGH_TIDE_END)
          );
      }

      m.waterY = baseY + (peakY - baseY) * ratio;
      m.surgeWarning = t >= 3.0 && t < MA.MONSOON.SURGE_END;
      if (!prevWarn && m.surgeWarning) {
        MA.Sound.playSurgeWarning();
      }
    }
  };
})(window);

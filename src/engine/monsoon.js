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
    },

    updateSubmergence(state, dt) {
      const waterY = state.monsoon.waterY;
      const level = state.level;
      const submergeDepthPenalty =
        level && level.submergeHazardRate !== undefined
          ? level.submergeHazardRate
          : MA.MONSOON.SUBMERGE_DAMAGE_RATE;

      for (let i = 0; i < state.levers.length; i++) {
        const lever = state.levers[i];
        lever.submerged = waterY <= lever.y + 4;
      }

      for (let i = 0; i < state.valves.length; i++) {
        const valve = state.valves[i];
        valve.submerged = waterY <= valve.y + 4;
      }

      const player = state.player;
      if (!player) return null;

      const waistY = player.y + player.h * 0.48;
      player.inWater = waterY < player.y + player.h - 4;

      if (waterY <= waistY) {
        player.floodExposure = Math.min(
          100,
          player.floodExposure + submergeDepthPenalty * dt
        );
        if (Math.random() < dt * 6) {
          MA.Controls.spawnSteamBurst(state, player.x + player.w * 0.5, waterY, 1, "#7dd3fc");
        }
      } else {
        player.floodExposure = Math.max(
          0,
          player.floodExposure - MA.MONSOON.EXPOSURE_RECOVERY_RATE * dt
        );
      }

      if (player.floodExposure >= 100) {
        return {
          status: "FAIL",
          reason: "Submerged in rising monsoon tide on the lower sluice terrace!"
        };
      }
      return null;
    }
  };
})(window);

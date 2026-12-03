(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});

  MA.Autoclave = {
    computeNetFlow(state, ac) {
      let inflow = 0;
      for (let i = 0; i < state.valves.length; i++) {
        const valve = state.valves[i];
        if (!MA.Controls.isValveActiveForAutoclave(state, valve, ac.id)) {
          continue;
        }
        const spec = MA.Controls.getValveSpec(valve);
        inflow += spec.rate * valve.flowScale;
      }

      const coolingBase = ac.sealed
        ? MA.AUTOCLAVE.PASSIVE_COOLING_SEALED
        : MA.AUTOCLAVE.PASSIVE_COOLING_UNSEALED;
      const pressureFactor = Math.min(1, ac.pressure / 20);
      return inflow - coolingBase * pressureFactor;
    },

    updateThermodynamics(state, dt) {
      for (let i = 0; i < state.autoclaves.length; i++) {
        const ac = state.autoclaves[i];
        ac.netFlow = this.computeNetFlow(state, ac);
        ac.pressure = Math.max(
          MA.AUTOCLAVE.MIN_PSI,
          Math.min(MA.AUTOCLAVE.MAX_PSI, ac.pressure + ac.netFlow * dt)
        );
        ac.inSafeBand = ac.pressure >= ac.safeMin && ac.pressure <= ac.safeMax;
        if (ac.inSafeBand && ac.sealed && !ac.sterilized) {
          ac.steamPulse += dt * 4.5;
        }
      }
    },

    updateSterilization(state, dt) {
      let sterilizedCount = 0;

      for (let i = 0; i < state.autoclaves.length; i++) {
        const ac = state.autoclaves[i];

        if (ac.pressure >= MA.AUTOCLAVE.CRITICAL_PSI) {
          ac.overpressureTimer += dt;
          if (Math.random() < dt * 8) {
            MA.Controls.spawnSteamBurst(state, ac.x + ac.w * 0.5, ac.y, 2, "#f87171");
          }
          if (ac.overpressureTimer >= MA.AUTOCLAVE.OVERPRESSURE_FAIL_TIME) {
            return {
              status: "FAIL",
              reason: `${ac.label} ruptured from sustained overpressure (> ${MA.AUTOCLAVE.CRITICAL_PSI} PSI)!`
            };
          }
        } else {
          ac.overpressureTimer = Math.max(0, ac.overpressureTimer - dt * 1.6);
        }

        if (!ac.sterilized && ac.sealed && ac.inSafeBand) {
          ac.sterilizeProgress = Math.min(1, ac.sterilizeProgress + dt / ac.targetHold);
          if (ac.sterilizeProgress >= 1) {
            ac.sterilized = true;
            MA.Sound.playTraySterilized();
            MA.Controls.spawnSteamBurst(state, ac.x + ac.w * 0.5, ac.y - 6, 14, "#3dd68c");
            state.activeHint = `${ac.label} sealed tray sterilized!`;
          }
        }

        if (ac.sterilized) {
          sterilizedCount += 1;
        }
      }

      if (state.autoclaves.length > 0 && sterilizedCount === state.autoclaves.length) {
        return { status: "WIN", reason: "All sealed trays sterilized within safe pressure bands!" };
      }

      return { status: "ACTIVE", reason: "" };
    }
  };
})(window);

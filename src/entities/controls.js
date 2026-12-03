(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});

  MA.Controls = {
    getValveSpec(valve) {
      return MA.VALVE_STATES[valve.stateIndex % MA.VALVE_STATES.length];
    },

    isValveActiveForAutoclave(state, valve, autoclaveId) {
      if (!valve.targets.includes(autoclaveId)) return false;

      if (valve.requiresLever) {
        const lever = state.levers.find((l) => l.id === valve.requiresLever);
        if (lever) {
          if (lever.role === "divert") {
            const currentRoute = lever.active ? lever.routeB : lever.routeA;
            if (valve.routeKey && valve.routeKey !== currentRoute) {
              return false;
            }
          } else if (!lever.active) {
            return false;
          }
        }
      }
      return true;
    },

    cycleValve(state, valve, dir) {
      if (valve.submerged) {
        MA.Sound.playBlocked();
        state.activeHint = `${valve.label} is submerged! Wait for ebb tide.`;
        return false;
      }

      const step = dir < 0 ? -1 : 1;
      const total = MA.VALVE_STATES.length;
      valve.stateIndex = (valve.stateIndex + step + total) % total;
      valve.spinAnim = 1.0;
      state.stats.valveCycles += 1;
      if (state.player) {
        state.player.interactFlash = 0.25;
      }

      const spec = this.getValveSpec(valve);
      if (spec.key === "VENT") {
        MA.Sound.playSteamVent();
        this.spawnSteamBurst(state, valve.x, valve.y - 10, 10, "#3dd68c");
      } else {
        MA.Sound.playValveCycle(valve.stateIndex);
      }

      state.activeHint = `${valve.label} cycled to ${spec.label} (${spec.rate >= 0 ? "+" : ""}${spec.rate} PSI/s)`;
      return true;
    },

    spawnSteamBurst(state, x, y, count, color) {
      for (let i = 0; i < count; i++) {
        state.particles.push({
          x: x + (Math.random() - 0.5) * 16,
          y: y + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 55,
          vy: -40 - Math.random() * 65,
          life: 0.45 + Math.random() * 0.35,
          maxLife: 0.8,
          size: 4 + Math.random() * 6,
          color: color || "rgba(226, 242, 250, 0.8)"
        });
      }
    },

    updateAnimations(state, dt) {
      for (let i = 0; i < state.valves.length; i++) {
        const v = state.valves[i];
        if (v.spinAnim > 0) v.spinAnim = Math.max(0, v.spinAnim - dt * 4);
      }
    }
  };
})(window);

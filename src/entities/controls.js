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

    flipLever(state, lever) {
      if (lever.submerged) {
        MA.Sound.playBlocked();
        state.activeHint = `${lever.label} submerged! Wait for low tide (10s cycle).`;
        return false;
      }

      lever.active = !lever.active;
      lever.flipAnim = 1.0;
      state.stats.leverFlips += 1;
      if (state.player) {
        state.player.interactFlash = 0.25;
      }

      MA.Sound.playLeverFlip(lever.active);
      this.applyLeverRole(state, lever);
      return true;
    },

    applyLeverRole(state, lever) {
      if (lever.role === "clamp") {
        for (let i = 0; i < state.autoclaves.length; i++) {
          const ac = state.autoclaves[i];
          if (lever.targets.includes(ac.id)) {
            ac.sealed = lever.active;
          }
        }
        state.activeHint = `${lever.label}: Tray Seal ${lever.active ? "LOCKED" : "OPEN"}`;
      } else if (lever.role === "divert") {
        const route = lever.active ? lever.routeB : lever.routeA;
        state.activeHint = `${lever.label}: Steam routed to Bank ${route}`;
      } else if (lever.role === "drain") {
        if (lever.active) {
          state.monsoon.spillwayTimer = 7.5;
          state.activeHint = `${lever.label}: Spillway OPEN — flood crest lowered!`;
          this.spawnSteamBurst(state, lever.x, lever.y, 8, "#38bdf8");
        } else {
          state.monsoon.spillwayTimer = 0;
          state.activeHint = `${lever.label}: Spillway CLOSED`;
        }
      }
    },

    interactById(state, controlId, dir) {
      const valve = state.valves.find((v) => v.id === controlId);
      if (valve) return this.cycleValve(state, valve, dir || 1);
      const lever = state.levers.find((l) => l.id === controlId);
      if (lever) return this.flipLever(state, lever);
      return false;
    },

    updateAnimations(state, dt) {
      for (let i = 0; i < state.valves.length; i++) {
        const v = state.valves[i];
        if (v.spinAnim > 0) v.spinAnim = Math.max(0, v.spinAnim - dt * 4);
      }
      for (let i = 0; i < state.levers.length; i++) {
        const l = state.levers[i];
        if (l.flipAnim > 0) l.flipAnim = Math.max(0, l.flipAnim - dt * 5);
      }
    }
  };
})(window);

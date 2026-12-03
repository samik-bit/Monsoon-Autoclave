(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});

  MA.Runoff = {
    updateChutes(state, dt) {
      const chutes = state.runoffChutes;
      for (let i = 0; i < chutes.length; i++) {
        const chute = chutes[i];
        if (chute.suppressedBy && state.monsoon.spillwayTimer > 0) {
          chute.state = "IDLE";
          continue;
        }

        chute.timer = (chute.timer + dt) % chute.period;
        const activeStart = chute.period - chute.activeDuration;
        const warnStart = Math.max(0, activeStart - chute.warnDuration);

        if (chute.timer >= activeStart) {
          chute.state = "ACTIVE";
          if (Math.random() < dt * 26) {
            state.particles.push({
              x: chute.x + (Math.random() - 0.5) * chute.width,
              y: chute.topY + Math.random() * (chute.bottomY - chute.topY),
              vx: chute.pushDir * (20 + Math.random() * 45),
              vy: 140 + Math.random() * 140,
              life: 0.25 + Math.random() * 0.25,
              maxLife: 0.5,
              size: 3 + Math.random() * 4,
              color: "rgba(125, 211, 252, 0.85)"
            });
          }
        } else if (chute.timer >= warnStart) {
          chute.state = "WARN";
        } else {
          chute.state = "IDLE";
        }
      }
    },

    updateParticles(state, dt) {
      for (let i = state.particles.length - 1; i >= 0; i--) {
        const p = state.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
        if (p.life <= 0) {
          state.particles.splice(i, 1);
        }
      }
    }
  };
})(window);

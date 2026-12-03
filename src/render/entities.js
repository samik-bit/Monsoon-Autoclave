(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});

  MA.RenderEntities = {
    drawPipes(ctx, state) {
      for (let i = 0; i < state.valves.length; i++) {
        const valve = state.valves[i];
        const spec = MA.Controls.getValveSpec(valve);

        for (let t = 0; t < valve.targets.length; t++) {
          const ac = state.autoclaves.find((a) => a.id === valve.targets[t]);
          if (!ac) continue;

          const active = MA.Controls.isValveActiveForAutoclave(state, valve, ac.id);
          const ax = ac.x + ac.w * 0.5;
          const ay = ac.y + ac.h * 0.5;
          const midX = (valve.x + ax) * 0.5;

          ctx.save();
          ctx.lineCap = "round";
          ctx.lineJoin = "round";

          // Outer pipe casing
          ctx.strokeStyle = "#1e2e38";
          ctx.lineWidth = 8;
          ctx.beginPath();
          ctx.moveTo(valve.x, valve.y);
          ctx.lineTo(midX, valve.y);
          ctx.lineTo(midX, ay);
          ctx.lineTo(ax, ay);
          ctx.stroke();

          // Inner flow core
          ctx.strokeStyle = !active
            ? "#2d404b"
            : spec.key === "CLOSED"
            ? "#475569"
            : spec.color;
          ctx.lineWidth = active && spec.key !== "CLOSED" ? 4 : 2.5;
          if (!active) ctx.setLineDash([5, 6]);
          ctx.beginPath();
          ctx.moveTo(valve.x, valve.y);
          ctx.lineTo(midX, valve.y);
          ctx.lineTo(midX, ay);
          ctx.lineTo(ax, ay);
          ctx.stroke();
          ctx.restore();
        }
      }
    },

    drawAutoclaves(ctx, state) {
      for (let i = 0; i < state.autoclaves.length; i++) {
        const ac = state.autoclaves[i];
        const cx = ac.x + ac.w * 0.5;

        // Chamber body
        ctx.fillStyle = MA.PALETTE.IRON;
        ctx.strokeStyle = ac.sterilized
          ? MA.PALETTE.SAFE_GREEN
          : ac.overpressureTimer > 0.2
          ? MA.PALETTE.DANGER_RED
          : MA.PALETTE.BRASS;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(ac.x, ac.y, ac.w, ac.h, 10);
        ctx.fill();
        ctx.stroke();

        // Top pressure dome
        ctx.fillStyle = "#4d606d";
        ctx.fillRect(ac.x + 18, ac.y - 8, ac.w - 36, 8);

        // Sealed Tray Viewport
        const trayX = ac.x + 14;
        const trayY = ac.y + 34;
        const trayW = ac.w - 28;
        const trayH = 22;
        ctx.fillStyle = "#101e26";
        ctx.fillRect(trayX, trayY, trayW, trayH);

        // Sterilization fill inside tray window
        const fillColor = ac.sterilized
          ? "#3dd68c"
          : ac.inSafeBand && ac.sealed
          ? "#38bdf8"
          : "#64748b";
        ctx.fillStyle = fillColor;
        ctx.fillRect(trayX + 2, trayY + 2, (trayW - 4) * ac.sterilizeProgress, trayH - 4);

        // Tray bars / lock indicator
        ctx.strokeStyle = ac.sealed ? "#d4a656" : "#f87171";
        ctx.lineWidth = 2;
        ctx.strokeRect(trayX, trayY, trayW, trayH);

        // Label & Seal state
        ctx.fillStyle = "#e6f1f5";
        ctx.font = "bold 11px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(ac.label, cx, ac.y + 15);

        ctx.font = "bold 10px Consolas, monospace";
        ctx.fillStyle = ac.sterilized
          ? "#3dd68c"
          : ac.sealed
          ? "#cbd5e1"
          : "#fca5a5";
        const trayText = ac.sterilized
          ? "STERILE"
          : ac.sealed
          ? `${Math.round(ac.sterilizeProgress * 100)}%`
          : "UNSEALED";
        ctx.fillText(trayText, cx, trayY + 15);

        // Pressure Bar Gauge right above autoclave
        const gx = ac.x - 4;
        const gy = ac.y - 26;
        const gw = ac.w + 8;
        const gh = 12;

        ctx.fillStyle = "#0e1b22";
        ctx.fillRect(gx, gy, gw, gh);

        const safeStartX = gx + (ac.safeMin / MA.AUTOCLAVE.MAX_PSI) * gw;
        const safeWidth = ((ac.safeMax - ac.safeMin) / MA.AUTOCLAVE.MAX_PSI) * gw;
        ctx.fillStyle = "rgba(61, 214, 140, 0.38)";
        ctx.fillRect(safeStartX, gy + 1, safeWidth, gh - 2);

        const critX = gx + (MA.AUTOCLAVE.CRITICAL_PSI / MA.AUTOCLAVE.MAX_PSI) * gw;
        ctx.fillStyle = "rgba(248, 113, 113, 0.45)";
        ctx.fillRect(critX, gy + 1, gx + gw - critX, gh - 2);

        const needleX = gx + (ac.pressure / MA.AUTOCLAVE.MAX_PSI) * gw;
        ctx.fillStyle = ac.overpressureTimer > 0.1
          ? "#f87171"
          : ac.inSafeBand
          ? "#3dd68c"
          : "#f8fafc";
        ctx.fillRect(needleX - 2, gy - 2, 4, gh + 4);

        ctx.strokeStyle = "#64748b";
        ctx.lineWidth = 1;
        ctx.strokeRect(gx, gy, gw, gh);

        ctx.fillStyle = "#e2e8f0";
        ctx.font = "bold 10px Consolas, monospace";
        ctx.fillText(`${Math.round(ac.pressure)} PSI`, cx, gy - 4);
      }
    },

    drawValves(ctx, state) {
      for (let i = 0; i < state.valves.length; i++) {
        const v = state.valves[i];
        const spec = MA.Controls.getValveSpec(v);
        const isTarget =
          state.nearestControlId === v.id || state.hoveredControlId === v.id;

        ctx.save();
        ctx.translate(v.x, v.y);

        if (isTarget) {
          ctx.strokeStyle = v.submerged ? "#f87171" : "#38bdf8";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(0, 0, 24, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Valve wheel
        ctx.rotate(spec.angle + v.spinAnim * Math.PI * 0.5);
        ctx.fillStyle = "#1e293b";
        ctx.strokeStyle = v.submerged ? "#64748b" : spec.color;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Wheel spokes
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-13, 0);
        ctx.lineTo(13, 0);
        ctx.moveTo(0, -13);
        ctx.lineTo(0, 13);
        ctx.stroke();
        ctx.restore();

        // Label and state pill
        ctx.textAlign = "center";
        ctx.font = "bold 10px Segoe UI, sans-serif";
        ctx.fillStyle = "#cbd5e1";
        ctx.fillText(v.label, v.x, v.y - 24);

        ctx.fillStyle = v.submerged ? "#f87171" : spec.color;
        ctx.font = "bold 10px Consolas, monospace";
        ctx.fillText(v.submerged ? "SUBMERGED" : spec.label, v.x, v.y + 28);
      }
    },

    drawLevers(ctx, state) {
      for (let i = 0; i < state.levers.length; i++) {
        const l = state.levers[i];
        const isTarget =
          state.nearestControlId === l.id || state.hoveredControlId === l.id;

        ctx.save();
        ctx.translate(l.x, l.y);

        if (isTarget) {
          ctx.strokeStyle = l.submerged ? "#f87171" : "#f5b942";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(0, -6, 25, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Base bracket
        ctx.fillStyle = "#334155";
        ctx.fillRect(-14, 2, 28, 10);

        // Lever arm
        const tilt = l.active ? 0.52 : -0.52;
        ctx.rotate(tilt);
        ctx.strokeStyle = l.submerged ? "#64748b" : "#e2e8f0";
        ctx.lineWidth = 5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(0, 4);
        ctx.lineTo(0, -22);
        ctx.stroke();

        // Lever knob
        ctx.fillStyle = l.submerged
          ? "#ef4444"
          : l.active
          ? "#3dd68c"
          : "#f5b942";
        ctx.beginPath();
        ctx.arc(0, -24, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Text readout
        ctx.textAlign = "center";
        ctx.font = "bold 10px Segoe UI, sans-serif";
        ctx.fillStyle = "#e2e8f0";
        ctx.fillText(l.label, l.x, l.y - 34);

        let stateLabel = l.active ? "ON" : "OFF";
        if (l.role === "divert") {
          stateLabel = `ROUTE ${l.active ? l.routeB : l.routeA}`;
        } else if (l.role === "clamp") {
          stateLabel = l.active ? "SEALED" : "OPEN";
        } else if (l.role === "drain") {
          stateLabel = l.active ? "DRAINING" : "CLOSED";
        }

        ctx.fillStyle = l.submerged
          ? "#fca5a5"
          : l.active
          ? "#3dd68c"
          : "#fcd34d";
        ctx.font = "bold 10px Consolas, monospace";
        ctx.fillText(l.submerged ? "SUBMERGED" : stateLabel, l.x, l.y + 24);
      }
    },

    drawPlayer(ctx, state) {
      const p = state.player;
      if (!p) return;
      if (p.invulnTimer > 0 && Math.floor(p.invulnTimer * 14) % 2 === 0) {
        return;
      }

      const pose = MA.Player.getPose(p);
      const cx = p.x + p.w * 0.5;
      const stride = pose === "walk" || pose === "climb" ? Math.sin(p.animTime) * 4 : 0;

      ctx.save();
      ctx.translate(cx, p.y);

      // Boots / legs
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(-9 + stride * 0.4, p.h - 12, 7, 12);
      ctx.fillRect(2 - stride * 0.4, p.h - 12, 7, 12);

      // Monsoon raincoat torso
      ctx.fillStyle = p.interactFlash > 0 ? "#fde047" : "#f59e0b";
      ctx.beginPath();
      ctx.roundRect(-11, 13, 22, 21, 5);
      ctx.fill();

      // Head
      ctx.fillStyle = "#f1c27d";
      ctx.beginPath();
      ctx.arc(0, 9, 8, 0, Math.PI * 2);
      ctx.fill();

      // Paddy brimmed hat
      ctx.fillStyle = "#b45309";
      ctx.beginPath();
      ctx.moveTo(-14, 5);
      ctx.lineTo(14, 5);
      ctx.lineTo(7, -4);
      ctx.lineTo(-7, -4);
      ctx.closePath();
      ctx.fill();

      // Visor eye indicator showing facing
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(p.facing > 0 ? 3 : -6, 7, 3, 3);

      ctx.restore();
    },

    drawParticles(ctx, state) {
      for (let i = 0; i < state.particles.length; i++) {
        const pt = state.particles[i];
        const alpha = Math.max(0, pt.life / pt.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  };
})(window);

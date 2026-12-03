(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});

  MA.RenderHUD = {
    drawTopBar(ctx, state) {
      const level = state.level;
      if (!level) return;

      const W = MA.CANVAS.WIDTH;
      ctx.save();
      ctx.fillStyle = "rgba(10, 22, 29, 0.88)";
      ctx.strokeStyle = "rgba(108, 91, 62, 0.65)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(14, 10, W - 28, 54, 10);
      ctx.fill();
      ctx.stroke();

      // Stage Title & Clock
      ctx.textAlign = "left";
      ctx.fillStyle = "#3dd68c";
      ctx.font = "bold 11px Segoe UI, sans-serif";
      ctx.fillText(`LEVEL ${level.number} / 5`, 28, 28);

      ctx.fillStyle = "#e6f1f5";
      ctx.font = "bold 15px Segoe UI, sans-serif";
      ctx.fillText(level.name, 28, 49);

      ctx.fillStyle = "#94a3b8";
      ctx.font = "bold 12px Consolas, monospace";
      ctx.fillText(`${state.elapsedLevelTime.toFixed(1)}s`, 104, 28);

      // Sealed Trays Sterilization Status
      const sterileCount = state.autoclaves.filter((a) => a.sterilized).length;
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "bold 11px Segoe UI, sans-serif";
      ctx.fillText(`SEALED TRAYS: ${sterileCount} / ${state.autoclaves.length}`, 280, 26);

      let pillX = 280;
      for (let i = 0; i < state.autoclaves.length; i++) {
        const ac = state.autoclaves[i];
        const pw = 88;
        ctx.fillStyle = "#162934";
        ctx.fillRect(pillX, 34, pw, 18);
        ctx.fillStyle = ac.sterilized
          ? "#3dd68c"
          : ac.inSafeBand && ac.sealed
          ? "#38bdf8"
          : "#475569";
        ctx.fillRect(pillX + 2, 36, (pw - 4) * ac.sterilizeProgress, 14);
        ctx.strokeStyle = ac.sterilized ? "#3dd68c" : "#64748b";
        ctx.strokeRect(pillX, 34, pw, 18);

        ctx.fillStyle = "#f8fafc";
        ctx.font = "bold 10px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillText(
          ac.sterilized ? `${ac.label} OK` : `${ac.label} ${Math.round(ac.sterilizeProgress * 100)}%`,
          pillX + pw * 0.5,
          47
        );
        pillX += pw + 8;
      }

      // 10s Monsoon Tide Cycle Bar
      const m = state.monsoon;
      const tideX = 685;
      const tideW = 205;
      const cyclePct = m.cycleTimer / MA.MONSOON.CYCLE_SECONDS;

      let tideLabel = "LOW TIDE (LEVERS DRY)";
      let tideColor = "#38bdf8";
      if (m.phase === "SURGE") {
        tideLabel = "MONSOON SURGE RISING!";
        tideColor = "#f5b942";
      } else if (m.phase === "HIGH_TIDE") {
        tideLabel = "LOWER LEVERS SUBMERGED";
        tideColor = "#f87171";
      } else if (m.phase === "EBB") {
        tideLabel = "SLUICE DRAINING...";
        tideColor = "#3dd68c";
      } else if (m.surgeWarning) {
        tideLabel = `SURGE IN ${(MA.MONSOON.LOW_TIDE_END - m.cycleTimer).toFixed(1)}s!`;
        tideColor = "#f5b942";
      }

      ctx.textAlign = "left";
      ctx.fillStyle = tideColor;
      ctx.font = "bold 11px Segoe UI, sans-serif";
      ctx.fillText(tideLabel, tideX, 26);

      ctx.fillStyle = "#162934";
      ctx.fillRect(tideX, 34, tideW, 16);
      // Mark High-Tide danger zone inside 10s bar
      const surgeStartPx = (MA.MONSOON.LOW_TIDE_END / 10) * tideW;
      const highEndPx = (MA.MONSOON.HIGH_TIDE_END / 10) * tideW;
      ctx.fillStyle = "rgba(248, 113, 113, 0.25)";
      ctx.fillRect(tideX + surgeStartPx, 34, highEndPx - surgeStartPx, 16);

      ctx.fillStyle = tideColor;
      ctx.fillRect(tideX, 34, tideW * cyclePct, 16);
      ctx.strokeStyle = "#475569";
      ctx.strokeRect(tideX, 34, tideW, 16);

      // Flood Exposure Meter
      const expX = 915;
      const expW = 175;
      const exp = state.player ? state.player.floodExposure : 0;
      ctx.fillStyle = exp > 65 ? "#f87171" : "#cbd5e1";
      ctx.font = "bold 11px Segoe UI, sans-serif";
      ctx.fillText(`FLOOD EXPOSURE: ${Math.round(exp)}%`, expX, 26);

      ctx.fillStyle = "#162934";
      ctx.fillRect(expX, 34, expW, 16);
      ctx.fillStyle = exp > 65 ? "#ef4444" : exp > 35 ? "#f59e0b" : "#38bdf8";
      ctx.fillRect(expX + 1, 35, (expW - 2) * (exp / 100), 14);
      ctx.strokeStyle = "#475569";
      ctx.strokeRect(expX, 34, expW, 16);

      ctx.restore();
    }
  };
})(window);

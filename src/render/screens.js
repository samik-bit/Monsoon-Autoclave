(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});

  let activeButtons = [];

  function drawModalPanel(ctx, w, h, borderColor) {
    const W = MA.CANVAS.WIDTH;
    const H = MA.CANVAS.HEIGHT;
    ctx.fillStyle = "rgba(7, 15, 20, 0.78)";
    ctx.fillRect(0, 0, W, H);

    const x = (W - w) * 0.5;
    const y = (H - h) * 0.5;
    ctx.fillStyle = "#0e1d26";
    ctx.strokeStyle = borderColor || "#d4a656";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 14);
    ctx.fill();
    ctx.stroke();

    return { x, y, w, h };
  }

  function addButton(ctx, rect, label, action, primary) {
    activeButtons.push({ ...rect, action });
    ctx.fillStyle = primary ? "#2ea972" : "#1c3644";
    ctx.strokeStyle = primary ? "#6ee7b7" : "#64748b";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 14px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(label, rect.x + rect.w * 0.5, rect.y + rect.h * 0.5 + 5);
  }

  MA.RenderScreens = {
    handleClick(state, px, py) {
      for (let i = 0; i < activeButtons.length; i++) {
        const b = activeButtons[i];
        if (px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) {
          b.action(state);
          return true;
        }
      }
      return false;
    },

    drawOverlay(ctx, state) {
      activeButtons = [];
      if (state.screen === MA.SCREENS.PLAYING) return;

      ctx.save();
      if (state.screen === MA.SCREENS.TITLE) {
        const box = drawModalPanel(ctx, 640, 390, "#3dd68c");
        const cx = box.x + box.w * 0.5;

        ctx.textAlign = "center";
        ctx.fillStyle = "#3dd68c";
        ctx.font = "bold 12px Segoe UI, sans-serif";
        ctx.fillText("CYCLE-DRIVEN TERRACE-SLUICE LOGIC", cx, box.y + 42);

        ctx.fillStyle = "#f8fafc";
        ctx.font = "bold 36px Segoe UI, sans-serif";
        ctx.fillText("MONSOON AUTOCLAVE", cx, box.y + 88);

        ctx.fillStyle = "#cbd5e1";
        ctx.font = "14px Segoe UI, sans-serif";
        ctx.fillText(
          "Cycle steam valves to sterilize sealed trays within safe pressure bands.",
          cx,
          box.y + 132
        );
        ctx.fillText(
          "Watch the 10-second flood tide: lower levers submerge at high tide!",
          cx,
          box.y + 156
        );
        ctx.fillText(
          "Avoid overflowing monsoon runoff chutes across 5 hillside paddy stages.",
          cx,
          box.y + 180
        );

        // Quick legend pills
        ctx.fillStyle = "#162b36";
        ctx.fillRect(box.x + 48, box.y + 208, box.w - 96, 68);
        ctx.fillStyle = "#86efac";
        ctx.font = "bold 12px Consolas, monospace";
        ctx.fillText("VALVE CYCLE:  OFF (0)  ->  LOW (+7.5)  ->  HIGH (+16)  ->  VENT (-15.5)", cx, box.y + 234);
        ctx.fillStyle = "#7dd3fc";
        ctx.fillText("CONTROLS:  WASD/Arrows Move & Climb  |  E / Space / Click Interact  |  R Restart", cx, box.y + 258);

        addButton(
          ctx,
          { x: cx - 190, y: box.y + 305, w: 180, h: 46 },
          "Start Stage 1",
          () => MA.Game.loadLevel(0, true),
          true
        );
        addButton(
          ctx,
          { x: cx + 10, y: box.y + 305, w: 180, h: 46 },
          "Select Level (1-5)",
          () => {
            state.screen = MA.SCREENS.LEVEL_SELECT;
          },
          false
        );
      } else if (state.screen === MA.SCREENS.LEVEL_SELECT) {
        const box = drawModalPanel(ctx, 760, 440, "#38bdf8");
        const cx = box.x + box.w * 0.5;
        ctx.textAlign = "center";
        ctx.fillStyle = "#f8fafc";
        ctx.font = "bold 26px Segoe UI, sans-serif";
        ctx.fillText("SELECT PADDY SLUICE STAGE", cx, box.y + 48);

        const levels = MA.getLevelList();
        for (let i = 0; i < levels.length; i++) {
          const lv = levels[i];
          const rowY = box.y + 78 + i * 58;
          const done = Boolean(state.completedLevels[lv.number]);
          const best = state.levelBestTimes[lv.number];

          ctx.fillStyle = "#152935";
          ctx.strokeStyle = done ? "#3dd68c" : "#334155";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(box.x + 36, rowY, box.w - 72, 48, 8);
          ctx.fill();
          ctx.stroke();

          ctx.textAlign = "left";
          ctx.fillStyle = done ? "#3dd68c" : "#f5b942";
          ctx.font = "bold 14px Segoe UI, sans-serif";
          ctx.fillText(`Level ${lv.number}: ${lv.name}`, box.x + 54, rowY + 21);

          ctx.fillStyle = "#94a3b8";
          ctx.font = "12px Segoe UI, sans-serif";
          ctx.fillText(
            best ? `${lv.subtitle}  |  Best: ${best.toFixed(1)}s` : lv.subtitle,
            box.x + 54,
            rowY + 39
          );

          addButton(
            ctx,
            { x: box.x + box.w - 152, y: rowY + 7, w: 102, h: 34 },
            done ? "Replay" : "Play",
            () => MA.Game.loadLevel(i, true),
            done
          );
        }

        addButton(
          ctx,
          { x: cx - 80, y: box.y + 382, w: 160, h: 40 },
          "Back to Title",
          () => {
            state.screen = MA.SCREENS.TITLE;
          },
          false
        );
      } else if (state.screen === MA.SCREENS.PAUSED) {
        const box = drawModalPanel(ctx, 420, 260, "#f5b942");
        const cx = box.x + box.w * 0.5;
        ctx.textAlign = "center";
        ctx.fillStyle = "#f8fafc";
        ctx.font = "bold 28px Segoe UI, sans-serif";
        ctx.fillText("PAUSED", cx, box.y + 56);

        ctx.fillStyle = "#cbd5e1";
        ctx.font = "14px Segoe UI, sans-serif";
        ctx.fillText(`Level ${state.level.number}: ${state.level.name}`, cx, box.y + 90);

        addButton(
          ctx,
          { x: cx - 100, y: box.y + 122, w: 200, h: 40 },
          "Resume (P)",
          () => {
            state.screen = MA.SCREENS.PLAYING;
          },
          true
        );
        addButton(
          ctx,
          { x: cx - 100, y: box.y + 174, w: 200, h: 40 },
          "Restart Level (R)",
          () => MA.Game.restartLevel(),
          false
        );
      } else if (state.screen === MA.SCREENS.LEVEL_CLEAR) {
        const box = drawModalPanel(ctx, 500, 290, "#3dd68c");
        const cx = box.x + box.w * 0.5;
        ctx.textAlign = "center";
        ctx.fillStyle = "#3dd68c";
        ctx.font = "bold 28px Segoe UI, sans-serif";
        ctx.fillText(`LEVEL ${state.level.number} COMPLETE!`, cx, box.y + 58);

        ctx.fillStyle = "#e2e8f0";
        ctx.font = "15px Segoe UI, sans-serif";
        ctx.fillText(
          `All sealed trays sterilized in ${state.elapsedLevelTime.toFixed(1)}s`,
          cx,
          box.y + 105
        );
        ctx.fillStyle = "#94a3b8";
        ctx.font = "13px Consolas, monospace";
        ctx.fillText(
          `Valve Cycles: ${state.stats.valveCycles}  |  Lever Flips: ${state.stats.leverFlips}  |  Runoff Hits: ${state.stats.runoffHits}`,
          cx,
          box.y + 138
        );

        addButton(
          ctx,
          { x: cx - 180, y: box.y + 195, w: 170, h: 44 },
          "Next Level",
          () => MA.Game.loadLevel(state.currentLevelIndex + 1, true),
          true
        );
        addButton(
          ctx,
          { x: cx + 10, y: box.y + 195, w: 170, h: 44 },
          "Replay Stage",
          () => MA.Game.restartLevel(),
          false
        );
      } else if (state.screen === MA.SCREENS.GAME_OVER) {
        const box = drawModalPanel(ctx, 540, 280, "#f87171");
        const cx = box.x + box.w * 0.5;
        ctx.textAlign = "center";
        ctx.fillStyle = "#f87171";
        ctx.font = "bold 28px Segoe UI, sans-serif";
        ctx.fillText("CYCLE FAILED", cx, box.y + 58);

        ctx.fillStyle = "#fecaca";
        ctx.font = "15px Segoe UI, sans-serif";
        ctx.fillText(state.failReason || "Autoclave cycle disrupted.", cx, box.y + 108);

        ctx.fillStyle = "#94a3b8";
        ctx.font = "13px Segoe UI, sans-serif";
        ctx.fillText("Press R or click Restart for an instant retry.", cx, box.y + 142);

        addButton(
          ctx,
          { x: cx - 175, y: box.y + 188, w: 165, h: 44 },
          "Instant Restart (R)",
          () => MA.Game.restartLevel(),
          true
        );
        addButton(
          ctx,
          { x: cx + 10, y: box.y + 188, w: 165, h: 44 },
          "Level Select",
          () => {
            state.screen = MA.SCREENS.LEVEL_SELECT;
          },
          false
        );
      } else if (state.screen === MA.SCREENS.CAMPAIGN_WIN) {
        const box = drawModalPanel(ctx, 580, 320, "#3dd68c");
        const cx = box.x + box.w * 0.5;
        ctx.textAlign = "center";
        ctx.fillStyle = "#fde047";
        ctx.font = "bold 13px Segoe UI, sans-serif";
        ctx.fillText("ALL 5 HILLSIDE PADDY STAGES MASTERED", cx, box.y + 46);

        ctx.fillStyle = "#3dd68c";
        ctx.font = "bold 30px Segoe UI, sans-serif";
        ctx.fillText("MONSOON AUTOCLAVE CLEARED!", cx, box.y + 88);

        ctx.fillStyle = "#e2e8f0";
        ctx.font = "15px Segoe UI, sans-serif";
        ctx.fillText(
          `Level 5 cleared in ${state.elapsedLevelTime.toFixed(1)}s — every tray safely sterilized.`,
          cx,
          box.y + 132
        );

        addButton(
          ctx,
          { x: cx - 180, y: box.y + 220, w: 170, h: 44 },
          "Play Again (Lv 1)",
          () => MA.Game.loadLevel(0, true),
          true
        );
        addButton(
          ctx,
          { x: cx + 10, y: box.y + 220, w: 170, h: 44 },
          "Level Select",
          () => {
            state.screen = MA.SCREENS.LEVEL_SELECT;
          },
          false
        );
      }
      ctx.restore();
    }
  };
})(window);

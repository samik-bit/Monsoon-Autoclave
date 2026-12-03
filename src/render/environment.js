(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});

  MA.RenderEnv = {
    updateRain(state, dt) {
      for (let i = 0; i < state.rainDrops.length; i++) {
        const r = state.rainDrops[i];
        r.x -= r.speed * 0.16 * dt;
        r.y += r.speed * dt;
        if (r.y > MA.CANVAS.HEIGHT) {
          r.y = -20;
          r.x = Math.random() * (MA.CANVAS.WIDTH + 120);
        }
        if (r.x < -30) {
          r.x = MA.CANVAS.WIDTH + 20;
        }
      }
    },

    drawBackdrop(ctx, state) {
      const W = MA.CANVAS.WIDTH;
      const H = MA.CANVAS.HEIGHT;

      const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
      skyGrad.addColorStop(0, MA.PALETTE.SKY_TOP);
      skyGrad.addColorStop(0.65, MA.PALETTE.SKY_BOTTOM);
      skyGrad.addColorStop(1, "#0f222a");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H);

      // Far hillside paddy silhouette
      ctx.fillStyle = MA.PALETTE.MOUNTAIN_FAR;
      ctx.beginPath();
      ctx.moveTo(0, 290);
      ctx.lineTo(180, 175);
      ctx.lineTo(390, 225);
      ctx.lineTo(630, 148);
      ctx.lineTo(890, 210);
      ctx.lineTo(W, 155);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      // Mid stepped paddy ridges
      ctx.fillStyle = MA.PALETTE.MOUNTAIN_NEAR;
      ctx.beginPath();
      ctx.moveTo(0, 390);
      ctx.lineTo(140, 325);
      ctx.lineTo(320, 325);
      ctx.lineTo(440, 285);
      ctx.lineTo(740, 285);
      ctx.lineTo(860, 335);
      ctx.lineTo(W, 305);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      // Slanted monsoon rain
      ctx.strokeStyle = "rgba(148, 210, 235, 0.22)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i < state.rainDrops.length; i++) {
        const r = state.rainDrops[i];
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x - r.len * 0.22, r.y + r.len);
      }
      ctx.stroke();

      // Basin floor stone bed
      ctx.fillStyle = "#16262f";
      ctx.fillRect(0, MA.CANVAS.BASIN_FLOOR_Y, W, H - MA.CANVAS.BASIN_FLOOR_Y);
      ctx.fillStyle = "#2b424d";
      ctx.fillRect(0, MA.CANVAS.BASIN_FLOOR_Y, W, 4);
    },

    drawPlatforms(ctx, level) {
      if (!level) return;
      for (let i = 0; i < level.platforms.length; i++) {
        const p = level.platforms[i];
        const h = p.h || 20;

        // Stone sluice foundation
        ctx.fillStyle = MA.PALETTE.STONE_SLUICE;
        ctx.fillRect(p.x, p.y + 6, p.w, h - 6);

        // Paddy moss top lip
        ctx.fillStyle = MA.PALETTE.PADDY_TERRACE;
        ctx.fillRect(p.x, p.y, p.w, 8);
        ctx.fillStyle = MA.PALETTE.PADDY_TERRACE_TOP;
        ctx.fillRect(p.x + 2, p.y, p.w - 4, 3);

        // Stone block seams
        ctx.strokeStyle = "rgba(15, 25, 32, 0.45)";
        ctx.lineWidth = 1;
        for (let sx = p.x + 36; sx < p.x + p.w - 10; sx += 40) {
          ctx.beginPath();
          ctx.moveTo(sx, p.y + 8);
          ctx.lineTo(sx, p.y + h);
          ctx.stroke();
        }
      }
    },

    drawLadders(ctx, level) {
      if (!level) return;
      for (let i = 0; i < level.ladders.length; i++) {
        const lad = level.ladders[i];
        const half = (lad.w || 34) * 0.5;
        ctx.strokeStyle = "#8a6d46";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(lad.x - half + 4, lad.topY);
        ctx.lineTo(lad.x - half + 4, lad.bottomY);
        ctx.moveTo(lad.x + half - 4, lad.topY);
        ctx.lineTo(lad.x + half - 4, lad.bottomY);
        ctx.stroke();

        ctx.strokeStyle = "#c29b61";
        ctx.lineWidth = 3;
        for (let ry = lad.topY + 12; ry < lad.bottomY - 6; ry += 18) {
          ctx.beginPath();
          ctx.moveTo(lad.x - half + 4, ry);
          ctx.lineTo(lad.x + half - 4, ry);
          ctx.stroke();
        }
      }
    },

    drawRunoffChutes(ctx, state) {
      const chutes = state.runoffChutes;
      const now = performance.now() * 0.008;

      for (let i = 0; i < chutes.length; i++) {
        const c = chutes[i];
        const left = c.x - c.width * 0.5;
        const h = c.bottomY - c.topY;

        // Faint stone sluice chute guide
        ctx.fillStyle = "rgba(30, 52, 64, 0.35)";
        ctx.fillRect(left, c.topY, c.width, h);

        // Top nozzle stone lip
        ctx.fillStyle = "#4b626e";
        ctx.fillRect(left - 5, c.topY - 8, c.width + 10, 10);

        if (c.state === "WARN") {
          const pulse = 0.35 + 0.35 * Math.sin(now * 2.2);
          ctx.fillStyle = `rgba(245, 185, 66, ${pulse * 0.35})`;
          ctx.fillRect(left, c.topY, c.width, h);

          ctx.strokeStyle = `rgba(245, 185, 66, ${0.5 + pulse * 0.5})`;
          ctx.setLineDash([6, 6]);
          ctx.lineWidth = 2;
          ctx.strokeRect(left + 2, c.topY + 2, c.width - 4, h - 4);
          ctx.setLineDash([]);

          ctx.fillStyle = "#fde68a";
          ctx.font = "bold 11px Segoe UI, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("RUNOFF!", c.x, c.topY - 13);
        } else if (c.state === "ACTIVE") {
          const grad = ctx.createLinearGradient(left, 0, left + c.width, 0);
          grad.addColorStop(0, "rgba(56, 189, 248, 0.25)");
          grad.addColorStop(0.5, "rgba(186, 230, 253, 0.88)");
          grad.addColorStop(1, "rgba(56, 189, 248, 0.25)");
          ctx.fillStyle = grad;
          ctx.fillRect(left, c.topY, c.width, h);

          ctx.strokeStyle = "rgba(255, 255, 255, 0.7)";
          ctx.lineWidth = 2;
          for (let s = -1; s <= 1; s++) {
            const sx = c.x + s * (c.width * 0.24);
            const offset = (now * 34 + s * 18) % 36;
            ctx.beginPath();
            for (let y = c.topY + offset; y < c.bottomY - 12; y += 36) {
              ctx.moveTo(sx, y);
              ctx.lineTo(sx, Math.min(c.bottomY, y + 18));
            }
            ctx.stroke();
          }
        }
      }
    },

    drawFloodwater(ctx, state) {
      const m = state.monsoon;
      const W = MA.CANVAS.WIDTH;
      const H = MA.CANVAS.HEIGHT;
      const waterY = m.waterY;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, H);
      ctx.lineTo(0, waterY);
      for (let x = 0; x <= W; x += 28) {
        const wave = Math.sin(x * 0.025 + m.wavePhase) * 3.2;
        ctx.lineTo(x, waterY + wave);
      }
      ctx.lineTo(W, H);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, waterY, 0, H);
      grad.addColorStop(0, "rgba(34, 139, 173, 0.62)");
      grad.addColorStop(1, "rgba(11, 51, 70, 0.88)");
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = MA.PALETTE.WATER_FOAM;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 28) {
        const wave = Math.sin(x * 0.025 + m.wavePhase) * 3.2;
        if (x === 0) ctx.moveTo(x, waterY + wave);
        else ctx.lineTo(x, waterY + wave);
      }
      ctx.stroke();
      ctx.restore();
    }
  };
})(window);

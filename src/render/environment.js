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
    }
  };
})(window);

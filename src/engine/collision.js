(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});

  MA.Collision = {
    findSupportingPlatform(player, platforms, prevBottom) {
      const pLeft = player.x + 3;
      const pRight = player.x + player.w - 3;
      const pBottom = player.y + player.h;

      let best = null;
      for (let i = 0; i < platforms.length; i++) {
        const plat = platforms[i];
        const overlapsX = pRight > plat.x && pLeft < plat.x + plat.w;
        if (!overlapsX) continue;
        if (prevBottom <= plat.y + 8 && pBottom >= plat.y) {
          if (!best || plat.y < best.y) {
            best = plat;
          }
        }
      }
      return best;
    },

    findOverlappingLadder(player, ladders) {
      const cx = player.x + player.w * 0.5;
      const top = player.y;
      const bottom = player.y + player.h;

      for (let i = 0; i < ladders.length; i++) {
        const lad = ladders[i];
        const halfW = (lad.w || 34) * 0.6;
        if (Math.abs(cx - lad.x) <= halfW && bottom >= lad.topY - 4 && top <= lad.bottomY + 4) {
          return lad;
        }
      }
      return null;
    },

    clampToBounds(player) {
      const margin = 16;
      if (player.x < margin) {
        player.x = margin;
        player.vx = Math.max(0, player.vx);
      }
      if (player.x + player.w > MA.CANVAS.WIDTH - margin) {
        player.x = MA.CANVAS.WIDTH - margin - player.w;
        player.vx = Math.min(0, player.vx);
      }
      if (player.y + player.h > MA.CANVAS.BASIN_FLOOR_Y) {
        player.y = MA.CANVAS.BASIN_FLOOR_Y - player.h;
        player.vy = 0;
        player.onGround = true;
      }
    },

    aabbOverlap(a, b) {
      return (
        a.x < b.x + b.w &&
        a.x + a.w > b.x &&
        a.y < b.y + b.h &&
        a.y + a.h > b.y
      );
    },

    pointInCircle(px, py, cx, cy, radius) {
      const dx = px - cx;
      const dy = py - cy;
      return dx * dx + dy * dy <= radius * radius;
    },

    distanceBetween(ax, ay, bx, by) {
      return Math.hypot(bx - ax, by - ay);
    },

    applyRunoffKnockback(player, pushDir) {
      player.vx = pushDir * 290;
      player.vy = -170;
      player.onGround = false;
      player.onLadder = false;
      player.knockbackTimer = MA.PHYSICS.KNOCKBACK_DURATION;
      player.invulnTimer = MA.PHYSICS.INVULN_DURATION;
      player.targetMoveX = null;
    }
  };
})(window);

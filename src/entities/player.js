(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});

  MA.Player = {
    update(state, axes, dt) {
      const player = state.player;
      const level = state.level;
      if (!player || !level) return;

      if (player.knockbackTimer > 0) {
        player.knockbackTimer = Math.max(0, player.knockbackTimer - dt);
      }
      if (player.invulnTimer > 0) {
        player.invulnTimer = Math.max(0, player.invulnTimer - dt);
      }
      if (player.interactFlash > 0) {
        player.interactFlash = Math.max(0, player.interactFlash - dt);
      }

      const speedMult = player.inWater ? MA.PHYSICS.SUBMERGED_SPEED_MULT : 1.0;
      const ladder = MA.Collision.findOverlappingLadder(player, level.ladders);

      if (player.knockbackTimer <= 0) {
        let moveX = axes.x;
        if (moveX !== 0) {
          player.targetMoveX = null;
        } else if (player.targetMoveX !== null) {
          const cx = player.x + player.w * 0.5;
          const diff = player.targetMoveX - cx;
          if (Math.abs(diff) <= 8) {
            player.targetMoveX = null;
          } else {
            moveX = diff > 0 ? 1 : -1;
          }
        }

        player.vx = moveX * MA.PHYSICS.MOVE_SPEED * speedMult;
        if (moveX !== 0) {
          player.facing = moveX > 0 ? 1 : -1;
        }

        if (ladder && axes.y !== 0) {
          player.onLadder = true;
          player.onGround = false;
          player.targetMoveX = null;
          const ladderCenter = ladder.x - player.w * 0.5;
          player.x += (ladderCenter - player.x) * Math.min(1, dt * 12);
          player.vy = axes.y * MA.PHYSICS.CLIMB_SPEED * speedMult;
        } else if (player.onLadder && ladder) {
          player.vy = 0;
        } else {
          player.onLadder = false;
        }
      } else {
        player.vx *= Math.pow(0.22, dt);
      }

      if (!player.onLadder) {
        player.vy = Math.min(
          MA.PHYSICS.MAX_FALL_SPEED,
          player.vy + MA.PHYSICS.GRAVITY * dt
        );
      }

      const prevBottom = player.y + player.h;
      player.x += player.vx * dt;
      player.y += player.vy * dt;

      if (player.onLadder && ladder) {
        if (player.y + player.h < ladder.topY) {
          player.y = ladder.topY - player.h;
          player.vy = 0;
          player.onLadder = false;
        } else if (player.y + player.h > ladder.bottomY) {
          player.y = ladder.bottomY - player.h;
          player.vy = 0;
          player.onLadder = false;
          player.onGround = true;
        }
      } else if (player.vy >= 0) {
        const plat = MA.Collision.findSupportingPlatform(
          player,
          level.platforms,
          prevBottom
        );
        if (plat) {
          player.y = plat.y - player.h;
          player.vy = 0;
          player.onGround = true;
        } else {
          player.onGround = false;
        }
      }

      MA.Collision.clampToBounds(player);
      player.animTime += dt * (Math.abs(player.vx) > 15 || Math.abs(player.vy) > 15 ? 8 : 2);
      this.updateControlTargeting(state);
    },

    updateControlTargeting(state) {
      const player = state.player;
      const cx = player.x + player.w * 0.5;
      const cy = player.y + player.h * 0.5;
      const controls = state.valves.concat(state.levers);

      let nearest = null;
      let nearestDist = Infinity;
      for (let i = 0; i < controls.length; i++) {
        const ctrl = controls[i];
        const d = MA.Collision.distanceBetween(cx, cy, ctrl.x, ctrl.y);
        if (d <= MA.PHYSICS.INTERACT_RADIUS && d < nearestDist) {
          nearestDist = d;
          nearest = ctrl;
        }
      }
      state.nearestControlId = nearest ? nearest.id : null;
    },

    getControlAtPoint(state, px, py) {
      const controls = state.valves.concat(state.levers);
      for (let i = 0; i < controls.length; i++) {
        const ctrl = controls[i];
        if (MA.Collision.pointInCircle(px, py, ctrl.x, ctrl.y, 28)) {
          return ctrl;
        }
      }
      return null;
    },

    isWithinInteractRange(player, ctrl) {
      const cx = player.x + player.w * 0.5;
      const cy = player.y + player.h * 0.5;
      return MA.Collision.distanceBetween(cx, cy, ctrl.x, ctrl.y) <= MA.PHYSICS.INTERACT_RADIUS + 10;
    },

    getPose(player) {
      if (player.knockbackTimer > 0) return "stun";
      if (player.onLadder) return "climb";
      if (Math.abs(player.vx) > 20) return "walk";
      return "idle";
    }
  };
})(window);

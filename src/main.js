(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});

  MA.Game = {
    init() {
      const canvas = document.getElementById("game-canvas");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");

      const state = MA.createInitialState();
      const input = MA.createInputManager(canvas);
      MA.Game.state = state;

      function loadLevel(index, startPlaying) {
        const list = MA.getLevelList();
        const safeIdx = Math.max(0, Math.min(list.length - 1, index));
        if (startPlaying && safeIdx + 1 > state.unlockedLevels) {
          MA.Sound.playBlocked();
          state.activeHint = `Complete Level ${state.unlockedLevels} first to unlock Level ${safeIdx + 1}!`;
          return false;
        }
        state.currentLevelIndex = safeIdx;
        MA.buildLevelRuntime(state, MA.getLevelByIndex(safeIdx));
        state.screen = startPlaying ? MA.SCREENS.PLAYING : MA.SCREENS.TITLE;
        return true;
      }

      MA.Game.loadLevel = loadLevel;
      MA.Game.restartLevel = function () {
        loadLevel(state.currentLevelIndex, true);
      };

      // Preload Level 1 backdrop preview on Title
      loadLevel(0, false);

      // Wire header DOM buttons
      const btnMute = document.getElementById("btn-mute");
      const btnPause = document.getElementById("btn-pause");
      const btnRestart = document.getElementById("btn-restart");
      const btnLevels = document.getElementById("btn-levels");

      if (btnMute) {
        btnMute.addEventListener("click", () => {
          state.muted = !state.muted;
          MA.Sound.setMuted(state.muted);
          btnMute.textContent = state.muted ? "Audio: Off" : "Audio: On";
        });
      }
      if (btnPause) {
        btnPause.addEventListener("click", () => {
          if (state.screen === MA.SCREENS.PLAYING) {
            state.screen = MA.SCREENS.PAUSED;
          } else if (state.screen === MA.SCREENS.PAUSED) {
            state.screen = MA.SCREENS.PLAYING;
          }
        });
      }
      if (btnRestart) {
        btnRestart.addEventListener("click", () => {
          MA.Game.restartLevel();
        });
      }
      if (btnLevels) {
        btnLevels.addEventListener("click", () => {
          state.screen = MA.SCREENS.LEVEL_SELECT;
        });
      }

      function handlePlayingInput() {
        const pressed = input.consumePressed();
        for (let i = 0; i < pressed.length; i++) {
          const ev = pressed[i];
          if (ev.code === "KeyR") {
            MA.Game.restartLevel();
            return;
          }
          if (ev.code === "KeyP" || ev.code === "Escape") {
            state.screen = MA.SCREENS.PAUSED;
            return;
          }
          if (ev.code === "KeyM" && btnMute) {
            btnMute.click();
          }
          if (ev.code === "KeyE" || ev.code === "Space") {
            if (state.nearestControlId) {
              MA.Controls.interactById(state, state.nearestControlId, 1);
            }
          }
          if (ev.code === "KeyQ") {
            if (state.nearestControlId) {
              MA.Controls.interactById(state, state.nearestControlId, -1);
            }
          }
          if (ev.key >= "1" && ev.key <= "5") {
            const idx = Number(ev.key) - 1;
            loadLevel(idx, true);
            return;
          }
        }

        const clicks = input.consumeClicks();
        for (let i = 0; i < clicks.length; i++) {
          const clk = clicks[i];
          const ctrl = MA.Player.getControlAtPoint(state, clk.x, clk.y);
          if (ctrl) {
            if (MA.Player.isWithinInteractRange(state.player, ctrl)) {
              MA.Controls.interactById(state, ctrl.id, clk.button === 2 ? -1 : 1);
            } else {
              state.player.targetMoveX = ctrl.x;
              state.activeHint = `Moving toward ${ctrl.label}...`;
            }
          } else {
            state.player.targetMoveX = clk.x;
          }
        }
      }

      function handleOverlayInput() {
        const pressed = input.consumePressed();
        for (let i = 0; i < pressed.length; i++) {
          const ev = pressed[i];
          if (ev.code === "KeyR") {
            MA.Game.restartLevel();
            return;
          }
          if (
            (ev.code === "KeyP" || ev.code === "Escape") &&
            state.screen === MA.SCREENS.PAUSED
          ) {
            state.screen = MA.SCREENS.PLAYING;
            return;
          }
          if (ev.code === "Enter" || ev.code === "Space") {
            if (state.screen === MA.SCREENS.TITLE) {
              loadLevel(0, true);
              return;
            }
            if (state.screen === MA.SCREENS.LEVEL_CLEAR) {
              loadLevel(state.currentLevelIndex + 1, true);
              return;
            }
            if (state.screen === MA.SCREENS.GAME_OVER) {
              MA.Game.restartLevel();
              return;
            }
          }
          if (ev.key >= "1" && ev.key <= "5") {
            loadLevel(Number(ev.key) - 1, true);
            return;
          }
        }

        const clicks = input.consumeClicks();
        for (let i = 0; i < clicks.length; i++) {
          const clk = clicks[i];
          if (MA.RenderScreens && MA.RenderScreens.handleClick(state, clk.x, clk.y)) {
            return;
          }
        }
      }

      function updateSimulation(dt) {
        MA.RenderEnv.updateRain(state, dt);

        if (state.screen !== MA.SCREENS.PLAYING) {
          handleOverlayInput();
          return;
        }

        const mouse = input.getMouse();
        if (mouse.inside) {
          const hov = MA.Player.getControlAtPoint(state, mouse.x, mouse.y);
          state.hoveredControlId = hov ? hov.id : null;
        } else {
          state.hoveredControlId = null;
        }

        handlePlayingInput();
        if (state.screen !== MA.SCREENS.PLAYING) return;

        state.elapsedLevelTime += dt;
        MA.Player.update(state, input.getAxes(), dt);
        MA.Controls.updateAnimations(state, dt);
        MA.Monsoon.updateTide(state, dt);

        const subResult = MA.Monsoon.updateSubmergence(state, dt);
        if (subResult && subResult.status === "FAIL") {
          state.failReason = subResult.reason;
          state.screen = MA.SCREENS.GAME_OVER;
          MA.Sound.playLevelFail();
          return;
        }

        MA.Runoff.updateChutes(state, dt);
        MA.Runoff.updateParticles(state, dt);

        const runoffResult = MA.Runoff.checkCollisions(state);
        if (runoffResult && runoffResult.status === "FAIL") {
          state.failReason = runoffResult.reason;
          state.screen = MA.SCREENS.GAME_OVER;
          MA.Sound.playLevelFail();
          return;
        }

        MA.Autoclave.updateThermodynamics(state, dt);
        const autoResult = MA.Autoclave.updateSterilization(state, dt);
        if (autoResult.status === "FAIL") {
          state.failReason = autoResult.reason;
          state.screen = MA.SCREENS.GAME_OVER;
          MA.Sound.playLevelFail();
          return;
        }
        if (autoResult.status === "WIN") {
          const lvNum = state.level.number;
          state.completedLevels[lvNum] = true;
          const nextUnlock = Math.min(MA.getLevelList().length, lvNum + 1);
          if (nextUnlock > state.unlockedLevels) {
            state.unlockedLevels = nextUnlock;
          }
          const prevBest = state.levelBestTimes[lvNum];
          if (!prevBest || state.elapsedLevelTime < prevBest) {
            state.levelBestTimes[lvNum] = state.elapsedLevelTime;
          }
          MA.saveProgress(state);
          MA.Sound.playLevelWin();
          if (state.currentLevelIndex >= MA.getLevelList().length - 1) {
            state.screen = MA.SCREENS.CAMPAIGN_WIN;
          } else {
            state.screen = MA.SCREENS.LEVEL_CLEAR;
          }
        }
      }

      function renderScene() {
        MA.RenderEnv.drawBackdrop(ctx, state);
        MA.RenderEnv.drawPlatforms(ctx, state.level);
        MA.RenderEnv.drawLadders(ctx, state.level);
        MA.RenderEntities.drawPipes(ctx, state);
        MA.RenderEnv.drawRunoffChutes(ctx, state);
        MA.RenderEntities.drawAutoclaves(ctx, state);
        MA.RenderEntities.drawValves(ctx, state);
        MA.RenderEntities.drawLevers(ctx, state);
        MA.RenderEntities.drawPlayer(ctx, state);
        MA.RenderEnv.drawFloodwater(ctx, state);
        MA.RenderEntities.drawParticles(ctx, state);
        MA.RenderHUD.drawTopBar(ctx, state);
        MA.RenderHUD.drawCallouts(ctx, state);

        if (MA.RenderScreens) {
          MA.RenderScreens.drawOverlay(ctx, state);
        }
      }

      let lastTime = performance.now();
      function frame(now) {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        updateSimulation(dt);
        renderScene();
        root.requestAnimationFrame(frame);
      }

      root.requestAnimationFrame(frame);
    }
  };

  root.addEventListener("DOMContentLoaded", () => {
    MA.Game.init();
  });
})(window);

import { GAME_CONFIG } from './config.js';
import { InputHandler } from './input.js';
import { Player } from './player.js';
import {
  LEVELS,
  renderPlatforms,
  renderTempPlatforms,
  renderFallingObjects,
  renderSpikes,
  renderMovingHazards,
  renderLasers,
  renderCheckpoints,
  renderFinishZone,
} from './level.js';

export class Game {
  constructor(canvas, ui = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.fpsElement = ui.fpsElement || null;
    this.modeElement = ui.modeElement || null;
    this.timerElement = ui.timerElement || null;
    this.tutorialOverlay = ui.tutorialOverlay || null;
    this.startBtn = ui.startBtn || null;
    this.completeOverlay = ui.completeOverlay || null;
    this.completeTitle = ui.completeTitle || null;
    this.completeMessage = ui.completeMessage || null;
    this.nextLevelBtn = ui.nextLevelBtn || null;
    this.scoreBase = ui.scoreBase || null;
    this.scoreTimeVal = ui.scoreTimeVal || null;
    this.scoreTime = ui.scoreTime || null;
    this.scoreBonus = ui.scoreBonus || null;
    this.scoreTotal = ui.scoreTotal || null;
    this.statLives = ui.statLives || null;
    this.statHits = ui.statHits || null;
    this.statFlips = ui.statFlips || null;

    this.width = GAME_CONFIG.width;
    this.height = GAME_CONFIG.height;
    this.controlsReversed = GAME_CONFIG.controls.reversed;
    this.state = this.tutorialOverlay ? 'tutorial' : 'playing';

    this.levelIndex = 0;
    this.levelTime = 0;
    this.flipsSurvived = 0;
    this.hitsTaken = 0;
    this.maxLives = 3;
    this.lives = this.maxLives;
    this.damageFlash = 0;

    // Periodic control inversion timer
    this.toggleInterval = GAME_CONFIG.controls.toggleInterval;
    this.warningThreshold = GAME_CONFIG.controls.warningThreshold;
    this.invertTimer = this.toggleInterval;
    this.flipFlash = 0;
    this.shakeTimer = 0;

    this.input = new InputHandler();
    this.loadLevel(0);

    this.running = false;
    this.rafId = null;
    this.lastTime = 0;
    this.elapsedTime = 0;

    // FPS tracking
    this.fpsFrames = 0;
    this.fpsTimer = 0;

    this.bindTutorialControls();
    this.syncControlUi();
    this.handleResize();
    window.addEventListener('resize', () => this.handleResize());
  }

  loadLevel(index) {
    this.levelIndex = index % LEVELS.length;
    const level = LEVELS[this.levelIndex];
    this.level = level;
    this.platforms = level.platforms;
    this.movingPlatforms = (level.movingPlatforms || []).map((p) => ({
      ...p,
      t: 0,
      dx: 0,
      dy: 0,
    }));
    this.tempPlatforms = (level.tempPlatforms || []).map((p) => ({
      ...p,
      state: 'solid',
      timer: 0,
    }));
    this.fallingObjects = (level.fallingObjects || []).map((o) => ({
      ...o,
      startY: o.y,
      vy: 0,
      state: 'idle',
      timer: o.phaseOffset || 0,
    }));
    this.spikes = level.spikes || [];
    this.lasers = (level.lasers || []).map((l) => ({
      ...l,
      state: 'off',
      timer: l.phaseOffset || 0,
    }));
    this.movingHazards = (level.movingHazards || []).map((h) => ({ ...h }));
    this.checkpoints = (level.checkpoints || []).map((cp) => ({ ...cp, activated: false }));
    this.spawn = level.spawn;
    this.activeCheckpoint = { x: this.spawn.x, y: this.spawn.y };
    this.checkpointNoticeTimer = 0;
    this.finish = level.finish;
    this.toggleInterval = level.toggleInterval ?? GAME_CONFIG.controls.toggleInterval;
    const patternKeys = level.controlPatterns || ['steady'];
    this.patternSteps = patternKeys.map(
      (key) => GAME_CONFIG.controls.patterns[key] || GAME_CONFIG.controls.patterns.steady
    );
    this.patternIndex = 0;
    this.controlsReversed = GAME_CONFIG.controls.reversed;
    const firstStep = this.patternSteps[0];
    this.phaseDuration = this.controlsReversed
      ? firstStep.reversedDuration
      : firstStep.normalDuration;
    this.invertTimer = this.phaseDuration;
    this.levelTime = 0;
    this.flipsSurvived = 0;
    this.hitsTaken = 0;
    this.lives = this.maxLives;
    this.flipFlash = 0;
    this.damageFlash = 0;
    this.shakeTimer = 0;

    if (!this.player) {
      this.player = new Player(this.spawn.x, this.spawn.y);
    } else {
      this.player.respawn(this.spawn.x, this.spawn.y);
    }
    this.syncControlUi();
  }

  bindTutorialControls() {
    if (this.startBtn) {
      this.startBtn.addEventListener('click', () => this.beginPlaying());
    }
    if (this.nextLevelBtn) {
      this.nextLevelBtn.addEventListener('click', () => this.advanceLevel());
    }
    window.addEventListener('keydown', (e) => {
      if (this.state === 'tutorial' && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        this.beginPlaying();
      }
    });
  }

  advanceLevel() {
    if (this.completeOverlay) {
      this.completeOverlay.classList.add('hidden');
    }
    this.loadLevel(this.levelIndex + 1);
    this.state = 'playing';
  }

  beginPlaying() {
    if (this.state === 'playing') return;
    this.state = 'playing';
    const step = this.patternSteps[this.patternIndex] || this.patternSteps[0];
    this.phaseDuration = this.controlsReversed ? step.reversedDuration : step.normalDuration;
    this.invertTimer = this.phaseDuration;
    if (this.tutorialOverlay) {
      this.tutorialOverlay.classList.add('hidden');
    }
    this.syncControlUi();
  }

  handleResize() {
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame((now) => this.loop(now));
  }

  stop() {
    this.running = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  loop(now) {
    if (!this.running) return;

    const rawDt = (now - this.lastTime) / 1000;
    const dt = Math.min(rawDt, GAME_CONFIG.maxDeltaTime);
    this.lastTime = now;

    this.update(dt);
    this.render();
    this.trackFps(rawDt);

    this.rafId = requestAnimationFrame((next) => this.loop(next));
  }

  update(dt) {
    this.elapsedTime += dt;

    if (this.state !== 'playing') {
      return;
    }

    this.levelTime += dt;

    // Update periodic control inversion timer using active pattern durations
    if (this.phaseDuration > 0) {
      this.invertTimer -= dt;
      if (this.invertTimer <= 0) {
        this.controlsReversed = !this.controlsReversed;
        if (!this.controlsReversed) {
          this.patternIndex = (this.patternIndex + 1) % this.patternSteps.length;
        }
        const step = this.patternSteps[this.patternIndex];
        this.phaseDuration = this.controlsReversed
          ? step.reversedDuration
          : step.normalDuration;
        this.invertTimer = this.phaseDuration;
        this.flipsSurvived += 1;
        this.flipFlash = 1;
        this.shakeTimer = 0.22;
      }
      this.syncControlUi();
    }

    if (this.flipFlash > 0) {
      this.flipFlash = Math.max(0, this.flipFlash - dt * 2.5);
    }

    if (this.damageFlash > 0) {
      this.damageFlash = Math.max(0, this.damageFlash - dt * 3);
    }

    if (this.shakeTimer > 0) {
      this.shakeTimer = Math.max(0, this.shakeTimer - dt);
    }

    if (this.checkpointNoticeTimer > 0) {
      this.checkpointNoticeTimer = Math.max(0, this.checkpointNoticeTimer - dt);
    }

    // Update moving platforms (horizontal & vertical)
    for (const p of this.movingPlatforms) {
      const prevX = p.x;
      const prevY = p.y;
      const dist = Math.hypot(p.endX - p.startX, p.endY - p.startY) || 1;
      p.t += (p.speed / dist) * p.dir * dt;
      if (p.t >= 1) {
        p.t = 1;
        p.dir = -1;
      } else if (p.t <= 0) {
        p.t = 0;
        p.dir = 1;
      }
      p.x = p.startX + (p.endX - p.startX) * p.t;
      p.y = p.startY + (p.endY - p.startY) * p.t;
      p.dx = p.x - prevX;
      p.dy = p.y - prevY;
    }

    // Update moving horizontal hazards
    for (const h of this.movingHazards) {
      h.x += h.speed * h.dir * dt;
      if (h.x <= h.minX) {
        h.x = h.minX;
        h.dir = 1;
      } else if (h.x >= h.maxX) {
        h.x = h.maxX;
        h.dir = -1;
      }
    }

    // Update temporary / crumbling platforms
    for (const p of this.tempPlatforms) {
      if (p.state === 'warning') {
        p.timer += dt;
        if (p.timer >= p.delay) {
          p.state = 'gone';
          p.timer = 0;
        }
      } else if (p.state === 'gone') {
        p.timer += dt;
        if (p.timer >= p.respawn) {
          p.state = 'solid';
          p.timer = 0;
        }
      }
    }

    // Update falling objects (idle -> warning -> falling -> reset)
    for (const o of this.fallingObjects) {
      if (o.state === 'idle') {
        o.timer += dt;
        if (o.timer >= o.cooldown) {
          o.state = 'warning';
          o.timer = 0;
        }
      } else if (o.state === 'warning') {
        o.timer += dt;
        if (o.timer >= o.warnTime) {
          o.state = 'falling';
          o.vy = 120;
        }
      } else if (o.state === 'falling') {
        o.vy += 900 * dt;
        o.y += o.vy * dt;
        if (o.y > this.height + 40) {
          o.y = o.startY;
          o.vy = 0;
          o.state = 'idle';
          o.timer = 0;
        }
      }
    }

    const solidTempPlatforms = this.tempPlatforms.filter((p) => p.state !== 'gone');

    this.player.update(dt, this.input, this.controlsReversed, {
      width: this.width,
      height: this.height,
      platforms: [...this.platforms, ...this.movingPlatforms, ...solidTempPlatforms],
      spawn: this.activeCheckpoint,
    });

    // Check checkpoint activation
    for (const cp of this.checkpoints) {
      if (!cp.activated && this.player.overlaps(cp)) {
        cp.activated = true;
        this.activeCheckpoint = {
          x: cp.x,
          y: cp.y + cp.h - this.player.height,
        };
        this.checkpointNoticeTimer = 1.6;
      }
    }

    // Check spike hazard collisions (slightly inset hitbox for fair feel)
    for (const s of this.spikes) {
      const hitbox = { x: s.x + 3, y: s.y + 4, w: s.w - 6, h: s.h - 4 };
      if (this.player.overlaps(hitbox)) {
        this.handleHazardHit();
        break;
      }
    }

    // Check moving hazard collisions
    if (this.damageFlash < 0.9) {
      for (const h of this.movingHazards) {
        const hitbox = { x: h.x + 2, y: h.y + 2, w: h.w - 4, h: h.h - 4 };
        if (this.player.overlaps(hitbox)) {
          this.handleHazardHit();
          break;
        }
      }
    }

    // Update scheduled laser obstacles (off -> warning -> active -> off)
    for (const l of this.lasers) {
      l.timer += dt;
      if (l.state === 'off' && l.timer >= l.offTime) {
        l.state = 'warning';
        l.timer = 0;
      } else if (l.state === 'warning' && l.timer >= l.warnTime) {
        l.state = 'active';
        l.timer = 0;
      } else if (l.state === 'active' && l.timer >= l.activeTime) {
        l.state = 'off';
        l.timer = 0;
      }
    }

    // Check active laser collisions
    if (this.damageFlash < 0.9) {
      for (const l of this.lasers) {
        if (l.state === 'active' && this.player.overlaps(l)) {
          this.handleHazardHit();
          break;
        }
      }
    }

    // Check falling object collisions
    if (this.damageFlash < 0.9) {
      for (const o of this.fallingObjects) {
        if (o.state === 'falling' && this.player.overlaps(o)) {
          this.handleHazardHit();
          break;
        }
      }
    }

    // Check finish zone collision
    if (this.finish && this.player.overlaps(this.finish)) {
      this.completeLevel();
    }
  }

  handleHazardHit() {
    this.lives -= 1;
    this.hitsTaken += 1;
    this.damageFlash = 1;
    this.shakeTimer = 0.28;

    if (this.lives <= 0) {
      // Out of lives: restart current level cleanly from the beginning
      this.loadLevel(this.levelIndex);
      this.damageFlash = 1;
      this.shakeTimer = 0.35;
    } else {
      // Respawn at latest activated checkpoint (or level start)
      this.player.respawn(this.activeCheckpoint.x, this.activeCheckpoint.y);
    }
  }

  completeLevel() {
    this.state = 'complete';
    const baseScore = 1000;
    const timeBonus = Math.max(0, Math.round((45 - this.levelTime) * 20));
    const controlBonus = this.flipsSurvived * 100;
    const total = baseScore + timeBonus + controlBonus;

    const hasNextLevel = this.levelIndex + 1 < LEVELS.length;

    if (this.completeTitle) {
      this.completeTitle.textContent = `${this.level.name.toUpperCase()} COMPLETE!`;
    }
    if (this.completeMessage) {
      this.completeMessage.textContent = hasNextLevel
        ? 'Great control under pressure! Ready for faster flips?'
        : 'You conquered both levels! Well played.';
    }
    if (this.scoreBase) this.scoreBase.textContent = `+${baseScore}`;
    if (this.scoreTimeVal) this.scoreTimeVal.textContent = `${this.levelTime.toFixed(1)}s`;
    if (this.scoreTime) this.scoreTime.textContent = `+${timeBonus}`;
    if (this.scoreBonus) this.scoreBonus.textContent = `+${controlBonus}`;
    if (this.statLives) this.statLives.textContent = `${this.lives} / ${this.maxLives}`;
    if (this.statHits) this.statHits.textContent = `${this.hitsTaken}`;
    if (this.statFlips) this.statFlips.textContent = `${this.flipsSurvived}`;
    if (this.scoreTotal) this.scoreTotal.textContent = `${total}`;
    if (this.nextLevelBtn) {
      this.nextLevelBtn.textContent = hasNextLevel
        ? `UNLOCK LEVEL ${this.levelIndex + 2}`
        : 'PLAY AGAIN';
    }
    if (this.completeOverlay) {
      this.completeOverlay.classList.remove('hidden');
    }
  }

  syncControlUi() {
    const isWarning = this.phaseDuration > 0 && this.invertTimer <= this.warningThreshold;
    const step = this.patternSteps[this.patternIndex];
    const patternTag = step ? ` [${step.name}]` : '';

    if (this.modeElement) {
      this.modeElement.textContent = (this.controlsReversed
        ? 'CONTROLS: REVERSED'
        : 'CONTROLS: NORMAL') + patternTag;
      this.modeElement.className = this.controlsReversed
        ? 'badge badge-reverse'
        : 'badge badge-normal';
    }

    if (this.timerElement && this.phaseDuration > 0) {
      this.timerElement.textContent = `FLIP IN: ${Math.max(0, this.invertTimer).toFixed(1)}s`;
      this.timerElement.className = isWarning ? 'badge badge-warning' : 'badge';
    }
  }

  render() {
    const { ctx, width, height } = this;
    const { colors } = GAME_CONFIG;

    ctx.save();

    // Subtle screen shake right after controls flip
    if (this.shakeTimer > 0) {
      const intensity = this.shakeTimer * 18;
      const sx = (Math.random() - 0.5) * intensity;
      const sy = (Math.random() - 0.5) * intensity;
      ctx.translate(sx, sy);
    }

    // Background
    ctx.fillStyle = colors.background;
    ctx.fillRect(0, 0, width, height);

    // Subtle background grid
    this.drawGrid(ctx, width, height, 40, colors.grid);

    // Static platforms, moving platforms, crumbling platforms, spikes, checkpoints & hazards
    renderPlatforms(ctx, this.platforms, colors);
    renderPlatforms(ctx, this.movingPlatforms, colors);
    renderTempPlatforms(ctx, this.tempPlatforms, this.elapsedTime);
    renderSpikes(ctx, this.spikes);
    renderCheckpoints(ctx, this.checkpoints, this.elapsedTime);
    renderMovingHazards(ctx, this.movingHazards, this.elapsedTime);
    renderLasers(ctx, this.lasers, this.elapsedTime);
    renderFallingObjects(ctx, this.fallingObjects, height, this.elapsedTime);

    // Finish zone portal
    if (this.finish) {
      renderFinishZone(ctx, this.finish, this.elapsedTime);
    }

    // Player character (tinted to match control state)
    this.player.color = this.controlsReversed ? colors.accent : '#38bdf8';
    this.player.render(ctx);

    ctx.restore();

    // Inversion countdown bar & pre-flip warning effects
    this.drawInversionHud(ctx, width, height);

    // Brief visual flash & banner when controls flip
    if (this.flipFlash > 0) {
      ctx.fillStyle = this.controlsReversed
        ? `rgba(255, 77, 109, ${this.flipFlash * 0.34})`
        : `rgba(56, 189, 248, ${this.flipFlash * 0.34})`;
      ctx.fillRect(0, 0, width, height);

      // Center flip-state banner for instant recognition
      ctx.textAlign = 'center';
      ctx.fillStyle = this.controlsReversed
        ? `rgba(255, 77, 109, ${Math.min(1, this.flipFlash * 1.4)})`
        : `rgba(56, 189, 248, ${Math.min(1, this.flipFlash * 1.4)})`;
      ctx.font = '900 38px system-ui, -apple-system, sans-serif';
      ctx.fillText(
        this.controlsReversed ? '⇄ CONTROLS REVERSED!' : '←→ CONTROLS NORMAL!',
        width / 2,
        height / 2 - 40
      );
    }

    // Brief red flash on hazard damage
    if (this.damageFlash > 0) {
      ctx.fillStyle = `rgba(244, 63, 94, ${this.damageFlash * 0.38})`;
      ctx.fillRect(0, 0, width, height);
    }

    // Brief toast when activating a checkpoint
    if (this.checkpointNoticeTimer > 0) {
      ctx.textAlign = 'center';
      ctx.fillStyle = `rgba(52, 211, 153, ${Math.min(1, this.checkpointNoticeTimer)})`;
      ctx.font = '800 20px system-ui, -apple-system, sans-serif';
      ctx.fillText('CHECKPOINT SAVED!', width / 2, 92);
    }

    // Lives & debug readout
    ctx.textAlign = 'left';
    ctx.fillStyle = '#f43f5e';
    ctx.font = '700 13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    const hearts = '♥ '.repeat(this.lives) + '♡ '.repeat(Math.max(0, this.maxLives - this.lives));
    ctx.fillText(`LIVES: ${hearts.trim()}`, 16, 30);

    ctx.fillStyle = colors.muted;
    ctx.font = '500 12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    ctx.fillText(
      `vx: ${Math.round(this.player.vx)}  vy: ${Math.round(this.player.vy)}  ground: ${this.player.onGround}`,
      16,
      48
    );
  }

  drawInversionHud(ctx, width, height) {
    if (this.phaseDuration <= 0) return;

    const progress = Math.max(0, this.invertTimer / this.phaseDuration);
    const isWarning = this.state === 'playing' && this.invertTimer <= this.warningThreshold;
    const step = this.patternSteps[this.patternIndex];
    const barColor = isWarning
      ? '#fbbf24'
      : this.controlsReversed
        ? GAME_CONFIG.colors.accent
        : '#38bdf8';

    // Top progress bar track
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fillRect(0, 0, width, 5);
    ctx.fillStyle = barColor;
    ctx.fillRect(0, 0, width * progress, 5);

    // Pre-inversion pulsing border glow & center countdown warning
    if (isWarning) {
      const pulse = 0.5 + 0.5 * Math.sin(this.elapsedTime * 16);
      ctx.strokeStyle = `rgba(251, 191, 36, ${0.25 + pulse * 0.45})`;
      ctx.lineWidth = 8;
      ctx.strokeRect(4, 4, width - 8, height - 8);

      const secondsLeft = Math.ceil(this.invertTimer);
      ctx.textAlign = 'center';
      ctx.fillStyle = `rgba(251, 191, 36, ${0.7 + pulse * 0.3})`;
      ctx.font = '800 26px system-ui, -apple-system, sans-serif';
      const nextState = this.controlsReversed ? 'NORMAL' : 'REVERSED';
      ctx.fillText(`FLIPPING TO ${nextState} IN ${secondsLeft}...`, width / 2, 56);
    }

    // Compact direction state & active pattern indicator (top right)
    ctx.textAlign = 'right';
    ctx.fillStyle = barColor;
    ctx.font = '700 13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    const label = this.controlsReversed
      ? `⇄ REVERSED  ${this.invertTimer.toFixed(1)}s`
      : `←→ NORMAL  ${this.invertTimer.toFixed(1)}s`;
    ctx.fillText(label, width - 16, 30);

    if (step) {
      ctx.fillStyle = GAME_CONFIG.colors.muted;
      ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
      ctx.fillText(
        `PATTERN: ${step.name} (${step.normalDuration}s / ${step.reversedDuration}s)`,
        width - 16,
        48
      );
    }
  }

  drawGrid(ctx, width, height, step, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= width; x += step) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, height);
    }
    for (let y = 0; y <= height; y += step) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(width, y + 0.5);
    }
    ctx.stroke();
  }

  trackFps(rawDt) {
    this.fpsFrames += 1;
    this.fpsTimer += rawDt;
    if (this.fpsTimer >= 0.5) {
      const fps = Math.round(this.fpsFrames / this.fpsTimer);
      if (this.fpsElement) {
        this.fpsElement.textContent = `FPS: ${fps}`;
      }
      this.fpsFrames = 0;
      this.fpsTimer = 0;
    }
  }
}

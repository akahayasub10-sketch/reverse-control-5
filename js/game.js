import { GAME_CONFIG } from './config.js';
import { InputHandler } from './input.js';
import { Player } from './player.js';
import { LEVEL_1, renderPlatforms } from './level.js';

export class Game {
  constructor(canvas, ui = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.fpsElement = ui.fpsElement || null;
    this.modeElement = ui.modeElement || null;
    this.timerElement = ui.timerElement || null;
    this.tutorialOverlay = ui.tutorialOverlay || null;
    this.startBtn = ui.startBtn || null;

    this.width = GAME_CONFIG.width;
    this.height = GAME_CONFIG.height;
    this.controlsReversed = GAME_CONFIG.controls.reversed;
    this.state = this.tutorialOverlay ? 'tutorial' : 'playing';

    // Periodic control inversion timer
    this.toggleInterval = GAME_CONFIG.controls.toggleInterval;
    this.warningThreshold = GAME_CONFIG.controls.warningThreshold;
    this.invertTimer = this.toggleInterval;
    this.flipFlash = 0;
    this.shakeTimer = 0;

    this.platforms = LEVEL_1.platforms;
    this.spawn = LEVEL_1.spawn;

    this.input = new InputHandler();
    this.player = new Player(this.spawn.x, this.spawn.y);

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

  bindTutorialControls() {
    if (this.startBtn) {
      this.startBtn.addEventListener('click', () => this.beginPlaying());
    }
    window.addEventListener('keydown', (e) => {
      if (this.state === 'tutorial' && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        this.beginPlaying();
      }
    });
  }

  beginPlaying() {
    if (this.state === 'playing') return;
    this.state = 'playing';
    this.invertTimer = this.toggleInterval;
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

    if (this.state === 'tutorial') {
      return;
    }

    // Update periodic control inversion timer
    if (this.toggleInterval > 0) {
      this.invertTimer -= dt;
      if (this.invertTimer <= 0) {
        this.controlsReversed = !this.controlsReversed;
        this.invertTimer = this.toggleInterval;
        this.flipFlash = 1;
        this.shakeTimer = 0.22;
      }
      this.syncControlUi();
    }

    if (this.flipFlash > 0) {
      this.flipFlash = Math.max(0, this.flipFlash - dt * 2.5);
    }

    if (this.shakeTimer > 0) {
      this.shakeTimer = Math.max(0, this.shakeTimer - dt);
    }

    this.player.update(dt, this.input, this.controlsReversed, {
      width: this.width,
      height: this.height,
      platforms: this.platforms,
      spawn: this.spawn,
    });
  }

  syncControlUi() {
    const isWarning = this.toggleInterval > 0 && this.invertTimer <= this.warningThreshold;

    if (this.modeElement) {
      this.modeElement.textContent = this.controlsReversed
        ? 'CONTROLS: REVERSED'
        : 'CONTROLS: NORMAL';
      this.modeElement.className = this.controlsReversed
        ? 'badge badge-reverse'
        : 'badge badge-normal';
    }

    if (this.timerElement && this.toggleInterval > 0) {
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

    // Static platforms
    renderPlatforms(ctx, this.platforms, colors);

    // Player character (tinted to match control state)
    this.player.color = this.controlsReversed ? colors.accent : '#38bdf8';
    this.player.render(ctx);

    ctx.restore();

    // Inversion countdown bar & pre-flip warning effects
    this.drawInversionHud(ctx, width, height);

    // Brief visual flash when controls flip
    if (this.flipFlash > 0) {
      ctx.fillStyle = this.controlsReversed
        ? `rgba(255, 77, 109, ${this.flipFlash * 0.28})`
        : `rgba(56, 189, 248, ${this.flipFlash * 0.28})`;
      ctx.fillRect(0, 0, width, height);
    }

    // Subtle debug readout
    ctx.textAlign = 'left';
    ctx.fillStyle = colors.muted;
    ctx.font = '500 13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    ctx.fillText(
      `vx: ${Math.round(this.player.vx)}  vy: ${Math.round(this.player.vy)}  ground: ${this.player.onGround}`,
      16,
      30
    );
  }

  drawInversionHud(ctx, width, height) {
    if (this.toggleInterval <= 0) return;

    const progress = Math.max(0, this.invertTimer / this.toggleInterval);
    const isWarning = this.state === 'playing' && this.invertTimer <= this.warningThreshold;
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

    // Compact direction state indicator (top right)
    ctx.textAlign = 'right';
    ctx.fillStyle = barColor;
    ctx.font = '700 13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    const label = this.controlsReversed
      ? `⇄ REVERSED  ${this.invertTimer.toFixed(1)}s`
      : `←→ NORMAL  ${this.invertTimer.toFixed(1)}s`;
    ctx.fillText(label, width - 16, 30);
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

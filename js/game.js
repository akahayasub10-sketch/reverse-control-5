import { GAME_CONFIG } from './config.js';
import { InputHandler } from './input.js';
import { Player } from './player.js';

export class Game {
  constructor(canvas, fpsElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.fpsElement = fpsElement;

    this.width = GAME_CONFIG.width;
    this.height = GAME_CONFIG.height;
    this.groundY = this.height - 80;
    this.controlsReversed = GAME_CONFIG.controls.reversed;

    this.input = new InputHandler();
    this.player = new Player(
      this.width / 2 - GAME_CONFIG.player.width / 2,
      this.groundY - GAME_CONFIG.player.height
    );

    this.running = false;
    this.rafId = null;
    this.lastTime = 0;
    this.elapsedTime = 0;

    // FPS tracking
    this.fpsFrames = 0;
    this.fpsTimer = 0;

    this.handleResize();
    window.addEventListener('resize', () => this.handleResize());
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
    this.player.update(dt, this.input, this.controlsReversed, {
      width: this.width,
      height: this.height,
      groundY: this.groundY,
    });
  }

  render() {
    const { ctx, width, height, groundY } = this;
    const { colors } = GAME_CONFIG;

    // Background
    ctx.fillStyle = colors.background;
    ctx.fillRect(0, 0, width, height);

    // Subtle background grid
    this.drawGrid(ctx, width, height, 40, colors.grid);

    // Ground platform
    ctx.fillStyle = colors.ground;
    ctx.fillRect(0, groundY, width, height - groundY);
    ctx.fillStyle = colors.groundTop;
    ctx.fillRect(0, groundY, width, 3);

    // Player character
    this.player.render(ctx);

    // Subtle control hint inside canvas
    ctx.textAlign = 'left';
    ctx.fillStyle = colors.muted;
    ctx.font = '500 13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    ctx.fillText(
      `vx: ${Math.round(this.player.vx)}  vy: ${Math.round(this.player.vy)}  ground: ${this.player.onGround}`,
      16,
      26
    );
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

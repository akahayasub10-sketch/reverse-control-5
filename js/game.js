import { GAME_CONFIG } from './config.js';

export class Game {
  constructor(canvas, fpsElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.fpsElement = fpsElement;

    this.width = GAME_CONFIG.width;
    this.height = GAME_CONFIG.height;
    this.controlsReversed = GAME_CONFIG.controls.reversed;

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
  }

  render() {
    const { ctx, width, height } = this;
    const { colors, player } = GAME_CONFIG;

    // Background
    ctx.fillStyle = colors.background;
    ctx.fillRect(0, 0, width, height);

    // Subtle background grid
    this.drawGrid(ctx, width, height, 40, colors.grid);

    // Preview ground platform
    const groundY = height - 80;
    ctx.fillStyle = colors.ground;
    ctx.fillRect(0, groundY, width, 80);
    ctx.fillStyle = colors.groundTop;
    ctx.fillRect(0, groundY, width, 3);

    // Preview player block (gentle idle bob)
    const bob = Math.sin(this.elapsedTime * 3) * 3;
    const px = width / 2 - player.width / 2;
    const py = groundY - player.height - 8 + bob;
    ctx.fillStyle = player.color;
    ctx.fillRect(px, py, player.width, player.height);

    // Center ready text
    ctx.textAlign = 'center';
    ctx.fillStyle = colors.text;
    ctx.font = '700 28px system-ui, -apple-system, sans-serif';
    ctx.fillText('REVERSE CONTROLS PLATFORMER', width / 2, height / 2 - 20);

    ctx.fillStyle = colors.muted;
    ctx.font = '500 15px system-ui, -apple-system, sans-serif';
    ctx.fillText('Canvas, layout, loop & config initialized', width / 2, height / 2 + 12);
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

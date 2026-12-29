import { GAME_CONFIG } from './config.js';

export class Player {
  constructor(x, y) {
    const cfg = GAME_CONFIG.player;

    this.x = x;
    this.y = y;
    this.width = cfg.width;
    this.height = cfg.height;

    this.vx = 0;
    this.vy = 0;

    this.maxSpeed = cfg.speed;
    this.accel = cfg.accel;
    this.decel = cfg.decel;
    this.airControl = cfg.airControl;
    this.jumpForce = cfg.jumpForce;
    this.gravity = GAME_CONFIG.gravity;
    this.maxFallSpeed = cfg.maxFallSpeed;

    this.coyoteTime = cfg.coyoteTime;
    this.jumpBufferTime = cfg.jumpBufferTime;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;

    this.onGround = false;
    this.ridingPlatform = null;
    this.facing = 1; // 1 = right, -1 = left
    this.color = cfg.color;
  }

  update(dt, input, reversed, world) {
    // 0. Carry player along with any moving platform they are standing on
    if (this.ridingPlatform) {
      this.x += this.ridingPlatform.dx || 0;
      this.y += this.ridingPlatform.dy || 0;
    }

    // 1. Horizontal input & smooth acceleration / friction
    const moveAxis = input.getMoveAxis(reversed);
    const controlFactor = this.onGround ? 1 : this.airControl;

    if (moveAxis !== 0) {
      this.facing = moveAxis;
      this.vx += moveAxis * this.accel * controlFactor * dt;
      if (Math.abs(this.vx) > this.maxSpeed) {
        this.vx = Math.sign(this.vx) * this.maxSpeed;
      }
    } else {
      const friction = this.decel * controlFactor * dt;
      if (Math.abs(this.vx) <= friction) {
        this.vx = 0;
      } else {
        this.vx -= Math.sign(this.vx) * friction;
      }
    }

    // 2. Coyote time & jump buffer
    if (this.onGround) {
      this.coyoteTimer = this.coyoteTime;
    } else {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    }

    if (input.consumeJumpPressed()) {
      this.jumpBufferTimer = this.jumpBufferTime;
    } else {
      this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);
    }

    // Execute jump if buffered and within coyote time
    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
      this.vy = -this.jumpForce;
      this.onGround = false;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
    }

    // Variable jump height (releasing jump early cuts upward velocity)
    if (!input.jumpHeld && this.vy < -this.jumpForce * 0.45) {
      this.vy *= 0.65;
    }

    // 3. Apply gravity
    this.vy = Math.min(this.vy + this.gravity * dt, this.maxFallSpeed);

    // 4. Integrate X & resolve horizontal platform collisions
    this.x += this.vx * dt;

    // World horizontal bounds
    if (this.x < 0) {
      this.x = 0;
      this.vx = 0;
    } else if (this.x + this.width > world.width) {
      this.x = world.width - this.width;
      this.vx = 0;
    }

    for (const p of world.platforms) {
      if (this.overlaps(p)) {
        if (this.vx > 0) {
          this.x = p.x - this.width;
          this.vx = 0;
        } else if (this.vx < 0) {
          this.x = p.x + p.w;
          this.vx = 0;
        }
      }
    }

    // 5. Integrate Y & resolve vertical platform collisions
    this.y += this.vy * dt;
    this.onGround = false;
    this.ridingPlatform = null;

    for (const p of world.platforms) {
      if (this.overlaps(p)) {
        if (this.vy > 0) {
          this.y = p.y - this.height;
          this.vy = 0;
          this.onGround = true;
          if (p.kind === 'moving') {
            this.ridingPlatform = p;
          }
          if (p.kind === 'temp' && p.state === 'solid') {
            p.state = 'warning';
            p.timer = 0;
          }
        } else if (this.vy < 0) {
          this.y = p.y + p.h;
          this.vy = 0;
        }
      }
    }

    // 6. Respawn if player falls into a gap below the canvas
    if (this.y > world.height + 60) {
      this.respawn(world.spawn.x, world.spawn.y);
    }
  }

  overlaps(rect) {
    return (
      this.x < rect.x + rect.w &&
      this.x + this.width > rect.x &&
      this.y < rect.y + rect.h &&
      this.y + this.height > rect.y
    );
  }

  respawn(x, y) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.onGround = false;
    this.ridingPlatform = null;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
  }

  render(ctx) {
    // Player body
    ctx.fillStyle = this.color;
    ctx.fillRect(Math.round(this.x), Math.round(this.y), this.width, this.height);

    // Subtle highlight edge on top
    ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.fillRect(Math.round(this.x), Math.round(this.y), this.width, 4);

    // Eyes showing facing direction
    const eyeY = Math.round(this.y + 13);
    const eyeOffsetX = this.facing === 1 ? 18 : 6;
    ctx.fillStyle = '#0b0e14';
    ctx.fillRect(Math.round(this.x + eyeOffsetX), eyeY, 5, 6);
    ctx.fillRect(Math.round(this.x + eyeOffsetX + 7), eyeY, 5, 6);
  }
}

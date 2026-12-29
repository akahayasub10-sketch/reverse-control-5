export const LEVELS = [
  {
    id: 1,
    name: 'Level 1',
    spawn: { x: 64, y: 400 },
    finish: { x: 855, y: 206, w: 46, h: 74 },
    toggleInterval: 6,
    platforms: [
      // Safe starting platform
      { x: 0, y: 460, w: 220, h: 80, kind: 'ground' },

      // Gap -> low stepped platform
      { x: 270, y: 410, w: 120, h: 20, kind: 'platform' },

      // Gap -> mid-height platform
      { x: 440, y: 345, w: 130, h: 20, kind: 'platform' },

      // Higher optional/stepping platform
      { x: 260, y: 275, w: 120, h: 20, kind: 'platform' },

      // Across gap -> upper bridge platform
      { x: 455, y: 220, w: 140, h: 20, kind: 'platform' },

      // Lower safe recovery platform underneath the upper gap
      { x: 620, y: 390, w: 130, h: 20, kind: 'platform' },

      // Final elevated safe landing area
      { x: 740, y: 280, w: 220, h: 260, kind: 'ground' },
    ],
  },
  {
    id: 2,
    name: 'Level 2',
    spawn: { x: 48, y: 400 },
    finish: { x: 868, y: 126, w: 46, h: 74 },
    toggleInterval: 4.5, // Faster control flips in Level 2
    platforms: [
      // Starting platform
      { x: 0, y: 460, w: 170, h: 80, kind: 'ground' },

      // Narrow ascending hops
      { x: 220, y: 410, w: 90, h: 20, kind: 'platform' },
      { x: 355, y: 350, w: 90, h: 20, kind: 'platform' },
      { x: 495, y: 395, w: 100, h: 20, kind: 'platform' },
      { x: 635, y: 325, w: 95, h: 20, kind: 'platform' },
      { x: 490, y: 245, w: 105, h: 20, kind: 'platform' },
      { x: 655, y: 200, w: 95, h: 20, kind: 'platform' },

      // Final high safe landing area
      { x: 790, y: 200, w: 170, h: 340, kind: 'ground' },
    ],
  },
];

export const LEVEL_1 = LEVELS[0];

export function renderPlatforms(ctx, platforms, colors) {
  for (const p of platforms) {
    // Platform body
    ctx.fillStyle = colors.ground;
    ctx.fillRect(p.x, p.y, p.w, p.h);

    // Subtle side/bottom border for floating platforms
    if (p.kind === 'platform') {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.strokeRect(p.x + 0.5, p.y + 0.5, p.w - 1, p.h - 1);
    }

    // Crisp top landing edge
    ctx.fillStyle = p.kind === 'ground' ? colors.groundTop : '#38bdf8';
    ctx.fillRect(p.x, p.y, p.w, 3);
  }
}

export function renderFinishZone(ctx, finish, time) {
  const pulse = 0.5 + 0.5 * Math.sin(time * 4);
  const cx = finish.x + finish.w / 2;
  const cy = finish.y + finish.h / 2;

  // Soft emerald glow behind portal
  const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, finish.w * 1.15);
  glow.addColorStop(0, `rgba(52, 211, 153, ${0.32 + pulse * 0.2})`);
  glow.addColorStop(1, 'rgba(52, 211, 153, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(finish.x - 30, finish.y - 30, finish.w + 60, finish.h + 60);

  // Portal frame
  ctx.fillStyle = `rgba(16, 185, 129, ${0.18 + pulse * 0.14})`;
  ctx.fillRect(finish.x, finish.y, finish.w, finish.h);
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 3;
  ctx.strokeRect(finish.x + 1.5, finish.y + 1.5, finish.w - 3, finish.h - 3);

  // Small GOAL label above
  ctx.textAlign = 'center';
  ctx.fillStyle = '#34d399';
  ctx.font = '700 11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  ctx.fillText('FINISH', cx, finish.y - 8);
}

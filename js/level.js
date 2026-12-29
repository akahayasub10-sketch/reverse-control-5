export const LEVEL_1 = {
  spawn: { x: 64, y: 400 },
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
};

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

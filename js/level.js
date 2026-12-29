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
    spikes: [
      // On the starting platform (teaches jumping over hazards)
      { x: 155, y: 444, w: 32, h: 16 },
      // On the mid-height platform
      { x: 492, y: 329, w: 28, h: 16 },
      // On the upper bridge platform
      { x: 515, y: 204, w: 28, h: 16 },
      // Guarding the final safe platform
      { x: 775, y: 264, w: 32, h: 16 },
    ],
    movingHazards: [
      // Patrols above the gap between the low and mid platforms
      { x: 300, y: 365, w: 28, h: 18, minX: 270, maxX: 420, speed: 120, dir: 1 },
      // Patrols across the upper middle corridor
      { x: 600, y: 255, w: 28, h: 18, minX: 540, maxX: 700, speed: 150, dir: -1 },
    ],
    movingPlatforms: [
      // Gentle horizontal ferry between the upper bridge and final area
      { x: 605, y: 290, w: 88, h: 18, startX: 605, startY: 290, endX: 660, endY: 290, speed: 65, dir: 1, kind: 'moving' },
    ],
  },
  {
    id: 2,
    name: 'Level 2',
    spawn: { x: 40, y: 400 },
    finish: { x: 874, y: 126, w: 46, h: 74 },
    toggleInterval: 4.5, // Faster control flips in Level 2
    platforms: [
      // Narrow starting ledge
      { x: 0, y: 460, w: 130, h: 80, kind: 'ground' },

      // Large gap -> narrow stepping ledge
      { x: 205, y: 410, w: 72, h: 18, kind: 'platform' },

      // Large gap -> mid platform with an elevated barrier block to jump over
      { x: 355, y: 360, w: 110, h: 18, kind: 'platform' },
      { x: 400, y: 300, w: 22, h: 60, kind: 'obstacle' },

      // High narrow perch requiring a crisp jump past the gap
      { x: 545, y: 295, w: 68, h: 18, kind: 'platform' },

      // Overhead hanging obstacle forcing a timed low jump or upper hop
      { x: 645, y: 155, w: 26, h: 85, kind: 'obstacle' },

      // Narrow bridge platform below the hanging obstacle
      { x: 655, y: 350, w: 74, h: 18, kind: 'platform' },

      // Small upper stepping stone before the finish
      { x: 705, y: 245, w: 62, h: 18, kind: 'platform' },

      // Narrow elevated final safe area
      { x: 830, y: 200, w: 130, h: 340, kind: 'ground' },
    ],
    spikes: [
      // On the low stepping ledge edge
      { x: 245, y: 394, w: 24, h: 16 },
      // Right before the vertical barrier on mid platform
      { x: 370, y: 344, w: 24, h: 16 },
      // On the bridge below the hanging obstacle
      { x: 680, y: 334, w: 28, h: 16 },
      // On the final narrow landing ledge
      { x: 840, y: 184, w: 24, h: 16 },
    ],
    movingHazards: [
      // Fast patrol between the first two narrow ledges
      { x: 160, y: 380, w: 28, h: 18, minX: 135, maxX: 295, speed: 165, dir: 1 },
      // Mid-air patrol between the barrier platform and high perch
      { x: 470, y: 295, w: 28, h: 18, minX: 430, maxX: 545, speed: 185, dir: -1 },
      // Patrols below the hanging obstacle near the finish route
      { x: 620, y: 295, w: 28, h: 18, minX: 585, maxX: 765, speed: 200, dir: 1 },
    ],
    checkpoints: [
      // Mid-level checkpoint right after the vertical barrier
      { x: 430, y: 312, w: 22, h: 48 },
      // Late-level checkpoint on the bridge before the final climb
      { x: 658, y: 302, w: 22, h: 48 },
    ],
    movingPlatforms: [
      // Horizontal platform bridging the wide early gap
      { x: 280, y: 385, w: 68, h: 16, startX: 280, startY: 385, endX: 335, endY: 385, speed: 70, dir: 1, kind: 'moving' },
      // Vertical elevator platform lifting the player up toward the final ledge
      { x: 752, y: 325, w: 64, h: 16, startX: 752, startY: 325, endX: 752, endY: 215, speed: 75, dir: 1, kind: 'moving' },
    ],
  },
];

export const LEVEL_1 = LEVELS[0];

export function renderPlatforms(ctx, platforms, colors) {
  for (const p of platforms) {
    if (p.kind === 'obstacle') {
      // Elevated solid obstacle pillar
      ctx.fillStyle = '#2d1c2e';
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.strokeRect(p.x + 1, p.y + 1, p.w - 2, p.h - 2);
      continue;
    }

    if (p.kind === 'moving') {
      // Subtle travel track
      ctx.save();
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.25)';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(p.startX + p.w / 2, p.startY + p.h / 2);
      ctx.lineTo(p.endX + p.w / 2, p.endY + p.h / 2);
      ctx.stroke();
      ctx.restore();

      // Platform body
      ctx.fillStyle = '#1f2947';
      ctx.fillRect(p.x, p.y, p.w, p.h);
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.55)';
      ctx.lineWidth = 1;
      ctx.strokeRect(p.x + 0.5, p.y + 0.5, p.w - 1, p.h - 1);
      // Glowing indigo top landing strip
      ctx.fillStyle = '#818cf8';
      ctx.fillRect(p.x, p.y, p.w, 3);
      continue;
    }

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

export function renderSpikes(ctx, spikes) {
  if (!spikes) return;

  for (const s of spikes) {
    const spikeWidth = 14;
    const count = Math.max(1, Math.round(s.w / spikeWidth));
    const step = s.w / count;

    for (let i = 0; i < count; i += 1) {
      const left = s.x + i * step;
      const mid = left + step / 2;
      const right = left + step;
      const top = s.y;
      const bottom = s.y + s.h;

      ctx.beginPath();
      ctx.moveTo(left, bottom);
      ctx.lineTo(mid, top);
      ctx.lineTo(right, bottom);
      ctx.closePath();

      ctx.fillStyle = '#f43f5e';
      ctx.fill();
      ctx.strokeStyle = '#fda4af';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }
}

export function renderMovingHazards(ctx, hazards, time) {
  if (!hazards) return;

  const pulse = 0.5 + 0.5 * Math.sin(time * 12);

  for (const h of hazards) {
    const centerY = h.y + h.h / 2;

    // Dashed travel path rail so the player can anticipate movement
    ctx.save();
    ctx.strokeStyle = 'rgba(244, 63, 94, 0.28)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(h.minX, centerY);
    ctx.lineTo(h.maxX + h.w, centerY);
    ctx.stroke();
    ctx.restore();

    // Endpoint turn warning markers
    const nearStart = h.x - h.minX < 28;
    const nearEnd = h.maxX - h.x < 28;

    ctx.fillStyle = nearStart ? `rgba(251, 191, 36, ${0.5 + pulse * 0.5})` : 'rgba(244, 63, 94, 0.45)';
    ctx.fillRect(h.minX - 2, centerY - 5, 4, 10);

    ctx.fillStyle = nearEnd ? `rgba(251, 191, 36, ${0.5 + pulse * 0.5})` : 'rgba(244, 63, 94, 0.45)';
    ctx.fillRect(h.maxX + h.w - 2, centerY - 5, 4, 10);

    // Subtle warning halo when about to reverse direction
    const isTurning = nearStart || nearEnd;
    if (isTurning) {
      ctx.strokeStyle = `rgba(251, 191, 36, ${0.4 + pulse * 0.45})`;
      ctx.lineWidth = 2;
      ctx.strokeRect(h.x - 3, h.y - 3, h.w + 6, h.h + 6);
    }

    // Hazard body
    ctx.fillStyle = isTurning ? '#f59e0b' : '#e11d48';
    ctx.fillRect(h.x, h.y, h.w, h.h);
    ctx.strokeStyle = '#fda4af';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(h.x + 0.75, h.y + 0.75, h.w - 1.5, h.h - 1.5);

    // Direction arrow indicator inside the hazard
    ctx.fillStyle = '#0b0e14';
    ctx.font = '800 11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(h.dir > 0 ? '▶' : '◀', h.x + h.w / 2, centerY + 0.5);
    ctx.textBaseline = 'alphabetic';
  }
}

export function renderCheckpoints(ctx, checkpoints, time) {
  if (!checkpoints) return;

  const pulse = 0.5 + 0.5 * Math.sin(time * 5);

  for (const cp of checkpoints) {
    const poleX = cp.x + 4;
    const topY = cp.y;
    const bottomY = cp.y + cp.h;

    // Flag pole
    ctx.fillStyle = cp.activated ? '#34d399' : '#64748b';
    ctx.fillRect(poleX, topY, 3, cp.h);

    // Base plate
    ctx.fillStyle = cp.activated ? '#10b981' : '#475569';
    ctx.fillRect(cp.x, bottomY - 4, 11, 4);

    // Flag banner
    ctx.beginPath();
    ctx.moveTo(poleX + 3, topY + 2);
    ctx.lineTo(poleX + 22, topY + 10);
    ctx.lineTo(poleX + 3, topY + 18);
    ctx.closePath();
    ctx.fillStyle = cp.activated ? `rgba(52, 211, 153, ${0.75 + pulse * 0.25})` : '#475569';
    ctx.fill();

    // Small label above activated checkpoint
    if (cp.activated) {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#34d399';
      ctx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
      ctx.fillText('SAVED', poleX + 10, topY - 6);
    }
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

export const LEVELS = [
  {
    id: 1,
    name: 'Level 1',
    spawn: { x: 64, y: 400 },
    finish: { x: 855, y: 206, w: 46, h: 74 },
    controlPatterns: ['steady', 'pulse'],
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
    tempPlatforms: [
      // Disappearing shortcut ledge above the first gap
      { x: 225, y: 345, w: 68, h: 16, delay: 1.0, respawn: 3.0, kind: 'temp' },
    ],
    fallingObjects: [
      // Drops periodically over the middle corridor
      { x: 380, y: 24, w: 24, h: 24, warnTime: 1.0, cooldown: 2.6, phaseOffset: 0.4 },
      { x: 665, y: 24, w: 24, h: 24, warnTime: 1.0, cooldown: 3.0, phaseOffset: 1.8 },
    ],
  },
  {
    id: 2,
    name: 'Level 2',
    spawn: { x: 40, y: 400 },
    finish: { x: 874, y: 126, w: 46, h: 74 },
    controlPatterns: ['pulse', 'overload', 'steady'],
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
    lasers: [
      // Vertical introductory laser guarding the mid-level gap
      { x: 518, y: 120, w: 8, h: 220, offTime: 2.2, warnTime: 0.9, activeTime: 1.4, phaseOffset: 0.5 },
    ],
    movingPlatforms: [
      // Horizontal platform bridging the wide early gap
      { x: 280, y: 385, w: 68, h: 16, startX: 280, startY: 385, endX: 335, endY: 385, speed: 70, dir: 1, kind: 'moving' },
      // Vertical elevator platform lifting the player up toward the final ledge
      { x: 752, y: 325, w: 64, h: 16, startX: 752, startY: 325, endX: 752, endY: 215, speed: 75, dir: 1, kind: 'moving' },
    ],
    tempPlatforms: [
      // Crumbling perch before the mid barrier
      { x: 290, y: 315, w: 62, h: 16, delay: 0.9, respawn: 2.8, kind: 'temp' },
      // Quick-jump crumbling bridge past the high perch
      { x: 585, y: 255, w: 58, h: 16, delay: 0.85, respawn: 2.8, kind: 'temp' },
    ],
    fallingObjects: [
      { x: 230, y: 24, w: 24, h: 24, warnTime: 0.95, cooldown: 2.3, phaseOffset: 0.2 },
      { x: 515, y: 24, w: 24, h: 24, warnTime: 0.95, cooldown: 2.5, phaseOffset: 1.2 },
      { x: 715, y: 24, w: 24, h: 24, warnTime: 0.95, cooldown: 2.4, phaseOffset: 2.0 },
    ],
  },
  {
    id: 3,
    name: 'Level 3',
    spawn: { x: 36, y: 400 },
    finish: { x: 878, y: 96, w: 46, h: 74 },
    controlPatterns: ['overload', 'pulse', 'overload'],
    platforms: [
      // Stage 1: narrow launch ledge
      { x: 0, y: 460, w: 115, h: 80, kind: 'ground' },
      // Stage 1 -> 2 safe checkpoint island
      { x: 335, y: 370, w: 84, h: 20, kind: 'platform' },
      // Stage 2 vertical barrier obstacle
      { x: 575, y: 265, w: 22, h: 58, kind: 'obstacle' },
      // Stage 2 -> 3 checkpoint ledge
      { x: 555, y: 325, w: 86, h: 18, kind: 'platform' },
      // Stage 3 overhead hanging barrier
      { x: 730, y: 120, w: 24, h: 85, kind: 'obstacle' },
      // Final elevated summit finish area
      { x: 840, y: 170, w: 120, h: 370, kind: 'ground' },
    ],
    movingPlatforms: [
      // Stage 1 horizontal shuttle
      { x: 145, y: 425, w: 64, h: 16, startX: 145, startY: 425, endX: 240, endY: 425, speed: 95, dir: 1, kind: 'moving' },
      // Stage 3 vertical elevator up to the final summit
      { x: 760, y: 315, w: 60, h: 16, startX: 760, startY: 315, endX: 760, endY: 185, speed: 95, dir: 1, kind: 'moving' },
    ],
    tempPlatforms: [
      // Stage 1 crumbling hop onto checkpoint island
      { x: 260, y: 390, w: 58, h: 16, delay: 0.75, respawn: 2.6, kind: 'temp' },
      // Stage 2 twin crumbling quick-jumps
      { x: 440, y: 335, w: 52, h: 16, delay: 0.75, respawn: 2.6, kind: 'temp' },
      { x: 660, y: 300, w: 54, h: 16, delay: 0.75, respawn: 2.6, kind: 'temp' },
    ],
    spikes: [
      // Launch ledge edge spike
      { x: 82, y: 444, w: 24, h: 16 },
      // Guarding checkpoint 1
      { x: 342, y: 354, w: 24, h: 16 },
      // Summit landing spike
      { x: 846, y: 154, w: 24, h: 16 },
    ],
    movingHazards: [
      // Stage 1 airborne patrol above the shuttle
      { x: 195, y: 355, w: 28, h: 18, minX: 150, maxX: 300, speed: 175, dir: 1 },
      // Stage 2 mid patrol
      { x: 490, y: 270, w: 28, h: 18, minX: 430, maxX: 545, speed: 195, dir: -1 },
      // Stage 3 fast guard across the elevator lane
      { x: 700, y: 245, w: 28, h: 18, minX: 655, maxX: 815, speed: 210, dir: 1 },
    ],
    fallingObjects: [
      { x: 276, y: 24, w: 24, h: 24, warnTime: 0.85, cooldown: 2.1, phaseOffset: 0.1 },
      { x: 454, y: 24, w: 24, h: 24, warnTime: 0.85, cooldown: 2.2, phaseOffset: 1.0 },
      { x: 675, y: 24, w: 24, h: 24, warnTime: 0.85, cooldown: 2.0, phaseOffset: 1.7 },
    ],
    checkpoints: [
      // After Stage 1
      { x: 382, y: 322, w: 22, h: 48 },
      // After Stage 2
      { x: 605, y: 277, w: 22, h: 48 },
    ],
    lasers: [
      // Horizontal laser slicing across the Stage 2 crumble corridor
      { x: 420, y: 295, w: 135, h: 8, offTime: 2.0, warnTime: 0.9, activeTime: 1.3, phaseOffset: 0.2 },
      // Vertical laser guarding the summit elevator landing
      { x: 826, y: 80, w: 8, h: 170, offTime: 2.2, warnTime: 0.9, activeTime: 1.4, phaseOffset: 1.4 },
    ],
  },
  {
    id: 4,
    name: 'Level 4',
    spawn: { x: 32, y: 400 },
    finish: { x: 882, y: 86, w: 46, h: 74 },
    controlPatterns: ['overload', 'pulse', 'overload'],
    platforms: [
      // Narrow launch ledge
      { x: 0, y: 460, w: 105, h: 80, kind: 'ground' },

      // LOW ROUTE: dangerous floor sections with narrow safe islands
      { x: 145, y: 460, w: 185, h: 80, kind: 'ground' },
      { x: 385, y: 460, w: 155, h: 80, kind: 'ground' },
      { x: 590, y: 420, w: 110, h: 20, kind: 'platform' },

      // HIGH ROUTE: narrow elevated path
      { x: 185, y: 315, w: 60, h: 16, kind: 'platform' },
      { x: 450, y: 235, w: 64, h: 16, kind: 'platform' },
      // Elevated hanging barrier splitting the high route
      { x: 545, y: 120, w: 22, h: 80, kind: 'obstacle' },
      // Vertical barrier guarding the low floor converge
      { x: 640, y: 355, w: 20, h: 65, kind: 'obstacle' },

      // Convergence checkpoint ledge
      { x: 690, y: 295, w: 64, h: 18, kind: 'platform' },

      // Final narrow summit finish zone
      { x: 845, y: 160, w: 115, h: 380, kind: 'ground' },
    ],
    movingPlatforms: [
      // High route horizontal bridge
      { x: 280, y: 275, w: 62, h: 16, startX: 280, startY: 275, endX: 365, endY: 275, speed: 105, dir: 1, kind: 'moving' },
      // Final vertical elevator lifting both routes to the summit
      { x: 768, y: 310, w: 58, h: 16, startX: 768, startY: 310, endX: 768, endY: 175, speed: 105, dir: 1, kind: 'moving' },
    ],
    tempPlatforms: [
      // High route crumbling hop (balanced window to clear the bridge)
      { x: 390, y: 250, w: 50, h: 16, delay: 0.8, respawn: 2.2, kind: 'temp' },
      // High route late shortcut straight to elevator
      { x: 590, y: 225, w: 58, h: 16, delay: 0.8, respawn: 2.2, kind: 'temp' },
    ],
    spikes: [
      // Dangerous spiked floor section 1 (low route)
      { x: 185, y: 444, w: 42, h: 16 },
      { x: 268, y: 444, w: 42, h: 16 },
      // Dangerous spiked floor section 2 (low route)
      { x: 420, y: 444, w: 42, h: 16 },
      { x: 492, y: 444, w: 32, h: 16 },
      // Summit edge guard spike
      { x: 850, y: 144, w: 22, h: 16 },
    ],
    movingHazards: [
      // Low route fast patrol (rhythmic sweep across floor spikes)
      { x: 215, y: 405, w: 28, h: 18, minX: 155, maxX: 320, speed: 175, dir: 1 },
      // High route mid patrol
      { x: 315, y: 205, w: 28, h: 18, minX: 255, maxX: 430, speed: 185, dir: -1 },
      // Guarding the elevator lane
      { x: 705, y: 225, w: 28, h: 18, minX: 660, maxX: 820, speed: 195, dir: 1 },
    ],
    fallingObjects: [
      // Staggered 3-beat wave across the arena (never all drop at once)
      { x: 210, y: 24, w: 24, h: 24, warnTime: 0.9, cooldown: 2.4, phaseOffset: 0.0 },
      { x: 470, y: 24, w: 24, h: 24, warnTime: 0.9, cooldown: 2.4, phaseOffset: 0.8 },
      { x: 610, y: 24, w: 24, h: 24, warnTime: 0.9, cooldown: 2.4, phaseOffset: 1.6 },
    ],
    checkpoints: [
      // Convergence checkpoint before the final elevator climb
      { x: 710, y: 247, w: 22, h: 48 },
    ],
    lasers: [
      // Alternating 3-phase gates: always gives a fair pass-through window
      { x: 356, y: 310, w: 8, h: 180, offTime: 2.4, warnTime: 0.9, activeTime: 1.2, phaseOffset: 0.0 },
      { x: 255, y: 235, w: 195, h: 8, offTime: 2.4, warnTime: 0.9, activeTime: 1.2, phaseOffset: 1.4 },
      { x: 830, y: 60, w: 8, h: 175, offTime: 2.4, warnTime: 0.9, activeTime: 1.2, phaseOffset: 2.2 },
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

export function renderTempPlatforms(ctx, tempPlatforms, time) {
  if (!tempPlatforms) return;

  for (const p of tempPlatforms) {
    if (p.state === 'gone') {
      // Faint outline showing where it will reappear
      ctx.save();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.2)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(p.x + 0.5, p.y + 0.5, p.w - 1, p.h - 1);
      ctx.restore();
      continue;
    }

    const isWarning = p.state === 'warning';
    const shakeX = isWarning ? Math.sin(time * 55) * 2.5 : 0;
    const progress = isWarning ? Math.min(1, p.timer / p.delay) : 0;

    ctx.fillStyle = isWarning ? `rgba(245, 158, 11, ${0.35 + (1 - progress) * 0.45})` : '#2b2418';
    ctx.fillRect(p.x + shakeX, p.y, p.w, p.h);
    ctx.strokeStyle = isWarning ? '#ef4444' : '#f59e0b';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(p.x + shakeX + 0.5, p.y + 0.5, p.w - 1, p.h - 1);

    // Top crumbling edge bar shrinking as time runs out
    ctx.fillStyle = isWarning ? '#ef4444' : '#fbbf24';
    ctx.fillRect(p.x + shakeX, p.y, p.w * (1 - progress), 3);
  }
}

export function renderFallingObjects(ctx, objects, arenaHeight, time) {
  if (!objects) return;

  const pulse = 0.5 + 0.5 * Math.sin(time * 16);

  for (const o of objects) {
    const cx = o.x + o.w / 2;

    if (o.state === 'warning') {
      // Vertical warning drop lane
      ctx.save();
      ctx.fillStyle = `rgba(244, 63, 94, ${0.06 + pulse * 0.09})`;
      ctx.fillRect(o.x, o.y, o.w, arenaHeight - o.y);
      ctx.strokeStyle = `rgba(251, 191, 36, ${0.35 + pulse * 0.45})`;
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(cx, o.y + o.h);
      ctx.lineTo(cx, arenaHeight);
      ctx.stroke();
      ctx.restore();
    }

    if (o.state === 'warning' || o.state === 'falling') {
      const shakeX = o.state === 'warning' ? Math.sin(time * 60) * 2 : 0;
      ctx.fillStyle = o.state === 'warning' ? '#f59e0b' : '#e11d48';
      ctx.fillRect(o.x + shakeX, o.y, o.w, o.h);
      ctx.strokeStyle = o.state === 'warning' ? '#fde68a' : '#fda4af';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(o.x + shakeX + 0.75, o.y + 0.75, o.w - 1.5, o.h - 1.5);

      // Small downward indicator arrow
      ctx.fillStyle = '#0b0e14';
      ctx.font = '800 12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('▼', o.x + shakeX + o.w / 2, o.y + o.h / 2 + 1);
      ctx.textBaseline = 'alphabetic';
    }
  }
}

export function renderLasers(ctx, lasers, time) {
  if (!lasers) return;

  const pulse = 0.5 + 0.5 * Math.sin(time * 24);

  for (const l of lasers) {
    const isHorizontal = l.w > l.h;

    // Emitter cap squares on both ends
    ctx.fillStyle = l.state === 'active' ? '#f43f5e' : l.state === 'warning' ? '#fbbf24' : '#475569';
    if (isHorizontal) {
      ctx.fillRect(l.x - 4, l.y - 3, 6, l.h + 6);
      ctx.fillRect(l.x + l.w - 2, l.y - 3, 6, l.h + 6);
    } else {
      ctx.fillRect(l.x - 3, l.y - 4, l.w + 6, 6);
      ctx.fillRect(l.x - 3, l.y + l.h - 2, l.w + 6, 6);
    }

    if (l.state === 'warning') {
      // Flickering amber targeting line warning before activation
      ctx.save();
      ctx.strokeStyle = `rgba(251, 191, 36, ${0.35 + pulse * 0.6})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      if (isHorizontal) {
        ctx.moveTo(l.x, l.y + l.h / 2);
        ctx.lineTo(l.x + l.w, l.y + l.h / 2);
      } else {
        ctx.moveTo(l.x + l.w / 2, l.y);
        ctx.lineTo(l.x + l.w / 2, l.y + l.h);
      }
      ctx.stroke();
      ctx.restore();
    } else if (l.state === 'active') {
      // Outer glowing crimson halo
      ctx.fillStyle = `rgba(244, 63, 94, ${0.28 + pulse * 0.2})`;
      if (isHorizontal) {
        ctx.fillRect(l.x, l.y - 4, l.w, l.h + 8);
      } else {
        ctx.fillRect(l.x - 4, l.y, l.w + 8, l.h);
      }

      // Main laser beam
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(l.x, l.y, l.w, l.h);

      // Hot white core
      ctx.fillStyle = 'rgba(255, 241, 242, 0.9)';
      if (isHorizontal) {
        ctx.fillRect(l.x, l.y + l.h * 0.3, l.w, l.h * 0.4);
      } else {
        ctx.fillRect(l.x + l.w * 0.3, l.y, l.w * 0.4, l.h);
      }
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

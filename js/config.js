export const GAME_CONFIG = {
  // Logical canvas dimensions (scaled crisply to fit the CSS container)
  width: 960,
  height: 540,

  // Timing
  maxDeltaTime: 0.05, // Clamp dt to prevent tunneling after tab switch

  // Physics defaults
  gravity: 1650, // px/s^2
  player: {
    width: 32,
    height: 44,
    speed: 300, // max horizontal speed (px/s)
    accel: 2400, // horizontal acceleration (px/s^2)
    decel: 2200, // ground friction / deceleration (px/s^2)
    airControl: 0.72, // acceleration multiplier while airborne
    jumpForce: 640, // initial jump velocity (px/s)
    maxFallSpeed: 900, // terminal velocity (px/s)
    coyoteTime: 0.1, // seconds after leaving ground you can still jump
    jumpBufferTime: 0.12, // seconds before landing a jump press is remembered
    color: '#38bdf8',
  },

  // Reverse controls mechanic
  controls: {
    reversed: false, // Start in NORMAL so players get a brief recovery/orientation window
    toggleInterval: 5, // fallback default
    warningThreshold: 1.5, // seconds remaining when warning pulse starts
    patterns: {
      steady: { name: 'STEADY', normalDuration: 5.0, reversedDuration: 4.5 },
      pulse: { name: 'PULSE', normalDuration: 3.5, reversedDuration: 3.0 },
      rapid: { name: 'RAPID', normalDuration: 2.6, reversedDuration: 3.0 },
      overload: { name: 'OVERLOAD', normalDuration: 2.4, reversedDuration: 4.0 },
    },
  },

  // Theme / palette
  colors: {
    background: '#111622',
    grid: 'rgba(255, 255, 255, 0.04)',
    ground: '#1e273a',
    groundTop: '#ff4d6d',
    text: '#e6edf7',
    muted: '#8b9bb4',
    accent: '#ff4d6d',
  },
};

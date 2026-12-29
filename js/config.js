export const GAME_CONFIG = {
  // Logical canvas dimensions (scaled crisply to fit the CSS container)
  width: 960,
  height: 540,

  // Timing
  maxDeltaTime: 0.05, // Clamp dt to prevent tunneling after tab switch

  // Physics defaults
  gravity: 1600, // px/s^2
  player: {
    width: 32,
    height: 44,
    speed: 280, // px/s
    jumpForce: 620, // px/s
    color: '#38bdf8',
  },

  // Reverse controls mechanic
  controls: {
    reversed: true,
    toggleInterval: 0, // 0 = always reversed (can be used for timed flips later)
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

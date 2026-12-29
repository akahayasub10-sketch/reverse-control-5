import { Game } from './game.js';

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('gameCanvas');
  const fpsElement = document.getElementById('status-fps');
  const modeElement = document.getElementById('status-mode');
  const timerElement = document.getElementById('status-timer');
  const tutorialOverlay = document.getElementById('tutorialOverlay');
  const startBtn = document.getElementById('startBtn');

  const game = new Game(canvas, {
    fpsElement,
    modeElement,
    timerElement,
    tutorialOverlay,
    startBtn,
  });
  game.start();
});

import { Game } from './game.js';

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('gameCanvas');
  const fpsElement = document.getElementById('status-fps');

  const game = new Game(canvas, fpsElement);
  game.start();
});

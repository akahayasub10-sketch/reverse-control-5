import { Game } from './game.js';

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('gameCanvas');
  const fpsElement = document.getElementById('status-fps');
  const modeElement = document.getElementById('status-mode');
  const timerElement = document.getElementById('status-timer');
  const tutorialOverlay = document.getElementById('tutorialOverlay');
  const startBtn = document.getElementById('startBtn');
  const completeOverlay = document.getElementById('completeOverlay');
  const completeTitle = document.getElementById('completeTitle');
  const completeMessage = document.getElementById('completeMessage');
  const nextLevelBtn = document.getElementById('nextLevelBtn');
  const scoreBase = document.getElementById('scoreBase');
  const scoreTimeVal = document.getElementById('scoreTimeVal');
  const scoreTime = document.getElementById('scoreTime');
  const scoreBonus = document.getElementById('scoreBonus');
  const scoreTotal = document.getElementById('scoreTotal');
  const statLives = document.getElementById('statLives');
  const statHits = document.getElementById('statHits');
  const statFlips = document.getElementById('statFlips');

  const game = new Game(canvas, {
    fpsElement,
    modeElement,
    timerElement,
    tutorialOverlay,
    startBtn,
    completeOverlay,
    completeTitle,
    completeMessage,
    nextLevelBtn,
    scoreBase,
    scoreTimeVal,
    scoreTime,
    scoreBonus,
    scoreTotal,
    statLives,
    statHits,
    statFlips,
  });
  game.start();
});

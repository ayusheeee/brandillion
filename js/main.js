import { initGame } from './game.js';

initGame({
  gameplayAreaEl: document.getElementById('gameplayArea'),
  townContainerEl: document.getElementById('town'),
  hud: {
    pipRow: document.getElementById('pipRow'),
    roundLabel: document.getElementById('roundLabel'),
    score: document.getElementById('hudScore')
  }
});

import { initGame } from './game.js';

initGame({
  gameplayAreaEl: document.getElementById('gameplayArea'),
  townContainerEl: document.getElementById('town'),
  hud: {
    pipRow: document.getElementById('pipRow'),
    rail: document.getElementById('layerRail'),
    altitude: document.getElementById('hudAltitude'),
    district: document.getElementById('hudDistrict')
  }
});

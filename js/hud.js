import { LAYERS, TOTAL_ROUNDS } from './data.js';
import { answeredCount, firstUnanswered, layerFor, layerIndexFor } from './state.js';

let pipRowEl, railEl, altitudeEl, districtEl;

export function initHud({ pipRow, rail, altitude, district }){
  pipRowEl = pipRow;
  railEl = rail;
  altitudeEl = altitude;
  districtEl = district;

  for (let i=0;i<TOTAL_ROUNDS;i++){
    const p = document.createElement('div');
    p.className = 'pip';
    p.dataset.idx = i;
    pipRowEl.appendChild(p);
  }

  LAYERS.forEach((l, i) => {
    const d = document.createElement('div');
    d.className = 'rung';
    d.dataset.idx = i;
    d.innerHTML = `<div class="track"></div><span class="label">${l.name}</span><span class="node"></span>`;
    railEl.appendChild(d);
  });
}

export function updateHud(total){
  const layer = layerFor(total);
  const activeIdx = layerIndexFor(total);
  const done = answeredCount();
  const current = firstUnanswered();

  altitudeEl.textContent = total.toLocaleString();
  districtEl.textContent = layer.name;

  pipRowEl.querySelectorAll('.pip').forEach(p => {
    const i = Number(p.dataset.idx);
    p.classList.toggle('done', i < done);
    p.classList.toggle('current', i === current && current < TOTAL_ROUNDS);
  });

  railEl.querySelectorAll('.rung').forEach(r => {
    const i = Number(r.dataset.idx);
    r.classList.toggle('active', i === activeIdx);
    r.classList.toggle('passed', i < activeIdx);
  });
}

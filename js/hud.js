import { TOTAL_ROUNDS } from './locations.js';
import { answeredCount, firstUnanswered, currentTotal } from './state.js';

let pipRowEl, roundLabelEl, scoreEl;

export function initHud({ pipRow, roundLabel, score }){
  pipRowEl = pipRow;
  roundLabelEl = roundLabel;
  scoreEl = score;

  for (let i=0;i<TOTAL_ROUNDS;i++){
    const p = document.createElement('div');
    p.className = 'pip';
    p.dataset.idx = i;
    pipRowEl.appendChild(p);
  }
}

export function updateHud(){
  const done = answeredCount();
  const current = Math.min(firstUnanswered(), TOTAL_ROUNDS - 1);
  const total = currentTotal();

  scoreEl.textContent = total.toLocaleString();
  const shownRound = Math.min(done + 1, TOTAL_ROUNDS);
  roundLabelEl.textContent = String(shownRound).padStart(2,'0') + ' / ' + String(TOTAL_ROUNDS).padStart(2,'0');

  pipRowEl.querySelectorAll('.pip').forEach(p => {
    const i = Number(p.dataset.idx);
    p.classList.toggle('done', i < done);
    p.classList.toggle('current', i === current && done < TOTAL_ROUNDS);
  });
}

// Main phase state machine. Preserves the original game's exact
// mechanics (seeding, scoring, judging, round order, localStorage
// shape) — only how each phase is rendered has changed: the card
// shell is built ONCE per round and only its small sub-parts (the
// countdown, the slot content) are ever mutated after that, which is
// what actually fixes the flicker.

import { todaysCategories, TOTAL_ROUNDS, REVEAL_S, ANSWER_S, TOWN_NAME } from './data.js';
import {
  recordAnswer, getAnswer, currentTotal, firstUnanswered,
  layerFor, allAnswers
} from './state.js';
import { judge, isLiveJudgingAvailable, onSampleReady } from './judge.js';
import { initEnvironment, updateEnvironment } from './environment.js';
import { initHud, updateHud } from './hud.js';
import { mountCountdown } from './countdown.js';
import { transitionOut, transitionIn, pulseScore } from './card.js';
import { escapeHtml, animateNumber } from './utils.js';

let gameplayArea, townEl;
let activeCountdown = null;

function refresh(){
  const total = currentTotal();
  updateHud(total);
  updateEnvironment(total);
}

function stopCountdown(){
  if (activeCountdown){ activeCountdown.stop(); activeCountdown = null; }
}

export function initGame({ gameplayAreaEl, townContainerEl, hud }){
  gameplayArea = gameplayAreaEl;
  townEl = townContainerEl;

  initEnvironment(townEl);
  initHud(hud);
  refresh();
  showLanding();
}

async function showLanding(){
  stopCountdown();
  await transitionOut(gameplayArea);

  const startIdx = firstUnanswered();
  if (startIdx === TOTAL_ROUNDS){ showSummary(); return; }
  const inProgress = startIdx > 0;

  const el = transitionIn(gameplayArea, `
    <div class="card">
      <h1>Welcome to ${TOWN_NAME}.</h1>
      <p>Eight little shops are open today. Name a real brand for each — the rarer your answer, the later into the evening you'll wander. Every shop has its own charm, revealed just before you answer.</p>
      ${inProgress ? `<p class="round-count">You're on shop ${startIdx+1} of ${TOTAL_ROUNDS} today.</p>` : ''}
      <div id="offlineNote"></div>
      <button id="startBtn">${inProgress ? 'Continue' : 'Start'}</button>
    </div>`);

  el.querySelector('#startBtn').addEventListener('click', () => beginRound(startIdx));

  if (!isLiveJudgingAvailable()){
    onSampleReady((available) => {
      if (available) return;
      const note = el.querySelector('#offlineNote');
      if (note) note.innerHTML = `<div class="banner">Live AI judging isn't available in this build, so guesses are checked against a small built-in brand list instead.</div>`;
    });
  }
}

function roundShellHtml(cat, idx){
  return `
    <div class="card">
      <div class="card-top">
        <span class="round-count">Shop ${idx+1} of ${TOTAL_ROUNDS}</span>
        <div class="countdown-mount" id="countdownMount"></div>
      </div>
      <div class="icon-big"><svg viewBox="0 0 24 24">${cat.icon}</svg></div>
      <h1>${escapeHtml(cat.name)}</h1>
      <div class="card-slot" id="cardSlot"></div>
    </div>`;
}

async function beginRound(idx){
  stopCountdown();
  await transitionOut(gameplayArea);

  const cat = todaysCategories[idx];
  const el = transitionIn(gameplayArea, roundShellHtml(cat, idx));
  const countdownMount = el.querySelector('#countdownMount');
  const slot = el.querySelector('#cardSlot');

  slot.innerHTML = `<p>Name a brand that's sold here. A rare enough answer could carry you all the way to <b>${cat.maxHeight.toLocaleString()}</b> points.</p>`;

  activeCountdown = mountCountdown(countdownMount, {
    seconds: REVEAL_S,
    urgentAt: 0,
    onComplete: () => showAnswerPhase(idx)
  });
}

function showAnswerPhase(idx){
  stopCountdown();
  const countdownMount = document.getElementById('countdownMount');
  const slot = document.getElementById('cardSlot');
  if (!slot || !countdownMount) return; // round advanced already

  slot.innerHTML = `
    <div class="input-row">
      <input type="text" id="guessInput" placeholder="e.g. a brand name..." autocomplete="off" autofocus>
      <button id="guessBtn">Guess</button>
    </div>`;

  const input = slot.querySelector('#guessInput');
  const btn = slot.querySelector('#guessBtn');
  input.focus();

  const submit = () => {
    stopCountdown();
    finalizeAnswer(idx, input.value.trim(), false);
  };
  btn.addEventListener('click', submit);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });

  activeCountdown = mountCountdown(countdownMount, {
    seconds: ANSWER_S,
    urgentAt: 7,
    onComplete: () => {
      const val = (document.getElementById('guessInput') || {}).value || '';
      finalizeAnswer(idx, val.trim(), true);
    }
  });
}

async function finalizeAnswer(idx, value, timedOut){
  const cat = todaysCategories[idx];
  const slot = document.getElementById('cardSlot');

  if (!value){
    recordAnswer(idx, {
      done:true, brand:'', normalized:'', valid:false,
      rarity:0, reason: timedOut ? "Time ran out." : "No answer given.",
      heightGained:0
    });
    refresh();
    showResult(idx);
    return;
  }

  if (slot) slot.innerHTML = `<p class="cat-tag">asking around about "${escapeHtml(value)}"…</p>`;

  const judged = await judge(cat.name, value);
  const heightGained = judged.valid ? Math.max(1000, Math.round(judged.rarity / 100 * cat.maxHeight)) : 0;

  recordAnswer(idx, {
    done:true,
    brand:value,
    normalized: judged.normalized,
    valid: judged.valid,
    rarity: judged.rarity,
    reason: judged.reason,
    heightGained
  });
  refresh();
  if (heightGained) pulseScore(gameplayArea);
  showResult(idx);
}

function showResult(idx){
  const slot = document.getElementById('cardSlot');
  if (!slot) return;
  const ans = getAnswer(idx);
  const isLast = idx === TOTAL_ROUNDS - 1;
  const total = currentTotal();
  const layer = layerFor(total);

  slot.innerHTML = `
    <div class="result-badge ${ans.valid ? 'valid' : 'invalid'}">
      <div class="headline">${ans.brand ? escapeHtml(ans.normalized || ans.brand) : 'No answer'}</div>
      <div class="meta">${escapeHtml(ans.reason)}${ans.valid ? ' · rarity ' + ans.rarity + '/100' : ''}</div>
    </div>
    <div class="gain ${ans.heightGained ? '' : 'zero'}" id="gainVal">+0</div>
    <p>You're now in <b>${layer.name}</b>.</p>
    <button id="nextBtn">${isLast ? 'See how the evening went' : 'Next shop'}</button>`;

  if (ans.heightGained){
    const gainEl = slot.querySelector('#gainVal');
    gainEl.classList.add('pop');
    animateNumber(gainEl, 0, ans.heightGained, 900, '', '+');
  }

  slot.querySelector('#nextBtn').addEventListener('click', () => {
    if (isLast) showSummary();
    else beginRound(idx+1);
  });
}

function shareGrid(){
  const chars = ['░','▒','▓','█'];
  return allAnswers().map((a, i) => {
    if (!a || !a.done || !a.valid) return '·';
    const frac = a.heightGained / todaysCategories[i].maxHeight;
    const idx = Math.min(3, Math.floor(frac * 4));
    return chars[idx];
  }).join(' ');
}

async function showSummary(){
  stopCountdown();
  await transitionOut(gameplayArea);

  const total = currentTotal();
  const layer = layerFor(total);
  const dateLabel = new Date().toLocaleDateString(undefined, { month:'short', day:'numeric' });

  const rows = todaysCategories.map((cat, i) => {
    const a = getAnswer(i);
    const val = a && a.done && a.valid ? '+' + a.heightGained.toLocaleString() : '+0';
    const brand = a && a.brand ? escapeHtml(a.normalized || a.brand) : '—';
    return `<div class="summary-row"><span class="cat">${escapeHtml(cat.name)} · ${brand}</span><span class="val">${val}</span></div>`;
  }).join('');

  const el = transitionIn(gameplayArea, `
    <div class="card">
      <h1>You made it to ${layer.name}</h1>
      <p>${layer.blurb}</p>
      <div class="gain" id="summaryGain">0</div>
      <div class="summary-list">${rows}</div>
      <div class="share-box" id="shareBox">Brandillion · ${TOWN_NAME} ${dateLabel}\n${layer.name}\n${shareGrid()}</div>
      <button id="copyBtn">Copy result</button>
    </div>`);

  animateNumber(el.querySelector('#summaryGain'), 0, total, 1200, '');

  el.querySelector('#copyBtn').addEventListener('click', async () => {
    try{
      await navigator.clipboard.writeText(el.querySelector('#shareBox').textContent);
      const btn = el.querySelector('#copyBtn');
      const old = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = old; }, 1400);
    }catch(e){}
  });
}

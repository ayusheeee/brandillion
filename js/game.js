// Main phase state machine: Home -> 6 rounds -> Results/postcard.
// The card shell is built once per round and only its small
// sub-parts (countdown, slot content) are mutated afterward — the
// fix for the flicker bug. The card never repositions by score;
// only the town backdrop (spotlighted storefront) reacts to progress.

import { todaysRounds, TOTAL_ROUNDS } from './locations.js';
import {
  recordAnswer, getAnswer, currentTotal, firstUnanswered,
  isTodayComplete, getMeta, recordCompletion
} from './state.js';
import { judge, isLiveJudgingAvailable, onSampleReady } from './judge.js';
import { classifyRarity, classifyStanding, RARITY_TIERS } from './scoring.js';
import { initEnvironment, spotlightLocation, flashSpotlight } from './environment.js';
import { initHud, updateHud } from './hud.js';
import { mountCountdown } from './countdown.js';
import { transitionOut, transitionIn, pulseScore } from './card.js';
import { playTierEffect } from './effects.js';
import { renderPostcard, downloadCanvas } from './postcard.js';
import { escapeHtml, animateNumber } from './utils.js';

const REVEAL_S = 5;
const ANSWER_S = 25;

let gameplayArea, townEl;
let activeCountdown = null;

function stopCountdown(){
  if (activeCountdown){ activeCountdown.stop(); activeCountdown = null; }
}

export function initGame({ gameplayAreaEl, townContainerEl, hud }){
  gameplayArea = gameplayAreaEl;
  townEl = townContainerEl;

  initEnvironment(townEl);
  initHud(hud);
  updateHud();
  showHome();
}

async function showHome(){
  stopCountdown();
  await transitionOut(gameplayArea);

  const meta = getMeta();
  const complete = isTodayComplete();
  const startIdx = firstUnanswered();
  const inProgress = startIdx > 0 && !complete;

  const streakHtml = meta.streak > 0
    ? `<div class="streak-badge"><span class="dot"></span>${meta.streak} day${meta.streak === 1 ? '' : 's'} in a row</div>`
    : '';

  let bodyHtml;
  if (complete){
    const total = currentTotal();
    const standing = classifyStanding(total);
    bodyHtml = `
      <p>You've already explored Brandillion today and scored <b>${total}</b> points as a <b>${escapeHtml(standing.name)}</b>.</p>
      ${streakHtml}
      <button id="viewResultsBtn" class="primary-cta">View your postcard</button>`;
  } else {
    bodyHtml = `
      <p>${TOTAL_ROUNDS} little shops are open today. Name a real brand for each — the rarer your answer, the more of the town you'll come to know.</p>
      <div class="round-indicator">${TOTAL_ROUNDS} rounds · about 3 minutes</div>
      ${inProgress ? `<p class="round-count">You're on shop ${startIdx+1} of ${TOTAL_ROUNDS} today.</p>` : ''}
      ${streakHtml}
      <div id="offlineNote"></div>
      <button id="startBtn" class="primary-cta">${inProgress ? 'Continue today’s game' : "Play today's game"}</button>`;
  }

  const el = transitionIn(gameplayArea, `
    <div class="card card--home card--plain">
      <h1>A little town.<br>A lot to discover.</h1>
      ${bodyHtml}
    </div>`);

  const startBtn = el.querySelector('#startBtn');
  if (startBtn) startBtn.addEventListener('click', () => beginRound(startIdx));
  const viewBtn = el.querySelector('#viewResultsBtn');
  if (viewBtn) viewBtn.addEventListener('click', () => showResults());

  if (!complete && !isLiveJudgingAvailable()){
    onSampleReady((available) => {
      if (available) return;
      const note = el.querySelector('#offlineNote');
      if (note) note.innerHTML = `<div class="banner">Live AI judging isn't available in this build, so guesses are checked against a small built-in brand list instead.</div>`;
    });
  }
}

function roundShellHtml(round, idx){
  return `
    <div class="card">
      <div class="card-top">
        <span class="round-count">Round ${idx+1} of ${TOTAL_ROUNDS}</span>
        <div class="countdown-mount" id="countdownMount"></div>
      </div>
      <div class="location-name">${escapeHtml(round.locationName)}</div>
      <div class="icon-big"><svg viewBox="0 0 24 24">${round.category.icon}</svg></div>
      <h1>${escapeHtml(round.category.name)}</h1>
      <div class="card-slot" id="cardSlot"></div>
    </div>`;
}

async function beginRound(idx){
  stopCountdown();
  await transitionOut(gameplayArea);

  const round = todaysRounds[idx];
  spotlightLocation(idx);

  const el = transitionIn(gameplayArea, roundShellHtml(round, idx));
  const countdownMount = el.querySelector('#countdownMount');
  const slot = el.querySelector('#cardSlot');

  slot.innerHTML = `<p>Name a brand you might find at ${escapeHtml(round.locationName)}.</p>`;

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
  const round = todaysRounds[idx];
  const slot = document.getElementById('cardSlot');

  if (!value){
    recordAnswer(idx, {
      done:true, brand:'', normalized:'', valid:false, rarity:0,
      reason: timedOut ? "Time ran out." : "No answer given.",
      tierKey:null, tierName:null, tierIndex:-1, points:0
    });
    updateHud();
    showResult(idx);
    return;
  }

  if (slot) slot.innerHTML = `<p class="cat-tag">asking around about "${escapeHtml(value)}"…</p>`;

  const judged = await judge(round.category.name, value);
  const tier = judged.valid ? classifyRarity(judged.rarity) : null;
  const points = tier ? tier.points : 0;
  const tierIndex = tier ? RARITY_TIERS.indexOf(tier) : -1;

  recordAnswer(idx, {
    done:true,
    brand:value,
    normalized: judged.normalized,
    valid: judged.valid,
    rarity: judged.rarity,
    reason: judged.reason,
    tierKey: tier ? tier.key : null,
    tierName: tier ? tier.name : null,
    tierIndex,
    points
  });
  updateHud();
  if (points) pulseScore(gameplayArea);
  showResult(idx);
}

function showResult(idx){
  const slot = document.getElementById('cardSlot');
  if (!slot) return;
  const ans = getAnswer(idx);
  const isLast = idx === TOTAL_ROUNDS - 1;
  const tierClass = ans.tierIndex >= 0 ? `tier-${ans.tierIndex}` : 'invalid';

  slot.innerHTML = `
    <div class="result-badge ${ans.valid ? 'valid' : 'invalid'} ${tierClass}" id="resultBadge">
      ${ans.tierName ? `<div class="tier-name">${escapeHtml(ans.tierName)}</div>` : ''}
      <div class="headline">${ans.brand ? escapeHtml(ans.normalized || ans.brand) : 'No answer'}</div>
      <div class="meta">${escapeHtml(ans.reason)}${ans.valid ? ' · rarity ' + ans.rarity + '/100' : ''}</div>
    </div>
    <div class="gain ${ans.points ? '' : 'zero'}" id="gainVal">+0</div>
    <button id="nextBtn">${isLast ? 'See your results' : 'Next shop'}</button>`;

  if (ans.points){
    const gainEl = slot.querySelector('#gainVal');
    gainEl.classList.add('pop');
    animateNumber(gainEl, 0, ans.points, 700, '', '+');
    const badge = slot.querySelector('#resultBadge');
    playTierEffect(ans.tierIndex, {
      badgeContainer: badge,
      onStorefrontFlash: () => flashSpotlight(idx)
    });
  }

  slot.querySelector('#nextBtn').addEventListener('click', () => {
    if (isLast) showResults();
    else beginRound(idx+1);
  });
}

function shareText(total, standing){
  const dateLabel = new Date().toLocaleDateString(undefined, { month:'short', day:'numeric' });
  const rounds = todaysRounds.map((round, i) => {
    const a = getAnswer(i);
    const mark = a && a.points ? '★'.repeat(Math.min(5, Math.ceil(a.tierIndex/1)+1)) : '·';
    return mark;
  }).join(' ');
  return `BRANDILLION ${dateLabel}\n${standing.name} · ${total} pts\n${rounds}`;
}

async function showResults(){
  stopCountdown();
  await transitionOut(gameplayArea);
  spotlightLocation(TOTAL_ROUNDS); // settle the whole street: every shop lit, none mid-focus

  const total = currentTotal();
  const standing = classifyStanding(total);
  recordCompletion(total, standing.name, standing.destination);

  const dateLabel = new Date().toLocaleDateString(undefined, { month:'short', day:'numeric', year:'numeric' });

  const rows = todaysRounds.map((round, i) => {
    const a = getAnswer(i);
    const brand = a && a.brand ? escapeHtml(a.normalized || a.brand) : '—';
    const tierLabel = a && a.tierName ? a.tierName : 'No match';
    const pts = a ? '+' + (a.points || 0) : '+0';
    return `<div class="summary-row">
      <span class="cat"><span>${escapeHtml(round.locationName)} · ${brand}</span><span class="tier-label">${escapeHtml(tierLabel)}</span></span>
      <span class="val">${pts}</span>
    </div>`;
  }).join('');

  const el = transitionIn(gameplayArea, `
    <div class="card card--plain">
      <h1>You've arrived at ${escapeHtml(standing.destination)}</h1>
      <div class="gain" id="summaryGain">0</div>
      <div class="destination-badge">
        <div class="standing">${escapeHtml(standing.name)}</div>
        <div class="destination">${escapeHtml(standing.destination)}</div>
        <div class="blurb">${escapeHtml(standing.blurb)}</div>
      </div>
      <div class="summary-list">${rows}</div>
      <div class="postcard-wrap" id="postcardWrap">
        <div class="cat-tag">building your postcard…</div>
      </div>
      <div class="postcard-actions">
        <button id="saveBtn" class="ghost">Save postcard</button>
        <button id="copyBtn">Copy result</button>
      </div>
    </div>`);

  animateNumber(el.querySelector('#summaryGain'), 0, total, 1200, '');

  const postcardWrap = el.querySelector('#postcardWrap');
  let canvasRef = null;
  renderPostcard({
    score: total,
    standingName: standing.name,
    destination: standing.destination,
    blurb: standing.blurb,
    dateLabel
  }).then(canvas => {
    canvasRef = canvas;
    postcardWrap.innerHTML = '';
    postcardWrap.appendChild(canvas);
  });

  el.querySelector('#saveBtn').addEventListener('click', () => {
    if (canvasRef) downloadCanvas(canvasRef, `brandillion-${new Date().toISOString().slice(0,10)}.png`);
  });

  el.querySelector('#copyBtn').addEventListener('click', async () => {
    try{
      await navigator.clipboard.writeText(shareText(total, standing));
      const btn = el.querySelector('#copyBtn');
      const old = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = old; }, 1400);
    }catch(e){}
  });
}

// Game state + scoring. Same localStorage key/shape and scoring math
// as the original single-file build, so progress saved earlier today
// keeps working.

import { todayStr, LAYERS, DISPLAY_MAX, TOTAL_ROUNDS } from './data.js';

const STORAGE_KEY = 'brandillion_' + todayStr;

function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw){
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.answers) && parsed.answers.length === TOTAL_ROUNDS) return parsed;
    }
  }catch(e){}
  return { answers: new Array(TOTAL_ROUNDS).fill(null) };
}

let state = loadState();

function saveState(){
  try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }catch(e){}
}

export function recordAnswer(idx, answer){
  state.answers[idx] = answer;
  saveState();
}

export function getAnswer(idx){
  return state.answers[idx];
}

export function currentTotal(){
  return state.answers.reduce((sum,a) => sum + (a && a.done ? a.heightGained : 0), 0);
}
export function answeredCount(){
  return state.answers.filter(a => a && a.done).length;
}
export function firstUnanswered(){
  const i = state.answers.findIndex(a => !a || !a.done);
  return i === -1 ? TOTAL_ROUNDS : i;
}
export function allAnswers(){
  return state.answers;
}

export function layerFor(meters){
  for (const l of LAYERS){ if (meters <= l.max) return l; }
  return LAYERS[LAYERS.length - 1];
}
export function layerIndexFor(meters){
  for (let i=0;i<LAYERS.length;i++){ if (meters <= LAYERS[i].max) return i; }
  return LAYERS.length - 1;
}

// 0-100 progress used to drive purely visual elements (town lighting,
// parallax). sqrt scale spreads progress across the whole range instead
// of cramming the first three (real-world-tiny) thresholds into a sliver.
export function gamePctFor(total){
  return Math.min(100, (Math.sqrt(total) / Math.sqrt(DISPLAY_MAX)) * 100);
}

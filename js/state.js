// Per-day game state (answers, cumulative score) and a small
// cross-day "meta" record used for the streak + "already played
// today" home-screen state. Both live in localStorage only — there
// is no backend/account system in this build, so this is explicitly
// a per-browser streak, not a global one.

import { todayStr } from './data.js';
import { TOTAL_ROUNDS } from './locations.js';

const STORAGE_KEY = 'brandillion_' + todayStr;
const META_KEY = 'brandillion_meta';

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
export function getAnswer(idx){ return state.answers[idx]; }
export function allAnswers(){ return state.answers; }

export function currentTotal(){
  return state.answers.reduce((sum,a) => sum + (a && a.done ? (a.points || 0) : 0), 0);
}
export function answeredCount(){
  return state.answers.filter(a => a && a.done).length;
}
export function firstUnanswered(){
  const i = state.answers.findIndex(a => !a || !a.done);
  return i === -1 ? TOTAL_ROUNDS : i;
}
export function isTodayComplete(){
  return answeredCount() === TOTAL_ROUNDS;
}

// ---------- cross-day meta: streak + last result ----------
function loadMeta(){
  try{
    const raw = localStorage.getItem(META_KEY);
    if (raw) return JSON.parse(raw);
  }catch(e){}
  return { lastCompletedDate: null, streak: 0, lastResult: null };
}
let meta = loadMeta();
function saveMeta(){
  try{ localStorage.setItem(META_KEY, JSON.stringify(meta)); }catch(e){}
}

export function getMeta(){ return meta; }

function daysBetween(a, b){
  return Math.round((new Date(b) - new Date(a)) / 86400000);
}

// Call once, right when the 6th round's result is recorded. Safe to
// call more than once for the same day (idempotent).
export function recordCompletion(total, standingName, destination){
  if (meta.lastCompletedDate === todayStr) {
    meta.lastResult = { total, standingName, destination, date: todayStr };
    saveMeta();
    return meta;
  }
  const gap = meta.lastCompletedDate ? daysBetween(meta.lastCompletedDate, todayStr) : null;
  meta.streak = (gap === 1) ? meta.streak + 1 : 1;
  meta.lastCompletedDate = todayStr;
  meta.lastResult = { total, standingName, destination, date: todayStr };
  saveMeta();
  return meta;
}

// Brandillion, the town behind the game: one calm daytime scene with
// six storefronts (one per location). Built once; the only thing that
// changes as rounds progress is which storefront is "spotlit" — the
// interactive card itself never moves, by design (that coupling was
// the old positioning bug).

import { LOCATIONS } from './locations.js';

const BUILDING_STYLES = [
  { color:'var(--coral)',  type:'dome',  width:70, heightPct:46, windows:1 }, // Beauty Boulevard
  { color:'var(--lilac)',  type:'tower', width:44, heightPct:66, windows:2 }, // Gadget Corner
  { color:'var(--butter)', type:'plain', width:62, heightPct:40, windows:2, sign:true }, // Fashion Avenue
  { color:'var(--sage)',   type:'dome',  width:68, heightPct:36, windows:1 }, // The Food Court
  { color:'var(--coral)',  type:'plain', width:56, heightPct:54, windows:2 }, // Sports Square
  { color:'var(--lilac)',  type:'dome',  width:76, heightPct:58, windows:2, sign:true, grand:true } // The Grand Boutique
];

function shopkeeperSvg(){
  return `
    <svg viewBox="0 0 34 34">
      <circle cx="17" cy="19" r="11" fill="#F5D98D"/>
      <rect class="eye left"  x="11" y="16" width="3.4" height="4.4" rx="1.4" fill="#52616A"/>
      <rect class="eye right" x="19.6" y="16" width="3.4" height="4.4" rx="1.4" fill="#52616A"/>
      <path d="M12 24c1.8 2 8.2 2 10 0" stroke="#52616A" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    </svg>`;
}
function treeSvg(){
  return `
    <svg viewBox="0 0 30 40">
      <rect x="13" y="26" width="4" height="12" rx="1.5" fill="#B9906B"/>
      <circle cx="15" cy="16" r="12" fill="var(--sage)"/>
    </svg>`;
}
function benchSvg(){
  return `
    <svg viewBox="0 0 60 30">
      <rect x="4" y="8" width="52" height="5" rx="2" fill="#B9906B"/>
      <rect x="4" y="18" width="52" height="5" rx="2" fill="#B9906B"/>
      <rect x="6" y="13" width="4" height="14" fill="#8A6B4D"/>
      <rect x="50" y="13" width="4" height="14" fill="#8A6B4D"/>
    </svg>`;
}
function lampSvg(){
  return `
    <svg viewBox="0 0 20 60">
      <rect x="9" y="14" width="2.4" height="40" fill="#52616A"/>
      <circle cx="10" cy="10" r="9" fill="var(--butter)" opacity=".85"/>
      <circle cx="10" cy="10" r="4.5" fill="#FFF7E9"/>
    </svg>`;
}
function birdSvg(){
  return `<svg viewBox="0 0 24 12"><path d="M1 8 Q6 0 12 6 Q18 0 23 8" stroke="#52616A" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`;
}

let built = false;
let buildingEls = [];
let shopkeeperEl;

export function initEnvironment(container){
  if (built) return;
  built = true;

  const buildingsHtml = BUILDING_STYLES.map((b, i) => {
    const windowsHtml = Array.from({length:b.windows}).map((_, wi) => {
      const top = 16 + wi * 22;
      const left = b.width / 2 - 4 + (wi % 2 === 0 ? -10 : 10) * (b.windows > 1 ? 1 : 0);
      return `<div class="window lit" style="top:${top}px; left:${Math.max(6, left)}px;"></div>`;
    }).join('');
    return `
      <div class="building ${b.type === 'dome' ? 'dome' : ''} ${b.type === 'tower' ? 'tower' : ''} ${b.grand ? 'grand' : ''}"
           data-idx="${i}"
           style="width:${b.width}px; height:${b.heightPct}%; background:${b.color};">
        ${b.sign ? '<div class="sign"></div>' : ''}
        ${windowsHtml}
      </div>`;
  }).join('');

  container.innerHTML = `
    <div class="town-sky"></div>
    <div class="sun"></div>

    <div class="cloud-layer far">
      <div class="cloud-drift">
        <div class="cloud" style="left:6%;  top:14%; width:120px; height:32px;"></div>
        <div class="cloud" style="left:58%; top:9%; width:150px; height:38px;"></div>
      </div>
    </div>
    <div class="cloud-layer near">
      <div class="cloud-drift">
        <div class="cloud" style="left:30%; top:22%; width:130px; height:34px;"></div>
        <div class="cloud" style="left:78%; top:16%; width:100px; height:28px;"></div>
      </div>
    </div>

    <div class="bird-wrap b1">${birdSvg()}</div>
    <div class="bird-wrap b2">${birdSvg()}</div>

    <div class="skyline" id="skyline">
      ${buildingsHtml}
      <div class="tree" style="left:4%;">${treeSvg()}</div>
      <div class="tree small" style="left:38%;">${treeSvg()}</div>
      <div class="tree" style="right:6%;">${treeSvg()}</div>
      <div class="lamp" style="left:20%;">${lampSvg()}</div>
      <div class="lamp" style="right:22%;">${lampSvg()}</div>
      <div class="bench" style="left:50%;">${benchSvg()}</div>
      <div class="shopkeeper" id="shopkeeper">${shopkeeperSvg()}</div>
    </div>
  `;

  buildingEls = Array.from(container.querySelectorAll('.building'));
  shopkeeperEl = container.querySelector('#shopkeeper');
}

export function spotlightLocation(idx){
  buildingEls.forEach(b => {
    const active = Number(b.dataset.idx) === idx;
    b.classList.toggle('spotlight', active);
  });
  const el = buildingEls[idx];
  if (el && shopkeeperEl){
    const rect = el.getBoundingClientRect();
    const parentRect = el.parentElement.getBoundingClientRect();
    shopkeeperEl.style.left = (rect.left - parentRect.left + rect.width / 2 - 17) + 'px';
    shopkeeperEl.classList.remove('bounce');
    void shopkeeperEl.offsetWidth; // restart the one-shot animation
    shopkeeperEl.classList.add('bounce');
  }
}

export function flashSpotlight(idx){
  const el = buildingEls[idx];
  if (!el) return;
  el.classList.remove('flash');
  void el.offsetWidth;
  el.classList.add('flash');
}

export function locationCount(){ return LOCATIONS.length; }

// Thistlewick, the town behind the game. Built once; recolored/relit
// as altitude (district) progresses. The interactive card never moves
// with this — only the backdrop does, which is what actually fixes
// the old "card positioned by score" bug.

import { gamePctFor, layerIndexFor } from './state.js';

const CELESTIAL_BY_DISTRICT = [
  { top:'8%',  left:'72%', size:58, bg:'radial-gradient(circle at 35% 35%, #FFEFB0, #F6D386)', glow:'0 0 40px rgba(246,211,134,.7)' },
  { top:'10%', left:'60%', size:54, bg:'radial-gradient(circle at 35% 35%, #FFF8E0, #F3E5B8)', glow:'0 0 34px rgba(255,248,224,.6)' },
  { top:'34%', left:'78%', size:66, bg:'radial-gradient(circle at 35% 35%, #FFE3B0, #E8A563)', glow:'0 0 48px rgba(232,165,99,.75)' },
  { top:'52%', left:'18%', size:44, bg:'radial-gradient(circle at 35% 35%, #EDE6F7, #C6B8DE)', glow:'0 0 30px rgba(198,184,222,.6)' },
  { top:'14%', left:'26%', size:40, bg:'radial-gradient(circle at 35% 35%, #FFFFFF, #DCE2F5)', glow:'0 0 26px rgba(255,255,255,.65)' }
];

// each building keeps its own storefront color (variety, "charming
// storefronts") — the shared tint overlay is what shifts with time
// of day, not the individual shops.
const BUILDINGS = [
  { width:64, heightPct:48, color:'var(--sage)',     type:'plain', windows:2 },
  { width:74, heightPct:36, color:'var(--coral)',     type:'dome',  windows:1, sign:true },
  { width:46, heightPct:68, color:'var(--butter)',    type:'tower', windows:2, shopkeeper:true },
  { width:60, heightPct:42, color:'var(--lavender)',  type:'plain', windows:2 },
  { width:58, heightPct:32, color:'var(--sage)',      type:'dome',  windows:1 },
  { width:54, heightPct:56, color:'var(--coral)',     type:'plain', windows:2, sign:true }
];

const TINT_BY_DISTRICT = [
  'rgba(255,255,255,0)',
  'rgba(255,255,255,.05)',
  'rgba(232,150,90,.18)',
  'rgba(90,70,130,.32)',
  'rgba(30,25,70,.48)'
];

function shopkeeperSvg(){
  return `
    <svg viewBox="0 0 34 34">
      <circle cx="17" cy="19" r="11" fill="#F0C6B1"/>
      <rect class="eye left"  x="11" y="16" width="3.4" height="4.4" rx="1.4" fill="#4A3B30"/>
      <rect class="eye right" x="19.6" y="16" width="3.4" height="4.4" rx="1.4" fill="#4A3B30"/>
      <path d="M12 24c1.8 2 8.2 2 10 0" stroke="#4A3B30" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    </svg>`;
}

let built = false;
let skylineEl, tintEl, celestialEl;

export function initEnvironment(container){
  if (built) return;
  built = true;

  const scenes = [0,1,2,3,4].map(i => `<div class="town-sky" data-idx="${i}"></div>`).join('');

  const buildingsHtml = BUILDINGS.map((b, i) => {
    const windowsHtml = Array.from({length:b.windows}).map((_, wi) => {
      const top = 14 + wi * 22;
      const left = b.width / 2 - 4 + (wi % 2 === 0 ? -10 : 10) * (b.windows > 1 ? 1 : 0);
      return `<div class="window" data-building="${i}" data-w="${wi}" style="top:${top}px; left:${Math.max(6, left)}px;"></div>`;
    }).join('');
    return `
      <div class="building ${b.type === 'dome' ? 'dome' : ''} ${b.type === 'tower' ? 'tower' : ''}"
           style="width:${b.width}px; height:${b.heightPct}%; --building:${b.color}; background:${b.color};">
        ${b.sign ? '<div class="sign"></div>' : ''}
        ${windowsHtml}
        ${b.shopkeeper ? `<div class="shopkeeper" style="top:-30px; left:50%; transform:translateX(-50%);">${shopkeeperSvg()}</div>` : ''}
      </div>`;
  }).join('');

  container.innerHTML = `
    ${scenes}
    <div class="stars"></div>
    <div class="celestial" id="celestial"></div>

    <div class="cloud-layer far" id="cloudFar">
      <div class="cloud-drift">
        <div class="cloud" style="left:6%;  top:16%; width:120px; height:34px;"></div>
        <div class="cloud" style="left:58%; top:10%; width:150px; height:40px;"></div>
        <div class="cloud" style="left:80%; top:22%; width:100px; height:28px;"></div>
      </div>
    </div>
    <div class="cloud-layer near" id="cloudNear">
      <div class="cloud-drift">
        <div class="cloud" style="left:16%; top:30%; width:140px; height:38px;"></div>
        <div class="cloud" style="left:68%; top:34%; width:110px; height:30px;"></div>
      </div>
    </div>

    <div class="skyline" id="skyline">
      ${buildingsHtml}
      <div class="skyline-tint" id="skylineTint" style="position:absolute; inset:0; mix-blend-mode:multiply; pointer-events:none; transition:background 1800ms ease;"></div>
    </div>
  `;

  skylineEl = container.querySelector('#skyline');
  tintEl = container.querySelector('#skylineTint');
  celestialEl = container.querySelector('#celestial');

  // give every window a stable index so lighting can be assigned by order
  container.querySelectorAll('.window').forEach((w, i) => { w.dataset.order = i; });
}

export function updateEnvironment(total){
  const gamePct = gamePctFor(total);
  const districtIdx = layerIndexFor(total);

  document.querySelectorAll('.town-sky').forEach(el => {
    el.classList.toggle('active', Number(el.dataset.idx) === districtIdx);
  });
  const starsEl = document.querySelector('.stars');
  if (starsEl) starsEl.classList.toggle('active', districtIdx >= 3);

  const c = CELESTIAL_BY_DISTRICT[districtIdx];
  if (celestialEl && c){
    celestialEl.style.top = c.top;
    celestialEl.style.left = c.left;
    celestialEl.style.width = c.size + 'px';
    celestialEl.style.height = c.size + 'px';
    celestialEl.style.background = c.bg;
    celestialEl.style.boxShadow = c.glow;
  }

  if (tintEl) tintEl.style.background = TINT_BY_DISTRICT[districtIdx];

  const windows = document.querySelectorAll('.window');
  const litCount = Math.round((windows.length) * ((districtIdx + 1) / 5));
  windows.forEach((w, i) => w.classList.toggle('lit', i < litCount));

  const far = document.getElementById('cloudFar');
  const near = document.getElementById('cloudNear');
  if (far) far.style.transform = `translateY(${gamePct * -0.12}vh)`;
  if (near) near.style.transform = `translateY(${gamePct * -0.22}vh)`;
}

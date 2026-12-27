// The shared town scene: sky, clouds, birds, distant rooftops, trees,
// cobblestone street, walkers, cyclist, and the shopkeeper. Built
// ONCE and never recreated -- only the active storefront (see
// storefront.js, orchestrated by environment.js) and the shopkeeper's
// colour/position change as rounds progress. Keeping the ambient
// scene stable is what avoids a flicker/remount repeat of the bug
// found earlier in this project.

function cloudSvg(){
  return `<svg viewBox="0 0 200 90" filter="url(#wobble)">
    <ellipse cx="60" cy="55" rx="55" ry="30" fill="#fff7e9" opacity=".95"/>
    <ellipse cx="110" cy="45" rx="48" ry="34" fill="#ffffff" opacity=".9"/>
    <ellipse cx="150" cy="58" rx="42" ry="26" fill="#9ccfe0" opacity=".5"/>
    <ellipse cx="85" cy="62" rx="60" ry="22" fill="#fff7e9" opacity=".85"/>
  </svg>`;
}

function birdSvg(){
  return `<svg viewBox="0 0 60 30"><path class="wing" d="M2 20 Q16 2 30 16 Q44 2 58 20" stroke="#5c6a74" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
}

function treeSvg(flip){
  return `<svg viewBox="0 0 110 160" style="${flip ? 'transform:scaleX(-1)' : ''}">
    <rect x="48" y="90" width="14" height="60" rx="5" fill="#8a6b4d"/>
    <g class="foliage" filter="url(#wobble)">
      <circle cx="40" cy="70" r="34" fill="#afc8a6"/>
      <circle cx="70" cy="60" r="30" fill="#8aab7e"/>
      <circle cx="55" cy="45" r="28" fill="#afc8a6"/>
    </g>
  </svg>`;
}

function walkerSvg(bodyColor, legColor, skin, hair){
  return `<svg viewBox="0 0 46 100">
    <g class="leg front"><rect x="16" y="62" width="7" height="30" rx="3" fill="${legColor}"/></g>
    <g class="leg back"><rect x="24" y="62" width="7" height="30" rx="3" fill="${legColor}"/></g>
    <rect x="12" y="34" width="22" height="34" rx="9" fill="${bodyColor}"/>
    <circle cx="23" cy="20" r="13" fill="${skin}"/>
    <path d="M10 18 Q23 2 36 18 Q36 10 23 8 Q10 10 10 18 Z" fill="${hair}"/>
  </svg>`;
}

function cyclistSvg(){
  return `<svg viewBox="0 0 160 90">
    <g class="wheel" style="transform-box:fill-box;transform-origin:center;">
      <circle cx="30" cy="65" r="20" fill="none" stroke="#6b5038" stroke-width="4"/>
      <line x1="30" y1="47" x2="30" y2="83" stroke="#6b5038" stroke-width="2"/>
      <line x1="12" y1="65" x2="48" y2="65" stroke="#6b5038" stroke-width="2"/>
      <line x1="17" y1="52" x2="43" y2="78" stroke="#6b5038" stroke-width="2"/>
      <line x1="17" y1="78" x2="43" y2="52" stroke="#6b5038" stroke-width="2"/>
    </g>
    <g class="wheel" style="transform-box:fill-box;transform-origin:center;">
      <circle cx="120" cy="65" r="20" fill="none" stroke="#6b5038" stroke-width="4"/>
      <line x1="120" y1="47" x2="120" y2="83" stroke="#6b5038" stroke-width="2"/>
      <line x1="102" y1="65" x2="138" y2="65" stroke="#6b5038" stroke-width="2"/>
      <line x1="107" y1="52" x2="133" y2="78" stroke="#6b5038" stroke-width="2"/>
      <line x1="107" y1="78" x2="133" y2="52" stroke="#6b5038" stroke-width="2"/>
    </g>
    <path d="M30 65 L70 40 L120 65 M70 40 L70 25 L90 25 M70 40 L55 65" stroke="#6fa6a0" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="60" y="8" width="20" height="24" rx="8" fill="#e9a9a0"/>
    <circle cx="70" cy="2" r="9" fill="#f0c9a8"/>
    <path d="M60 0 Q70 -12 80 0 Q80 -6 70 -7 Q60 -6 60 0 Z" fill="#8a6b4d"/>
  </svg>`;
}

export function shopkeeperSvg(){
  return `<svg viewBox="0 0 70 110">
    <ellipse cx="35" cy="100" rx="22" ry="8" fill="#00000014"/>
    <path d="M14 108 L18 70 Q35 60 52 70 L56 108 Z" class="keeper-outfit"/>
    <path d="M22 78 L48 78 L45 106 L25 106 Z" fill="#fff7e9"/>
    <circle cx="18" cy="106" r="2.5" fill="#e9a9a0"/><circle cx="30" cy="104" r="2.5" fill="#f5d98d"/><circle cx="40" cy="104" r="2.5" fill="#e9a9a0"/>
    <circle cx="35" cy="40" r="20" fill="#f0c9a8"/>
    <path d="M17 34 Q35 10 53 34 Q53 24 35 22 Q17 24 17 34 Z" fill="#6b5038"/>
    <rect class="eye l" x="27" y="40" width="4" height="5" rx="1.6" fill="#4a3b30"/>
    <rect class="eye r" x="39" y="40" width="4" height="5" rx="1.6" fill="#4a3b30"/>
    <path d="M27 50 Q35 55 43 50" stroke="#4a3b30" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  </svg>`;
}

export function initScene(root){
  const defs = document.createElement('div');
  defs.innerHTML = `<svg width="0" height="0" style="position:absolute">
    <defs>
      <filter id="wobble" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="7" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <filter id="wobbleSmall" x="-30%" y="-30%" width="160%" height="160%">
        <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="4" result="n"/>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" result="n"/>
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.24  0 0 0 0 0.18  0 0 0 0.35 0"/>
      </filter>
    </defs>
  </svg>`;
  root.appendChild(defs.firstElementChild);

  const sky = document.createElement('div');
  sky.className = 'sky';
  root.appendChild(sky);

  const grain = document.createElement('div');
  grain.innerHTML = `<svg class="grain-overlay"><rect width="100%" height="100%" filter="url(#grain)"/></svg>`;
  root.appendChild(grain.firstElementChild);

  const village = document.createElement('div');
  village.innerHTML = `<svg class="distant-village" viewBox="0 0 1000 120" preserveAspectRatio="none">
    <g fill="#7f93ab">
      <rect x="20" y="60" width="60" height="60"/><polygon points="20,60 50,30 80,60"/>
      <rect x="110" y="75" width="50" height="45"/><polygon points="110,75 135,50 160,75"/>
      <rect x="190" y="55" width="40" height="65"/><polygon points="190,55 210,25 230,55"/>
      <rect x="700" y="68" width="55" height="52"/><polygon points="700,68 727,40 755,68"/>
      <rect x="790" y="78" width="45" height="42"/><polygon points="790,78 812,52 835,78"/>
      <rect x="870" y="58" width="42" height="62"/><polygon points="870,58 891,30 912,58"/>
    </g>
  </svg>`;
  root.appendChild(village.firstElementChild);

  [['c1','7%','6%',null,'46s'],['c2','12%',null,'10%','58s'],['c3','4%','46%',null,'64s']].forEach(([cls, top, left, right, dur], i) => {
    const el = document.createElement('div');
    el.className = `cloud ${cls}`;
    el.style.top = top;
    if (left) el.style.left = left;
    if (right) el.style.right = right;
    el.style.animationDuration = dur;
    if (i === 2) el.style.animationDirection = 'reverse';
    el.innerHTML = cloudSvg();
    root.appendChild(el);
  });

  [['16%', '36s', '0s'], ['24%', '50s', '-18s']].forEach(([top, dur, delay], i) => {
    const el = document.createElement('div');
    el.className = `bird b${i+1}`;
    el.style.top = top;
    el.style.animationDuration = dur;
    el.style.animationDelay = delay;
    el.innerHTML = birdSvg();
    root.appendChild(el);
  });

  [['left', '3%', false], ['right', '4%', true]].forEach(([side, pos, flip]) => {
    const el = document.createElement('div');
    el.className = `tree ${side}`;
    el.style[side] = pos;
    el.innerHTML = treeSvg(flip);
    root.appendChild(el);
  });

  const street = document.createElement('div');
  street.innerHTML = `<svg class="street" viewBox="0 0 1000 170" preserveAspectRatio="none">
    <rect width="1000" height="170" fill="#f3e5cc"/>
    <g id="stones"></g>
  </svg><div class="street-grass"></div>`;
  root.appendChild(street.firstElementChild);
  root.appendChild(street.lastElementChild);

  const stonesEl = root.querySelector('#stones');
  const colors = ['#d9c3a0', '#c7ad88', '#b89a78', '#cbb595', '#ddcaa8'];
  let stoneMarkup = '';
  for (let row = 0; row < 3; row++){
    const y = 30 + row * 48;
    for (let col = 0; col < 13; col++){
      const x = col * 80 + (row % 2 ? 40 : 0) + (Math.random() * 10 - 5);
      const w = 64 + Math.random() * 10;
      const h = 36 + Math.random() * 8;
      const c = colors[Math.floor(Math.random() * colors.length)];
      const rot = (Math.random() * 6 - 3).toFixed(1);
      stoneMarkup += `<rect x="${x}" y="${y + Math.random() * 6}" width="${w}" height="${h}" rx="14" fill="${c}" opacity="0.9" transform="rotate(${rot} ${x + w/2} ${y + h/2})" filter="url(#wobbleSmall)"/>`;
    }
  }
  stonesEl.innerHTML = stoneMarkup;

  const walker1 = document.createElement('div');
  walker1.className = 'walker w1';
  walker1.innerHTML = walkerSvg('#e9a9a0', '#6fa6a0', '#f0c9a8', '#6b5038');
  root.appendChild(walker1);

  const walker2 = document.createElement('div');
  walker2.className = 'walker w2';
  walker2.innerHTML = walkerSvg('#8aab7e', '#cf9a4c', '#e8b78f', '#3a2a1d');
  root.appendChild(walker2);

  const cyclist = document.createElement('div');
  cyclist.className = 'cyclist';
  cyclist.innerHTML = cyclistSvg();
  root.appendChild(cyclist);

  const shopkeeper = document.createElement('div');
  shopkeeper.className = 'shopkeeper';
  shopkeeper.innerHTML = shopkeeperSvg();
  root.appendChild(shopkeeper);

  return { shopkeeper };
}

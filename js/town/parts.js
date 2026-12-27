// Reusable SVG-fragment generators shared by every storefront. Each
// returns a markup string composed inside storefront.js's 460x480
// viewBox. Keeping these generic (parameterised by theme) is what
// lets six distinct shops share one construction system instead of
// being six hand-copied illustrations.

function leafCluster(x, y, color){
  return `<circle cx="${x}" cy="${y}" r="9" fill="${color}"/>`;
}

function flower(cx, cy, color, centerColor){
  let petals = '';
  for (let i = 0; i < 5; i++){
    const a = (i / 5) * Math.PI * 2;
    petals += `<circle cx="${(cx + Math.cos(a) * 6.5).toFixed(1)}" cy="${(cy + Math.sin(a) * 6.5).toFixed(1)}" r="5.5" fill="${color}"/>`;
  }
  return petals + `<circle cx="${cx}" cy="${cy}" r="3.4" fill="${centerColor}"/>`;
}

export function roofGroup(theme){
  const { roof, roofType } = theme;
  switch (roofType){
    case 'flat':
      return `<path d="M26 182 L434 182 L434 204 L26 204 Z" fill="${roof}" filter="url(#wobble)"/>`;
    case 'peak':
      return `<path d="M20 196 L230 130 L440 196 L440 214 L230 160 L20 214 Z" fill="${roof}" filter="url(#wobble)"/>`;
    case 'dome':
      return `<path d="M14 198 Q230 96 446 198 L446 222 Q230 136 14 222 Z" fill="${roof}" filter="url(#wobble)"/>
              <circle cx="230" cy="92" r="8" fill="${theme.frameAccent}"/>`;
    case 'arch':
    default:
      return `<path d="M30 180 Q230 110 430 180 L430 200 Q230 150 30 200 Z" fill="${roof}" filter="url(#wobble)"/>`;
  }
}

export function wallGroup(theme){
  return `<path d="M40 180 L40 460 L420 460 L420 180 Z" fill="${theme.wall}" filter="url(#wobble)"/>
          <path d="M40 420 L420 420 L420 460 L40 460 Z" fill="${theme.wallDark}" opacity=".5" filter="url(#wobbleSmall)"/>`;
}

export function awningGroup(theme){
  const scallops = [60, 150, 240, 330].map(x => `
    <path d="M${x} 210 Q${x+30} 192 ${x+60} 210 L${x+60} 236 Q${x+30} 250 ${x} 236 Z" fill="${theme.awningB}"/>
  `).join('');
  return `
    <g class="awning">
      <path d="M34 206 Q230 158 426 206 L426 232 Q230 260 230 260 Q230 260 34 232 Z" fill="${theme.awningA}" filter="url(#wobble)"/>
      <g filter="url(#wobbleSmall)">${scallops}</g>
    </g>`;
}

export function signGroup(theme){
  return `
    <g class="sign-board">
      <rect x="95" y="124" width="270" height="64" rx="12" fill="${theme.awningB}" stroke="#8a6b4d" stroke-width="3" filter="url(#wobbleSmall)"/>
      <text x="230" y="163" text-anchor="middle" font-family="Quicksand, sans-serif" font-weight="700" font-size="25" fill="#4a3b30">${theme.name}</text>
    </g>`;
}

export function windowGroup(theme){
  const shelfX = [95, 130, 163, 255, 290, 325];
  const items = theme.shelf.map((c, i) => {
    const x = shelfX[i % shelfX.length];
    const w = 18 + (i % 3) * 3;
    const h = 28 + (i % 2) * 8;
    return `<rect x="${x}" y="${379 - h}" width="${w}" height="${h}" rx="6" fill="${c}"/>`;
  }).join('');
  return `
    <g filter="url(#wobble)">
      <path d="M70 270 Q230 240 390 270 L390 400 L70 400 Z" fill="${theme.windowGlass}"/>
      <path d="M70 270 Q230 240 390 270 L390 400 L70 400 Z" fill="none" stroke="#4a3b30" stroke-width="5"/>
    </g>
    <g stroke="#4a3b30" stroke-width="2.2" opacity=".55">
      <line x1="230" y1="252" x2="230" y2="400"/>
      <line x1="150" y1="258" x2="150" y2="400"/>
      <line x1="310" y1="258" x2="310" y2="400"/>
      <line x1="70" y1="335" x2="390" y2="335"/>
    </g>
    <g class="window-glow" filter="url(#wobbleSmall)">${items}</g>`;
}

export function doorGroup(theme){
  return `
    <g filter="url(#wobble)">
      <path d="M185 300 Q230 278 275 300 L275 460 L185 460 Z" fill="${theme.doorColor}"/>
    </g>
    <g stroke="#3a2a1d" stroke-width="2" opacity=".5">
      <line x1="230" y1="300" x2="230" y2="460"/>
      <path d="M195 320 Q230 304 265 320" fill="none"/>
    </g>
    <circle cx="263" cy="382" r="4" fill="${theme.frameAccent}"/>`;
}

export function flowerBoxGroup(theme){
  const left = [[90,404],[115,400],[140,404]].map(([x,y],i)=>flower(x,y,theme.shelf[i%theme.shelf.length],'#f5d98d')).join('');
  const right = [[305,404],[330,400],[355,404]].map(([x,y],i)=>flower(x,y,theme.shelf[(i+1)%theme.shelf.length],'#f5d98d')).join('');
  return `
    <g filter="url(#wobbleSmall)">
      <rect x="68" y="402" width="110" height="20" rx="5" fill="#8a6b4d"/>
      <rect x="282" y="402" width="110" height="20" rx="5" fill="#8a6b4d"/>
      ${left}${right}
    </g>`;
}

export function frameGroup(theme){
  const { frame, frameColor, frameAccent } = theme;
  if (frame === 'wire'){
    return `
      <g filter="url(#wobble)" fill="none" stroke="${frameColor}" stroke-width="3.5" stroke-linecap="round">
        <path d="M18 170 Q0 140 14 110 Q-2 85 12 55 Q0 35 14 15"/>
        <path d="M442 170 Q460 140 446 110 Q462 85 448 55 Q460 35 446 15"/>
      </g>
      <g fill="${frameAccent}">
        <circle cx="13" cy="110" r="5"/><circle cx="12" cy="55" r="5"/>
        <circle cx="447" cy="110" r="5"/><circle cx="448" cy="55" r="5"/>
      </g>`;
  }
  if (frame === 'ribbon'){
    return `
      <g filter="url(#wobbleSmall)">
        <path d="M6 40 Q28 10 50 40 Q28 55 6 40 Z" fill="${frameAccent}"/>
        <path d="M410 40 Q432 10 454 40 Q432 55 410 40 Z" fill="${frameAccent}"/>
        <circle cx="28" cy="40" r="7" fill="${frameColor}"/>
        <circle cx="432" cy="40" r="7" fill="${frameColor}"/>
      </g>`;
  }
  if (frame === 'bunting'){
    let flags = '';
    for (let x = 20; x < 440; x += 26){
      flags += `<path d="M${x} 95 L${x+13} 95 L${x+6.5} 118 Z" fill="${(x/26)%2 ? frameColor : frameAccent}"/>`;
    }
    return `<g filter="url(#wobbleSmall)"><path d="M10 95 Q230 70 450 95" stroke="#8a6b4d" stroke-width="2" fill="none"/>${flags}</g>`;
  }
  // 'vine' and 'vine-grand'
  const dense = frame === 'vine-grand';
  const stops = dense ? [150,110,75,45,20] : [150,110,75,45];
  let clusters = '';
  stops.forEach((y, i) => {
    clusters += leafCluster(10 + (i%2)*8, y, frameColor);
    clusters += leafCluster(450 - (i%2)*8, y, frameColor);
    if (dense || i % 2 === 0){
      clusters += flower(12, y - 18, frameAccent, '#f5d98d');
      clusters += flower(448, y - 18, frameAccent, '#f5d98d');
    }
  });
  return `
    <g filter="url(#wobble)" fill="none" stroke="${frameColor}" stroke-width="4" stroke-linecap="round">
      <path d="M18 170 C -6 130, 30 90, 8 40"/>
      <path d="M442 170 C 466 130, 430 90, 452 40"/>
    </g>
    <g filter="url(#wobbleSmall)">${clusters}</g>`;
}

export function baseStepGroup(){
  return `<rect x="30" y="455" width="400" height="12" rx="4" fill="#f3e5cc" filter="url(#wobbleSmall)"/>`;
}

export function extraDecorGroup(theme){
  switch (theme.extra){
    case 'antenna':
      return `<g stroke="#5c7a86" stroke-width="3" fill="#5c7a86">
        <line x1="230" y1="96" x2="230" y2="60"/><circle cx="230" cy="54" r="6"/>
        <line x1="230" y1="70" x2="214" y2="58"/><line x1="230" y1="70" x2="246" y2="58"/>
      </g>`;
    case 'finial':
      return `<g fill="#f5d98d"><circle cx="230" cy="86" r="7"/><rect x="226" y="86" width="8" height="14" rx="3"/></g>`;
    default:
      return '';
  }
}

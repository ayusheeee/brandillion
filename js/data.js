// Shared primitives: icon catalog + the daily seeded RNG that
// locations.js uses to rotate categories. Deterministic per calendar
// date, no backend required.

export const ICONS = {
  // Beauty Boulevard
  lipstick: `<rect x="9" y="11" width="6" height="9" rx="1.5"/><path d="M9 11l1-6h4l1 6"/><path d="M10 5V3h4v2"/>`,
  shampoo: `<rect x="7" y="8" width="10" height="13" rx="2"/><rect x="10" y="4" width="4" height="4" rx="1"/>`,
  moisturizer: `<rect x="6" y="10" width="12" height="10" rx="3"/><rect x="6" y="7" width="12" height="4" rx="2"/>`,
  perfume: `<rect x="8" y="10" width="8" height="10" rx="2"/><rect x="10.5" y="5" width="3" height="5"/><circle cx="12" cy="4" r="2"/>`,
  nailpolish: `<path d="M9 9h6v11a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z"/><rect x="10.5" y="4" width="3" height="5"/>`,
  sunscreen: `<path d="M8 9h8l-1 11H9z"/><rect x="9.5" y="5" width="5" height="4" rx="1"/>`,

  // Gadget Corner
  laptop: `<rect x="3" y="5" width="18" height="11" rx="1.5"/><path d="M2 19h20"/>`,
  smartwatch: `<rect x="8" y="7" width="8" height="10" rx="2"/><path d="M10 4h4M10 20h4"/>`,
  console: `<rect x="3" y="9" width="18" height="8" rx="4"/><path d="M7 11v4M5 13h4"/><circle cx="16" cy="12" r="1"/><circle cx="18" cy="14" r="1"/>`,
  speaker: `<rect x="7" y="4" width="10" height="16" rx="5"/><circle cx="12" cy="10" r="2.3"/><circle cx="12" cy="16" r="1.2"/>`,
  webcam: `<circle cx="12" cy="10" r="5"/><circle cx="12" cy="10" r="1.6"/><path d="M7 19h10M9 15l-1 4M15 15l1 4"/>`,
  headphones: `<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="2.5" y="13" width="4" height="6" rx="1.5"/><rect x="17.5" y="13" width="4" height="6" rx="1.5"/>`,

  // Fashion Avenue
  sneaker: `<path d="M3 17c0-2 1-3 2.5-3.8L13 9c1-.6 2-.6 2.7.2l1.3 1.6c.8.9 2 1.4 3.2 1.4H21v3a2 2 0 0 1-2 2H4a1 1 0 0 1-1-1z"/><path d="M5.5 13.5V9"/>`,
  handbag: `<path d="M7 9h10l1 11H6z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/>`,
  sunglasses: `<circle cx="6.5" cy="12" r="3.2"/><circle cx="17.5" cy="12" r="3.2"/><path d="M9.7 11h4.6M3 10l1-1.5M21 10l-1-1.5"/>`,
  jeans: `<path d="M8 3h8l1 9-2 9h-2l-1-7-1 7H9l-2-9z"/>`,
  cap: `<path d="M5 14a7 7 0 0 1 14 0z"/><path d="M3 14h7"/>`,
  watch: `<circle cx="12" cy="12" r="5"/><path d="M12 7V4h0M12 17v3M9 3h6M9 21h6"/>`,

  // The Food Court
  chips: `<path d="M7 4h10l2 16H5z"/><path d="M9 4l1 16M15 4l-1 16"/>`,
  icecream: `<path d="M12 21l-4-9h8z"/><circle cx="12" cy="8" r="5"/>`,
  coffee: `<path d="M5 8h12v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z"/><path d="M17 10h2a2 2 0 0 1 0 4h-2"/>`,
  energydrink: `<rect x="7" y="4" width="10" height="16" rx="2"/><path d="M7 9h10"/>`,
  chocolate: `<rect x="4" y="8" width="16" height="9" rx="1"/><path d="M8 8v9M12 8v9M16 8v9M4 12.5h16"/>`,
  cereal: `<path d="M6 3h12l1 18H5z"/><path d="M6 9h12"/>`,

  // Sports Square
  yogamat: `<rect x="4" y="10" width="16" height="4" rx="2"/><circle cx="19" cy="12" r="2.6"/>`,
  basketball: `<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4v16M6 6c3 3 3 9 0 12M18 6c-3 3-3 9 0 12"/>`,
  protein: `<rect x="8" y="7" width="8" height="13" rx="2"/><rect x="9" y="4" width="6" height="3" rx="1"/>`,
  tennisracket: `<ellipse cx="12" cy="8" rx="5" ry="6"/><path d="M12 14v8"/><path d="M9 8h6M12 5v6"/>`,
  bicycle: `<circle cx="6" cy="17" r="3.2"/><circle cx="18" cy="17" r="3.2"/><path d="M6 17l4-9h4l4 9M10 8h3M9 17h7l-3-6"/>`,

  // The Grand Boutique
  suitcase: `<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>`
};

function hashStr(s){
  let h = 1779033703 ^ s.length;
  for (let i=0;i<s.length;i++){
    h = Math.imul(h ^ s.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return h >>> 0;
  };
}
function mulberry32(seed){
  return function(){
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const todayStr = new Date().toISOString().slice(0,10);
const seedFn = hashStr("brandillion-" + todayStr);
export const rand = mulberry32(seedFn());

export function seededShuffle(arr){
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--){
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

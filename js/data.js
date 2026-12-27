// Category pool, icons, daily seeding, and the town's five times of day.
// Game mechanics (seeding, scoring thresholds) are unchanged from the
// original build — only the tier names/flavor text changed to fit
// Thistlewick instead of real atmospheric layers.

export const TOWN_NAME = "Thistlewick";

export const ICONS = {
  table: `<path d="M3 7h18M5 7v12M19 7v12M3 11h18"/>`,
  sofa: `<path d="M4 12v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5"/><path d="M4 12a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2"/><path d="M6 10V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/><path d="M4 15h16"/>`,
  car: `<path d="M4 16l1.5-5a2 2 0 0 1 1.9-1.4h9.2A2 2 0 0 1 18.5 11L20 16"/><rect x="2.5" y="16" width="19" height="3.5" rx="1"/><circle cx="7" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>`,
  eyepatch: `<circle cx="9" cy="10" r="3"/><path d="M12 10h8M3 4l6 6M3 16l6-6"/>`,
  watch: `<circle cx="12" cy="12" r="5"/><path d="M12 7V4h0M12 17v3M9 3h6M9 21h6"/>`,
  keyboard: `<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h0M9 10h0M12 10h0M15 10h0M18 10h0M6 14h2M9.5 14h5M16.5 14h2"/>`,
  headphones: `<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="2.5" y="13" width="4" height="6" rx="1.5"/><rect x="17.5" y="13" width="4" height="6" rx="1.5"/>`,
  bottle: `<path d="M10 2h4v3l2 2v13a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V7l2-2z"/><path d="M8 11h8"/>`,
  backpack: `<path d="M7 9a5 5 0 0 1 10 0v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/><rect x="9.5" y="13" width="5" height="4" rx="1"/>`,
  sneaker: `<path d="M3 17c0-2 1-3 2.5-3.8L13 9c1-.6 2-.6 2.7.2l1.3 1.6c.8.9 2 1.4 3.2 1.4H21v3a2 2 0 0 1-2 2H4a1 1 0 0 1-1-1z"/><path d="M5.5 13.5V9"/>`,
  sunglasses: `<circle cx="6.5" cy="12" r="3.2"/><circle cx="17.5" cy="12" r="3.2"/><path d="M9.7 11h4.6M3 10l1-1.5M21 10l-1-1.5"/>`,
  umbrella: `<path d="M12 3a8 8 0 0 1 8 8H4a8 8 0 0 1 8-8z"/><path d="M12 11v8a2 2 0 0 1-2 2"/>`,
  bicycle: `<circle cx="6" cy="17" r="3.2"/><circle cx="18" cy="17" r="3.2"/><path d="M6 17l4-9h4l4 9M10 8h3M9 17h7l-3-6"/>`,
  toaster: `<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M8 12v3M12 12v3M16 12v3"/>`,
  blender: `<path d="M8 3h8l-1 9H9z"/><rect x="7" y="12" width="10" height="7" rx="1.5"/><path d="M9 15.5h6"/>`,
  vacuum: `<rect x="5" y="4" width="6" height="11" rx="2"/><path d="M8 15v2a2 2 0 0 0 2 2h2a4 4 0 0 0 4-4v-3"/><circle cx="16" cy="18" r="1.6"/>`,
  lamp: `<path d="M7 4h10l-2 6H9z"/><path d="M12 10v8M8 20h8"/>`
};

export const POOL = [
  {name:"Table", icon:ICONS.table},
  {name:"Sofa", icon:ICONS.sofa},
  {name:"Car", icon:ICONS.car},
  {name:"Eye Patch", icon:ICONS.eyepatch},
  {name:"Watch", icon:ICONS.watch},
  {name:"Keyboard", icon:ICONS.keyboard},
  {name:"Headphones", icon:ICONS.headphones},
  {name:"Water Bottle", icon:ICONS.bottle},
  {name:"Backpack", icon:ICONS.backpack},
  {name:"Sneakers", icon:ICONS.sneaker},
  {name:"Sunglasses", icon:ICONS.sunglasses},
  {name:"Umbrella", icon:ICONS.umbrella},
  {name:"Bicycle", icon:ICONS.bicycle},
  {name:"Toaster", icon:ICONS.toaster},
  {name:"Blender", icon:ICONS.blender},
  {name:"Vacuum", icon:ICONS.vacuum},
  {name:"Desk Lamp", icon:ICONS.lamp}
];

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
const rand = mulberry32(seedFn());

function seededShuffle(arr){
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--){
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const todaysCategories = seededShuffle(POOL).slice(0, 8).map(cat => ({
  ...cat,
  maxHeight: Math.round((70000 + rand() * 40000) / 1000) * 1000
}));

// Five times of day in Thistlewick. Thresholds (in the same internal
// "meters" scoring unit as before) are unchanged — only the names and
// flavor text are new, so rarer answers still take proportionally
// more sustained skill to reach the later, more magical hours.
export const LAYERS = [
  { name:"Market Row",       max:12000,   blurb:"Stalls open, bread's warm, the town is just waking up." },
  { name:"Cobblestone Square", max:50000, blurb:"Midday sun on the fountain — the busiest hour in Thistlewick." },
  { name:"Golden Row",       max:85000,   blurb:"Long shadows, warm light — the shopkeepers' favorite hour." },
  { name:"Clocktower Hill",  max:600000,  blurb:"Dusk settles and the windows start to glow." },
  { name:"The Grand Boulevard", max:Infinity, blurb:"Lanterns lit, stars out — the town at its most magical." }
];

export const DISPLAY_MAX = 1000000;
export const TOTAL_ROUNDS = 8;
export const REVEAL_S = 5;
export const ANSWER_S = 25;

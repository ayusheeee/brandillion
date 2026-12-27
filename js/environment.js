// Brandillion's street, built entirely from illustrated assets (see
// js/assets.js for the manifest) — no CSS/SVG shapes standing in for
// buildings or characters. Until a real file exists at its path, each
// slot renders a labeled placeholder at the correct aspect ratio
// (css/environment.css .asset-missing) so layout and animation can be
// built/tested ahead of the artwork.
//
// The gameplay card lives entirely outside this module (see card.js /
// game.js, mounted into .gameplay-area) and is never affected by
// anything here — swapping or animating the environment can never
// move or obscure it.

import { assetUrl, BACKDROP, CLOUDS, STREET, PAPER_GRAIN, STOREFRONTS, CHARACTERS } from './assets.js';
import { LOCATIONS } from './locations.js';

function placeholderEl(def, extraClass){
  const el = document.createElement('div');
  el.className = 'asset-missing ' + (extraClass || '');
  el.style.aspectRatio = `${def.width} / ${def.height}`;
  el.innerHTML = `<span>${def.file}</span><small>${def.width}×${def.height}</small>`;
  return el;
}

// Returns a wrapper div containing either the loaded <img> or a
// placeholder, swapping automatically if the file 404s.
function assetSlot(def, className){
  const wrap = document.createElement('div');
  wrap.className = className || '';
  wrap.style.aspectRatio = `${def.width} / ${def.height}`;

  const img = document.createElement('img');
  img.alt = def.description || def.id;
  img.className = 'asset-img';
  img.onerror = () => {
    wrap.innerHTML = '';
    const ph = placeholderEl(def);
    wrap.appendChild(ph);
  };
  img.src = assetUrl(def.file);
  wrap.appendChild(img);
  return wrap;
}

let built = false;
let storefrontSlots = {}; // key -> element
let shopkeeperSlot = null;

export function initEnvironment(container){
  if (built) return;
  built = true;

  const backdrop = assetSlot(BACKDROP, 'backdrop-layer');
  container.appendChild(backdrop);

  CLOUDS.forEach((def, i) => {
    const cloud = assetSlot(def, `cloud-sprite cloud-${i+1}`);
    container.appendChild(cloud);
  });

  const street = assetSlot(STREET, 'street-layer');
  container.appendChild(street);

  const stage = document.createElement('div');
  stage.className = 'storefront-stage';
  LOCATIONS.forEach(loc => {
    const def = STOREFRONTS[loc.key];
    const slot = assetSlot(def, 'storefront-slot');
    slot.dataset.key = loc.key;
    stage.appendChild(slot);
    storefrontSlots[loc.key] = slot;
  });
  container.appendChild(stage);

  const walkers = CHARACTERS.filter(c => c.id.startsWith('character-walker'));
  walkers.forEach((def, i) => {
    const el = assetSlot(def, `character-sprite walker walker-${i+1}`);
    container.appendChild(el);
  });

  const cyclistDef = CHARACTERS.find(c => c.id === 'character-cyclist');
  if (cyclistDef) container.appendChild(assetSlot(cyclistDef, 'character-sprite cyclist'));

  const shopkeeperDef = CHARACTERS.find(c => c.id === 'character-shopkeeper');
  if (shopkeeperDef){
    shopkeeperSlot = assetSlot(shopkeeperDef, 'character-sprite shopkeeper');
    container.appendChild(shopkeeperSlot);
  }

  const birds = CHARACTERS.filter(c => c.id.startsWith('bird-'));
  birds.forEach((def, i) => {
    const el = assetSlot(def, `bird-sprite bird-${i+1}`);
    container.appendChild(el);
  });

  const grain = document.createElement('div');
  grain.className = 'paper-grain-overlay';
  grain.style.backgroundImage = `url('${assetUrl(PAPER_GRAIN.file)}')`;
  container.appendChild(grain);
}

export function spotlightLocation(idx){
  const activeKey = LOCATIONS[idx] && LOCATIONS[idx].key;
  Object.entries(storefrontSlots).forEach(([key, el]) => {
    el.classList.toggle('active', key === activeKey);
  });
  if (shopkeeperSlot){
    const activeEl = storefrontSlots[activeKey];
    if (activeEl){
      shopkeeperSlot.style.left = `calc(${(idx + 0.5) / LOCATIONS.length * 100}% - 80px)`;
    }
    shopkeeperSlot.classList.remove('bounce');
    void shopkeeperSlot.offsetWidth;
    shopkeeperSlot.classList.add('bounce');
  }
}

export function flashSpotlight(idx){
  const activeKey = LOCATIONS[idx] && LOCATIONS[idx].key;
  const el = storefrontSlots[activeKey];
  if (!el) return;
  el.classList.remove('flash');
  void el.offsetWidth;
  el.classList.add('flash');
}

// Brandillion's street, built entirely from the 18 illustrated assets
// in assets/ (see js/assets.js for the manifest). No CSS/SVG shapes
// stand in for buildings or characters. A labeled placeholder box
// renders only if a file is genuinely missing/fails to load.
//
// The gameplay card lives entirely outside this module (card.js /
// game.js, mounted into .gameplay-area) and is never affected by
// anything here.

import {
  assetUrl, BACKDROP, CLOUDS, STREET, PAPER_GRAIN, STOREFRONTS,
  SHOPKEEPERS, WALKERS, CYCLIST, BIRDS
} from './assets.js';
import { LOCATIONS } from './locations.js';

function placeholderEl(def){
  const el = document.createElement('div');
  el.className = 'asset-missing';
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
  img.dataset.assetId = def.id;
  img.onerror = () => {
    wrap.innerHTML = '';
    wrap.appendChild(placeholderEl(def));
  };
  img.src = assetUrl(def.file);
  wrap.appendChild(img);
  return wrap;
}

let built = false;
let storefrontSlots = {}; // location key -> element
let shopkeeperImg = null;
let shopkeeperWrap = null;

export function initEnvironment(container){
  if (built) return;
  built = true;

  container.appendChild(assetSlot(BACKDROP, 'backdrop-layer'));

  CLOUDS.forEach((def, i) => {
    container.appendChild(assetSlot(def, `cloud-sprite cloud-${i+1}`));
  });

  container.appendChild(assetSlot(STREET, 'street-layer'));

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

  WALKERS.forEach((def, i) => {
    container.appendChild(assetSlot(def, `character-sprite walker walker-${i+1}`));
  });

  container.appendChild(assetSlot(CYCLIST, 'character-sprite cyclist'));

  shopkeeperWrap = assetSlot(SHOPKEEPERS[0], 'character-sprite shopkeeper');
  shopkeeperImg = shopkeeperWrap.querySelector('img');
  container.appendChild(shopkeeperWrap);

  BIRDS.forEach((def, i) => {
    container.appendChild(assetSlot(def, `bird-sprite bird-${i+1}`));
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

  // alternate shopkeeper variant by round, swap the <img> src directly
  if (shopkeeperImg){
    const def = SHOPKEEPERS[idx % SHOPKEEPERS.length];
    if (shopkeeperImg.dataset.assetId !== def.id){
      shopkeeperImg.dataset.assetId = def.id;
      shopkeeperImg.src = assetUrl(def.file);
      shopkeeperImg.alt = def.description;
    }
  }
  if (shopkeeperWrap){
    shopkeeperWrap.classList.remove('bounce');
    void shopkeeperWrap.offsetWidth; // restart the one-shot animation
    shopkeeperWrap.classList.add('bounce');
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

// Orchestrates Brandillion's native SVG/CSS town (js/town/*). Public
// API is unchanged from every previous version of this module, so
// game.js needed zero changes for this rebuild: initEnvironment(),
// spotlightLocation(idx), flashSpotlight(idx).
//
// Everything is built ONCE (scene + all six storefronts) and never
// recreated afterward -- only visibility/colour/position are mutated
// per round. That's the same "no remount" principle that fixed the
// countdown flicker bug earlier in this project, applied here too.

import { initScene } from './town/scene.js';
import { buildStorefrontSVG } from './town/storefront.js';
import { THEMES } from './town/theme.js';
import { LOCATIONS } from './locations.js';

let built = false;
let storefrontSlots = {}; // location key -> element
let shopkeeperEl = null;

export function initEnvironment(container){
  if (built) return;
  built = true;

  const scene = initScene(container);
  shopkeeperEl = scene.shopkeeper;

  const stage = document.createElement('div');
  stage.className = 'storefront-stage';
  LOCATIONS.forEach(loc => {
    const theme = THEMES[loc.key];
    const slot = document.createElement('div');
    slot.className = 'storefront-slot';
    slot.dataset.key = loc.key;
    slot.innerHTML = buildStorefrontSVG(theme);
    stage.appendChild(slot);
    storefrontSlots[loc.key] = slot;
  });
  // the shopkeeper should render in front of whichever storefront is
  // behind it but behind the walkers/cyclist crossing the street
  container.insertBefore(stage, shopkeeperEl);
}

export function spotlightLocation(idx){
  const loc = LOCATIONS[idx];
  if (!loc) return;
  const activeKey = loc.key;
  const theme = THEMES[activeKey];

  Object.entries(storefrontSlots).forEach(([key, el]) => {
    el.classList.toggle('active', key === activeKey);
  });

  if (shopkeeperEl && theme){
    shopkeeperEl.style.setProperty('--keeper-outfit', theme.keeperOutfit);
    shopkeeperEl.classList.remove('bounce');
    void shopkeeperEl.offsetWidth; // restart the one-shot animation
    shopkeeperEl.classList.add('bounce');
  }
}

export function flashSpotlight(idx){
  const loc = LOCATIONS[idx];
  if (!loc) return;
  const el = storefrontSlots[loc.key];
  if (!el) return;
  el.classList.remove('flash');
  void el.offsetWidth;
  el.classList.add('flash');
}

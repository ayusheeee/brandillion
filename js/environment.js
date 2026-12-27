// Brandillion's street, built from the 18 real illustrated assets in
// assets/ (see js/assets.js for the manifest). This is the second
// pass at compositing those assets -- the first attempt cropped the
// backdrop wrong, left a known alpha defect on cloud-2.png visible as
// a black box, and let the question card fight the storefront for
// the same screen real estate. Fixed here, not patched with more
// overrides:
//   - backdrop now uses default (centered) object-position: the
//     earlier "50% 30%" override put the crop window mostly inside
//     the tree-branch band of the source image instead of the
//     village band in the middle.
//   - cloud-2.png has no alpha channel (solid black background,
//     confirmed by direct pixel inspection). Rather than hide it with
//     a CSS blend-mode guess, it's chroma-keyed at runtime on an
//     offscreen canvas -- near-black pixels become transparent. This
//     processes the already-delivered file in memory; it does not
//     edit, duplicate, or replace the asset on disk.
//   - the storefront is now sized and positioned to be the dominant
//     visual (see css/environment.css's .storefront-stage), and the
//     question card docks toward the bottom of the gameplay area
//     (css/layout.css) instead of sitting centered on top of it.
//
// The gameplay card itself lives entirely outside this module and is
// never affected by anything here.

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

// Fixes a delivered PNG that has no alpha channel by chroma-keying
// near-black pixels to transparent, entirely client-side. Resolves
// to a data: URL on success, or the original URL if canvas access is
// blocked (e.g. a stricter browser policy) so the image still shows
// rather than breaking.
function keyOutNearBlack(url, threshold){
  threshold = threshold || 26;
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      try{
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const px = frame.data;
        for (let i = 0; i < px.length; i += 4){
          if (px[i] <= threshold && px[i+1] <= threshold && px[i+2] <= threshold){
            px[i+3] = 0;
          }
        }
        ctx.putImageData(frame, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      }catch(e){
        resolve(url); // canvas blocked for some reason — fall back to the raw file
      }
    };
    img.onerror = () => resolve(url);
    img.src = url;
  });
}

// Returns a wrapper div containing either the loaded <img> or a
// placeholder, swapping automatically if the file 404s.
function assetSlot(def, className, srcOverride){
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
  img.src = srcOverride || assetUrl(def.file);
  wrap.appendChild(img);
  return wrap;
}

let built = false;
let townEl = null;
let storefrontSlots = {};
let shopkeeperImg = null;
let shopkeeperWrap = null;

export function initEnvironment(container){
  if (built) return;
  built = true;
  townEl = container;

  container.appendChild(assetSlot(BACKDROP, 'backdrop-layer'));

  // cloud-1 loads as-is (genuine alpha); cloud-2 gets chroma-keyed
  // once its fixed data URL resolves, swapping in without a flash of
  // the broken black box (it's inserted only once ready). A third
  // instance of cloud-1 (reusing the same file, not a new asset) adds
  // more sky presence instead of two small clouds in a lot of empty blue.
  container.appendChild(assetSlot(CLOUDS[0], 'cloud-sprite cloud-1'));
  container.appendChild(assetSlot(CLOUDS[0], 'cloud-sprite cloud-3'));
  keyOutNearBlack(assetUrl(CLOUDS[1].file)).then(fixedUrl => {
    container.appendChild(assetSlot(CLOUDS[1], 'cloud-sprite cloud-2', fixedUrl));
  });

  container.appendChild(assetSlot(STREET, 'street-layer'));

  // Six shops as one street, split into a left group and a right
  // group with a reserved gap between them for the question card —
  // not a lift/z-index hack on top of a single centred row. This
  // guarantees no shop is ever covered by the card regardless of the
  // card's height (reveal/answer/result/summary are all different
  // heights) or which shop is currently active.
  const stageLeft = document.createElement('div');
  stageLeft.className = 'storefront-row left';
  const stageRight = document.createElement('div');
  stageRight.className = 'storefront-row right';

  LOCATIONS.forEach((loc, i) => {
    const def = STOREFRONTS[loc.key];
    const slot = assetSlot(def, 'storefront-slot');
    slot.dataset.key = loc.key;
    (i < 3 ? stageLeft : stageRight).appendChild(slot);
    storefrontSlots[loc.key] = slot;
  });
  container.appendChild(stageLeft);
  container.appendChild(stageRight);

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
  // All six shops stay visible as one street. idx's shop steps
  // forward (active); earlier ones settle to fully-lit (visited);
  // later ones stay small and dim (not reached yet). Calling this
  // with an out-of-range idx (e.g. TOTAL_ROUNDS, once all rounds are
  // answered) marks every shop visited and none active — used for
  // the results screen so the whole street reads as "complete".
  LOCATIONS.forEach((loc, i) => {
    const el = storefrontSlots[loc.key];
    if (!el) return;
    el.classList.toggle('active', i === idx);
    el.classList.toggle('visited', i < idx);
  });

  // For positioning the shopkeeper specifically: fall back to the
  // last shop when idx is out of range (the results "settle" call).
  // Without this, reaching results via "View your postcard" from the
  // home screen -- i.e. never calling this with a real round idx in
  // the current page load -- left the shopkeeper's position entirely
  // unset, defaulting to the browser's fallback (near the left edge,
  // standing beside nothing). The active/visited classes above are
  // unaffected by this clamp: they still key off the real idx, so
  // "no shop active" during results stays correct.
  const refIdx = Math.max(0, Math.min(idx, LOCATIONS.length - 1));
  const activeKey = LOCATIONS[refIdx] && LOCATIONS[refIdx].key;
  const activeEl = activeKey ? storefrontSlots[activeKey] : null;
  if (shopkeeperWrap && activeEl && townEl){
    // measured against the town container, not the shop's own parent —
    // the left/right groups aren't both anchored at x=0, so a
    // parent-relative offset would be wrong for the right-hand group
    const townRect = townEl.getBoundingClientRect();
    const shopRect = activeEl.getBoundingClientRect();
    const left = (shopRect.left - townRect.left) + shopRect.width * 0.82;
    shopkeeperWrap.style.left = `${left}px`;
  }

  if (shopkeeperImg){
    const def = SHOPKEEPERS[Math.max(0, idx) % SHOPKEEPERS.length];
    if (shopkeeperImg.dataset.assetId !== def.id){
      shopkeeperImg.dataset.assetId = def.id;
      shopkeeperImg.src = assetUrl(def.file);
      shopkeeperImg.alt = def.description;
    }
  }
  if (shopkeeperWrap){
    shopkeeperWrap.classList.remove('bounce');
    void shopkeeperWrap.offsetWidth;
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

import {
  roofGroup, wallGroup, awningGroup, signGroup, windowGroup,
  doorGroup, flowerBoxGroup, frameGroup, baseStepGroup, extraDecorGroup
} from './parts.js';

// Composes one storefront's full markup from a theme (see theme.js).
// Same 460x480 viewBox for all six, so swapping which is active never
// shifts layout.
export function buildStorefrontSVG(theme){
  return `
    <svg viewBox="0 0 460 480" overflow="visible">
      ${frameGroup(theme)}
      ${roofGroup(theme)}
      ${wallGroup(theme)}
      ${signGroup(theme)}
      ${awningGroup(theme)}
      ${windowGroup(theme)}
      ${doorGroup(theme)}
      ${flowerBoxGroup(theme)}
      ${extraDecorGroup(theme)}
      ${baseStepGroup()}
    </svg>`;
}

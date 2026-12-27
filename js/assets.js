// Single source of truth for every illustrated asset the environment
// needs — updated to match the 18 real files now in assets/ (actual
// dimensions, confirmed via inspection, not the original placeholder
// guesses). Nothing here is drawn in CSS/SVG.
//
// Until a file exists at its path, environment.js renders a labeled
// placeholder box at the correct aspect ratio (see .asset-missing in
// css/environment.css) instead of a broken image or fake CSS art.

export const ASSET_BASE = 'assets/';

// Full-bleed backdrop: a complete watercolour countryside/village
// vista (portrait source, cover-fit to the viewport). Sits behind
// everything.
export const BACKDROP = {
  id: 'backdrop-sky',
  file: 'backdrop-sky.jpg',
  width: 500, height: 706,
  description: 'Watercolour countryside vista with a distant village, used as the full-bleed backdrop.'
};

// Independent drifting cloud sprites, layered in front of the
// backdrop so they can move without repainting the whole sky.
// NOTE: cloud-2.png was delivered with no alpha channel (solid black
// background, confirmed by pixel inspection) — compensated with
// mix-blend-mode: screen in CSS rather than treated as broken.
export const CLOUDS = [
  { id:'cloud-1', file:'cloud-1.png', width:1906, height:825, description:'Soft watercolour cloud, transparent background.' },
  { id:'cloud-2', file:'cloud-2.png', width:1907, height:825, description:'Second cloud. No alpha channel as delivered — rendered with a screen blend to drop its black background.' }
];

// The street surface: sits in front of the storefronts' base.
export const STREET = {
  id:'street-ground',
  file:'street-ground.png',
  width:2172, height:724,
  description:'Cobblestone street + sidewalk, transparent above the grass/flower cutout line.'
};

// Paper-grain overlay: tileable texture laid over the whole scene
// (mix-blend-mode: multiply) for one consistent hand-painted-paper
// feel. Delivered opaque (no alpha) — expected, since multiply +
// low CSS opacity is what makes it "subtle," not the file's own alpha.
export const PAPER_GRAIN = {
  id:'paper-grain',
  file:'paper-grain.png',
  width:1254, height:1254,
  description:'Tileable warm paper-grain texture, applied at low opacity with mix-blend-mode: multiply.'
};

// One storefront illustration per round location. All six share the
// exact same native size (1419x1109) so swapping the active one
// never shifts layout or requires cropping.
export const STOREFRONTS = {
  beauty:   { id:'storefront-beauty',   file:'storefront-beauty.png',   width:1419, height:1109, description:'Beauty Boulevard perfumery.' },
  gadget:   { id:'storefront-gadget',   file:'storefront-gadget.png',   width:1419, height:1109, description:'Gadget Corner electronics shop.' },
  fashion:  { id:'storefront-fashion',  file:'storefront-fashion.png',  width:1419, height:1109, description:'Fashion Avenue boutique.' },
  food:     { id:'storefront-food',     file:'storefront-food.png',     width:1419, height:1109, description:'The Food Court bakery/cafe.' },
  sports:   { id:'storefront-sports',   file:'storefront-sports.png',   width:1419, height:1109, description:'Sports Square sporting-goods shop.' },
  boutique: { id:'storefront-boutique', file:'storefront-boutique.png', width:1419, height:1109, description:'The Grand Boutique.' }
};

// Population sprites. Two shopkeeper variants were delivered (not the
// single one originally spec'd) — alternated by round index rather
// than renamed. Each is animated independently of which storefront
// is currently active.
export const SHOPKEEPERS = [
  { id:'character-shopkeeper-1', file:'character-shopkeeper-1.png', width:1070, height:1470, description:'Shopkeeper variant 1.' },
  { id:'character-shopkeeper-2', file:'character-shopkeeper-2.png', width:1070, height:1470, description:'Shopkeeper variant 2.' }
];

export const WALKERS = [
  { id:'character-walker-1', file:'character-walker-1.png', width:1024, height:1536, description:'Pedestrian, faces/walks right — used left-to-right.' },
  { id:'character-walker-2', file:'character-walker-2.png', width:1024, height:1536, description:'Pedestrian, faces/walks right in the source art but is flipped in CSS to walk right-to-left per spec.' }
];

export const CYCLIST = {
  id:'character-cyclist', file:'character-cyclist.png', width:1402, height:1122, description:'Cyclist, faces/moves right — crosses occasionally, not continuously.'
};

export const BIRDS = [
  { id:'bird-1', file:'bird-1.png', width:1536, height:1024, description:'Bird in flight.' },
  { id:'bird-2', file:'bird-2.png', width:1536, height:1024, description:'Second bird.' }
];

export function assetUrl(file){
  return ASSET_BASE + file;
}

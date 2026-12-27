// Single source of truth for every illustrated asset the environment
// needs. Nothing here is drawn in CSS/SVG — this just describes what
// files environment.js expects, where, and at what size, so the real
// artwork (watercolour storybook style, per the reference images) can
// be dropped in without touching any code.
//
// Until a file exists at its path, environment.js renders a labeled
// placeholder box at the correct aspect ratio (see .asset-missing in
// css/environment.css) instead of a broken image or fake CSS art —
// so layout/animation can be built and tested before the art lands.

export const ASSET_BASE = 'assets/';

// Full-bleed backdrop: sky + distant rooftops, baked into one wash.
// Sits behind everything, fixed, covers the viewport width.
export const BACKDROP = {
  id: 'backdrop-sky',
  file: 'backdrop-sky.jpg',
  width: 1920, height: 600,
  description: 'Watercolour sky with soft, irregular clouds baked in and distant rooftops along the bottom edge. Muted dusty-blue sky, warm cream near the horizon. No storefronts — those are separate layers.'
};

// Independent drifting cloud sprites (layered in front of the backdrop,
// so they can drift without repainting the whole sky).
export const CLOUDS = [
  { id:'cloud-1', file:'cloud-1.png', width:300, height:130, description:'A single soft watercolour cloud, irregular organic edges, transparent background.' },
  { id:'cloud-2', file:'cloud-2.png', width:240, height:100, description:'A second, smaller watercolour cloud shape, transparent background.' }
];

// The street surface: cobblestones/sidewalk, sits in front of the
// storefronts' base and behind the interactive card.
export const STREET = {
  id:'street-ground',
  file:'street-ground.png',
  width:1920, height:260,
  description:'Cobblestone street and sidewalk in watercolour, consistent with the storefront style. Tileable or cover-fit horizontally.'
};

// Optional paper-grain overlay: a tileable semi-transparent texture
// laid over the whole scene (mix-blend-mode: multiply) to unify
// everything with one consistent hand-painted-paper feel.
export const PAPER_GRAIN = {
  id:'paper-grain',
  file:'paper-grain.png',
  width:512, height:512,
  description:'Tileable, mostly-transparent paper/watercolour-grain texture. Applied over the whole scene at low opacity with mix-blend-mode: multiply.'
};

// One storefront illustration per round location. All six share the
// same canvas size so swapping the "active" one never shifts layout.
// Each should read as a distinct, original shop belonging to the same
// illustrated street (own awning colour, sign, window display, small
// details) — not a generic template recoloured.
export const STOREFRONTS = {
  beauty:   { id:'storefront-beauty',   file:'storefront-beauty.png',   width:820, height:640, description:'Beauty Boulevard: a perfumery/cosmetics shopfront. Soft rose/dusty-pink awning, a hand-painted sign, a window display of bottles and jars.' },
  gadget:   { id:'storefront-gadget',   file:'storefront-gadget.png',   width:820, height:640, description:'Gadget Corner: a small electronics/repair shop. Muted teal awning, a window display of devices and wires, a bit more cluttered/workshop-like.' },
  fashion:  { id:'storefront-fashion',  file:'storefront-fashion.png',  width:820, height:640, description:'Fashion Avenue: a clothing boutique. Warm terracotta or ochre awning, a dressed mannequin or garments in the window.' },
  food:     { id:'storefront-food',     file:'storefront-food.png',     width:820, height:640, description:'The Food Court: a bakery/cafe-like storefront. Butter-yellow striped awning, pastries/cups visible in the window.' },
  sports:   { id:'storefront-sports',   file:'storefront-sports.png',   width:820, height:640, description:'Sports Square: a sporting-goods shop. Sage-green awning, balls/rackets/shoes in the window.' },
  boutique: { id:'storefront-boutique', file:'storefront-boutique.png', width:820, height:640, description:'The Grand Boutique: the grandest shop on the street. Dusty rose + warm ochre trim, tallest facade, a handbag or jewellery displayed in the window.' }
};

// Small population sprites, each animated independently of the
// storefront that happens to be active (see css/environment.css for
// the walk/cycle/flight keyframes already wired to these classes).
export const CHARACTERS = [
  { id:'character-shopkeeper', file:'character-shopkeeper.png', width:160, height:220, description:'A shopkeeper figure standing near a doorway. Static pose is fine; a subtle idle animation is a nice-to-have, not required.' },
  { id:'character-walker-1',   file:'character-walker-1.png',   width:140, height:220, description:'A pedestrian figure, side profile, mid-stride — used in a slow left-to-right walk loop across the street.' },
  { id:'character-walker-2',   file:'character-walker-2.png',   width:140, height:220, description:'A second, distinct pedestrian figure for variety in the walk loop.' },
  { id:'character-cyclist',    file:'character-cyclist.png',    width:200, height:160, description:'A person riding a bicycle, side profile — used occasionally, not continuously.' },
  { id:'bird-1',                file:'bird-1.png',                width:60,  height:40,  description:'A single bird in flight, simple side silhouette with a little watercolour texture.' },
  { id:'bird-2',                file:'bird-2.png',                width:54,  height:36,  description:'A second bird, for variety.' }
];

export function assetUrl(file){
  return ASSET_BASE + file;
}

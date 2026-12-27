// One visual identity per round location. Shared construction system
// (see parts.js/storefront.js) + per-shop parameters is how all six
// belong to one illustrated town while staying distinguishable --
// different wall/roof/awning colour, roof silhouette, decorative
// frame style, shelf contents, and one small personality flourish.

export const THEMES = {
  beauty: {
    name: 'Beauty Boulevard',
    wall: '#e7bdb4', wallDark: '#dba89d', roofType: 'arch', roof: '#cf8a63',
    awningA: '#e9a9a0', awningB: '#fff7e9',
    frame: 'vine', frameColor: '#9bbd90', frameAccent: '#e7bdb4',
    windowGlass: '#e3f1ee', shelf: ['#e9a9a0', '#f5d98d', '#afc8a6', '#e7bdb4', '#f5d98d'],
    doorColor: '#cf8a63', keeperOutfit: '#6fa6a0', extra: null
  },
  gadget: {
    name: 'Gadget Corner',
    wall: '#9fb8c2', wallDark: '#89a4af', roofType: 'flat', roof: '#5c7a86',
    awningA: '#6fa6a0', awningB: '#fff7e9',
    frame: 'wire', frameColor: '#5c7a86', frameAccent: '#f5d98d',
    windowGlass: '#e4edf0', shelf: ['#5c7a86', '#9fb8c2', '#f5d98d', '#5c7a86'],
    doorColor: '#5c7a86', keeperOutfit: '#cf8a63', extra: 'antenna'
  },
  fashion: {
    name: 'Fashion Avenue',
    wall: '#e3cba6', wallDark: '#d4b78c', roofType: 'peak', roof: '#cf9a4c',
    awningA: '#cf8a63', awningB: '#fff7e9',
    frame: 'ribbon', frameColor: '#cf9a4c', frameAccent: '#e9a9a0',
    windowGlass: '#f3e9da', shelf: ['#e9a9a0', '#cf9a4c', '#c7b4d9', '#e9a9a0'],
    doorColor: '#cf9a4c', keeperOutfit: '#e9a9a0', extra: 'mannequin'
  },
  food: {
    name: 'The Food Court',
    wall: '#f0cf84', wallDark: '#e2bd6b', roofType: 'arch', roof: '#cf8a63',
    awningA: '#f5d98d', awningB: '#fff7e9',
    frame: 'vine', frameColor: '#9bbd90', frameAccent: '#cf8a63',
    windowGlass: '#fff3d6', shelf: ['#cf8a63', '#fff7e9', '#e9a9a0', '#f5d98d'],
    doorColor: '#cf8a63', keeperOutfit: '#afc8a6', extra: 'cafeTable'
  },
  sports: {
    name: 'Sports Square',
    wall: '#afc8a6', wallDark: '#99b88e', roofType: 'flat', roof: '#6fa6a0',
    awningA: '#afc8a6', awningB: '#fff7e9',
    frame: 'bunting', frameColor: '#6fa6a0', frameAccent: '#e9a9a0',
    windowGlass: '#e8f0e4', shelf: ['#6fa6a0', '#e9a9a0', '#f5d98d', '#afc8a6'],
    doorColor: '#6fa6a0', keeperOutfit: '#cf8a63', extra: 'bicycle'
  },
  boutique: {
    name: 'The Grand Boutique',
    wall: '#c7b4d9', wallDark: '#b49fcb', roofType: 'dome', roof: '#8a6b4d',
    awningA: '#c7b4d9', awningB: '#fff7e9',
    frame: 'vine-grand', frameColor: '#9bbd90', frameAccent: '#f5d98d',
    windowGlass: '#efe9f5', shelf: ['#f5d98d', '#c7b4d9', '#e9a9a0', '#f5d98d'],
    doorColor: '#8a6b4d', keeperOutfit: '#c7b4d9', extra: 'finial'
  }
};

// The six round locations in Brandillion. Each has a pool of
// categories that could appear there — one is picked per location,
// per day, by the shared seeded RNG. This is the "configurable and
// capable of rotating daily" requirement: add more entries to any
// pool and they rotate in automatically, nothing is hardcoded as a
// fixed daily sequence.

import { ICONS, seededShuffle } from './data.js';

export const LOCATIONS = [
  {
    key: 'beauty', name: 'Beauty Boulevard',
    blurb: 'Soaps, scents and shelves of soft colour.',
    pool: [
      { name:'Lipstick', icon:ICONS.lipstick },
      { name:'Shampoo', icon:ICONS.shampoo },
      { name:'Moisturizer', icon:ICONS.moisturizer },
      { name:'Perfume', icon:ICONS.perfume },
      { name:'Nail Polish', icon:ICONS.nailpolish },
      { name:'Sunscreen', icon:ICONS.sunscreen }
    ]
  },
  {
    key: 'gadget', name: 'Gadget Corner',
    blurb: 'Wires, screens and little blinking lights.',
    pool: [
      { name:'Laptop', icon:ICONS.laptop },
      { name:'Smartwatch', icon:ICONS.smartwatch },
      { name:'Game Console', icon:ICONS.console },
      { name:'Bluetooth Speaker', icon:ICONS.speaker },
      { name:'Webcam', icon:ICONS.webcam },
      { name:'Headphones', icon:ICONS.headphones }
    ]
  },
  {
    key: 'fashion', name: 'Fashion Avenue',
    blurb: 'Window displays dressed for every season.',
    pool: [
      { name:'Sneakers', icon:ICONS.sneaker },
      { name:'Handbag', icon:ICONS.handbag },
      { name:'Sunglasses', icon:ICONS.sunglasses },
      { name:'Denim Jeans', icon:ICONS.jeans },
      { name:'Baseball Cap', icon:ICONS.cap },
      { name:'Watch', icon:ICONS.watch }
    ]
  },
  {
    key: 'food', name: 'The Food Court',
    blurb: 'Something warm, something sweet, always something smelled first.',
    pool: [
      { name:'Potato Chips', icon:ICONS.chips },
      { name:'Ice Cream', icon:ICONS.icecream },
      { name:'Coffee', icon:ICONS.coffee },
      { name:'Energy Drink', icon:ICONS.energydrink },
      { name:'Chocolate Bar', icon:ICONS.chocolate },
      { name:'Cereal', icon:ICONS.cereal }
    ]
  },
  {
    key: 'sports', name: 'Sports Square',
    blurb: 'Early mornings, team colours, one more lap.',
    pool: [
      { name:'Running Shoes', icon:ICONS.sneaker },
      { name:'Yoga Mat', icon:ICONS.yogamat },
      { name:'Basketball', icon:ICONS.basketball },
      { name:'Protein Powder', icon:ICONS.protein },
      { name:'Tennis Racket', icon:ICONS.tennisracket },
      { name:'Bicycle', icon:ICONS.bicycle }
    ]
  },
  {
    key: 'boutique', name: 'The Grand Boutique',
    blurb: "Thistlewick's finest, for a special occasion.",
    pool: [
      { name:'Luxury Handbag', icon:ICONS.handbag },
      { name:'Designer Sunglasses', icon:ICONS.sunglasses },
      { name:'Premium Watch', icon:ICONS.watch },
      { name:'Luxury Perfume', icon:ICONS.perfume },
      { name:'Designer Shoes', icon:ICONS.sneaker },
      { name:'Suitcase', icon:ICONS.suitcase }
    ]
  }
];

export const TOTAL_ROUNDS = LOCATIONS.length;

// one category per location, picked fresh each day
export const todaysRounds = LOCATIONS.map(loc => ({
  locationKey: loc.key,
  locationName: loc.name,
  locationBlurb: loc.blurb,
  category: seededShuffle(loc.pool)[0]
}));

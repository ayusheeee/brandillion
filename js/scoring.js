// Configurable scoring architecture, built on top of the existing
// rarity engine (js/judge.js's 0-100 rarity score — a live Claude
// judgment, or an offline keyword heuristic; NOT real player
// frequency data, and never presented as such).
//
// Two separate systems, per spec — do not conflate them:
//  - RARITY_TIERS: classifies a single answer's rarity (0-100) into
//    one of 6 tiers with fixed points.
//  - STANDING_LEVELS: classifies the CUMULATIVE score across all
//    rounds into a final Town Standing.
//
// Both threshold tables are plain config, not magic numbers scattered
// through the code — edit these arrays to rebalance the game.

export const RARITY_TIERS = [
  { key:'common',    name:'Common Find',        description:'A brand almost everyone knows.',                   points:10,  min:1,  max:16  },
  { key:'familiar',  name:'Familiar Favourite',  description:"Recognisable, but not everyone's first thought.", points:20,  min:17, max:33  },
  { key:'hidden',    name:'Hidden Gem',          description:'A less obvious discovery.',                        points:35,  min:34, max:50  },
  { key:'secret',    name:'Local Secret',        description:'A niche brand that few people think of.',         points:50,  min:51, max:66  },
  { key:'collector', name:"Collector's Find",    description:'An exceptionally uncommon answer.',                points:75,  min:67, max:83  },
  { key:'legendary', name:'Once-in-a-Town',      description:'An extraordinary, almost unheard-of find.',       points:100, min:84, max:100 }
];

export const RARITY_TIER_MAX_POINTS = RARITY_TIERS[RARITY_TIERS.length - 1].points;
export const MAX_POSSIBLE_SCORE = RARITY_TIER_MAX_POINTS; // per-round cap; total cap is this * round count

export function classifyRarity(rarity0to100){
  if (!rarity0to100 || rarity0to100 <= 0) return null;
  const clamped = Math.max(1, Math.min(100, Math.round(rarity0to100)));
  return RARITY_TIERS.find(t => clamped >= t.min && clamped <= t.max) || RARITY_TIERS[RARITY_TIERS.length - 1];
}

// Six even bands over the real achievable range (0 to 6 rounds x 100
// points = 600) — derived from the actual scoring scale, not an
// arbitrary guess, and easy to rebalance once real play data exists.
export const STANDING_LEVELS = [
  { key:'visitor',   name:'Town Visitor',       min:0,   max:99,  destination:'The Town Entrance',         blurb:'Just arrived in Brandillion.' },
  { key:'regular',   name:'Market Regular',     min:100, max:199, destination:'The Market Square',         blurb:'Starting to know the town.' },
  { key:'explorer',  name:'Street Explorer',    min:200, max:299, destination:'The Colourful High Street', blurb:'Discovering interesting places.' },
  { key:'insider',   name:'Local Insider',      min:300, max:399, destination:'The Hidden Courtyard',      blurb:'Knows the hidden shops and neighbourhood secrets.' },
  { key:'favourite', name:'Town Favourite',     min:400, max:499, destination:'The Town Centre',           blurb:'Recognised throughout the town.' },
  { key:'legend',    name:'Brandillion Legend', min:500, max:999999, destination:'The Grand Arcade',       blurb:'Knows every corner of the town.' }
];

export function classifyStanding(total){
  return STANDING_LEVELS.find(s => total >= s.min && total <= s.max) || STANDING_LEVELS[STANDING_LEVELS.length - 1];
}

export function maxPossibleTotal(roundCount){
  return RARITY_TIER_MAX_POINTS * roundCount;
}

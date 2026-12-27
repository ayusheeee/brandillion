// Answer judging: live "ask Claude" capability when available (Claude
// Artifacts runtime), falling back to a small built-in brand list in
// any plain browser (e.g. this local static build). Logic unchanged
// from the original implementation.

let sample = null;
const sampleReady = (async () => {
  try{ sample = await window.claude.use("sample"); }catch(e){ sample = null; }
  return sample;
})();

export function isLiveJudgingAvailable(){ return !!sample; }
export function onSampleReady(cb){ sampleReady.then(() => cb(!!sample)); }

const FALLBACK_COMMON = {
  "table": ["ikea","ashley furniture","wayfair"],
  "sofa": ["ikea","ashley furniture","la-z-boy"],
  "car": ["toyota","honda","ford","bmw"],
  "eye patch": ["bausch + lomb","curad"],
  "watch": ["rolex","casio","fossil","apple"],
  "keyboard": ["logitech","dell","apple","razer"],
  "headphones": ["sony","bose","apple","beats"],
  "water bottle": ["hydroflask","stanley","nalgene","camelbak"],
  "backpack": ["jansport","north face","herschel"],
  "sneakers": ["nike","adidas","new balance"],
  "sunglasses": ["ray-ban","oakley"],
  "umbrella": ["totes"],
  "bicycle": ["trek","specialized","schwinn"],
  "toaster": ["cuisinart","black+decker","hamilton beach"],
  "blender": ["vitamix","ninja","nutribullet"],
  "vacuum": ["dyson","shark","bissell"],
  "desk lamp": ["ikea"]
};

export async function judge(category, brand){
  if (sample){
    const prompt =
`You are judging one guess in a daily brand-naming game called Brandillion.
Category: "${category}"
Player's guessed brand: "${brand}"

1. Decide if this is a real brand that genuinely makes or sells products in this category. Be lenient about capitalization or minor spelling, but reject brands that clearly don't belong to this category, and reject gibberish or non-brand text.
2. If valid, score "rarity" 1-100: how UNCOMMON this brand would be as a guess for this category among people broadly familiar with it. 1 = almost everyone would say this brand first. 100 = genuinely obscure/niche, only specialists would know it. If not valid, rarity must be 0.
3. One short reason (under 12 words).

Respond with ONLY this JSON shape: {"valid": boolean, "normalized": string, "rarity": number, "reason": string}`;
    try{
      const result = await sample.json(prompt);
      return {
        valid: !!result.valid,
        normalized: result.normalized || brand,
        rarity: Math.max(0, Math.min(100, Number(result.rarity) || 0)),
        reason: result.reason || ""
      };
    }catch(e){
      return { valid:false, normalized:brand, rarity:0, reason:"Couldn't reach the judge — try again." };
    }
  } else {
    const key = category.toLowerCase();
    const list = FALLBACK_COMMON[key] || [];
    const guess = brand.trim().toLowerCase();
    if (!guess) return { valid:false, normalized:brand, rarity:0, reason:"No answer given." };
    const isCommon = list.some(b => guess.includes(b) || b.includes(guess));
    const looksPlausible = guess.length > 1 && /[a-z]/i.test(guess);
    if (isCommon) return { valid:true, normalized:brand, rarity:12, reason:"Well-known pick for this category." };
    if (looksPlausible) return { valid:true, normalized:brand, rarity:65, reason:"Offline mode: assumed valid, guessed rarity." };
    return { valid:false, normalized:brand, rarity:0, reason:"Doesn't look like a brand name." };
  }
}

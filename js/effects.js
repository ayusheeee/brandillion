// One-shot celebratory effects for rarity reveals, escalating with
// tier. Every piece is created, animated once, and removed — nothing
// here runs continuously or competes with the countdown/card
// transitions for performance.

const SPARKLE_COLORS = ['#F5D98D', '#E9A9A0', '#AFC8A6', '#C7B4D9'];

function burst(container, count, { spread = 70, size = 8, duration = 850, colors = SPARKLE_COLORS } = {}){
  const rect = container.getBoundingClientRect();
  const originX = rect.width / 2;
  const originY = rect.height / 2;

  for (let i = 0; i < count; i++){
    const piece = document.createElement('div');
    piece.className = 'fx-piece';
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
    const distance = spread * (0.6 + Math.random() * 0.6);
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;
    const color = colors[i % colors.length];
    const s = size * (0.7 + Math.random() * 0.6);

    piece.style.left = originX + 'px';
    piece.style.top = originY + 'px';
    piece.style.width = s + 'px';
    piece.style.height = s + 'px';
    piece.style.background = color;
    piece.style.setProperty('--dx', dx + 'px');
    piece.style.setProperty('--dy', dy + 'px');
    piece.style.animationDuration = duration + 'ms';

    container.appendChild(piece);
    setTimeout(() => piece.remove(), duration + 50);
  }
}

// tierIndex: 0-5, matching RARITY_TIERS order (0 = Common Find ... 5 = Once-in-a-Town)
export function playTierEffect(tierIndex, { badgeContainer, onStorefrontFlash } = {}){
  if (tierIndex == null || tierIndex < 2) return; // tiers 0-1: the default reveal animation is enough

  if (badgeContainer){
    if (tierIndex === 2) burst(badgeContainer, 5, { spread:46, size:6, duration:700 });
    else if (tierIndex === 3) burst(badgeContainer, 7, { spread:56, size:7, duration:800 });
    else if (tierIndex === 4) burst(badgeContainer, 10, { spread:66, size:8, duration:950 });
    else if (tierIndex >= 5) burst(badgeContainer, 16, { spread:90, size:9, duration:1200 });
  }

  if (tierIndex >= 3 && onStorefrontFlash) onStorefrontFlash();
}

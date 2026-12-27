// Mounts/unmounts whatever is in the gameplay area with a coordinated
// enter/exit transition. Used for the landing card, the per-round
// storefront card, and the summary card — each screen transition runs
// ONCE (on screen change), never on a timer tick.

export function transitionOut(root){
  const el = root.querySelector('.card');
  if (!el) return Promise.resolve();
  return new Promise(resolve => {
    el.classList.remove('enter');
    el.classList.add('exit');
    setTimeout(resolve, 260);
  });
}

export function transitionIn(root, html){
  root.innerHTML = html;
  const el = root.querySelector('.card');
  if (el){
    // force the browser to register the pre-transition state before
    // flipping to .enter, so the CSS transition actually plays
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('enter')));
  }
  return el;
}

export function pulseScore(root){
  const el = root.querySelector('.card');
  if (!el) return;
  el.classList.add('score-pulse');
  setTimeout(() => el.classList.remove('score-pulse'), 1200);
}

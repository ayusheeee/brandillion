// A countdown ring + number, built ONCE and mutated in place every
// tick. This is the fix for the flicker bug: the original build
// replaced the whole card's innerHTML every second just to update a
// number, which re-triggered the card's entrance animation 25 times
// per round. Here, nothing is ever re-created after mount().

const CIRCUMFERENCE = 2 * Math.PI * 27;

export function mountCountdown(container, { seconds, urgentAt = 7, onTick, onComplete }){
  container.innerHTML = `
    <div class="countdown-ring">
      <svg viewBox="0 0 64 64">
        <circle class="track" cx="32" cy="32" r="27"/>
        <circle class="fill" cx="32" cy="32" r="27" stroke-dasharray="${CIRCUMFERENCE}" stroke-dashoffset="0"/>
      </svg>
      <div class="num"></div>
    </div>`;

  const ring = container.querySelector('.countdown-ring');
  const fillCircle = container.querySelector('.fill');
  const numEl = container.querySelector('.num');

  let remaining = seconds;
  let intervalId = null;

  function render(){
    const frac = Math.max(0, remaining / seconds);
    fillCircle.setAttribute('stroke-dashoffset', String(CIRCUMFERENCE * (1 - frac)));
    numEl.textContent = Math.max(0, remaining);
    ring.classList.toggle('urgent', remaining <= urgentAt && remaining > 0);
  }
  render();

  intervalId = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0){
      clearInterval(intervalId);
      intervalId = null;
      render();
      if (onComplete) onComplete();
    } else {
      render();
      if (onTick) onTick(remaining);
    }
  }, 1000);

  return {
    stop(){ if (intervalId){ clearInterval(intervalId); intervalId = null; } },
    getRemaining(){ return remaining; }
  };
}

import { gsap } from 'gsap';

const room = document.querySelector('.room');
const cake = document.querySelector('#cake');
const cakeLabel = document.querySelector('#cake-label');
const wish = document.querySelector('#wish');
const reading = document.querySelector('#lectura');
const envelope = document.querySelector('#sobre');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let sequence;

// CSS describes each resting pose. Clear the temporary poses even if the
// visitor opens the letter or changes motion preferences mid-celebration.
function rest() {
  sequence?.revert();
  sequence = undefined;
}

cake.addEventListener('click', (event) => {
  if (event.detail > 1) return;
  rest();
  const lighting = room.dataset.cake !== 'lit';
  room.dataset.cake = lighting ? 'lit' : 'celebrated';
  cakeLabel.textContent = lighting ? 'Soplar las velitas' : 'Pedir otro deseo';
  wish.textContent = lighting ? 'Pide un deseo, mi Hikari. Sopla cuando quieras.' : 'Felices 23, mi niña bonita. Que ese deseo se te cumpla.';

  if (reducedMotion.matches) return;
  sequence = gsap.timeline();
  if (lighting) {
    sequence.from('.flame', { opacity: 0, scaleY: 0.2, transformOrigin: '50% 100%', duration: 0.4, stagger: 0.18 })
      .from('.reflection', { opacity: 0, duration: 0.8 }, 0.15);
  } else {
    sequence.fromTo('.flame', { opacity: 1 }, { opacity: 0, skewX: -28, transformOrigin: '50% 100%', duration: 0.22 })
      .fromTo('.smoke', { opacity: 0.8, y: 0 }, { opacity: 0, y: -12, duration: 0.85 }, 0.16)
      .from('.bunting', { opacity: 0, scaleY: 0.08, transformOrigin: '50% 0%', ease: 'back.out(1.4)', duration: 0.9 }, 0.24);
  }
});

function focusView() {
  if (location.hash === '#lectura') {
    rest();
    reading.focus({ preventScroll: true });
  } else {
    envelope.focus({ preventScroll: true });
  }
}

window.addEventListener('hashchange', focusView);
if (location.hash === '#lectura') focusView();
reducedMotion.addEventListener('change', rest);

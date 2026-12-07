import { gsap } from 'gsap';
import roomArt from './cuarto.svg?raw';
import { resetParcel } from './paquete.js';
import { presentNavigation, showWelcome } from './presentacion.js';
import { sound } from './sonido.js';

const room = document.querySelector('.room');
const cake = document.querySelector('#cake');
const cakeLabel = document.querySelector('#cake-label');
const wish = document.querySelector('#wish');
const reading = document.querySelector('#lectura');
const parcelView = document.querySelector('#paquete');
const parcelLink = document.querySelector('#envio');
const envelope = document.querySelector('#sobre');
const chair = document.querySelector('#asiento');
const chairTitle = document.querySelector('#sillon');
const hugButton = document.querySelector('#abrazo');
const hugNote = document.querySelector('#hug-note');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let sequence;

// Only authored, local artwork: both distances show the very same characters.
room.querySelector('.room-art').innerHTML = roomArt;
const illustration = room.querySelector('.decor');
const overview = illustration.getAttribute('viewBox');
const closeup = '431 195 310 217';
let camera;
let hug;
let hasHugged = false;

gsap.set('.hikari-character', { x: -12, rotation: -3, svgOrigin: '244 421' });
gsap.set('.mochi-character', { x: 17, rotation: 3, svgOrigin: '315 421' });
gsap.set('.saga', { x: -28, y: 5 });
gsap.set('.saga-head', { svgOrigin: '221 401' });

function frameChair(animate) {
  camera?.kill();
  const viewBox = room.dataset.view === 'chair' ? closeup : overview;
  camera = gsap.to(illustration, {
    attr: { viewBox },
    duration: animate && !reducedMotion.matches ? 0.8 : 0,
    ease: 'power2.inOut',
  });
}

hugButton.addEventListener('click', () => {
  if (hug?.isActive()) return;
  sound('hug');
  hugButton.setAttribute('aria-disabled', 'true');
  hugNote.textContent = 'Un poquito más cerca…';
  hug = gsap.timeline({
    paused: true,
    defaults: { ease: 'sine.inOut' },
    onComplete() {
      hasHugged = true;
      hugButton.removeAttribute('aria-disabled');
      hugButton.textContent = 'Acurrucarnos otra vez ♡';
      hugNote.textContent = 'Así, cerquita. Saga se quedó de tu lado, jeje.';
      illustration.querySelector('desc').textContent = 'Hikari y Mochi están acurrucados bajo la manta. Saga, blanco y negro, apoya la cabeza junto a Hikari.';
      gsap.set('.hug-heart', { opacity: 0 });
    },
  });
  if (hasHugged) {
    // A second hug starts from the settled pose, without making Saga jump away.
    hug.to('.hikari-character', { x: -6, rotation: -2, duration: 0.38 }, 0)
      .to('.mochi-character', { x: 7, rotation: 2, duration: 0.38 }, 0)
      .to('.saga-head', { rotation: 0, duration: 0.3 }, 0);
  }
  hug.addLabel('closer')
    .to('.hikari-character', { x: 0, rotation: 3, duration: 0.95 }, 'closer')
    .to('.mochi-character', { x: 0, rotation: -3, duration: 0.95 }, 'closer')
    .to('.saga', { x: 2, y: 0, duration: 0.7 }, 'closer+=0.48')
    .to('.saga-head', { rotation: 11, duration: 0.4 }, 'closer+=1');
  if (!reducedMotion.matches) {
    hug.fromTo('.hug-heart', { opacity: 0, y: 8, scale: 0.6, transformOrigin: '50% 50%' },
      { opacity: 1, y: -8, scale: 1, duration: 0.45 }, 'closer+=0.4')
      .to('.hug-heart', { opacity: 0, y: -26, duration: 0.55 }, 'closer+=0.95');
  }
  if (reducedMotion.matches) hug.progress(1);
  else hug.play();
});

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
  sound(lighting ? 'light' : 'blow');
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

function focusView(event) {
  if (event) presentNavigation(event);
  rest();
  hug?.progress(1);
  const wasAtChair = room.dataset.view === 'chair';
  const atChair = location.hash === '#sillon';
  room.dataset.view = atChair ? 'chair' : 'table';
  room.setAttribute('aria-labelledby', atChair ? 'sillon' : 'room-title');
  frameChair(Boolean(event) && wasAtChair !== atChair && location.hash !== '#lectura');
  if (location.hash === '#paquete') {
    resetParcel();
    parcelView.focus({ preventScroll: true });
  } else if (atChair) {
    chairTitle.focus({ preventScroll: true });
  } else if (location.hash === '#lectura') {
    reading.focus({ preventScroll: true });
  } else if (location.hash === '#envio' || event?.oldURL.endsWith('#paquete')) {
    parcelLink.focus({ preventScroll: true });
  } else if (location.hash === '#asiento' || wasAtChair) {
    chair.focus({ preventScroll: true });
  } else if (event || location.hash === '#sobre') {
    envelope.focus({ preventScroll: true });
  }
}

window.addEventListener('hashchange', focusView);
focusView();
showWelcome();
reducedMotion.addEventListener('change', () => {
  rest();
  hug?.progress(1);
  frameChair(false);
});

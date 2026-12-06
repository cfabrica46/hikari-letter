import { gsap } from 'gsap';
import './style.css';
import cornerArt from './rincon.svg?raw';

const button = document.querySelector('#light-button');
const label = document.querySelector('#button-label');
const status = document.querySelector('#light-status');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let timeline;
let lit = false;

function showLightImmediately() {
  gsap.set('.scene-halo', { opacity: 0.8, scale: 1 });
  gsap.set('.lamplight', { opacity: 1, scale: 1 });
  gsap.set('.refuge-art', { opacity: 1 });
  gsap.set('.light-expansion', { opacity: 0, scale: 1 });
}

button.addEventListener('click', () => {
  // A second activation completes the reveal instead of stacking animations.
  if (lit) {
    timeline?.kill();
    showLightImmediately();
    return;
  }
  lit = true;
  button.setAttribute('aria-pressed', 'true');
  label.textContent = 'Luz encendida';
  status.textContent = 'Qué bonito que estés aquí.';
  document.body.classList.add('is-lit');

  if (reducedMotion.matches) {
    showLightImmediately();
    return;
  }

  timeline = gsap.timeline()
    .fromTo('.light-expansion', { opacity: 0, scale: 0.08 }, {
      opacity: 0.55, scale: 0.35, duration: 0.18, ease: 'sine.out',
    }, 0)
    .to('.light-expansion', { opacity: 0, scale: 5, duration: 1.45, ease: 'power2.out' }, 0.15)
    .to('.lamplight', { opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out' }, 0)
    .to('.refuge-art', { opacity: 1, duration: 1.3, ease: 'power2.out' }, 0.1)
    .to('.scene-halo', { opacity: 0.8, scale: 1, duration: 1.8, ease: 'power2.out' }, 0);
});

reducedMotion.addEventListener('change', () => {
  if (lit) {
    timeline?.kill();
    showLightImmediately();
  }
  if (reducedMotion.matches && cuddling) finishCuddle();
});

// Local, authored SVG only: no user content is inserted as HTML.
const cuddleScene = document.querySelector('#cuddle-scene');
cuddleScene.innerHTML = cornerArt;
const selectCorner = gsap.utils.selector(cuddleScene);
const cuddleButton = document.querySelector('#cuddle-button');
const cuddleResponse = document.querySelector('#cuddle-response');
const sceneDescription = cuddleScene.querySelector('desc');
let cuddleTimeline;
let cuddling = false;
let hasCuddled = false;

function setCuddleStart() {
  gsap.set(selectCorner('.hikari-character'), { x: -29, y: 0, rotation: -3, svgOrigin: '244 434', smoothOrigin: false });
  gsap.set(selectCorner('.mochi-character'), { x: 29, y: 0, rotation: 3, svgOrigin: '315 434', smoothOrigin: false });
  gsap.set(selectCorner('.cuddle-cat'), { x: 66, y: 25, rotation: 0, svgOrigin: '278 425', smoothOrigin: false });
  gsap.set(selectCorner('.cuddle-sparks'), { opacity: 0 });
  gsap.set(selectCorner('.cuddle-spark'), { y: 0, scale: 1, transformOrigin: '50% 50%' });
  sceneDescription.textContent = 'Hikari y Mochi, dos personajes simbólicos violeta y miel, están sentados con un pequeño espacio entre ellos. Un gato espera a un lado del sofá, bajo la ventana de luna.';
}

function finishCuddle() {
  cuddleTimeline?.kill();
  gsap.set(selectCorner('.hikari-character, .mochi-character'), { x: 0, y: 0, rotation: 0 });
  gsap.set(selectCorner('.cuddle-cat'), { x: 0, y: 0, rotation: 0 });
  gsap.set(selectCorner('.cuddle-sparks'), { opacity: 0 });
  cuddling = false;
  hasCuddled = true;
  cuddleButton.removeAttribute('aria-disabled');
  cuddleButton.textContent = 'Acurrucarnos otra vez ♡';
  cuddleResponse.textContent = 'Así, cerquita. El gato también decidió quedarse, jeje.';
  sceneDescription.textContent = 'Hikari y Mochi están juntos bajo la manta. El gato se ha acomodado en su regazo. El pequeño refugio queda tranquilo.';
}

setCuddleStart();
cuddleButton.addEventListener('click', () => {
  // Repeated taps during a hug never queue or restart the sequence.
  if (cuddling) return;
  if (reducedMotion.matches) {
    finishCuddle();
    return;
  }
  cuddling = true;
  cuddleButton.setAttribute('aria-disabled', 'true');
  cuddleResponse.textContent = 'Ven, un poquito más cerca…';
  gsap.set(selectCorner('.cuddle-sparks'), { opacity: 0 });
  cuddleTimeline = gsap.timeline({ onComplete: finishCuddle });
  // Re-open the pose gently on replay instead of snapping apart.
  if (hasCuddled) {
    cuddleTimeline
      .to(selectCorner('.hikari-character'), { x: -29, rotation: -3, duration: 0.4, ease: 'sine.inOut' }, 0)
      .to(selectCorner('.mochi-character'), { x: 29, rotation: 3, duration: 0.4, ease: 'sine.inOut' }, 0)
      .to(selectCorner('.cuddle-cat'), { x: 66, y: 25, duration: 0.4, ease: 'sine.inOut' }, 0);
  }
  cuddleTimeline.addLabel('hug')
    .to(selectCorner('.hikari-character, .mochi-character'), {
      x: 0, rotation: 0, duration: 1.1, ease: 'power2.inOut',
    }, 'hug')
    .to(selectCorner('.cuddle-cat'), { x: 0, y: 0, duration: 0.85, ease: 'power2.inOut' }, 'hug+=0.7')
    .to(selectCorner('.cuddle-cat'), { rotation: -4, svgOrigin: '278 425', duration: 0.22, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 'hug+=1.5')
    .set(selectCorner('.cuddle-sparks'), { opacity: 1 }, 'hug+=1.1')
    .fromTo(selectCorner('.cuddle-spark'), { opacity: 0, scale: 0.5, y: 8 }, {
      opacity: 1, scale: 1, y: -9, duration: 0.35, stagger: 0.06, ease: 'power2.out',
    }, 'hug+=1.1')
    .to(selectCorner('.cuddle-spark'), { opacity: 0, y: -24, duration: 0.55, stagger: 0.04, ease: 'sine.in' }, 'hug+=1.7');
});

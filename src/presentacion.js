import { gsap } from 'gsap';

const welcome = document.querySelector('#welcome');
const opening = document.querySelector('#letter-opening');
const flight = opening.querySelector('.letter-flight');
const envelope = document.querySelector('#sobre');
const sheet = document.querySelector('.letter');
const restart = document.querySelector('#restart-dialog');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
let curtains;
let unfolding;
let arrival;
let paperBounds;
let skipArrival = false;

export function showWelcome() {
  welcome.showModal();
}

function enterGift() {
  if (curtains) return;
  curtains = gsap.timeline({ onComplete() {
    welcome.close();
    (document.querySelector(':target') || document.querySelector('#room-title')).focus({ preventScroll: true });
  } });
  if (motion.matches) {
    curtains.to(welcome, { opacity: 0, duration: 0.12 });
  } else {
    curtains.to('.playbill', { opacity: 0, duration: 0.24 })
      .to('.drape.left', { xPercent: -101, duration: 0.85, ease: 'power2.inOut' }, 0.08)
      .to('.drape.right', { xPercent: 101, duration: 0.85, ease: 'power2.inOut' }, 0.08);
  }
}
document.querySelector('#open-gift').addEventListener('click', enterGift);
welcome.addEventListener('cancel', event => {
  event.preventDefault();
  enterGift();
  curtains.progress(1);
});
welcome.querySelector('a').addEventListener('click', () => {
  curtains?.kill();
  welcome.close();
  if (location.hash === '#lectura') document.querySelector('#lectura').focus();
});

document.querySelector('#restart').addEventListener('click', () => {
  restart.returnValue = '';
  restart.showModal();
});
restart.addEventListener('close', () => {
  if (restart.returnValue !== 'restart') return;
  // All visit state is intentionally in memory. A new document is a fresh gift.
  history.replaceState(null, '', location.pathname + location.search);
  location.reload();
});

function readLetter(skip = false) {
  if (!opening.open) return;
  paperBounds = skip ? null : flight.querySelector('.folded-sheet').getBoundingClientRect();
  skipArrival = skip;
  location.hash = 'lectura';
}

envelope.addEventListener('click', event => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || motion.matches) return;
  event.preventDefault();
  if (opening.open) return;
  const original = envelope.querySelector('svg');
  const source = original.getBoundingClientRect();
  flight.replaceChildren(original.cloneNode(true));
  opening.showModal();
  const center = flight.getBoundingClientRect();
  envelope.classList.add('in-flight');
  const part = gsap.utils.selector(flight);
  unfolding = gsap.timeline({ onComplete: () => readLetter() })
    .fromTo(flight, {
      x: source.left - center.left, y: source.top - center.top,
      scale: source.width / center.width, transformOrigin: '0 0',
    }, { x: 0, y: 0, scale: 1, duration: 0.55, ease: 'power2.inOut' }, 0)
    .from(opening.querySelector('.letter-shade'), { opacity: 0, duration: 0.45 }, 0)
    .to(part('.envelope-body'), { rotation: 0, svgOrigin: '105 65', duration: 0.5 }, 0)
    .to(part('.closed-flap'), { scaleY: 0, svgOrigin: '102 17', duration: 0.25 }, 0.4)
    .set(part('.open-flap'), { opacity: 1 }, 0.65)
    .from(part('.open-flap'), { scaleY: 0, svgOrigin: '102 17', duration: 0.18 }, 0.65)
    .set(part('.folded-sheet'), { opacity: 1 }, 0.65)
    .to(part('.folded-sheet'), { y: -94, duration: 0.55, ease: 'power2.inOut' }, 0.7);
});

opening.querySelector('button').addEventListener('click', () => readLetter(true));
opening.addEventListener('cancel', event => {
  event.preventDefault();
  readLetter(true);
});

// Native fragment navigation remains the source of truth, including Back.
export function presentNavigation(event) {
  arrival?.revert();
  if (opening.open) {
    unfolding?.revert();
    opening.close();
    envelope.classList.remove('in-flight');
    flight.replaceChildren();
  }
  if (location.hash === '#lectura' && !skipArrival) {
    if (paperBounds && !motion.matches) {
      const target = sheet.getBoundingClientRect();
      const scale = paperBounds.width / target.width;
      const fold = Math.max(0, target.height - paperBounds.height / scale);
      arrival = gsap.from(sheet, {
        x: paperBounds.left - target.left, y: paperBounds.top - target.top,
        scale, transformOrigin: '0 0', clipPath: `inset(0px 0px ${fold}px 0px)`,
        duration: 0.48, ease: 'power2.out', clearProps: 'transform,transformOrigin,clipPath',
      });
    } else {
      arrival = gsap.from(sheet, { opacity: 0.7, duration: 0.16 });
    }
  } else if (event.oldURL.endsWith('#lectura') && document.querySelector('.room').offsetHeight) {
    arrival = gsap.from('.room', { opacity: 0.65, duration: motion.matches ? 0.12 : 0.3 });
  }
  paperBounds = null;
  skipArrival = false;
}

motion.addEventListener('change', () => {
  if (!motion.matches) return;
  curtains?.progress(1);
  arrival?.progress(1);
  if (opening.open) readLetter(true);
});

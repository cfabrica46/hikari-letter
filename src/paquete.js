import catArt from './gatos.svg?raw';
import { gsap } from 'gsap';
import { sound } from './sonido.js';

// Texts and symbolic portraits follow the ribbon, not a collection checklist.
const cats = [
  {
    id: 'nicolas', name: 'Nicolás', place: 'Al pie de la estantería',
    clue: '¿Saga? Blanco y negro, sí… pero este señor es más grandote. Nicolás mira la cinta, mira a Saga y le suelta un «grrr». El villano del cuento hoy solo quiere que lo dejen en paz, jeje.',
  },
  {
    id: 'mimin', name: 'Mimin', place: 'En el cojín más mullido',
    clue: 'La cinta se hunde en una montañita de pelo blanco. Mimin se da la vuelta, te ofrece la pancita y asoma la otra punta del lazo. Qué difícil seguir investigando con semejante invitación.',
  },
  {
    id: 'hechi', name: 'Hechi', place: 'Sobre la repisa',
    clue: 'Hechi, finísima con sus tres colores, levanta la barbilla. La cinta le roza una patita. Por la cara que pone, hasta el moño debería pedir cita para pasar.',
  },
  {
    id: 'iris', name: 'Iris', place: 'A la luz de la ventana',
    clue: 'Iris planta una pata gris rayada encima de la cinta. Solo la suelta cuando Saga deja de tirar. Ese carácter tuyo, Iris… A mí me gustaste muchísimo así.',
  },
  {
    id: 'salem', name: 'Salem', place: 'Al abrigo de la cortina',
    clue: 'Entre los pliegues asoman dos orejitas negras. Salem oye el roce de la cinta y se recoge un poquito más. Pasamos despacito, mi amor. Desde aquí ya se ve adónde va el lazo.',
  },
  {
    id: 'saga', name: 'Saga', place: 'Detrás de tu sillón',
    clue: '¡Mira esa cola! Saga venía a buscar compañía, terminó tentando a medio mundo con la cinta… y ahora lleva el moño puesto. La caja vacía le queda justo al lado.',
  },
];

const parcel = document.querySelector('#paquete');
const trail = parcel.querySelector('.cat-trail');
const stops = parcel.querySelector('.cat-stops');
const title = parcel.querySelector('#clue-title');
const next = parcel.querySelector('#ribbon-next');
const clue = parcel.querySelector('#clue-text');
parcel.querySelector('#parcel-art').innerHTML = catArt;
const portrait = parcel.querySelector('.cat-portrait');
const ribbon = parcel.querySelector('.trailing-ribbon');
const place = parcel.querySelector('.clue-place');
const opening = { place: place.textContent, title: title.textContent, clue: clue.textContent, next: next.textContent };
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = -1;
let claimed = false;
let reaction;

export function resetParcel() {
  reaction?.revert();
  reaction = undefined;
  current = -1;
  claimed = false;
  parcel.classList.remove('solved');
  delete parcel.dataset.cat;
  portrait.setAttribute('href', '#cat-nicolas');
  place.textContent = opening.place;
  title.textContent = opening.title;
  clue.textContent = opening.clue;
  next.textContent = opening.next;
  next.hidden = false;
  trail.hidden = true;
  for (const stop of stops.children) stop.setAttribute('aria-pressed', 'false');
}

function visit(index) {
  current = index;
  const cat = cats[index];
  const atSaga = cat.id === 'saga';
  sound(atSaga && claimed ? 'tap' : 'cat', index);
  reaction?.revert();
  parcel.dataset.cat = cat.id;
  portrait.setAttribute('href', `#cat-${cat.id}`);
  place.textContent = cat.place;
  title.textContent = cat.name;
  clue.textContent = atSaga && claimed
    ? 'El regalo era para ti. La caja, según Saga, era para él.'
    : cat.clue;
  next.textContent = atSaga ? 'Liberar el moño' : 'Seguir la cinta →';
  next.hidden = atSaga && claimed;
  trail.hidden = false;
  for (const stop of stops.children) {
    stop.setAttribute('aria-pressed', String(stop.dataset.cat === cat.id));
  }
  if (!motion.matches && !(atSaga && claimed)) {
    reaction = gsap.timeline()
      .from(ribbon, { scaleY: 0.55, transformOrigin: '50% 100%', duration: 0.42 }, 0)
      .from(portrait, {
        x: cat.id === 'salem' ? -9 : 0,
        rotation: cat.id === 'hechi' ? -6 : 3,
        transformOrigin: '50% 100%', duration: 0.5, ease: 'sine.out',
      }, 0.12);
  }
  // Move keyboard/reader focus to the new clue before the next action.
  title.focus();
}

motion.addEventListener('change', () => reaction?.revert());
window.addEventListener('hashchange', () => {
  if (location.hash !== '#paquete') reaction?.revert();
});

for (const [index, cat] of cats.entries()) {
  const stop = document.createElement('button');
  stop.type = 'button';
  stop.dataset.cat = cat.id;
  stop.textContent = cat.name;
  stop.addEventListener('click', () => visit(index));
  stops.append(stop);
}

next.addEventListener('click', () => {
  if (current < cats.length - 1) {
    visit(current + 1);
  } else if (!claimed) {
    claimed = true;
    parcel.classList.add('solved');
    visit(current);
  }
});

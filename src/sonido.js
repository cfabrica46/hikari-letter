// Original, procedural sound. Nothing is downloaded or played before a gesture.
let context;
let master;
let musicBus;
let effectsBus;
let loop;
let step = 0;
let music = true;
let effects = true;
let active = false;
let lastEffect = -1;
const voices = new Set();
const effectVoices = new Map();
const melody = [440, 523.25, 659.25, 587.33, 523.25, 440, 392, 329.63,
  349.23, 440, 523.25, 493.88, 440, 392, 329.63, 392];

function tone(frequency, when, duration, volume, bus, type = 'sine', end = frequency) {
  const source = context.createOscillator();
  const gain = context.createGain();
  source.type = type;
  source.frequency.setValueAtTime(frequency, when);
  source.frequency.exponentialRampToValueAtTime(end, when + duration);
  gain.gain.setValueAtTime(0, when);
  gain.gain.linearRampToValueAtTime(volume, when + Math.min(0.06, duration / 5));
  gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  source.connect(gain).connect(bus);
  source.start(when);
  source.stop(when + duration + 0.02);
  voices.add(source);
  if (bus === effectsBus) effectVoices.set(source, gain);
  source.onended = () => { voices.delete(source); effectVoices.delete(source); source.disconnect(); gain.disconnect(); };
}

function air(when, duration, volume, frequency = 900) {
  const buffer = context.createBuffer(1, context.sampleRate * duration, context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const source = context.createBufferSource();
  source.buffer = buffer;
  const filter = context.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = frequency;
  const gain = context.createGain();
  gain.gain.setValueAtTime(0, when);
  gain.gain.linearRampToValueAtTime(volume, when + 0.035);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  source.connect(filter).connect(gain).connect(effectsBus);
  source.start(when);
  voices.add(source);
  effectVoices.set(source, gain);
  source.onended = () => { voices.delete(source); effectVoices.delete(source); source.disconnect(); filter.disconnect(); gain.disconnect(); };
}

function musicLevel() {
  if (!context) return;
  musicBus.gain.setTargetAtTime(music ? (location.hash === '#lectura' ? 0.32 : 0.65) : 0, context.currentTime, 0.2);
}

function phrase() {
  if (!context || context.state !== 'running' || !music || document.hidden) return;
  const time = context.currentTime + 0.06;
  // Slowly alternating A-minor / F-major / C-major / G-major, no audio seam.
  const chords = [[220, 261.63, 329.63], [174.61, 220, 261.63], [196, 261.63, 329.63], [196, 246.94, 293.66]];
  if (step % 4 === 0) {
    for (const note of chords[Math.floor(step / 4) % 4]) {
      tone(note / 2, time, 6, 0.027, musicBus);
      tone(note, time + 0.1, 5.8, 0.013, musicBus);
    }
  }
  tone(melody[step % melody.length], time, 2.1, 0.047, musicBus);
  tone(melody[step % melody.length] * 2, time, 1.3, 0.008, musicBus);
  step++;
}

function syncControls() {
  for (const button of document.querySelectorAll('[data-audio]')) {
    const enabled = button.dataset.audio === 'music' ? music : effects;
    button.setAttribute('aria-pressed', String(enabled));
    button.textContent = `${button.dataset.audio === 'music' ? 'Música' : 'Efectos'}: ${enabled ? 'sí' : 'no'}`;
  }
}

async function unlock() {
  try {
    if (!context) {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      context = new Audio();
      master = context.createGain();
      master.gain.value = 0.65;
      const limiter = context.createDynamicsCompressor();
      master.connect(limiter).connect(context.destination);
      musicBus = context.createGain();
      effectsBus = context.createGain();
      musicBus.connect(master);
      effectsBus.connect(master);
      effectsBus.gain.value = effects ? 0.65 : 0;
      musicLevel();
    }
    if (!document.hidden && context.state === 'suspended') await context.resume();
    if (!loop) { phrase(); loop = window.setInterval(phrase, 1600); }
  } catch {
    // Audio is an enhancement; denial by the browser never interrupts the gift.
  }
}

export function sound(kind = 'tap', variant = 0) {
  if (!active || !effects || !context || context.state !== 'running' || document.hidden) return;
  const now = context.currentTime;
  if (now - lastEffect < 0.11) return;
  lastEffect = now;
  // Stop earlier effects, but never the music: fast taps cannot pile up meows.
  for (const [source, gain] of effectVoices) {
    gain.gain.cancelAndHoldAtTime(now);
    gain.gain.linearRampToValueAtTime(0, now + 0.025);
    source.stop(now + 0.03);
  }
  switch (kind) {
    case 'cat': {
      const pitch = [285, 410, 480, 350, 540, 430][variant];
      tone(pitch, now, 0.19, 0.09, effectsBus, 'triangle', pitch * 1.5);
      tone(pitch * 1.5, now + 0.18, 0.25, 0.055, effectsBus, 'triangle', pitch * 0.76);
      break;
    }
    case 'blow':
      air(now, 0.5, 0.15, 1500);
      [523.25, 659.25, 783.99, 1046.5].forEach((note, i) => tone(note, now + 0.3 + i * 0.11, 0.85, 0.09, effectsBus));
      break;
    case 'hug':
      [261.63, 329.63, 392].forEach((note, i) => tone(note, now + i * 0.12, 1.15, 0.065, effectsBus));
      break;
    case 'paper':
    case 'curtain':
      air(now, kind === 'paper' ? 0.35 : 0.7, 0.11, 1700);
      tone(523.25, now + 0.12, 0.75, 0.045, effectsBus);
      break;
    case 'light':
      air(now, 0.1, 0.07, 2800);
      tone(880, now + 0.05, 0.55, 0.055, effectsBus);
      break;
    default:
      tone(kind === 'back' ? 392 : 587.33, now, 0.16, 0.055, effectsBus, 'sine', kind === 'back' ? 329.63 : 659.25);
  }
}

// Controls are repeated only where a modal would otherwise make them inert.
for (const host of [document.body, document.querySelector('.playbill'), document.querySelector('#letter-opening')]) {
  const controls = document.createElement('div');
  controls.className = 'audio-controls';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Sonido del regalo');
  for (const [id, label] of [['music', 'Música'], ['effects', 'Efectos']]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.audio = id;
    button.setAttribute('aria-label', label);
    controls.append(button);
  }
  host.append(controls);
}
syncControls();

document.addEventListener('click', event => {
  const target = event.target.closest('button,a');
  if (!target || target.getAttribute('aria-disabled') === 'true') return;
  const control = target.dataset.audio;
  if (control) {
    if (control === 'music') music = !music;
    else effects = !effects;
    syncControls();
    musicLevel();
    if (context) effectsBus.gain.setTargetAtTime(effects ? 0.65 : 0, context.currentTime, 0.025);
    if (active) void unlock();
    return;
  }
  active = true;
  void unlock().then(() => {
    // Accepted semantic actions supply their own sound, so there is no double click.
    if (target.matches('#cake,#abrazo,#ribbon-next,.cat-stops button')) return;
    sound(target.matches('#open-gift') ? 'curtain'
      : target.matches('[href="#lectura"]') ? 'paper'
      : target.matches('[href="#paquete"]') ? 'paper'
      : target.textContent.includes('Volver') || target.textContent.includes('Dejar') ? 'back' : 'tap');
  });
}, true);

window.addEventListener('hashchange', musicLevel);
document.addEventListener('visibilitychange', () => {
  if (!context) return;
  if (document.hidden) void context.suspend().catch(() => {});
  else if (active) void unlock();
});

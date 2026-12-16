// Efectos de sonido generados con Web Audio y vibración.

import { useProgress } from '../store/useProgress.js';

let audioContext = null;

const getAudioContext = () =>
  (audioContext ??= new (window.AudioContext || window.webkitAudioContext)());

function playTone(frequency, delay, duration, type = 'sine', volume = 0.12) {
  const ctx = getAudioContext();
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0, ctx.currentTime + delay);
  gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + delay + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(ctx.currentTime + delay);
  oscillator.stop(ctx.currentTime + delay + duration + 0.05);
}

const soundOn = () => useProgress.getState().sound;

export const sfx = {
  correct() {
    if (soundOn()) {
      playTone(660, 0, 0.12, 'triangle');
      playTone(990, 0.09, 0.22, 'triangle');
      navigator.vibrate?.(15);
    }
  },
  wrong() {
    if (soundOn()) {
      playTone(220, 0, 0.18, 'sawtooth', 0.06);
      playTone(180, 0.12, 0.25, 'sawtooth', 0.06);
      navigator.vibrate?.([30, 40, 30]);
    }
  },
  tap() {
    if (soundOn()) {
      playTone(520, 0, 0.05, 'sine', 0.05);
    }
  },
  fanfare() {
    if (soundOn()) {
      [523, 659, 784, 1047].forEach((a, i) => playTone(a, i * 0.11, 0.3, 'triangle', 0.1));
    }
  },
};

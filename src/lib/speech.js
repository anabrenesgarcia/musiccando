// Voz: lectura en voz alta (speechSynthesis) y reconocimiento para el karaoke.

import { Capacitor } from '@capacitor/core';
import { SpeechRecognition as NativeSpeech } from '@capacitor-community/speech-recognition';
import { normalizeForCompare } from './text.js';

// En el iPhone (app nativa) se usa el reconocimiento de voz de iOS; en la web, el del navegador.
const isNative = Capacitor.isNativePlatform();

let cachedVoice = null;

function pickSpanishVoice() {
  if (typeof speechSynthesis === 'undefined') {
    return null;
  }
  const voices = speechSynthesis.getVoices();
  cachedVoice =
    voices.find(
      (voice) => voice.lang === 'es-ES' && /google|mónica|monica|lucia|helena/i.test(voice.name),
    ) ??
    voices.find((voice) => voice.lang === 'es-ES') ??
    voices.find((voice) => voice.lang.startsWith('es')) ??
    null;
  return cachedVoice;
}

if (typeof speechSynthesis !== 'undefined') {
  pickSpanishVoice();
  speechSynthesis.onvoiceschanged = pickSpanishVoice;
}

const canSpeak = () => typeof speechSynthesis !== 'undefined';

export function speak(text, rate = 0.85) {
  if (!canSpeak()) {
    return;
  }
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-ES';
  utterance.rate = rate;
  const voice = cachedVoice ?? pickSpanishVoice();
  if (voice) {
    utterance.voice = voice;
  }
  speechSynthesis.speak(utterance);
}

function getRecognition() {
  const w = window;
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export const canRecognize = () =>
  isNative || (typeof window !== 'undefined' && getRecognition() !== null);

export function listen(onPartial) {
  if (isNative) {
    return listenNative(onPartial);
  }
  const Recognition = getRecognition();
  if (!Recognition) {
    return {
      promise: Promise.reject(new Error('unsupported')),
      stop: () => {},
    };
  }
  const recognition = new Recognition();
  recognition.lang = 'es-ES';
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  recognition.continuous = false;
  let transcript = '';
  const promise = new Promise((f, m) => {
    recognition.onresult = (y) => {
      transcript = Array.from(y.results)
        .map((g) => g[0].transcript)
        .join(' ');
      onPartial?.(transcript);
    };
    recognition.onerror = (y) =>
      y.error === 'no-speech' || y.error === 'aborted' ? f(transcript) : m(new Error(y.error));
    recognition.onend = () => f(transcript);
  });
  recognition.start();
  const timeout = setTimeout(() => recognition.stop(), 12000);
  promise.finally(() => clearTimeout(timeout)).catch(() => {});
  return {
    promise,
    stop: () => recognition.stop(),
  };
}

// Reconocimiento nativo de iOS. Se detiene solo tras 2,5 s de silencio o a los 12 s.
function listenNative(onPartial) {
  let transcript = '';
  let stopped = false;
  let silenceTimer = null;
  let hardTimer = null;
  const handles = [];
  const cleanup = () => {
    clearTimeout(silenceTimer);
    clearTimeout(hardTimer);
    handles.forEach((handle) => handle.then((h) => h.remove()).catch(() => {}));
  };
  const stop = () => {
    if (stopped) return;
    stopped = true;
    NativeSpeech.stop().catch(() => {});
  };
  const promise = new Promise((resolve, reject) => {
    (async () => {
      const permission = await NativeSpeech.requestPermissions();
      if (permission.speechRecognition !== 'granted') {
        throw new Error('not-allowed');
      }
      handles.push(
        NativeSpeech.addListener('partialResults', ({ matches }) => {
          if (!matches?.length) return;
          transcript = matches[0];
          onPartial?.(transcript);
          clearTimeout(silenceTimer);
          silenceTimer = setTimeout(stop, 2500);
        }),
        NativeSpeech.addListener('listeningState', ({ status }) => {
          if (status !== 'stopped') return;
          cleanup();
          // Un momento para recibir el último resultado parcial.
          setTimeout(() => resolve(transcript), 300);
        }),
      );
      await NativeSpeech.start({
        language: 'es-ES',
        partialResults: true,
        popup: false,
        maxResults: 1,
      });
      if (stopped) {
        NativeSpeech.stop().catch(() => {});
      }
      hardTimer = setTimeout(stop, 12000);
    })().catch((error) => {
      cleanup();
      stopped = true;
      const denied = /denied|permission|not-allowed/i.test(error?.message ?? '');
      reject(new Error(denied ? 'not-allowed' : (error?.message ?? 'error')));
    });
  });
  promise.catch(() => {});
  return { promise, stop };
}

export function scoreSinging(expected, heard) {
  const expectedWords = normalizeForCompare(expected).split(' ').filter(Boolean);
  const heardWords = normalizeForCompare(heard).split(' ').filter(Boolean);
  if (!expectedWords.length || !heardWords.length) {
    return 0;
  }
  const table = Array.from(
    {
      length: expectedWords.length + 1,
    },
    () => new Array(heardWords.length + 1).fill(0),
  );
  for (let d = 1; d <= expectedWords.length; d++) {
    for (let f = 1; f <= heardWords.length; f++) {
      table[d][f] =
        expectedWords[d - 1] === heardWords[f - 1]
          ? table[d - 1][f - 1] + 1
          : Math.max(table[d - 1][f], table[d][f - 1]);
    }
  }
  return Math.round((table[expectedWords.length][heardWords.length] / expectedWords.length) * 100);
}

export function markSungWords(expected, heard) {
  const heardWords = new Set(normalizeForCompare(heard).split(' '));
  return expected.split(/\s+/).map((o) => ({
    w: o,
    ok: heardWords.has(normalizeForCompare(o)),
  }));
}

// Convierte la ficha de una canción (data/methods.js) en los pasos de la lección por fases.

import { shuffle } from './text.js';

export const METHOD_PHASES = ['before', 'listen', 'culture', 'grammar', 'pronunciation', 'after'];

// tr: función que elige el texto en el idioma de la interfaz.
export function buildMethodSteps(song, method, tr) {
  const question = (item, label) => ({
    kind: 'question',
    label,
    q: {
      q: tr(item.q),
      options: item.options.map(tr),
      answer: item.answer,
      hint: tr(item.hint),
      explain: tr(item.explain),
    },
  });
  const exercise = (phase, ex, extra) => ({ phase, kind: 'exercise', ex, ...extra });
  const verses = song.lines.map((line) => line.es);
  return [
    { phase: 'before', kind: 'imagine' },
    { phase: 'before', kind: 'cards' },
    exercise('before', {
      kind: 'pairs',
      pairs: method.cards.slice(0, 4).map((card) => ({ es: card.es, en: card.en })),
    }),
    { phase: 'before', kind: 'predict' },
    { phase: 'listen', kind: 'feel', video: true },
    ...method.comprehension.map((item) =>
      exercise('listen', question(item), { video: true, titleKey: 'method.listen2' }),
    ),
    exercise(
      'listen',
      { kind: 'order', lines: verses, shuffled: shuffleDifferent(verses) },
      { video: true },
    ),
    { phase: 'listen', kind: 'lyrics' },
    { phase: 'culture', kind: 'culture' },
    exercise('grammar', {
      kind: 'mark',
      label: tr(method.discover.title),
      lines: method.discover.lines.map((i) => verses[i]),
      answers: method.discover.answers,
      hint: tr(method.discover.hint),
      explain: tr(method.discover.explain),
    }),
    { phase: 'grammar', kind: 'grammar' },
    ...method.grammar.practice.map((item) => exercise('grammar', question(item))),
    { phase: 'pronunciation', kind: 'tip' },
    { phase: 'pronunciation', kind: 'karaoke' },
    { phase: 'after', kind: 'write' },
    { phase: 'after', kind: 'speak' },
  ];
}

function shuffleDifferent(list) {
  const copy = shuffle(list);
  return copy.every((item, i) => item === list[i]) ? [...copy.slice(1), copy[0]] : copy;
}

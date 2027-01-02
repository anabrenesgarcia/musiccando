// Genera y corrige los ejercicios de cada lección y de la práctica de palabras.

import { DICTIONARY } from '../data/dictionary.js';
import { SONGS } from '../data/songs.js';
import { normalizeForCompare, normalizeWord, shuffle, tokenize } from './text.js';

const STOP_WORDS = new Set([
  'a',
  'de',
  'el',
  'la',
  'los',
  'las',
  'y',
  'en',
  'que',
  'un',
  'una',
  'se',
  'me',
  'te',
  'le',
  'les',
  'mi',
  'su',
  'por',
  'con',
  'no',
  'ay',
  'pa',
  'del',
  'es',
  'sí',
  'yo',
  'tu',
  'mis',
  'sus',
  'ti',
  'mí',
  // Ecos y nombres propios: se pueden tocar, pero no se preguntan.
  'ton',
  'tin',
  'aserrán',
  'martín',
  'juan',
  'olinos',
  'san',
  'valentina',
  'jaén',
  'axa',
  'fátima',
  'marién',
  'tequila',
  'guay',
  'pandiaco',
  'ayacucho',
  'perlaschallay',
  'borinquen',
  'puerto',
  'rico',
  'adelita',
  'habana',
  'vito',
  'mambrú',
  'ana',
  'clara',
  'arrorró',
]);

export function songVocabulary(song) {
  const words = new Set();
  for (const l of song.lines) {
    for (const o of tokenize(l.es)) {
      if (o.word) {
        const c = normalizeWord(o.text);
        if (!STOP_WORDS.has(c) && DICTIONARY[c] && c.length > 2) {
          words.add(c);
        }
      }
    }
  }
  return [...words];
}

const translate = (word) => DICTIONARY[word]?.[0] ?? word;

function distractors(word, count) {
  const pool = Object.keys(DICTIONARY).filter((o) => o !== word && !STOP_WORDS.has(o));
  const options = new Set(shuffle(pool).map(translate));
  options.delete(translate(word));
  return [...options].slice(0, count);
}

function meaningExercise(word) {
  return {
    kind: 'meaning',
    word,
    answer: translate(word),
    options: shuffle([translate(word), ...distractors(word, 3)]),
  };
}

// Dos palabras con la misma traducción no pueden ir juntas en un ejercicio de parejas.
const uniqueByTranslation = (words) => [...new Map(words.map((w) => [translate(w), w])).values()];

const wordsOf = (text) =>
  tokenize(text)
    .filter((i) => i.word)
    .map((i) => i.text);

export function buildLessonExercises(song) {
  const vocab = shuffle(songVocabulary(song));
  const longLines = shuffle(song.lines.filter((line) => wordsOf(line.es).length >= 4));
  const exercises = [];
  vocab.slice(0, 2).forEach((m) => exercises.push(meaningExercise(m)));
  const pairWords = uniqueByTranslation(vocab.slice(2, 6));
  if (pairWords.length >= 3) {
    exercises.push({
      kind: 'pairs',
      pairs: pairWords.map((pairWord) => ({
        es: pairWord,
        en: translate(pairWord),
      })),
    });
  }
  if (song.lines.length >= 3) {
    const m = longLines[0] ?? song.lines[0];
    const y =
      m.similar ??
      shuffle(song.lines.filter((line) => line !== m))
        .slice(0, 2)
        .map((x) => x.es);
    exercises.push({
      kind: 'listen',
      line: m.es,
      options: shuffle([m.es, ...y]),
    });
  }
  // Los versos de más de ocho palabras llevan en `short` una frase más corta con su traducción.
  const fullLine = longLines[1] ?? longLines[0];
  const buildLine = fullLine?.short ?? fullLine;
  if (buildLine) {
    const m = wordsOf(buildLine.es);
    const y = shuffle(vocab.filter((x) => !m.map((g) => g.toLowerCase()).includes(x))).slice(0, 2);
    exercises.push({
      kind: 'build',
      line: m.join(' '),
      en: buildLine.en,
      tiles: shuffle([...m, ...y]),
    });
  }
  exercises.push({
    kind: 'question',
    q: song.questions[0],
    labelKey: 'exercise.about',
  });
  const missingLine = longLines[2] ?? longLines[0];
  if (missingLine) {
    const m = wordsOf(missingLine.es);
    const y = m.filter((S) => !STOP_WORDS.has(S.toLowerCase()) && S.length > 3);
    const x = y[Math.floor(Math.random() * y.length)] ?? m[m.length - 1];
    const g = missingLine.es.indexOf(x);
    const others = new Set(SONGS.flatMap((S) => songVocabulary(S)));
    others.delete(x.toLowerCase());
    const v = shuffle([...others]).slice(0, 3);
    exercises.push({
      kind: 'missing',
      before: missingLine.es.slice(0, g),
      after: missingLine.es.slice(g + x.length),
      answer: x,
      options: shuffle([x, ...v]),
      en: missingLine.en,
    });
  }
  exercises.push({
    kind: 'question',
    q: song.grammar.check,
    label: song.grammar.title,
  });
  if (vocab[6]) {
    exercises.push(meaningExercise(vocab[6]));
  }
  if (song.questions[1]) {
    exercises.push({
      kind: 'question',
      q: song.questions[1],
      labelKey: 'exercise.about',
    });
  }
  return exercises;
}

export function buildPracticeExercises(knownWords) {
  const words = shuffle(
    knownWords.filter((knownWord) => DICTIONARY[knownWord] && !STOP_WORDS.has(knownWord)),
  );
  const pool = words.length >= 4 ? words : shuffle(songVocabulary(SONGS[0]));
  const exercises = pool.slice(0, 5).map(meaningExercise);
  if (pool.length >= 8) {
    exercises.splice(2, 0, {
      kind: 'pairs',
      pairs: uniqueByTranslation(pool.slice(5, 9)).map((c) => ({
        es: c,
        en: translate(c),
      })),
    });
  }
  return exercises;
}

// Cada vez que sale un ejercicio hay dos intentos. Si se fallan los dos, vuelve más
// adelante sin enseñar la respuesta, que solo se ve a partir de la tercera vez.
const TRIES_PER_ROUND = 2;
const ROUNDS_BEFORE_ANSWER = 3;

export function verdictAfterMiss(ex, tries) {
  if (tries + 1 < TRIES_PER_ROUND) {
    return 'retry';
  }
  return (ex.round ?? 1) < ROUNDS_BEFORE_ANSWER ? 'later' : 'wrong';
}

export const repeatExercise = (ex) => ({ ...reshuffleExercise(ex), round: (ex.round ?? 1) + 1 });

export function reshuffleExercise(ex) {
  switch (ex.kind) {
    case 'meaning':
    case 'listen':
    case 'missing':
      return {
        ...ex,
        options: shuffle(ex.options),
      };
    case 'build':
      return {
        ...ex,
        tiles: shuffle(ex.tiles),
      };
    default:
      return {
        ...ex,
      };
  }
}

export function isCorrect(ex, value, order) {
  switch (ex.kind) {
    case 'meaning':
      return value === ex.answer;
    case 'listen':
      return value === ex.line;
    case 'missing':
      return value === ex.answer;
    case 'build':
      return (
        Array.isArray(value) &&
        normalizeForCompare(value.join(' ')) === normalizeForCompare(ex.line)
      );
    case 'question':
      if (typeof value == 'number' && order) {
        return order[value] === ex.q.answer;
      } else {
        return false;
      }
    case 'pairs':
      return value === 'done';
    case 'order':
      return Array.isArray(value) && value.join('\n') === ex.lines.join('\n');
    case 'mark':
      return (
        Array.isArray(value) &&
        value.length === ex.answers.length &&
        ex.answers.every((word) => value.includes(word))
      );
  }
}

// Alinea la frase del alumno con la correcta. Devuelve un hueco por cada palabra correcta:
// la posición de la palabra del alumno que va bien ahí, o null si falta.
export function alignBuildWords(ex, value) {
  const given = value.map(normalizeForCompare);
  const target = ex.line.split(' ').map(normalizeForCompare);
  const common = Array.from({ length: given.length + 1 }, () => Array(target.length + 1).fill(0));
  for (let i = given.length - 1; i >= 0; i--) {
    for (let j = target.length - 1; j >= 0; j--) {
      common[i][j] =
        given[i] === target[j]
          ? common[i + 1][j + 1] + 1
          : Math.max(common[i + 1][j], common[i][j + 1]);
    }
  }
  const slots = target.map(() => null);
  let i = 0;
  let j = 0;
  while (i < given.length && j < target.length) {
    if (given[i] === target[j]) {
      slots[j] = i;
      i++;
      j++;
    } else if (common[i + 1][j] >= common[i][j + 1]) {
      i++;
    } else {
      j++;
    }
  }
  return slots;
}

export function correctAnswerText(ex) {
  switch (ex.kind) {
    case 'meaning':
      return ex.answer;
    case 'listen':
      return ex.line;
    case 'missing':
      return ex.answer;
    case 'build':
      return ex.line;
    case 'question':
      return ex.q.options[ex.q.answer];
    case 'order':
      return ex.lines.map((line, i) => `${i + 1}. ${line}`).join('\n');
    case 'pairs':
    case 'mark':
      return '';
  }
}

// Pista que se da tras el primer fallo, antes de enseñar la respuesta.
export function exerciseHint(ex, t) {
  switch (ex.kind) {
    case 'meaning': {
      const line = SONGS.flatMap((song) => song.lines).find((l) =>
        wordsOf(l.es).some((word) => normalizeWord(word) === ex.word),
      );
      return line ? t('hint.meaning', { line: line.es }) : t('hint.think');
    }
    case 'listen':
      return t('hint.listen');
    case 'missing':
      return t('hint.missing', { letter: ex.answer[0] });
    case 'order':
      return t('hint.order', { start: ex.lines[0].split(' ').slice(-3).join(' ') });
    case 'question':
      return ex.q.hint ?? t('hint.think');
    default:
      return ex.hint ?? t('hint.think');
  }
}

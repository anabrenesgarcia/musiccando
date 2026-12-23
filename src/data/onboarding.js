// Contenido de la bienvenida: test de nivel, motivos y metas diarias.

export const PLACEMENT_QUESTIONS = [
  {
    level: 'A1',
    qKey: 'test.meaning',
    prompt: 'el gato',
    options: ['the cat', 'the dog', 'the house'],
    answer: 0,
  },
  {
    level: 'A1',
    qKey: 'test.complete',
    prompt: 'Hola, ¿cómo ___?',
    options: ['estás', 'eres', 'tienes'],
    answer: 0,
  },
  {
    level: 'A1',
    qKey: 'test.complete',
    prompt: 'Yo ___ estudiante.',
    options: ['soy', 'estoy', 'tengo'],
    answer: 0,
  },
  {
    level: 'A2',
    qKey: 'test.complete',
    prompt: 'A mí me ___ las canciones.',
    options: ['gustan', 'gusta', 'gusto'],
    answer: 0,
  },
  {
    level: 'A2',
    qKey: 'test.complete',
    prompt: 'Ayer ___ al cine con mis amigos.',
    options: ['fui', 'voy', 'iré'],
    answer: 0,
  },
  {
    level: 'A2',
    qKey: 'test.meaning',
    prompt: 'Cuando era niña, cantaba mucho.',
    options: [
      'When I was a girl, I used to sing a lot.',
      "When I'm a girl, I will sing a lot.",
      'When I was a girl, I sang once.',
    ],
    answer: 0,
  },
  {
    level: 'B1',
    qKey: 'test.complete',
    prompt: 'Espero que tú ___ bien.',
    options: ['estés', 'estás', 'estarás'],
    answer: 0,
  },
  {
    level: 'B1',
    qKey: 'test.complete',
    prompt: 'Si tengo tiempo, ___ contigo.',
    options: ['iré', 'fuera', 'iría'],
    answer: 0,
  },
  {
    level: 'B2',
    qKey: 'test.complete',
    prompt: 'Si lo hubiera sabido, te lo ___ dicho.',
    options: ['habría', 'había', 'hubo'],
    answer: 0,
  },
  {
    level: 'B2',
    qKey: 'test.complete',
    prompt: 'Aunque mañana ___, iremos a la playa.',
    options: ['llueva', 'llueve', 'llover'],
    answer: 0,
  },
];

export function levelFromScore(score) {
  if (score >= 9) {
    return 'B2';
  } else if (score >= 7) {
    return 'B1';
  } else if (score >= 4) {
    return 'A2';
  } else {
    return 'A1';
  }
}

export const REASONS = [
  {
    id: 'travel',
    emoji: '✈️',
  },
  {
    id: 'school',
    emoji: '🎓',
  },
  {
    id: 'music',
    emoji: '🎶',
  },
  {
    id: 'family',
    emoji: '👨‍👩‍👧',
  },
  {
    id: 'culture',
    emoji: '🌎',
  },
  {
    id: 'work',
    emoji: '💼',
  },
];

export const DAILY_GOALS = [
  {
    xp: 10,
    minutes: 5,
  },
  {
    xp: 20,
    minutes: 10,
  },
  {
    xp: 30,
    minutes: 15,
  },
  {
    xp: 50,
    minutes: 25,
  },
];

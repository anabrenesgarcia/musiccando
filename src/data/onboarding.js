// Contenido de la bienvenida: test de nivel, motivos y metas diarias.

export const PLACEMENT_QUESTIONS = [
  {
    level: 'A1',
    q: 'What does this mean?',
    prompt: 'el gato',
    options: ['the cat', 'the dog', 'the house'],
    answer: 0,
  },
  {
    level: 'A1',
    q: 'Complete the sentence',
    prompt: 'Hola, ¿cómo ___?',
    options: ['estás', 'eres', 'tienes'],
    answer: 0,
  },
  {
    level: 'A1',
    q: 'Complete the sentence',
    prompt: 'Yo ___ estudiante.',
    options: ['soy', 'estoy', 'tengo'],
    answer: 0,
  },
  {
    level: 'A2',
    q: 'Complete the sentence',
    prompt: 'A mí me ___ las canciones.',
    options: ['gustan', 'gusta', 'gusto'],
    answer: 0,
  },
  {
    level: 'A2',
    q: 'Complete the sentence',
    prompt: 'Ayer ___ al cine con mis amigos.',
    options: ['fui', 'voy', 'iré'],
    answer: 0,
  },
  {
    level: 'A2',
    q: 'What does this mean?',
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
    q: 'Complete the sentence',
    prompt: 'Espero que tú ___ bien.',
    options: ['estés', 'estás', 'estarás'],
    answer: 0,
  },
  {
    level: 'B1',
    q: 'Complete the sentence',
    prompt: 'Si tengo tiempo, ___ contigo.',
    options: ['iré', 'fuera', 'iría'],
    answer: 0,
  },
  {
    level: 'B2',
    q: 'Complete the sentence',
    prompt: 'Si lo hubiera sabido, te lo ___ dicho.',
    options: ['habría', 'había', 'hubo'],
    answer: 0,
  },
  {
    level: 'B2',
    q: 'Complete the sentence',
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
    label: 'Travel',
    emoji: '✈️',
  },
  {
    id: 'school',
    label: 'School / exams',
    emoji: '🎓',
  },
  {
    id: 'music',
    label: 'I love Latin music',
    emoji: '🎶',
  },
  {
    id: 'family',
    label: 'Family & friends',
    emoji: '👨‍👩‍👧',
  },
  {
    id: 'culture',
    label: 'Culture',
    emoji: '🌎',
  },
  {
    id: 'work',
    label: 'Work',
    emoji: '💼',
  },
];

export const DAILY_GOALS = [
  {
    xp: 10,
    label: 'Casual',
    sub: 'About 5 min a day',
  },
  {
    xp: 20,
    label: 'Regular',
    sub: 'About 10 min a day',
  },
  {
    xp: 30,
    label: 'Serious',
    sub: 'About 15 min a day',
  },
  {
    xp: 50,
    label: 'Intense',
    sub: 'About 25 min a day',
  },
];

export const LEVEL_DESCRIPTIONS = {
  A1: "Beginner — we'll start with children's songs and your first words.",
  A2: 'Elementary — celebrations, colours and the past tenses.',
  B1: 'Intermediate — Mexican classics with real-life grammar.',
  B2: 'Upper-intermediate — poetry in music from Venezuela and Cuba.',
};

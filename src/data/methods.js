// Lecciones con el método Musiccando: antes, durante y después de escuchar.
// Una canción que tenga ficha aquí usa la lección por fases; las demás, la lección normal.
// Los textos con { es, en } se muestran en el idioma de la interfaz; el español de la
// lección (palabras, ejemplos, versos) se escribe una sola vez.

export const METHODS = {
  'de-colores': {
    imagine: {
      title: { es: 'Imagina un campo en primavera', en: 'Imagine a field in spring' },
      question: { es: '¿Qué colores ves?', en: 'Which colours can you see?' },
      options: [
        { es: 'rojo', color: '#e5484d' },
        { es: 'naranja', color: '#f58b1f' },
        { es: 'amarillo', color: '#f7ce46' },
        { es: 'verde', color: '#46a758' },
        { es: 'azul', color: '#3b82f6' },
        { es: 'morado', color: '#8e4ec6' },
        { es: 'rosa', color: '#f27eb2' },
        { es: 'blanco', color: '#ffffff' },
      ],
    },
    cards: [
      { emoji: '🌾', es: 'el campo', en: 'the countryside, the field', example: 'En el campo hay muchas flores.' },
      { emoji: '🌸', es: 'la primavera', en: 'spring', example: 'En España, la primavera empieza en marzo.' },
      { emoji: '🐦', es: 'el pajarito', en: 'the little bird', example: 'Un pajarito canta en el árbol.' },
      { emoji: '🌈', es: 'el arco iris', en: 'the rainbow', example: 'Después de la lluvia sale el arco iris.' },
      { emoji: '✨', es: 'lucir', en: 'to shine', example: 'Hoy las estrellas lucen mucho.' },
    ],
    predict: {
      question: {
        es: 'La canción se llama «De colores». ¿De qué crees que habla?',
        en: 'The song is called ‘De colores’. What do you think it is about?',
      },
      options: [
        { es: 'De la naturaleza', en: 'Nature' },
        { es: 'De una fiesta', en: 'A party' },
        { es: 'De un pintor', en: 'A painter' },
        { es: 'De una bandera', en: 'A flag' },
      ],
      answer: {
        es: 'Habla de la naturaleza en primavera: los campos, los pajaritos y el arco iris.',
        en: 'It is about nature in spring: the fields, the little birds and the rainbow.',
      },
    },
    feelings: [
      { emoji: '😊', es: 'alegría', en: 'joy' },
      { emoji: '😌', es: 'calma', en: 'calm' },
      { emoji: '🌱', es: 'esperanza', en: 'hope' },
      { emoji: '🥹', es: 'nostalgia', en: 'nostalgia' },
      { emoji: '💃', es: 'ganas de bailar', en: 'I want to dance' },
      { emoji: '🤔', es: 'otra cosa', en: 'something else' },
    ],
    comprehension: [
      {
        q: { es: '¿En qué estación del año estamos?', en: 'Which season is it?' },
        options: [
          { es: 'En primavera', en: 'Spring' },
          { es: 'En otoño', en: 'Autumn' },
          { es: 'En invierno', en: 'Winter' },
        ],
        answer: 0,
        hint: { es: 'Es la estación de las flores.', en: 'It is the season of flowers.' },
        explain: {
          es: 'Los campos se visten de colores «en la primavera».',
          en: 'The fields dress in colours ‘en la primavera’.',
        },
      },
      {
        q: {
          es: '¿Verdadero o falso? En la canción aparecen animales.',
          en: 'True or false? There are animals in the song.',
        },
        options: [
          { es: 'Verdadero', en: 'True' },
          { es: 'Falso', en: 'False' },
        ],
        answer: 0,
        hint: {
          es: 'Escucha el segundo verso: vienen de afuera.',
          en: 'Listen to the second line: they come from far away.',
        },
        explain: { es: 'Son «los pajaritos».', en: 'They are ‘los pajaritos’, the little birds.' },
      },
    ],
    culture: {
      paragraphs: [
        {
          es: '«De colores» es una canción popular. Llegó de España a América y hoy se canta en muchos países.',
          en: '‘De colores’ is a traditional song. It travelled from Spain to the Americas and today it is sung in many countries.',
        },
        {
          es: 'En los años 60, en California, los trabajadores del campo la cantaban en las marchas de César Chávez para pedir mejores condiciones. Desde entonces es también una canción de unión y esperanza.',
          en: 'In the 1960s, in California, farm workers sang it on the marches led by César Chávez to ask for better conditions. Since then it has also been a song of unity and hope.',
        },
      ],
      question: {
        es: '¿Qué canción une a la gente en tu país?',
        en: 'Which song brings people together in your country?',
      },
    },
    discover: {
      title: {
        es: 'Toca los cuatro sustantivos en plural',
        en: 'Tap the four plural nouns',
      },
      lines: [0, 1, 3],
      answers: ['colores', 'campos', 'pajaritos', 'amores'],
      hint: {
        es: 'Son nombres de cosas o de animales y terminan en «s». «Grandes» y «muchos» solo los acompañan.',
        en: 'They name things or animals and end in ‘s’. ‘Grandes’ and ‘muchos’ only describe them.',
      },
      explain: {
        es: 'Colores, campos, pajaritos y amores.',
        en: 'Colores, campos, pajaritos and amores.',
      },
    },
    grammar: {
      title: { es: 'El plural y «me gustan»', en: 'Plurals and ‘me gustan’' },
      points: [
        {
          text: { es: 'Si la palabra termina en vocal, añadimos «s».', en: 'If the word ends in a vowel, add ‘s’.' },
          examples: ['campo → campos', 'pajarito → pajaritos'],
        },
        {
          text: { es: 'Si termina en consonante, añadimos «es».', en: 'If it ends in a consonant, add ‘es’.' },
          examples: ['color → colores', 'amor → amores'],
        },
        {
          text: {
            es: 'Con una cosa decimos «me gusta»; con varias, «me gustan».',
            en: 'With one thing we say ‘me gusta’; with several, ‘me gustan’.',
          },
          examples: ['Me gusta la primavera.', 'Me gustan los colores.'],
        },
      ],
      practice: [
        {
          q: 'Me ____ los pajaritos.',
          options: ['gustan', 'gusta', 'gusto'],
          answer: 0,
          hint: { es: '¿Es un pajarito o son varios?', en: 'Is it one bird or several?' },
          explain: { es: 'Los pajaritos son varios: me gustan.', en: 'Several birds: me gustan.' },
        },
        {
          q: 'Me ____ el arco iris.',
          options: ['gusta', 'gustan', 'gustas'],
          answer: 0,
          hint: {
            es: 'Mira el artículo: «el» es singular.',
            en: 'Look at the article: ‘el’ is singular.',
          },
          explain: {
            es: '«Iris» termina en «s», pero «el arco iris» es singular: me gusta.',
            en: '‘Iris’ ends in ‘s’, but ‘el arco iris’ is singular: me gusta.',
          },
        },
      ],
    },
    pronunciation: {
      text: {
        es: 'En español hay cinco vocales y cada una suena siempre igual, corta y clara. En «colores», las dos oes suenan igual y la r es suave: la lengua toca una sola vez.',
        en: 'Spanish has five vowels and each one always sounds the same, short and clear. In ‘colores’, both o’s sound the same and the r is soft: the tongue taps just once.',
      },
      words: ['a, e, i, o, u', 'colores', 'primavera', 'pajaritos'],
    },
    write: {
      task: {
        es: 'Escribe 3 o 4 frases sobre tus colores favoritos.',
        en: 'Write 3 or 4 sentences about your favourite colours.',
      },
      starters: ['Mi color favorito es…', 'Me gusta… porque…', 'Me gustan…', 'En primavera veo…'],
    },
    speak: {
      task: {
        es: '¿Cuál es tu estación preferida? Cuéntalo en voz alta.',
        en: 'What is your favourite season? Talk about it out loud.',
      },
      starters: ['Mi estación preferida es…', 'Me gusta porque…', 'En esa estación yo…'],
    },
  },
};

export const findMethod = (songId) => METHODS[songId];

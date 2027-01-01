// Las canciones del curso: letra, traducción, gramática, cultura y preguntas.
// `similar`: el mismo verso con un sinónimo cambiado; son las opciones falsas de "Which line do you hear?".

import { levelIndex } from './levels.js';

export const SONGS = [
  {
    id: 'los-pollitos',
    title: 'Los pollitos dicen',
    performer: 'Toy Cantando',
    origin: 'Traditional (Chile)',
    country: 'chile',
    genre: 'Canción infantil',
    level: 'A1',
    youtubeId: 'iG9hUKTz8E0',
    emoji: '🐣',
    color: '#F4B942',
    intro:
      "Maybe the most famous children's song in the Spanish-speaking world. Perfect for your first words: animals, food and feelings.",
    culture:
      'It is often credited to the Chilean poet Ismael Parraguez (early 1900s). Kids from Mexico to Argentina know it by heart.',
    lines: [
      {
        es: 'Los pollitos dicen pío, pío, pío',
        en: 'The little chicks say peep, peep, peep',
        similar: ['Los pollitos cantan pío, pío, pío', 'Los pajaritos dicen pío, pío, pío'],
      },
      {
        es: 'cuando tienen hambre, cuando tienen frío',
        en: "when they're hungry, when they're cold",
        similar: [
          'cuando sienten hambre, cuando sienten frío',
          'cuando tienen sed, cuando tienen frío',
        ],
      },
      {
        es: 'La gallina busca el maíz y el trigo',
        en: 'The hen looks for corn and wheat',
        similar: [
          'La gallina encuentra el maíz y el trigo',
          'La gallina busca el grano y el trigo',
        ],
      },
      {
        es: 'les da la comida y les presta abrigo',
        en: 'she gives them food and keeps them warm',
        similar: ['les da el alimento y les presta abrigo', 'les da la comida y les brinda abrigo'],
      },
      {
        es: 'Bajo sus dos alas, acurrucaditos',
        en: 'Under her two wings, all snuggled up',
        similar: ['Debajo de sus alas, acurrucaditos', 'Bajo sus dos alas, abrigaditos'],
      },
      {
        es: 'duermen los pollitos hasta el otro día',
        en: 'the little chicks sleep until the next day',
        similar: [
          'descansan los pollitos hasta el otro día',
          'duermen los pollitos hasta la mañana',
        ],
      },
    ],
    grammar: {
      title: 'Tener + noun = how you feel',
      explain:
        "Spanish uses TENER (to have) for many physical states where English uses 'to be': tener hambre (to be hungry), tener frío (to be cold), tener sueño (to be sleepy).",
      examples: [
        {
          es: 'Tengo hambre.',
          en: "I'm hungry.",
        },
        {
          es: '¿Tienes frío?',
          en: 'Are you cold?',
        },
      ],
      check: {
        q: "How do you say 'We are cold'?",
        options: ['Tenemos frío', 'Somos frío', 'Estamos frío'],
        answer: 0,
        explain: 'Physical states like cold use TENER: tenemos frío.',
      },
    },
    questions: [
      {
        q: "When do the chicks say 'pío, pío'?",
        options: ['When they are hungry or cold', 'When they are happy', 'When they sleep'],
        answer: 0,
        explain: "'Cuando tienen hambre, cuando tienen frío'.",
      },
      {
        q: 'Where do the chicks sleep?',
        options: ["Under the hen's wings", 'In a tree', 'In the corn'],
        answer: 0,
        explain: "'Bajo sus dos alas' = under her two wings.",
      },
    ],
  },
  {
    id: 'arroz-con-leche',
    title: 'Arroz con leche',
    performer: 'Toy Cantando',
    origin: 'Traditional (Spain)',
    country: 'espana',
    genre: 'Canción de corro',
    level: 'A1',
    youtubeId: '4STiEqI4Vtk',
    emoji: '🍚',
    color: '#E8553D',
    intro:
      "A playground circle song: children hold hands, spin, and one chooses a partner at the end. Great for 'querer' and verbs of ability.",
    culture:
      "'Arroz con leche' (rice pudding) is a dessert loved on both sides of the Atlantic. The song travelled from Spain to every Latin American country.",
    lines: [
      {
        es: 'Arroz con leche, me quiero casar',
        en: 'Rice pudding, I want to get married',
        similar: ['Arroz con leche, me voy a casar', 'Arroz con leche, me quiero enamorar'],
      },
      {
        es: 'con una señorita de San Nicolás',
        en: 'to a young lady from San Nicolás',
        similar: ['con una muchacha de San Nicolás', 'con una jovencita de San Nicolás'],
      },
      {
        es: 'que sepa coser, que sepa bordar',
        en: 'who knows how to sew, who knows how to embroider',
        similar: ['que pueda coser, que pueda bordar', 'que sepa tejer, que sepa bordar'],
      },
      {
        es: 'que sepa abrir la puerta para ir a jugar',
        en: 'who knows how to open the door to go out and play',
        similar: [
          'que pueda abrir la puerta para ir a jugar',
          'que sepa abrir la puerta para salir a jugar',
        ],
      },
      {
        es: 'Con esta sí, con esta no',
        en: 'With this one yes, with this one no',
        similar: ['Con esa sí, con esa no', 'Con esta sí, con aquella no'],
      },
      {
        es: 'con esta señorita me caso yo',
        en: "this young lady is the one I'll marry",
        similar: ['con esta muchacha me caso yo', 'con esta señorita me quedo yo'],
      },
    ],
    grammar: {
      title: 'Querer + infinitive',
      explain:
        'To say what you want to do, use QUERER + an infinitive: quiero cantar (I want to sing). With reflexive verbs the pronoun can go first: me quiero casar = quiero casarme.',
      examples: [
        {
          es: 'Quiero bailar.',
          en: 'I want to dance.',
        },
        {
          es: 'Me quiero casar.',
          en: 'I want to get married.',
        },
      ],
      check: {
        q: "Choose the correct sentence: 'I want to play'.",
        options: ['Quiero jugar', 'Quiero juego', 'Quiero a jugar'],
        answer: 0,
        explain: 'QUERER is followed directly by the infinitive: quiero jugar.',
      },
    },
    questions: [
      {
        q: 'What does the singer want?',
        options: ['To get married', 'To eat dessert', 'To go home'],
        answer: 0,
        explain: "'Me quiero casar' = I want to get married.",
      },
      {
        q: 'What should the young lady know how to do?',
        options: ['Sew and embroider', 'Cook and clean', 'Sing and dance'],
        answer: 0,
        explain: "'Que sepa coser, que sepa bordar'.",
      },
    ],
  },
  {
    id: 'el-patio',
    title: 'El patio de mi casa',
    performer: 'CantaJuego',
    origin: 'Traditional (Spain)',
    country: 'espana',
    genre: 'Canción de corro',
    level: 'A1',
    youtubeId: 'V8gtclsoCsQ',
    emoji: '🏡',
    color: '#7FB069',
    intro:
      "A song you dance while you sing: everybody crouches down on 'agáchate'. You'll learn the house, the weather and your first commands.",
    culture:
      "Andalusian houses are built around a 'patio', a courtyard full of flowers. Córdoba even has a famous patio festival every May.",
    lines: [
      {
        es: 'El patio de mi casa es particular',
        en: 'The courtyard of my house is special',
        similar: ['El patio de mi casa es especial', 'El jardín de mi casa es particular'],
      },
      {
        es: 'cuando llueve se moja como los demás',
        en: 'when it rains it gets wet like all the others',
        similar: [
          'cuando llueve se empapa como los demás',
          'cuando llueve se moja igual que los demás',
        ],
      },
      {
        es: 'Agáchate y vuélvete a agachar',
        en: 'Crouch down and crouch down again',
        similar: ['Agáchate y vuélvete a levantar', 'Inclínate y vuélvete a inclinar'],
      },
      {
        es: 'que los agachaditos no saben bailar',
        en: "because the ones crouching down can't dance",
        similar: ['que los agachaditos no pueden bailar', 'que los agachaditos no saben danzar'],
      },
    ],
    grammar: {
      title: 'Commands with pronouns',
      explain:
        "In positive 'tú' commands the pronoun is glued to the end of the verb: agacha + te = agáchate (crouch down). Add an accent to keep the stress.",
      examples: [
        {
          es: '¡Siéntate!',
          en: 'Sit down!',
        },
        {
          es: '¡Levántate!',
          en: 'Get up!',
        },
      ],
      check: {
        q: "'Crouch down!' (to a friend) is…",
        options: ['¡Agáchate!', '¡Te agacha!', '¡Agacharte!'],
        answer: 0,
        explain: 'Positive command + pronoun at the end: agáchate.',
      },
    },
    questions: [
      {
        q: 'What happens to the patio when it rains?',
        options: ['It gets wet like the others', 'It stays dry', 'It disappears'],
        answer: 0,
        explain: "'Se moja como los demás'.",
      },
      {
        q: "What do you do on 'agáchate'?",
        options: ['Crouch down', 'Jump', 'Clap'],
        answer: 0,
        explain: 'Agacharse = to crouch / bend down.',
      },
    ],
  },
  {
    id: 'la-cucaracha',
    title: 'La cucaracha',
    performer: 'Traditional recording',
    origin: 'Traditional (Mexico)',
    country: 'mexico',
    genre: 'Corrido',
    level: 'A1',
    youtubeId: 'Gp_7aieGEMQ',
    emoji: '🪳',
    color: '#8B5E3C',
    intro:
      "A catchy corrido that became famous during the Mexican Revolution (1910–1920). Lots of verses were invented over the years; we sing the children's version.",
    culture:
      "Soldiers made up new funny verses about politicians and generals. That's how corridos work: they tell the news in song.",
    lines: [
      {
        es: 'La cucaracha, la cucaracha',
        en: 'The cockroach, the cockroach',
        similar: ['La cucarachita, la cucarachita', 'La lagartija, la lagartija'],
      },
      {
        es: 'ya no puede caminar',
        en: "can't walk anymore",
        similar: ['ya no puede andar', 'ya no quiere caminar'],
      },
      {
        es: 'porque no tiene, porque le falta',
        en: "because it doesn't have, because it's missing",
        similar: ['porque no lleva, porque le falta', 'porque no tiene, porque necesita'],
      },
      {
        es: 'las dos patitas de atrás',
        en: 'its two little back legs',
        similar: ['las dos piernitas de atrás', 'las dos patitas traseras'],
      },
    ],
    grammar: {
      title: 'Diminutives: -ito / -ita',
      explain:
        'Add -ito/-ita to make things small or cute: pata → patita (little leg), casa → casita. Very common in Mexico and Latin America.',
      examples: [
        {
          es: 'un perrito',
          en: 'a little dog / doggy',
        },
        {
          es: 'un momentito',
          en: 'just a moment',
        },
      ],
      check: {
        q: "What's the diminutive of 'gato' (cat)?",
        options: ['gatito', 'gatón', 'gatazo'],
        answer: 0,
        explain: '-ito makes it small: gatito.',
      },
    },
    questions: [
      {
        q: "Why can't the cockroach walk?",
        options: ["It's missing its back legs", "It's tired", "It's sleeping"],
        answer: 0,
        explain: "'Le falta las dos patitas de atrás'.",
      },
      {
        q: "'Ya no puede' means…",
        options: ["can't anymore", 'can already', 'can now'],
        answer: 0,
        explain: 'YA NO + verb = not anymore.',
      },
    ],
  },
  {
    id: 'las-mananitas',
    title: 'Las mañanitas',
    performer: 'Pedro Infante',
    origin: 'Traditional (Mexico)',
    country: 'mexico',
    genre: 'Canción mexicana',
    level: 'A2',
    youtubeId: 'a1Q6Zg8LPM4',
    emoji: '🎂',
    color: '#F28C28',
    intro:
      "Mexico's birthday song, sung at dawn outside someone's window, often with mariachis. You'll practise past tenses and pronouns.",
    culture:
      "On 12 December, thousands of people sing 'Las mañanitas' to the Virgin of Guadalupe in Mexico City. Pedro Infante's version is the classic.",
    lines: [
      {
        es: 'Estas son las mañanitas que cantaba el rey David',
        en: 'These are the morning songs that King David used to sing',
        similar: [
          'Estas son las canciones que cantaba el rey David',
          'Estas son las mañanitas que entonaba el rey David',
        ],
      },
      {
        es: 'hoy por ser día de tu santo te las cantamos a ti',
        en: "today, because it's your saint's day, we sing them to you",
        similar: [
          'hoy por ser fiesta de tu santo te las cantamos a ti',
          'hoy por ser día de tu santo te las dedicamos a ti',
        ],
      },
      {
        es: 'Despierta, mi bien, despierta, mira que ya amaneció',
        en: 'Wake up, my dear, wake up, look, the day has dawned',
        similar: [
          'Despierta, mi amor, despierta, mira que ya amaneció',
          'Despierta, mi bien, despierta, mira que ya es de día',
        ],
      },
      {
        es: 'ya los pajarillos cantan, la luna ya se metió',
        en: 'the little birds are already singing, the moon has already set',
        similar: [
          'ya los pajaritos cantan, la luna ya se metió',
          'ya los pajarillos cantan, la luna ya se escondió',
        ],
      },
    ],
    grammar: {
      title: 'Imperfect vs. preterite',
      explain:
        "The imperfect (cantaba) describes habits in the past: 'used to sing'. The preterite (amaneció) tells a finished event: 'dawned'.",
      examples: [
        {
          es: 'De niño cantaba mucho.',
          en: 'As a child I used to sing a lot.',
        },
        {
          es: 'Ayer canté en una fiesta.',
          en: 'Yesterday I sang at a party.',
        },
      ],
      check: {
        q: "'King David used to sing' uses…",
        options: ['cantaba (imperfect)', 'cantó (preterite)', 'canta (present)'],
        answer: 0,
        explain: 'Repeated past habit → imperfect: cantaba.',
      },
    },
    questions: [
      {
        q: 'When is this song usually sung?',
        options: ["On birthdays or saint's days", 'At funerals', 'At Christmas only'],
        answer: 0,
        explain: "'Por ser día de tu santo': it celebrates someone's special day.",
      },
      {
        q: 'What time of day does the song describe?',
        options: ['Dawn', 'Midnight', 'Lunch time'],
        answer: 0,
        explain: "'Ya amaneció': the sun has come up and the moon has set.",
      },
    ],
  },
  {
    id: 'de-colores',
    title: 'De colores',
    performer: 'Joan Baez',
    origin: 'Traditional (Spain / Mexico)',
    country: 'mexico',
    genre: 'Canción folclórica',
    level: 'A2',
    youtubeId: '48vNfKUHWRw',
    emoji: '🌈',
    color: '#3BA6E0',
    intro:
      "A joyful folk song about spring. It's full of colours, nature words and the verb GUSTAR.",
    culture:
      'Brought from Spain to the Americas, it became the anthem of the United Farm Workers led by César Chávez in California.',
    lines: [
      {
        es: 'De colores, de colores se visten los campos en la primavera',
        en: 'In colours, in colours the fields dress up in spring',
        similar: [
          'De colores, de colores se llenan los campos en la primavera',
          'De colores, de colores se visten los prados en la primavera',
        ],
      },
      {
        es: 'De colores, de colores son los pajaritos que vienen de afuera',
        en: 'Colourful are the little birds that come from far away',
        similar: [
          'De colores, de colores son los pajarillos que vienen de afuera',
          'De colores, de colores son los pajaritos que llegan de afuera',
        ],
      },
      {
        es: 'De colores, de colores es el arco iris que vemos lucir',
        en: 'Colourful is the rainbow that we see shining',
        similar: [
          'De colores, de colores es el arco iris que vemos brillar',
          'De colores, de colores es el arco iris que miramos lucir',
        ],
      },
      {
        es: 'Y por eso los grandes amores de muchos colores me gustan a mí',
        en: "And that's why I love great loves of many colours",
        similar: [
          'Y por eso los grandes amores de muchos colores me encantan a mí',
          'Y por eso los lindos amores de muchos colores me gustan a mí',
        ],
      },
    ],
    grammar: {
      title: "Gustar: 'it pleases me'",
      explain:
        "With GUSTAR the thing you like is the subject. Plural things take 'gustan': me gustan los colores. 'A mí' adds emphasis.",
      examples: [
        {
          es: 'Me gusta la música.',
          en: 'I like music.',
        },
        {
          es: 'Me gustan las canciones.',
          en: 'I like the songs.',
        },
      ],
      check: {
        q: "'I like the birds' is…",
        options: ['Me gustan los pájaros', 'Me gusta los pájaros', 'Yo gusto los pájaros'],
        answer: 0,
        explain: 'Plural subject → gustan.',
      },
    },
    questions: [
      {
        q: 'In which season do the fields dress in colours?',
        options: ['Spring', 'Winter', 'Autumn'],
        answer: 0,
        explain: "'En la primavera' = in spring.",
      },
      {
        q: 'What do we see shining?',
        options: ['The rainbow', 'The moon', 'The sea'],
        answer: 0,
        explain: "'El arco iris que vemos lucir'.",
      },
    ],
  },
  {
    id: 'la-tarara',
    title: 'La Tarara',
    performer: 'La Abuela',
    origin: 'Traditional (Spain, Andalusia)',
    country: 'espana',
    genre: 'Canción popular andaluza',
    level: 'A2',
    youtubeId: 'ZWsAGFfZrxU',
    emoji: '💃',
    color: '#2E9E6A',
    intro:
      'A playful Andalusian song about a mysterious girl in a green dress. Learn clothes, colours and the present perfect.',
    culture:
      'The poet Federico García Lorca collected and played this song on the piano in the 1930s. Flamenco singers still perform it today.',
    lines: [
      {
        es: 'La Tarara, sí; la Tarara, no',
        en: 'La Tarara, yes; la Tarara, no',
        similar: ['La Tarara, no; la Tarara, sí', 'La Tarara, sí; la Tarara, también'],
      },
      {
        es: 'la Tarara, niña, que la he visto yo',
        en: "la Tarara, girl, I've seen her myself",
        similar: ['la Tarara, chica, que la he visto yo', 'la Tarara, niña, que la conozco yo'],
      },
      {
        es: 'Lleva la Tarara un vestido verde',
        en: 'La Tarara wears a green dress',
        similar: ['Lleva la Tarara una falda verde', 'Luce la Tarara un vestido verde'],
      },
      {
        es: 'lleno de volantes y de cascabeles',
        en: 'full of ruffles and little bells',
        similar: ['lleno de encajes y de cascabeles', 'lleno de volantes y de campanillas'],
      },
    ],
    grammar: {
      title: 'Present perfect: he visto',
      explain:
        "HABER + participle tells what has happened: he visto (I have seen), has cantado (you have sung). In Spain it's used for things that happened today or recently.",
      examples: [
        {
          es: 'Hoy he cantado mucho.',
          en: "Today I've sung a lot.",
        },
        {
          es: '¿Has visto a Ana?',
          en: 'Have you seen Ana?',
        },
      ],
      check: {
        q: "'We have seen' is…",
        options: ['hemos visto', 'hemos veído', 'somos visto'],
        answer: 0,
        explain: 'VER has an irregular participle: visto.',
      },
    },
    questions: [
      {
        q: "What colour is la Tarara's dress?",
        options: ['Green', 'Red', 'White'],
        answer: 0,
        explain: "'Un vestido verde'.",
      },
      {
        q: 'What is the dress full of?',
        options: ['Ruffles and little bells', 'Flowers', 'Stars'],
        answer: 0,
        explain: "'Lleno de volantes y de cascabeles'.",
      },
    ],
  },
  {
    id: 'la-sandunga',
    title: 'La Sandunga',
    performer: 'Lila Downs',
    origin: 'Máximo Ramón Ortiz (Tehuantepec, Mexico, 1853)',
    country: 'mexico',
    genre: 'Son istmeño (vals)',
    level: 'B1',
    youtubeId: 'Ao77aNVv9v4',
    emoji: '🌺',
    color: '#C0392B',
    intro:
      'The unofficial anthem of the Isthmus of Tehuantepec, in Oaxaca: a slow, bittersweet waltz played at every celebration. Learn negative commands and the preterite.',
    culture:
      "Máximo Ramón Ortiz is said to have written it in 1853, after his mother died. At the Isthmus 'velas' (festivals), Tehuana women dance it in embroidered huipiles and long ruffled skirts.",
    lines: [
      {
        es: 'Antenoche fui a tu casa',
        en: 'The night before last I went to your house',
        similar: ['Anoche fui a tu casa', 'Antenoche fui a tu hogar'],
      },
      {
        es: 'tres golpes le di al candado',
        en: 'I knocked three times on the padlock',
        similar: ['tres toques le di al candado', 'tres golpes le di al cerrojo'],
      },
      {
        es: 'tú no sirves para amores',
        en: "you're no good at love",
        similar: ['tú no vales para amores', 'tú no sirves para amar'],
      },
      {
        es: 'tienes el sueño pesado',
        en: 'you sleep too deeply',
        similar: ['tienes el sueño profundo', 'tienes el sueño ligero'],
      },
      {
        es: '¡Ay, Sandunga, Sandunga, mamá, por Dios!',
        en: 'Ay, Sandunga, Sandunga, darling, for God’s sake!',
        similar: [
          '¡Ay, Sandunga, Sandunga, mamá, por favor!',
          '¡Ay, Sandunga, Sandunga, cariño, por Dios!',
        ],
      },
      {
        es: 'Sandunga, no seas ingrata, mamá de mi corazón',
        en: "Sandunga, don't be ungrateful, darling of my heart",
        similar: [
          'Sandunga, no seas cruel, mamá de mi corazón',
          'Sandunga, no seas ingrata, mamá de mi alma',
        ],
      },
    ],
    grammar: {
      title: 'Negative commands: no seas',
      explain:
        "Negative 'tú' commands use the subjunctive: llorar → no llores, ser → no seas. Positive is different: ¡sé feliz! (be happy!).",
      examples: [
        {
          es: '¡No seas ingrata!',
          en: "Don't be ungrateful!",
        },
        {
          es: '¡No llores!',
          en: "Don't cry!",
        },
      ],
      check: {
        q: "'Don't be late!' (llegar tarde) is…",
        options: ['¡No llegues tarde!', '¡No llega tarde!', '¡No llegar tarde!'],
        answer: 0,
        explain: 'Negative tú command → subjunctive: no llegues.',
      },
    },
    questions: [
      {
        q: 'Why does the singer complain?',
        options: [
          'The beloved slept and did not open',
          'The door was broken',
          'Nobody lives in the house',
        ],
        answer: 0,
        explain: "'Tienes el sueño pesado' = you sleep too deeply.",
      },
      {
        q: "'Mamá' in this song means…",
        options: ['darling / my love', 'the singer’s mother', 'grandmother'],
        answer: 0,
        explain: "In Mexico 'mamá' (or 'mamacita') can be an affectionate name for a loved one.",
      },
    ],
  },
  {
    id: 'la-bamba',
    title: 'La bamba',
    performer: 'Son jarocho (traditional)',
    origin: 'Traditional (Veracruz, Mexico)',
    country: 'mexico',
    genre: 'Son jarocho',
    level: 'B1',
    youtubeId: 'IFuHi2kK5D0',
    emoji: '🪕',
    color: '#D35400',
    intro:
      "Centuries before rock'n'roll, 'La bamba' was a son jarocho from Veracruz, danced on a wooden platform at weddings. Learn the impersonal 'se' and the future.",
    culture:
      'Dancers traditionally tie a ribbon into a bow with their feet while dancing. Instruments: jarana, requinto and arpa jarocha.',
    lines: [
      {
        es: 'Para bailar la bamba se necesita una poca de gracia',
        en: 'To dance la bamba you need a little bit of grace',
        similar: [
          'Para bailar la bamba se requiere una poca de gracia',
          'Para bailar la bamba hace falta una poca de gracia',
        ],
      },
      {
        es: "una poca de gracia pa' mí, pa' ti, y arriba y arriba",
        en: 'a little grace for me, for you, and up and up',
        similar: [
          "una poca de gracia pa' mí, pa' ti, y más y más arriba",
          "una pizca de gracia pa' mí, pa' ti, y arriba y arriba",
        ],
      },
      {
        es: 'Ay, arriba y arriba, por ti seré, por ti seré',
        en: "Ay, up and up, for you I'll be, for you I'll be",
        similar: [
          'Ay, arriba y arriba, por ti iré, por ti iré',
          'Ay, arriba y arriba, por ti lo haré, por ti lo haré',
        ],
      },
      {
        es: 'Yo no soy marinero, soy capitán',
        en: "I'm not a sailor, I'm a captain",
        similar: ['Yo no soy pescador, soy capitán', 'Yo no soy navegante, soy capitán'],
      },
    ],
    grammar: {
      title: "Impersonal 'se': se necesita",
      explain:
        'SE + verb in 3rd person talks about people in general: se necesita (one needs / you need), se habla español (Spanish is spoken).',
      examples: [
        {
          es: 'Se necesita paciencia.',
          en: 'You need patience.',
        },
        {
          es: 'Aquí se baila mucho.',
          en: 'People dance a lot here.',
        },
      ],
      check: {
        q: "'Spanish is spoken here' is…",
        options: ['Aquí se habla español', 'Aquí habla español', 'Aquí es hablado español'],
        answer: 0,
        explain: 'Impersonal se: se habla.',
      },
    },
    questions: [
      {
        q: 'What do you need to dance la bamba?',
        options: ['A little grace', 'A lot of money', 'A boat'],
        answer: 0,
        explain: "'Se necesita una poca de gracia'.",
      },
      {
        q: "'Pa' mí, pa' ti' is a short way of saying…",
        options: ['para mí, para ti', 'papá y mamá', 'paso a paso'],
        answer: 0,
        explain: "In speech and songs 'para' is often shortened to 'pa''.",
      },
    ],
  },
  {
    id: 'la-llorona',
    title: 'La llorona',
    performer: 'Chavela Vargas',
    origin: 'Traditional (Oaxaca, Mexico)',
    country: 'mexico',
    genre: 'Son istmeño',
    level: 'B1',
    youtubeId: 'rNurASQ3JSc',
    emoji: '👻',
    color: '#5D4E8C',
    intro:
      "Based on the legend of the weeping woman who wanders by rivers at night. A deep, emotional song: learn 'aunque' + subjunctive and 'dejar de'.",
    culture:
      'The legend of La Llorona is told all over Latin America. Chavela Vargas, born in Costa Rica and adopted by Mexico, made this version legendary.',
    lines: [
      {
        es: 'Todos me dicen el negro, llorona, negro pero cariñoso',
        en: "Everyone calls me 'el negro', llorona, dark but affectionate",
        similar: [
          'Todos me llaman el negro, llorona, negro pero cariñoso',
          'Todos me dicen el negro, llorona, negro pero amoroso',
        ],
      },
      {
        es: 'Yo soy como el chile verde, llorona, picante pero sabroso',
        en: "I'm like the green chilli, llorona, spicy but tasty",
        similar: [
          'Yo soy como el chile verde, llorona, picoso pero sabroso',
          'Yo soy como el chile verde, llorona, picante pero delicioso',
        ],
      },
      {
        es: '¡Ay de mí, llorona, llorona de azul celeste!',
        en: 'Woe is me, llorona, llorona in sky blue!',
        similar: [
          '¡Pobre de mí, llorona, llorona de azul celeste!',
          '¡Ay de mí, llorona, llorona de azul marino!',
        ],
      },
      {
        es: 'Y aunque la vida me cueste, llorona, no dejaré de quererte',
        en: "And even if it costs me my life, llorona, I won't stop loving you",
        similar: [
          'Y aunque la vida me cueste, llorona, no dejaré de amarte',
          'Y aunque la vida me cueste, llorona, no pararé de quererte',
        ],
      },
    ],
    grammar: {
      title: 'Aunque + subjunctive',
      explain:
        "AUNQUE + subjunctive = 'even if' (hypothetical): aunque me cueste. AUNQUE + indicative = 'although' (a fact): aunque me cuesta.",
      examples: [
        {
          es: 'Aunque llueva, iré.',
          en: "Even if it rains, I'll go.",
        },
        {
          es: 'No dejaré de cantar.',
          en: "I won't stop singing.",
        },
      ],
      check: {
        q: "'Even if it's hard for me, I'll do it' →",
        options: [
          'Aunque me cueste, lo haré',
          'Aunque me costar, lo haré',
          'Aunque me costé, lo haré',
        ],
        answer: 0,
        explain: "Hypothetical 'even if' → subjunctive: cueste.",
      },
    },
    questions: [
      {
        q: 'What does the singer compare himself to?',
        options: ['A green chilli', 'A blue sky', 'A river'],
        answer: 0,
        explain: "'Soy como el chile verde: picante pero sabroso'.",
      },
      {
        q: 'What will he never stop doing?',
        options: ['Loving her', 'Crying', 'Singing'],
        answer: 0,
        explain: "'No dejaré de quererte' = I won't stop loving you.",
      },
    ],
  },
  {
    id: 'la-golondrina',
    title: 'La golondrina',
    performer: 'Mariachi Vargas de Tecalitlán',
    origin: 'Narciso Serradell (Mexico, 1862)',
    country: 'mexico',
    genre: 'Canción mexicana de despedida',
    level: 'B2',
    youtubeId: 'gKzcFSkvWFc',
    emoji: '🐦',
    color: '#B7950B',
    intro:
      "Mexico's great farewell song, also known as 'Las golondrinas'. A swallow far from its nest stands for everyone who has had to leave home. Learn to wonder about things with the future tense.",
    culture:
      'Narciso Serradell was a young medical student when he wrote the music in 1862; he was later exiled to France after fighting the French invasion. The words are attributed to a poem by Niceto de Zamacois. In Mexico it is still sung at farewells and funerals.',
    lines: [
      {
        es: '¿Adónde irá, veloz y fatigada,',
        en: 'Where can it be going, swift and weary,',
        similar: ['¿Adónde irá, veloz y cansada,', '¿Adónde irá, ligera y fatigada,'],
      },
      {
        es: 'la golondrina que de aquí se va?',
        en: 'the swallow that is leaving here?',
        similar: ['la golondrina que de aquí se marcha?', 'la paloma que de aquí se va?'],
      },
      {
        es: '¡Oh, si en el viento se hallará extraviada',
        en: 'Oh, I wonder if it will find itself lost in the wind',
        similar: [
          '¡Oh, si en el aire se hallará extraviada',
          '¡Oh, si en el viento se hallará perdida',
        ],
      },
      {
        es: 'buscando abrigo y no lo encontrará!',
        en: 'looking for shelter and not finding it!',
        similar: ['buscando refugio y no lo encontrará!', 'buscando abrigo y no lo hallará!'],
      },
      {
        es: 'Ave querida, amada peregrina,',
        en: 'Dear bird, beloved pilgrim,',
        similar: ['Ave adorada, amada peregrina,', 'Ave querida, amada viajera,'],
      },
      {
        es: 'recordaré mi patria y lloraré',
        en: 'I will remember my homeland and I will cry',
        similar: ['recordaré mi tierra y lloraré', 'recordaré mi patria y sufriré'],
      },
    ],
    grammar: {
      title: 'Future for wondering: ¿Adónde irá?',
      explain:
        "The Spanish future doesn't only talk about the future. In questions it can mean 'I wonder…': ¿Adónde irá? = I wonder where it's going. In statements it expresses probability: Estará cansada = she must be tired.",
      examples: [
        {
          es: '¿Dónde estará mi hermano?',
          en: 'I wonder where my brother is.',
        },
        {
          es: 'Serán las cinco.',
          en: 'It must be about five o’clock.',
        },
      ],
      check: {
        q: "'I wonder who that girl is' is…",
        options: ['¿Quién será esa chica?', '¿Quién fue esa chica?', '¿Quién sea esa chica?'],
        answer: 0,
        explain: 'Wondering about the present → future: ¿quién será?',
      },
    },
    questions: [
      {
        q: 'What is the singer worried about?',
        options: [
          'That the swallow will get lost and find no shelter',
          'That the swallow will come back too soon',
          'That the swallow will eat the seeds',
        ],
        answer: 0,
        explain: "'Buscando abrigo y no lo encontrará' = looking for shelter and not finding it.",
      },
      {
        q: 'What will make the singer cry?',
        options: ['Remembering the homeland', 'The strong wind', 'A lost letter'],
        answer: 0,
        explain: "'Recordaré mi patria y lloraré'.",
      },
    ],
  },
  {
    id: 'anda-jaleo',
    title: 'Anda jaleo',
    performer: 'La Argentinita y Federico García Lorca',
    origin: 'Traditional (Spain), collected by Federico García Lorca',
    country: 'espana',
    genre: 'Canción popular andaluza',
    level: 'B2',
    youtubeId: 'xobUKDoCd1Y',
    emoji: '🕊️',
    color: '#16A085',
    intro:
      'A folk song that the poet Federico García Lorca collected and arranged. In this 1931 recording he plays the piano himself. A love story, a carriage and a killing, told in very few words.',
    culture:
      "Lorca and the dancer La Argentinita recorded ten old Spanish songs in 1931. During the Civil War (1936–39) this melody was sung with new words by Republican soldiers. 'Jaleo' means commotion, and also the clapping and shouting that cheer on flamenco artists.",
    lines: [
      {
        es: 'Yo me subí a un pino verde por ver si la divisaba',
        en: 'I climbed a green pine tree to see if I could spot her',
        similar: [
          'Yo me trepé a un pino verde por ver si la divisaba',
          'Yo me subí a un pino verde por ver si la encontraba',
        ],
      },
      {
        es: 'y solo divisé el polvo del coche que la llevaba',
        en: 'and I only spotted the dust of the carriage that was taking her away',
        similar: [
          'y solo vi el polvo del coche que la llevaba',
          'y solo divisé el humo del coche que la llevaba',
        ],
      },
      {
        es: 'Anda jaleo, jaleo, ya se acabó el alboroto',
        en: 'Come on, jaleo, jaleo, the commotion is over now',
        similar: [
          'Anda jaleo, jaleo, ya se terminó el alboroto',
          'Anda jaleo, jaleo, ya se acabó el escándalo',
        ],
      },
      {
        es: 'y ahora empieza el tiroteo',
        en: 'and now the shooting begins',
        similar: ['y ahora comienza el tiroteo', 'y ahora empieza la pelea'],
      },
      {
        es: 'En la calle de los Muros mataron a una paloma',
        en: 'On Muros street they killed a dove',
        similar: [
          'En la calle de los Muros hirieron a una paloma',
          'En la plaza de los Muros mataron a una paloma',
        ],
      },
      {
        es: 'yo cortaré con mis manos las flores de su corona',
        en: 'I will cut the flowers for her wreath with my own hands',
        similar: [
          'yo cortaré con mis manos las rosas de su corona',
          'yo recogeré con mis manos las flores de su corona',
        ],
      },
    ],
    grammar: {
      title: 'Preterite vs. imperfect: divisé / llevaba',
      explain:
        "The preterite moves the story forward: me subí, divisé, mataron. The imperfect paints what was going on around it: la llevaba (it was taking her away). 'Por ver si…' means 'to see if…' and, in a past story, is followed by the imperfect: por ver si la divisaba.",
      examples: [
        {
          es: 'Vi el coche que la llevaba.',
          en: 'I saw the car that was taking her away.',
        },
        {
          es: 'Me asomé por ver si llovía.',
          en: 'I looked out to see if it was raining.',
        },
      ],
      check: {
        q: "'I called to see if she was at home' is…",
        options: [
          'Llamé por ver si estaba en casa',
          'Llamaba por ver si estuvo en casa',
          'Llamé por viendo si estaba en casa',
        ],
        answer: 0,
        explain: 'One finished action (llamé) + the situation at that moment (estaba).',
      },
    },
    questions: [
      {
        q: 'What did the singer see from the pine tree?',
        options: ['Only the dust of the carriage', 'His beloved waving', 'A white dove'],
        answer: 0,
        explain: "'Solo divisé el polvo del coche que la llevaba'.",
      },
      {
        q: "Who might the 'paloma' (dove) be?",
        options: ['The woman he loves', 'His horse', 'The coach driver'],
        answer: 0,
        explain:
          'In Spanish folk songs a dove often stands for a woman: he will cut flowers for her funeral wreath.',
      },
    ],
  },
];

export const findSong = (id) => SONGS.find((song) => song.id === id);

export const SONGS_BY_LEVEL = [...SONGS].sort((a, i) => levelIndex(a.level) - levelIndex(i.level));

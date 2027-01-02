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
        short: { es: 'que sepa abrir la puerta', en: 'who knows how to open the door' },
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
    level: 'A2',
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
    id: 'un-elefante',
    title: 'Un elefante se balanceaba',
    performer: 'Mundo Canticuentos',
    origin: 'Traditional (Latin America)',
    country: 'mexico',
    genre: 'Canción infantil',
    level: 'A1',
    youtubeId: 'r2TveS99S1w',
    emoji: '🐘',
    color: '#7D8CA3',
    intro:
      'A counting song that never has to end: each time the web holds, one more elephant joins in. Perfect for practising numbers.',
    culture:
      "Children all over the Spanish-speaking world sing it and keep adding elephants for as long as they can. In some versions the elephant 'se columpiaba' instead of 'se balanceaba': both mean it was swinging.",
    lines: [
      {
        es: 'Un elefante se balanceaba',
        en: 'One elephant was swinging',
        similar: ['Un elefante se columpiaba', 'Un elefante se bamboleaba'],
      },
      {
        es: 'sobre la tela de una araña',
        en: "on a spider's web",
        similar: ['sobre la red de una araña', 'sobre el hilo de una araña'],
      },
      {
        es: 'Como veía que resistía',
        en: 'As it saw that the web was holding',
        similar: ['Como creía que resistía', 'Como notaba que resistía'],
      },
      {
        es: 'fueron a llamar a otro elefante',
        en: 'they went to call another elephant',
        similar: ['fueron a buscar a otro elefante', 'fueron a invitar a otro elefante'],
      },
      {
        es: 'Dos elefantes se balanceaban',
        en: 'Two elephants were swinging',
        similar: ['Dos elefantes se columpiaban', 'Doce elefantes se balanceaban'],
      },
      {
        es: 'Tres elefantes se balanceaban',
        en: 'Three elephants were swinging',
        similar: ['Tres elefantes se columpiaban', 'Trece elefantes se balanceaban'],
      },
    ],
    grammar: {
      title: 'Plurals: un elefante, dos elefantes',
      explain:
        'Add -s to a noun that ends in a vowel (elefante → elefantes) and -es after a consonant (botón → botones). The verb changes too: se balanceaba (one), se balanceaban (two or more).',
      examples: [
        {
          es: 'Un gato, dos gatos.',
          en: 'One cat, two cats.',
        },
        {
          es: 'Una flor, tres flores.',
          en: 'One flower, three flowers.',
        },
      ],
      check: {
        q: "How do you say 'three elephants'?",
        options: ['tres elefantes', 'tres elefante', 'tres elefanteses'],
        answer: 0,
        explain: 'Elefante ends in a vowel, so just add -s: tres elefantes.',
      },
    },
    questions: [
      {
        q: 'Where is the elephant swinging?',
        options: ["On a spider's web", 'On a tree', 'On a rope'],
        answer: 0,
        explain: "'Sobre la tela de una araña' = on a spider's web.",
      },
      {
        q: 'Why do they call another elephant?',
        options: ['Because the web is holding', 'Because they are tired', 'Because the web breaks'],
        answer: 0,
        explain: "'Como veía que resistía': resistir = to hold, not to break.",
      },
    ],
  },
  {
    id: 'los-cinco-lobitos',
    title: 'Los cinco lobitos',
    performer: 'CantaJuego',
    origin: 'Traditional (Spain)',
    country: 'espana',
    genre: 'Nana',
    level: 'A1',
    youtubeId: 'vl2i4iEcoAc',
    emoji: '🐺',
    color: '#6C7A89',
    intro:
      "A lullaby you sing with your hand: the five little wolves are your five fingers. You'll learn numbers, family and colours.",
    culture:
      'It is one of the first songs many babies hear in Spain. While you sing, you turn your open hand from side to side, and the baby tries to copy you.',
    lines: [
      {
        es: 'Cinco lobitos tiene la loba',
        en: 'The mother wolf has five little wolves',
        similar: ['Cinco cachorros tiene la loba', 'Quince lobitos tiene la loba'],
      },
      {
        es: 'cinco lobitos detrás de la escoba',
        en: 'five little wolves behind the broom',
        similar: ['cinco lobitos debajo de la escoba', 'cinco lobitos delante de la escoba'],
      },
      {
        es: 'Cinco parió, cinco crió',
        en: 'She gave birth to five, she raised five',
        similar: ['Cinco parió, cinco cuidó', 'Cinco tenía, cinco crió'],
      },
      {
        es: 'y a todos los cinco tetita les dio',
        en: 'and she nursed all five of them',
        similar: ['y a todos los cinco lechita les dio', 'y a todos los cinco comida les dio'],
      },
      {
        es: 'Blancos y negros detrás de la escoba',
        en: 'White ones and black ones behind the broom',
        similar: ['Blancos y grises detrás de la escoba', 'Blancos y negros al lado de la escoba'],
      },
    ],
    grammar: {
      title: 'Tener + number: what you have',
      explain:
        "Use TENER to say what someone has: tengo (I have), tienes (you have), tiene (he/she has). In songs the order can change: 'Cinco lobitos tiene la loba' = La loba tiene cinco lobitos.",
      examples: [
        {
          es: 'Tengo dos hermanos.',
          en: 'I have two siblings.',
        },
        {
          es: '¿Tienes hijos?',
          en: 'Do you have children?',
        },
      ],
      check: {
        q: "How do you say 'The wolf has five cubs'?",
        options: [
          'La loba tiene cinco lobitos',
          'La loba es cinco lobitos',
          'La loba tienen cinco lobitos',
        ],
        answer: 0,
        explain: 'La loba = she, so the verb is TIENE.',
      },
    },
    questions: [
      {
        q: 'How many little wolves are there?',
        options: ['Five', 'Four', 'Ten'],
        answer: 0,
        explain: "'Cinco lobitos' = five little wolves.",
      },
      {
        q: 'Where are the little wolves?',
        options: ['Behind the broom', 'Under the bed', 'In the forest'],
        answer: 0,
        explain: "'Detrás de la escoba': detrás de = behind.",
      },
    ],
  },
  {
    id: 'una-muneca',
    title: 'Tengo una muñeca vestida de azul',
    performer: 'CantaJuego',
    origin: 'Traditional (Spain)',
    country: 'espana',
    genre: 'Canción infantil',
    level: 'A1',
    youtubeId: 'WBRIzt4UEzY',
    emoji: '🪆',
    color: '#4A90D9',
    intro:
      "A doll goes for a walk, catches a cold and needs the doctor. You'll learn clothes, colours and your first sums.",
    culture:
      "The song travelled from Spain to all of Latin America, and the doll's clothes change from place to place. The 'canesú' is the top part of a dress. The ending has helped many children practise sums.",
    lines: [
      {
        es: 'Tengo una muñeca vestida de azul',
        en: 'I have a doll dressed in blue',
        similar: ['Tengo una muñeca pintada de azul', 'Tengo una muñequita vestida de azul'],
      },
      {
        es: 'con su camisita y su canesú',
        en: 'with her little shirt and her bodice',
        similar: ['con su faldita y su canesú', 'con su blusita y su canesú'],
      },
      {
        es: 'La saqué a paseo, se me constipó',
        en: 'I took her for a walk, she caught a cold',
        similar: ['La llevé a paseo, se me constipó', 'La saqué a paseo, se me resfrió'],
      },
      {
        es: 'la tengo en la cama con mucho dolor',
        en: 'I have her in bed in a lot of pain',
        similar: ['la tengo en la cuna con mucho dolor', 'la tengo en la cama con mucha tos'],
      },
      {
        es: 'Esta mañanita me dijo el doctor',
        en: 'This morning the doctor told me',
        similar: ['Esta tardecita me dijo el doctor', 'Esta mañanita me contó el doctor'],
      },
      {
        es: 'que le dé jarabe con un tenedor',
        en: 'to give her syrup with a fork',
        similar: ['que le dé jarabe con un cucharón', 'que le dé la sopa con un tenedor'],
      },
      {
        es: 'Dos y dos son cuatro',
        en: 'Two and two are four',
        similar: ['Dos más dos son cuatro', 'Dos y dos, veinticuatro'],
      },
      {
        es: 'cuatro y dos son seis',
        en: 'four and two are six',
        similar: ['cuatro más dos son seis', 'cuatro y tres son siete'],
      },
      {
        es: 'seis y dos son ocho',
        en: 'six and two are eight',
        similar: ['seis más dos son ocho', 'seis y tres son nueve'],
      },
      {
        es: 'y ocho, dieciséis',
        en: 'and eight more, sixteen',
        similar: ['y nueve, diecisiete', 'y ocho son dieciséis'],
      },
    ],
    grammar: {
      title: 'Vestido de + colour',
      explain:
        "To say what colour someone is wearing, use VESTIDO DE + colour. 'Vestido' agrees with the person: una muñeca vestida de azul, un niño vestido de azul. The colour does not change.",
      examples: [
        {
          es: 'Ana va vestida de blanco.',
          en: 'Ana is dressed in white.',
        },
        {
          es: 'Los niños van vestidos de rojo.',
          en: 'The children are dressed in red.',
        },
      ],
      check: {
        q: "How do you say 'a boy dressed in green'?",
        options: [
          'un niño vestido de verde',
          'un niño vestida de verde',
          'un niño vestido a verde',
        ],
        answer: 0,
        explain: 'Un niño is masculine, so VESTIDO, and the colour goes with DE.',
      },
    },
    questions: [
      {
        q: "'Se me constipó' means the doll…",
        options: ['caught a cold', 'got constipated', 'fell asleep'],
        answer: 0,
        explain: "False friend! 'Constiparse' = to catch a cold.",
      },
      {
        q: 'What does the doctor say?',
        options: [
          'Give her syrup with a fork',
          'Give her soup with a spoon',
          'Take her for a walk',
        ],
        answer: 0,
        explain:
          "'Que le dé jarabe con un tenedor'. That's the joke: you can't pick up syrup with a fork!",
      },
    ],
  },
  {
    id: 'naranja-dulce',
    title: 'Naranja dulce',
    performer: 'HeyKids',
    origin: 'Traditional (Mexico)',
    country: 'mexico',
    genre: 'Canción de corro',
    level: 'A1',
    youtubeId: '9MVClUAP4hc',
    emoji: '🍊',
    color: '#F39C12',
    intro:
      "A Mexican circle game that ends with a hug and a goodbye. You'll learn fruit, 'give me…' and how to say you're leaving.",
    culture:
      'Children hold hands and walk in a circle around one child, who chooses a friend to hug. Then it is time to say goodbye, and another child goes into the middle.',
    lines: [
      {
        es: 'Naranja dulce, limón partido',
        en: 'Sweet orange, lemon cut in half',
        similar: ['Naranja agria, limón partido', 'Naranja dulce, melón partido'],
      },
      {
        es: 'dame un abrazo que yo te pido',
        en: 'give me a hug, I ask you',
        similar: ['dame un besito que yo te pido', 'dame la mano que yo te pido'],
      },
      {
        es: 'Si fueran falsos mis juramentos',
        en: 'If my promises were false',
        similar: ['Si fueran ciertos mis juramentos', 'Si fueran falsos mis sentimientos'],
      },
      {
        es: 'en otros tiempos se olvidarán',
        en: 'in other times they will be forgotten',
        similar: ['en poco tiempo se olvidarán', 'en otros tiempos se perderán'],
      },
      {
        es: 'Toca la marcha, mi pecho llora',
        en: 'The march is playing, my heart is crying',
        similar: ['Suena la marcha, mi pecho llora', 'Toca la marcha, mi madre llora'],
      },
      {
        es: 'adiós, señora, yo ya me voy',
        en: 'goodbye, madam, I am leaving now',
        similar: ['adiós, señora, yo no me voy', 'adiós, amiga, yo ya me voy'],
      },
    ],
    grammar: {
      title: 'Dame: asking for something',
      explain:
        "To ask a friend for something, use DAME (da + me = give me) + the thing: dame un abrazo. Add 'por favor' to be polite.",
      examples: [
        {
          es: 'Dame la mano.',
          en: 'Give me your hand.',
        },
        {
          es: 'Dame un minuto, por favor.',
          en: 'Give me a minute, please.',
        },
      ],
      check: {
        q: "How do you say 'Give me a hug' to a friend?",
        options: ['Dame un abrazo', 'Me da un abrazo', 'Darme un abrazo'],
        answer: 0,
        explain: 'Command + pronoun at the end: da + me = dame.',
      },
    },
    questions: [
      {
        q: 'What does the singer ask for?',
        options: ['A hug', 'An orange', 'A song'],
        answer: 0,
        explain: "'Dame un abrazo' = give me a hug.",
      },
      {
        q: "When do you say 'ya me voy'?",
        options: ['When you are leaving', 'When you arrive', 'When you are hungry'],
        answer: 0,
        explain: "'Ya me voy' = I'm leaving now. It comes from irse.",
      },
    ],
  },
  {
    id: 'aserrin-aserran',
    title: 'Aserrín, aserrán',
    performer: 'Toy Cantando',
    origin: 'Traditional (Spain / Latin America)',
    country: 'espana',
    genre: 'Canción de juego',
    level: 'A1',
    youtubeId: 'fe2xikVQDJg',
    emoji: '🪚',
    color: '#A0703C',
    intro:
      "A rhyme to rock back and forth like a saw. You'll learn food words and how to say 'they ask' and 'they give'.",
    culture:
      "An adult sits a child on their knees, holds their hands and rocks them back and forth, as if they were sawing wood. The Colombian poet José Asunción Silva used the rhyme in his poem 'Los maderos de San Juan'.",
    lines: [
      {
        es: 'Aserrín, aserrán',
        en: 'Sawdust, saw-saw',
        similar: ['Aserrín, aserrón', 'Aserrín, aserrar'],
      },
      {
        es: 'los maderos de San Juan',
        en: 'the logs of San Juan',
        similar: ['los maderos de San Blas', 'los obreros de San Juan'],
      },
      {
        es: 'piden pan, no les dan',
        en: "they ask for bread, they don't get any",
        similar: ['quieren pan, no les dan', 'piden pan y les dan'],
      },
      {
        es: 'piden queso, les dan hueso',
        en: 'they ask for cheese, they get a bone',
        similar: ['quieren queso, les dan hueso', 'piden queso, les dan beso'],
      },
      {
        es: 'piden vino, sí les dan',
        en: 'they ask for wine, they do get some',
        similar: ['quieren vino, sí les dan', 'piden vino, no les dan'],
      },
      {
        es: 'se marean y se van',
        en: 'they get dizzy and they leave',
        similar: ['se marean y se caen', 'se levantan y se van'],
      },
    ],
    grammar: {
      title: 'No + pronoun + verb',
      explain:
        "To make a sentence negative, put NO before the verb. If there is a pronoun (me, te, le, les…), it stays between NO and the verb: no les dan = they don't give them (any).",
      examples: [
        {
          es: 'No me gusta el queso.',
          en: "I don't like cheese.",
        },
        {
          es: 'No te veo.',
          en: "I can't see you.",
        },
      ],
      check: {
        q: "How do you say 'They don't give them bread'?",
        options: ['No les dan pan', 'Les no dan pan', 'Dan no les pan'],
        answer: 0,
        explain: 'The order is NO + pronoun + verb: no les dan.',
      },
    },
    questions: [
      {
        q: 'What do they get when they ask for cheese?',
        options: ['A bone', 'Bread', 'Nothing'],
        answer: 0,
        explain: "'Piden queso, les dan hueso'.",
      },
      {
        q: 'What happens after the wine?',
        options: ['They get dizzy and leave', 'They fall asleep', 'They ask for water'],
        answer: 0,
        explain: "'Se marean y se van': marearse = to get dizzy; irse = to leave.",
      },
    ],
  },
  {
    id: 'estrellita',
    title: 'Estrellita, ¿dónde estás?',
    performer: 'Super Simple Español',
    origin: 'French melody, 18th century',
    country: 'espana',
    genre: 'Nana',
    level: 'A1',
    youtubeId: 'qDUfm2_beKE',
    emoji: '⭐',
    color: '#34495E',
    intro:
      "You already know this melody! It's 'Twinkle, Twinkle, Little Star' in Spanish. You'll learn to ask where someone is.",
    culture:
      "The melody is French, from the 18th century: 'Ah! vous dirai-je, maman'. Mozart wrote variations on it. The English words come from a poem by Jane Taylor, published in 1806.",
    lines: [
      {
        es: 'Estrellita, ¿dónde estás?',
        en: 'Little star, where are you?',
        similar: ['Estrellita, ¿cómo estás?', 'Estrellita, ¿dónde vas?'],
      },
      {
        es: 'Me pregunto qué serás',
        en: 'I wonder what you are',
        similar: ['Me pregunto quién serás', 'Me pregunto dónde estás'],
      },
      {
        es: 'En el cielo y en el mar',
        en: 'In the sky and in the sea',
        similar: ['En el cielo y en la mar', 'En el suelo y en el mar'],
      },
      {
        es: 'un diamante de verdad',
        en: 'a real diamond',
        similar: ['un gigante de verdad', 'un brillante de verdad'],
      },
    ],
    grammar: {
      title: '¿Dónde está? Estar for location',
      explain:
        "To ask or say where someone or something is, use ESTAR: ¿dónde estás? (where are you?), estoy en casa (I'm at home). Question words like DÓNDE and QUÉ carry an accent.",
      examples: [
        {
          es: '¿Dónde está el baño?',
          en: 'Where is the bathroom?',
        },
        {
          es: 'Estamos en la playa.',
          en: 'We are at the beach.',
        },
      ],
      check: {
        q: "How do you ask a friend 'Where are you?'",
        options: ['¿Dónde estás?', '¿Dónde eres?', '¿Dónde tienes?'],
        answer: 0,
        explain: 'Location uses ESTAR: ¿dónde estás?',
      },
    },
    questions: [
      {
        q: 'What does the singer compare the star to?',
        options: ['A diamond', 'A lamp', 'A flower'],
        answer: 0,
        explain: "'Un diamante de verdad' = a real diamond.",
      },
      {
        q: "'Estrellita' means…",
        options: ['little star', 'big star', 'starfish'],
        answer: 0,
        explain: 'Estrella + the diminutive -ita = little star.',
      },
    ],
  },
  {
    id: 'debajo-de-un-boton',
    title: 'Debajo de un botón',
    performer: 'Toy Cantando',
    origin: 'Traditional (Spain)',
    country: 'espana',
    genre: 'Canción infantil',
    level: 'A1',
    youtubeId: 'cCdcaUwy65w',
    emoji: '🐭',
    color: '#9B59B6',
    intro:
      'Martín finds a tiny mouse under a button. Short, funny and full of echoes: great for your pronunciation.',
    culture:
      'The echo repeats the last sound of each word: botón, ton, ton; Martín, tin, tin. It helps you hear that the stress falls at the end, which is why these words carry an accent.',
    lines: [
      {
        es: 'Debajo de un botón, ton, ton',
        en: 'Under a button, ton, ton',
        similar: ['Detrás de un botón, ton, ton', 'Debajo de un cartón, ton, ton'],
      },
      {
        es: 'que encontró Martín, tin, tin',
        en: 'that Martín found, tin, tin',
        similar: ['que compró Martín, tin, tin', 'que perdió Martín, tin, tin'],
      },
      {
        es: 'había un ratón, ton, ton',
        en: 'there was a mouse, ton, ton',
        similar: ['vivía un ratón, ton, ton', 'había un tapón, ton, ton'],
      },
      {
        es: '¡ay, qué chiquitín, tin, tin!',
        en: 'oh, how tiny, tin, tin!',
        similar: ['¡ay, qué pequeñín, tin, tin!', '¡ay, qué bailarín, tin, tin!'],
      },
      {
        es: 'era aquel ratón, ton, ton',
        en: 'that mouse was, ton, ton',
        similar: ['era aquel botón, ton, ton', 'era ese ratón, ton, ton'],
      },
    ],
    grammar: {
      title: 'Debajo de: where things are',
      explain:
        'To say where something is, use ESTAR + a place expression with DE: debajo de (under), encima de (on top of), detrás de (behind), delante de (in front of).',
      examples: [
        {
          es: 'El gato está debajo de la mesa.',
          en: 'The cat is under the table.',
        },
        {
          es: 'El libro está encima de la silla.',
          en: 'The book is on top of the chair.',
        },
      ],
      check: {
        q: "How do you say 'The mouse is under the bed'?",
        options: [
          'El ratón está debajo de la cama',
          'El ratón está debajo la cama',
          'El ratón es debajo de la cama',
        ],
        answer: 0,
        explain: 'Location: ESTAR + debajo DE.',
      },
    },
    questions: [
      {
        q: 'What was under the button?',
        options: ['A mouse', 'A coin', 'A cat'],
        answer: 0,
        explain: "'Había un ratón' = there was a mouse.",
      },
      {
        q: 'What was the mouse like?',
        options: ['Tiny', 'Grey', 'Fast'],
        answer: 0,
        explain: "'¡Qué chiquitín!' = how tiny! Chico → chiquitín.",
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
        short: { es: 'Estas son las mañanitas', en: 'These are the morning songs' },
        similar: [
          'Estas son las canciones que cantaba el rey David',
          'Estas son las mañanitas que entonaba el rey David',
        ],
      },
      {
        es: 'hoy por ser día de tu santo te las cantamos a ti',
        en: "today, because it's your saint's day, we sing them to you",
        short: { es: 'hoy por ser día de tu santo', en: "today, because it's your saint's day" },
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
        short: { es: 'ya los pajarillos cantan', en: 'the little birds are already singing' },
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
    performer: 'Magdalena Fleitas',
    origin: 'Traditional (Spain / Mexico)',
    country: 'mexico',
    genre: 'Canción folclórica',
    level: 'A2',
    youtubeId: 'cWRDu-qwvgA',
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
        short: { es: 'se visten los campos en la primavera', en: 'the fields dress up in spring' },
        similar: [
          'De colores, de colores se llenan los campos en la primavera',
          'De colores, de colores se visten los prados en la primavera',
        ],
      },
      {
        es: 'De colores, de colores son los pajaritos que vienen de afuera',
        en: 'Colourful are the little birds that come from far away',
        short: {
          es: 'los pajaritos que vienen de afuera',
          en: 'the little birds that come from far away',
        },
        similar: [
          'De colores, de colores son los pajarillos que vienen de afuera',
          'De colores, de colores son los pajaritos que llegan de afuera',
        ],
      },
      {
        es: 'De colores, de colores es el arco iris que vemos lucir',
        en: 'Colourful is the rainbow that we see shining',
        short: { es: 'el arco iris que vemos lucir', en: 'the rainbow that we see shining' },
        similar: [
          'De colores, de colores es el arco iris que vemos brillar',
          'De colores, de colores es el arco iris que miramos lucir',
        ],
      },
      {
        es: 'Y por eso los grandes amores de muchos colores me gustan a mí',
        en: "And that's why I love great loves of many colours",
        short: { es: 'los grandes amores de muchos colores', en: 'great loves of many colours' },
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
    id: 'mambru',
    title: 'Mambrú se fue a la guerra',
    performer: 'VideoKidsTV',
    origin: 'Traditional (Spain), from an 18th-century French song',
    country: 'espana',
    genre: 'Canción infantil',
    level: 'A2',
    youtubeId: 'xrQe3Ls-ZTU',
    emoji: '🎖️',
    color: '#5B7DB1',
    intro:
      "A soldier goes to war and nobody knows when he will come back. You'll learn to talk about the past and the future in the same story.",
    culture:
      "Mambrú is the Spanish way of saying Marlborough, the English duke who fought the French in the early 1700s. The French made up a mocking song about him, and it became a children's song in Spain. Easter (la Pascua) and Trinity Sunday (la Trinidad), eight weeks later, were used to mark time.",
    lines: [
      {
        es: 'Mambrú se fue a la guerra,',
        en: 'Mambrú went off to war,',
        similar: ['Mambrú se fue a la batalla,', 'Mambrú se marchó a la guerra,'],
      },
      {
        es: 'no sé cuándo vendrá.',
        en: "I don't know when he will come.",
        similar: ['no sé cuándo volverá.', 'no sé cómo vendrá.'],
      },
      {
        es: 'Si vendrá por la Pascua,',
        en: 'Whether he will come at Easter,',
        similar: ['Si vendrá por la tarde,', 'Si volverá por la Pascua,'],
      },
      {
        es: '¡qué dolor, qué dolor, qué gracia!',
        en: 'what sorrow, what sorrow, how funny!',
        similar: ['¡qué dolor, qué dolor, qué pena!', '¡qué horror, qué horror, qué gracia!'],
      },
      {
        es: 'o por la Trinidad.',
        en: 'or at Trinity.',
        similar: ['o por la Navidad.', 'y por la Trinidad.'],
      },
      {
        es: 'La Trinidad se pasa,',
        en: 'Trinity goes by,',
        similar: ['La Trinidad se acaba,', 'La Navidad se pasa,'],
      },
      {
        es: '¡qué dolor, qué dolor, qué guasa!',
        en: 'what sorrow, what sorrow, what a joke!',
        similar: ['¡qué dolor, qué dolor, qué rabia!', '¡qué horror, qué horror, qué guasa!'],
      },
      {
        es: 'Mambrú no viene ya.',
        en: 'Mambrú is not coming any more.',
        similar: ['Mambrú no vuelve ya.', 'Mambrú no viene hoy.'],
      },
      {
        es: 'Por allí viene un paje,',
        en: 'Over there comes a page,',
        similar: ['Por aquí viene un paje,', 'Por allí viene un traje,'],
      },
      {
        es: '¡qué dolor, qué dolor, qué traje!',
        en: 'what sorrow, what sorrow, what an outfit!',
        similar: ['¡qué dolor, qué dolor, qué viaje!', '¡qué horror, qué horror, qué traje!'],
      },
      {
        es: '¿qué noticias traerá?',
        en: 'what news will he bring?',
        similar: ['¿qué novedades traerá?', '¿qué noticias tendrá?'],
      },
    ],
    grammar: {
      title: 'Irregular future: vendrá, tendrá',
      explain:
        'For the future, add -é, -ás, -á, -emos, -éis, -án to the whole verb: traer → traerá. Some verbs change first: venir → vendrá, tener → tendrá, hacer → hará.',
      examples: [
        {
          es: 'Mañana vendrá mi hermana.',
          en: 'My sister will come tomorrow.',
        },
        {
          es: '¿Cuándo tendrás vacaciones?',
          en: 'When will you have holidays?',
        },
      ],
      check: {
        q: "How do you say 'I don't know when he will come'?",
        options: ['No sé cuándo vendrá', 'No sé cuándo venirá', 'No sé cuándo vino'],
        answer: 0,
        explain: 'Venir is irregular in the future: vendrá.',
      },
    },
    questions: [
      {
        q: 'Where did Mambrú go?',
        options: ['To war', 'To school', 'To a party'],
        answer: 0,
        explain: "'Se fue a la guerra': se fue = he left, he went off.",
      },
      {
        q: 'What might the page bring?',
        options: ['News', 'Bread', 'A horse'],
        answer: 0,
        explain: "'¿Qué noticias traerá?' = what news will he bring?",
      },
    ],
  },
  {
    id: 'el-amor-amor',
    title: 'Este es el amor, amor',
    performer: 'Juan Piña',
    origin: 'Traditional (Colombia, Valledupar)',
    country: 'colombia',
    genre: 'Paseo vallenato',
    level: 'A2',
    youtubeId: 'j4YWYqKgFLA',
    emoji: '🪗',
    color: '#E67E22',
    intro:
      'A vallenato to sing at a party with friends. Short lines, lots of joy, and the pronoun ME again and again.',
    culture:
      "Vallenato comes from Colombia's Caribbean coast and is played with accordion, caja (a small drum) and guacharaca (a scraper). Nobody knows who wrote these verses. In Valledupar, where the biggest vallenato festival is held, everyone knows them. A 'parranda' is a party with friends, live music and stories.",
    lines: [
      {
        es: 'Este es el amor, amor,',
        en: 'This is love, love,',
        similar: ['Este es el dolor, dolor,', 'Ese es el amor, amor,'],
      },
      {
        es: 'el amor que me divierte,',
        en: 'the love that amuses me,',
        similar: ['el amor que me entretiene,', 'el calor que me divierte,'],
      },
      {
        es: 'cuando estoy en la parranda',
        en: 'when I am at the party',
        similar: ['cuando estoy en la fiesta', 'cuando voy a la parranda'],
      },
      {
        es: 'no me acuerdo de la muerte.',
        en: "I don't remember death.",
        similar: ['no me olvido de la muerte.', 'no me acuerdo de la suerte.'],
      },
      {
        es: 'Virgen de la Concepción,',
        en: 'Virgin of the Conception,',
        similar: ['Virgen de la Asunción,', 'Virgen de la Candelaria,'],
      },
      {
        es: 'mándame un aguacerazo',
        en: 'send me a huge downpour',
        similar: ['mándame un aguacero', 'regálame un aguacerazo'],
      },
      {
        es: 'y que cada petacazo',
        en: 'and let every big splash',
        similar: ['y que cada goterazo', 'y que todo petacazo'],
      },
      {
        es: 'sea una botella de ron.',
        en: 'be a bottle of rum.',
        similar: ['sea una botella de vino.', 'sea una copa de ron.'],
      },
      {
        es: 'El amor bendito sea,',
        en: 'Blessed be love,',
        similar: ['El amor maldito sea,', 'El señor bendito sea,'],
      },
      {
        es: 'tú misma tienes la culpa',
        en: 'you yourself are to blame',
        similar: ['tú sola tienes la culpa', 'tú nunca tienes la culpa'],
      },
      {
        es: 'que en parranda yo me vea.',
        en: 'that I find myself partying.',
        similar: ['que en parranda yo me quede.', 'que en problemas yo me vea.'],
      },
    ],
    grammar: {
      title: 'Me divierte, me acuerdo: the pronoun ME',
      explain:
        'ME can be the person who receives the action: el amor me divierte (love amuses me). With reflexive verbs it goes with YO: yo me acuerdo (I remember). It always goes before the conjugated verb.',
      examples: [
        {
          es: 'Esta canción me divierte.',
          en: 'This song amuses me.',
        },
        {
          es: 'No me acuerdo de su nombre.',
          en: "I don't remember his name.",
        },
      ],
      check: {
        q: "How do you say 'I don't remember'?",
        options: ['No me acuerdo', 'Me no acuerdo', 'No acuerdo me'],
        answer: 0,
        explain: 'NO + pronoun + verb: no me acuerdo.',
      },
    },
    questions: [
      {
        q: 'What does the singer forget at the party?',
        options: ['Death', 'His name', 'The song'],
        answer: 0,
        explain: "'No me acuerdo de la muerte': acordarse de = to remember.",
      },
      {
        q: "What is a 'parranda'?",
        options: ['A party with music', 'A sad song', 'A storm'],
        answer: 0,
        explain: "'Estar de parranda' = to be out partying.",
      },
    ],
  },
  {
    id: 'senora-santa-ana',
    title: 'Señora Santa Ana',
    performer: 'Liliana de Faria',
    origin: 'Traditional (Spain / Latin America)',
    country: 'mexico',
    genre: 'Nana',
    level: 'A2',
    youtubeId: 'VG13zb2wMtA',
    emoji: '🍎',
    color: '#C0392B',
    intro:
      "A child is crying because of a lost apple, and a new one is not good enough. You'll learn to ask why and to give the reason.",
    culture:
      "In the Christian tradition, Saint Anne is the grandmother of Jesus, so people ask her for help with children. The song says 'para vos' instead of 'para ti': 'vos' is an old form that is still used every day in Argentina, Uruguay and Central America.",
    lines: [
      {
        es: 'Señora Santa Ana, ¿por qué llora el niño?',
        en: 'Lady Saint Anne, why is the child crying?',
        similar: [
          'Señora Santa Ana, ¿por qué grita el niño?',
          'Señora Santa Ana, ¿por quién llora el niño?',
        ],
      },
      {
        es: 'Por una manzana que se le ha perdido.',
        en: 'Because of an apple that he has lost.',
        similar: ['Por una manzana que se le ha caído.', 'Por una naranja que se le ha perdido.'],
      },
      {
        es: 'Yo le daré una, yo le daré dos,',
        en: 'I will give him one, I will give him two,',
        similar: ['Yo le traeré una, yo le traeré dos,', 'Yo le daré una, yo le daré doce,'],
      },
      {
        es: 'una para el niño y otra para vos.',
        en: 'one for the child and another for you.',
        similar: ['una para el niño y otra para Dios.', 'una para el chico y otra para vos.'],
      },
      {
        es: 'Yo no quiero una, ni tampoco dos,',
        en: "I don't want one, nor two either,",
        similar: ['Yo no tengo una, ni tampoco dos,', 'Yo no quiero una, ni siquiera dos,'],
      },
      {
        es: 'yo quiero la mía que se me perdió.',
        en: 'I want my own, the one I lost.',
        similar: ['yo busco la mía que se me perdió.', 'yo quiero la mía que se me cayó.'],
      },
      {
        es: 'Duérmete, mi niño, duérmete, mi amor,',
        en: 'Go to sleep, my child, go to sleep, my love,',
        similar: [
          'Despierta, mi niño, despierta, mi amor,',
          'Duérmete, mi niño, duérmete, mi sol,',
        ],
      },
      {
        es: 'duérmete, pedazo de mi corazón.',
        en: 'go to sleep, little piece of my heart.',
        similar: ['duérmete, pedazo de mi ilusión.', 'duérmete, tesoro de mi corazón.'],
      },
    ],
    grammar: {
      title: '¿Por qué? Porque… / Por…',
      explain:
        'Ask for a reason with ¿POR QUÉ? (two words, with an accent). Answer with PORQUE + verb (one word) or POR + noun: Llora porque está triste. Llora por una manzana.',
      examples: [
        {
          es: '¿Por qué estudias español?',
          en: 'Why do you study Spanish?',
        },
        {
          es: 'Porque me gusta la música.',
          en: 'Because I like music.',
        },
      ],
      check: {
        q: 'Complete: Llora ____ ha perdido su manzana.',
        options: ['porque', 'por qué', 'por'],
        answer: 0,
        explain: 'There is a verb after it (ha perdido), so PORQUE, one word.',
      },
    },
    questions: [
      {
        q: 'Why is the child crying?',
        options: ['He has lost an apple', 'He is hungry', 'He fell down'],
        answer: 0,
        explain: "'Por una manzana que se le ha perdido'.",
      },
      {
        q: 'Which apple does the child want?',
        options: ['His own, the lost one', 'A bigger one', 'Two new ones'],
        answer: 0,
        explain: "'Yo quiero la mía' = I want mine.",
      },
    ],
  },
  {
    id: 'tan-alta-como-la-luna',
    title: 'Quisiera ser tan alta como la luna',
    performer: 'VideoKidsTV',
    origin: 'Traditional (Spain)',
    country: 'espana',
    genre: 'Canción de corro',
    level: 'A2',
    youtubeId: 'M4cm9gWhX9c',
    emoji: '🌙',
    color: '#34568B',
    intro:
      "A girl dreams of being as tall as the moon, loses a ring and finds a treasure. You'll learn to make wishes and to compare.",
    culture:
      "Girls in Spain sang it while playing in a circle or skipping rope. The story jumps from one scene to another, as often happens in old songs that were passed on by singing. At the end of each line, everyone answers '¡ay, ay!'.",
    lines: [
      {
        es: 'Quisiera ser tan alta como la luna,',
        en: 'I would like to be as tall as the moon,',
        similar: ['Quisiera ser tan blanca como la luna,', 'Quisiera estar tan alta como la luna,'],
      },
      {
        es: 'para ver los soldados de Cataluña.',
        en: 'to see the soldiers of Catalonia.',
        similar: ['para ver los caballos de Cataluña.', 'para ver los soldados de la laguna.'],
      },
      {
        es: 'De Cataluña vengo de servir al rey',
        en: 'I come from Catalonia, from serving the king',
        similar: ['De Cataluña vengo de servir al juez', 'De Cataluña vuelvo de servir al rey'],
      },
      {
        es: 'y traigo la licencia de mi coronel.',
        en: 'and I bring leave from my colonel.',
        similar: ['y tengo la licencia de mi coronel.', 'y traigo la noticia de mi coronel.'],
      },
      {
        es: 'Al pasar por el puente de Santa Clara',
        en: 'As I crossed the bridge of Santa Clara',
        similar: [
          'Al pasar por la fuente de Santa Clara',
          'Al cruzar por el puente de Santa Clara',
        ],
      },
      {
        es: 'se me cayó el anillo dentro del agua.',
        en: 'my ring fell into the water.',
        similar: [
          'se me perdió el anillo dentro del agua.',
          'se me cayó el pañuelo dentro del agua.',
        ],
      },
      {
        es: 'Al sacar el anillo saqué un tesoro.',
        en: 'When I took out the ring, I took out a treasure.',
        similar: ['Al buscar el anillo saqué un tesoro.', 'Al sacar el anillo encontré un tesoro.'],
      },
    ],
    grammar: {
      title: 'Quisiera… / tan… como',
      explain:
        'QUISIERA + infinitive is a soft way to say what you wish: quisiera ser alta. To say two things are equal, use TAN + adjective + COMO: tan alta como la luna.',
      examples: [
        {
          es: 'Quisiera viajar a Perú.',
          en: 'I would like to travel to Peru.',
        },
        {
          es: 'Mi hermano es tan alto como yo.',
          en: 'My brother is as tall as me.',
        },
      ],
      check: {
        q: "How do you say 'Ana is as tall as Luis'?",
        options: [
          'Ana es tan alta como Luis',
          'Ana es tan alta que Luis',
          'Ana es más alta como Luis',
        ],
        answer: 0,
        explain: 'Equality: TAN + adjective + COMO.',
      },
    },
    questions: [
      {
        q: 'Why does she want to be so tall?',
        options: ['To see the soldiers', 'To touch the sun', 'To cross the bridge'],
        answer: 0,
        explain: "'Para ver los soldados': para + infinitive = in order to.",
      },
      {
        q: 'What fell into the water?',
        options: ['A ring', 'A hat', 'A letter'],
        answer: 0,
        explain: "'Se me cayó el anillo' = my ring fell (I dropped it).",
      },
    ],
  },
  {
    id: 'arrorro',
    title: 'Arrorró, mi niño',
    performer: 'Pica-Pica',
    origin: 'Traditional (Canary Islands / Latin America)',
    country: 'espana',
    genre: 'Nana',
    level: 'A2',
    youtubeId: '1y19jOStM0g',
    emoji: '😴',
    color: '#8E7CC3',
    intro:
      'One of the best-known lullabies in Spanish. Slow and sweet: perfect for practising clear vowels.',
    culture:
      "In the Canary Islands, 'arrorró' is the word for a lullaby, and the islands' official anthem is based on an arrorró melody. The song later travelled all over Latin America, where each country has its own verses.",
    lines: [
      {
        es: 'Arrorró, mi niño, arrorró, mi sol,',
        en: 'Hush-a-bye, my child, hush-a-bye, my sun,',
        similar: ['Arrorró, mi niña, arrorró, mi sol,', 'Arrorró, mi niño, arrorró, mi amor,'],
      },
      {
        es: 'arrorró, pedazo de mi corazón.',
        en: 'hush-a-bye, little piece of my heart.',
        similar: ['arrorró, pedazo de mi ilusión.', 'arrorró, tesoro de mi corazón.'],
      },
      {
        es: 'Este niño lindo se quiere dormir',
        en: 'This lovely child wants to go to sleep',
        similar: ['Este niño lindo no quiere dormir', 'Este niño lindo se quiere vestir'],
      },
      {
        es: 'y el pícaro sueño no quiere venir.',
        en: "and naughty sleep doesn't want to come.",
        similar: ['y el pícaro sueño no quiere salir.', 'y el bendito sueño no quiere venir.'],
      },
      {
        es: 'Cierra los ojitos y los vuelve a abrir.',
        en: 'He closes his little eyes and opens them again.',
        similar: [
          'Cierra los ojitos y los quiere abrir.',
          'Cierra la boquita y la vuelve a abrir.',
        ],
      },
    ],
    grammar: {
      title: 'Volver a + infinitive = again',
      explain:
        'To say that something happens again, use VOLVER A + infinitive: los vuelve a abrir (he opens them again). Volver changes o → ue: vuelvo, vuelves, vuelve, volvemos, vuelven.',
      examples: [
        {
          es: 'Vuelvo a escuchar la canción.',
          en: 'I listen to the song again.',
        },
        {
          es: '¿Vuelves a leer el libro?',
          en: 'Are you reading the book again?',
        },
      ],
      check: {
        q: "How do you say 'She sings again'?",
        options: ['Vuelve a cantar', 'Vuelve cantar', 'Volve a cantar'],
        answer: 0,
        explain: 'VOLVER A + infinitive, with o → ue: vuelve a cantar.',
      },
    },
    questions: [
      {
        q: "What doesn't want to come?",
        options: ['Sleep', 'The sun', 'The mother'],
        answer: 0,
        explain: "'El pícaro sueño no quiere venir': el sueño = sleep (also: dream).",
      },
      {
        q: 'What does the child do with his eyes?',
        options: ['He closes them and opens them again', 'He keeps them closed', 'He rubs them'],
        answer: 0,
        explain: "'Cierra los ojitos y los vuelve a abrir'.",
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
    instrument: 'jarana',
    color: '#D35400',
    intro:
      "Centuries before rock'n'roll, 'La bamba' was a son jarocho from Veracruz, danced on a wooden platform at weddings. Learn the impersonal 'se' and the future.",
    culture:
      'Dancers traditionally tie a ribbon into a bow with their feet while dancing. Instruments: jarana, requinto and arpa jarocha.',
    lines: [
      {
        es: 'Para bailar la bamba se necesita una poca de gracia',
        en: 'To dance la bamba you need a little bit of grace',
        short: { es: 'se necesita una poca de gracia', en: 'you need a little bit of grace' },
        similar: [
          'Para bailar la bamba se requiere una poca de gracia',
          'Para bailar la bamba hace falta una poca de gracia',
        ],
      },
      {
        es: "una poca de gracia pa' mí, pa' ti, y arriba y arriba",
        en: 'a little grace for me, for you, and up and up',
        short: { es: 'una poca de gracia', en: 'a little grace' },
        similar: [
          "una poca de gracia pa' mí, pa' ti, y más y más arriba",
          "una pizca de gracia pa' mí, pa' ti, y arriba y arriba",
        ],
      },
      {
        es: 'Ay, arriba y arriba, por ti seré, por ti seré',
        en: "Ay, up and up, for you I'll be, for you I'll be",
        short: { es: 'Ay, arriba y arriba, por ti seré', en: "Ay, up and up, for you I'll be" },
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
        short: { es: 'Todos me dicen el negro', en: "Everyone calls me 'el negro'" },
        similar: [
          'Todos me llaman el negro, llorona, negro pero cariñoso',
          'Todos me dicen el negro, llorona, negro pero amoroso',
        ],
      },
      {
        es: 'Yo soy como el chile verde, llorona, picante pero sabroso',
        en: "I'm like the green chilli, llorona, spicy but tasty",
        short: { es: 'Yo soy como el chile verde', en: "I'm like the green chilli" },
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
        short: { es: 'no dejaré de quererte', en: "I won't stop loving you" },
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
    id: 'la-adelita',
    title: 'La Adelita',
    performer: 'Jorge Negrete',
    origin: 'Traditional (Mexico, Revolution era)',
    country: 'mexico',
    genre: 'Corrido',
    level: 'B1',
    youtubeId: 'lb-zg7LyvyU',
    emoji: '🎺',
    color: '#A0522D',
    intro:
      "A soldier says goodbye to the woman he loves. With this famous corrido you'll learn to imagine what you would do.",
    culture:
      "Corridos are ballads that tell a story, and many were sung during the Mexican Revolution (1910-1920). 'Adelitas' is now the name for the soldaderas, the women who travelled with the armies, cooked, nursed the wounded and sometimes fought.",
    lines: [
      {
        es: 'Si Adelita se fuera con otro,',
        en: 'If Adelita left with another man,',
        similar: ['Si Adelita se casara con otro,', 'Si Adelita se fuera con todos,'],
      },
      {
        es: 'la seguiría por tierra y por mar,',
        en: 'I would follow her by land and by sea,',
        similar: ['la buscaría por tierra y por mar,', 'la seguiría por cielo y por mar,'],
      },
      {
        es: 'si por mar, en un buque de guerra,',
        en: 'if by sea, in a warship,',
        short: {
          es: 'en un buque de guerra',
          en: 'in a warship',
        },
        similar: ['si por mar, en un barco de guerra,', 'si por mar, en un buque de vela,'],
      },
      {
        es: 'si por tierra, en un tren militar.',
        en: 'if by land, in a military train.',
        similar: ['si por tierra, en un tren regular.', 'si por tierra, en un coche militar.'],
      },
      {
        es: 'Ya no llores, querida Adelita,',
        en: "Don't cry any more, dear Adelita,",
        similar: ['Ya no sufras, querida Adelita,', 'Ya no llores, bonita Adelita,'],
      },
      {
        es: 'ya no llores, querida mujer,',
        en: "don't cry any more, dear woman,",
        similar: ['ya no llames, querida mujer,', 'ya no llores, querida, al volver,'],
      },
      {
        es: 'no te muestres ingrata conmigo,',
        en: "don't be ungrateful to me,",
        similar: ['no te pongas ingrata conmigo,', 'no te muestres enfadada conmigo,'],
      },
      {
        es: 'ya no me hagas tanto padecer.',
        en: "don't make me suffer so much any more.",
        similar: ['ya no me hagas tanto esperar.', 'ya no me dejes tanto padecer.'],
      },
      {
        es: 'Soy soldado y mi patria me llama',
        en: 'I am a soldier and my homeland calls me',
        similar: ['Soy soldado y mi madre me llama', 'Soy soldado y mi patria me espera'],
      },
      {
        es: 'a los campos que vaya a pelear.',
        en: 'to go and fight in the fields.',
        similar: ['a los campos que vaya a trabajar.', 'a los montes que vaya a pelear.'],
      },
    ],
    grammar: {
      title: 'Si se fuera…, la seguiría',
      explain:
        'To imagine something unlikely: SI + imperfect subjunctive, then the conditional. Si se fuera (if she left), la seguiría (I would follow her). The conditional is the whole verb + -ía, -ías, -ía, -íamos, -íais, -ían.',
      examples: [
        {
          es: 'Si tuviera dinero, viajaría a México.',
          en: 'If I had money, I would travel to Mexico.',
        },
        {
          es: 'Si fueras mi vecino, cantaríamos juntos.',
          en: 'If you were my neighbour, we would sing together.',
        },
      ],
      check: {
        q: 'Complete: Si tuviera tiempo, ____ la guitarra.',
        options: ['tocaría', 'tocaré', 'tocara'],
        answer: 0,
        explain: 'SI + imperfect subjunctive (tuviera) + conditional (tocaría).',
      },
    },
    questions: [
      {
        q: 'What would he do if Adelita left with another man?',
        options: ['Follow her everywhere', 'Forget her', 'Write her a letter'],
        answer: 0,
        explain: "'La seguiría por tierra y por mar' = I would follow her by land and by sea.",
      },
      {
        q: 'Why does he have to go?',
        options: ['His homeland calls him', 'He has no money', 'He is ill'],
        answer: 0,
        explain: "'Mi patria me llama': la patria = homeland.",
      },
    ],
  },
  {
    id: 'la-paloma',
    title: 'La paloma',
    performer: 'Plácido Domingo',
    origin: 'Sebastián Iradier (Spain / Cuba, c. 1860)',
    country: 'cuba',
    genre: 'Habanera',
    level: 'B1',
    youtubeId: '5X1Q9rfoy-w',
    emoji: '🕊️',
    color: '#3A86A8',
    intro:
      "If a dove comes to your window, treat it with love: it's me. A classic for learning how to give commands with pronouns.",
    culture:
      "Sebastián Iradier, a Basque composer, wrote it after a visit to Cuba. The habanera is a slow dance rhythm born in Havana, and this is one of the most recorded songs in the world. 'Guachinanga' was a Cuban word for a woman from Mexico, and 'chinita' is a term of affection.",
    lines: [
      {
        es: 'Cuando salí de La Habana, ¡válgame Dios!,',
        en: 'When I left Havana, good heavens!,',
        similar: [
          'Cuando volví de La Habana, ¡válgame Dios!,',
          'Cuando salí de la cabaña, ¡válgame Dios!,',
        ],
      },
      {
        es: 'nadie me ha visto salir si no fui yo,',
        en: 'nobody saw me leave except myself,',
        short: {
          es: 'nadie me ha visto salir',
          en: 'nobody has seen me leave',
        },
        similar: ['nadie me ha visto llegar si no fui yo,', 'nadie me ha oído salir si no fui yo,'],
      },
      {
        es: 'y una linda guachinanga, allá voy yo,',
        en: 'and a pretty Mexican girl, there I go,',
        similar: [
          'y una joven guachinanga, allá voy yo,',
          'y una linda guachinanga, aquí estoy yo,',
        ],
      },
      {
        es: 'que se vino tras de mí, que sí, señor.',
        en: 'who came after me, yes, sir.',
        short: {
          es: 'que se vino tras de mí',
          en: 'who came after me',
        },
        similar: [
          'que se fue detrás de mí, que sí, señor.',
          'que se vino junto a mí, que sí, señor.',
        ],
      },
      {
        es: 'Si a tu ventana llega una paloma,',
        en: 'If a dove comes to your window,',
        similar: ['Si a tu ventana vuela una paloma,', 'Si a tu terraza llega una paloma,'],
      },
      {
        es: 'trátala con cariño, que es mi persona.',
        en: 'treat it with affection, for it is me.',
        similar: [
          'trátala con cuidado, que es mi persona.',
          'mírala con cariño, que es mi persona.',
        ],
      },
      {
        es: 'Cuéntale tus amores, bien de mi vida,',
        en: 'Tell it about your loves, treasure of my life,',
        similar: ['Cuéntale tus dolores, bien de mi vida,', 'Cántale tus amores, bien de mi vida,'],
      },
      {
        es: 'corónala de flores, que es cosa mía.',
        en: 'crown it with flowers, for it is mine.',
        similar: ['adórnala de flores, que es cosa mía.', 'corónala de flores, que es cosa fina.'],
      },
      {
        es: '¡Ay, chinita, que sí!',
        en: 'Oh, my darling, yes!',
        similar: ['¡Ay, chinita, que no!', '¡Ay, bonita, que sí!'],
      },
      {
        es: '¡Ay, que dame tu amor!',
        en: 'Oh, give me your love!',
        similar: ['¡Ay, que dame tu voz!', '¡Ay, que toma mi amor!'],
      },
      {
        es: '¡Ay, que vente conmigo, chinita,',
        en: 'Oh, come with me, my darling,',
        similar: ['¡Ay, que baila conmigo, chinita,', '¡Ay, que vente conmigo, bonita,'],
      },
      {
        es: 'a donde vivo yo!',
        en: 'to where I live!',
        similar: ['a donde canto yo!', 'a donde nací yo!'],
      },
    ],
    grammar: {
      title: 'Trátala, cuéntale: commands + pronouns',
      explain:
        'In affirmative commands the pronoun goes at the end, in one word: trata + la = trátala, cuenta + le = cuéntale. Write the accent to keep the stress. In negative commands it goes before: no la trates mal.',
      examples: [
        {
          es: 'Escríbeme mañana.',
          en: 'Write to me tomorrow.',
        },
        {
          es: 'Esta canción es preciosa: escúchala.',
          en: 'This song is beautiful: listen to it.',
        },
      ],
      check: {
        q: "How do you say 'Tell him the truth'?",
        options: ['Cuéntale la verdad', 'Le cuenta la verdad tú', 'Cuenta le la verdad'],
        answer: 0,
        explain: 'Affirmative command + pronoun in one word: cuéntale.',
      },
    },
    questions: [
      {
        q: 'Who is the dove, really?',
        options: ['The singer', 'A neighbour', 'The mother'],
        answer: 0,
        explain: "'Es mi persona' = it is me.",
      },
      {
        q: 'What should you put on the dove?',
        options: ['Flowers', 'A letter', 'A ring'],
        answer: 0,
        explain: "'Corónala de flores' = crown it with flowers.",
      },
    ],
  },
  {
    id: 'el-vito',
    title: 'El vito',
    performer: 'Victoria de los Ángeles',
    origin: 'Traditional (Spain, Andalusia)',
    country: 'espana',
    genre: 'Canción popular andaluza',
    level: 'B1',
    youtubeId: '-IHom_8Dh5U',
    emoji: '👏',
    color: '#D35400',
    intro:
      "A quick, cheeky dance from Andalusia. You'll learn to tell someone to stop, politely, and to say how you react.",
    culture:
      "El vito is an old Andalusian song and dance. 'Real' and 'cuarto' were coins: a real was worth several cuartos, so the joke is about prices and reflects ideas of its time. 'Usté' and 'colorá' show how usted and colorada sound in Andalusia.",
    lines: [
      {
        es: 'Una vieja vale un real',
        en: 'An old woman is worth one real',
        similar: ['Una vieja vale un duro', 'Una reja vale un real'],
      },
      {
        es: 'y una muchacha, dos cuartos,',
        en: 'and a girl, two cuartos,',
        similar: ['y una muchacha, tres cuartos,', 'y una mocita, dos cuartos,'],
      },
      {
        es: 'y yo, como soy tan pobre,',
        en: 'and I, since I am so poor,',
        similar: ['y yo, como soy tan noble,', 'y yo, como estoy tan pobre,'],
      },
      {
        es: 'me voy a lo más barato.',
        en: 'go for the cheapest.',
        similar: ['me voy a lo menos caro.', 'me quedo con lo barato.'],
      },
      {
        es: 'Con el vito, vito, vito,',
        en: 'With the vito, vito, vito,',
        similar: ['Con el grito, grito, grito,', 'Con el pito, pito, pito,'],
      },
      {
        es: 'con el vito, vito, va.',
        en: 'with the vito, vito, off we go.',
        similar: ['con el vito, vito, ya.', 'con el vito, vito, más.'],
      },
      {
        es: 'No me haga usté cosquillas,',
        en: "Don't tickle me,",
        similar: ['No me haga usté preguntas,', 'No me dé usté cosquillas,'],
      },
      {
        es: 'que me pongo colorá.',
        en: 'because I blush.',
        similar: ['que me pongo enfadá.', 'que me quedo colorá.'],
      },
    ],
    grammar: {
      title: 'Ponerse + adjective',
      explain:
        'For a sudden change in how you look or feel, use PONERSE + adjective: me pongo colorada (I blush), se pone nervioso (he gets nervous). The adjective agrees with the person.',
      examples: [
        {
          es: 'Me pongo nerviosa en los exámenes.',
          en: 'I get nervous in exams.',
        },
        {
          es: 'Mi padre se puso muy contento.',
          en: 'My father became very happy.',
        },
      ],
      check: {
        q: "How do you say 'Luis gets sad'?",
        options: ['Luis se pone triste', 'Luis pone triste', 'Luis se pone tristeza'],
        answer: 0,
        explain: 'PONERSE + adjective: se pone triste.',
      },
    },
    questions: [
      {
        q: 'What happens when someone tickles her?',
        options: ['She blushes', 'She falls asleep', 'She gets angry'],
        answer: 0,
        explain: "'Me pongo colorá' = me pongo colorada: I turn red.",
      },
      {
        q: "Who is 'no me haga usté' said to?",
        options: ['Someone she calls usted', 'A close friend', 'A child'],
        answer: 0,
        explain: "'Haga' is the command for usted. To a friend: no me hagas.",
      },
    ],
  },
  {
    id: 'los-cuatro-muleros',
    title: 'Los cuatro muleros',
    performer: 'Ana Belén',
    origin: 'Traditional (Spain, Andalusia), collected by F. García Lorca',
    country: 'espana',
    genre: 'Canción popular andaluza',
    level: 'B1',
    youtubeId: 'wE-IhkIFvuM',
    emoji: '🫏',
    color: '#7A8B3C',
    intro:
      "Four mule drivers go by, but she only has eyes for one. You'll learn to point out a person in a group.",
    culture:
      "Mule drivers carried goods from town to town before there were trains and lorries. The poet Federico García Lorca collected this song and recorded it in 1931: he played the piano and La Argentinita sang. 'Marío' is marido (husband) with an Andalusian accent.",
    lines: [
      {
        es: 'De los cuatro muleros',
        en: 'Of the four mule drivers',
        similar: ['De los cuatro viajeros', 'De los cinco muleros'],
      },
      {
        es: 'que van al campo,',
        en: 'who go to the fields,',
        similar: ['que van al pueblo,', 'que ven el campo,'],
      },
      {
        es: 'el de la mula torda,',
        en: 'the one with the grey mule,',
        similar: ['el de la mula parda,', 'el de la burra torda,'],
      },
      {
        es: 'moreno y alto.',
        en: 'dark and tall.',
        similar: ['moreno y guapo.', 'sereno y alto.'],
      },
      {
        es: 'De los cuatro muleros que van al agua,',
        en: 'Of the four mule drivers who go to the water,',
        similar: [
          'De los cuatro muleros que van al alba,',
          'De los cuatro muleros que ven el agua,',
        ],
      },
      {
        es: 'me roba el alma.',
        en: 'steals my soul.',
        similar: ['me llena el alma.', 'me roba la calma.'],
      },
      {
        es: 'De los cuatro muleros que van al río,',
        en: 'Of the four mule drivers who go to the river,',
        similar: [
          'De los cuatro muleros que ven el río,',
          'De los cuatro muleros que van al trigo,',
        ],
      },
      {
        es: 'es mi marío.',
        en: 'is my husband.',
        similar: ['es mi amorío.', 'no es mi marío.'],
      },
      {
        es: '¿A qué buscas la lumbre la calle arriba,',
        en: 'Why do you look for fire up the street,',
        similar: [
          '¿A qué buscas la lumbre la calle abajo,',
          '¿A qué llevas la lumbre la calle arriba,',
        ],
      },
      {
        es: 'si de tu cara sale la brasa viva?',
        en: 'if live embers come from your face?',
        similar: ['si de tu boca sale la brasa viva?', 'si de tu cara sale la llama viva?'],
      },
    ],
    grammar: {
      title: 'El de la mula torda: pointing someone out',
      explain:
        "You don't need to repeat the noun: EL / LA / LOS / LAS + DE + noun (el de la mula = the one with the mule), or + QUE + verb (los que van al campo = the ones who go to the fields).",
      examples: [
        {
          es: 'Mi hermana es la del vestido rojo.',
          en: 'My sister is the one in the red dress.',
        },
        {
          es: 'Los que cantan son mis amigos.',
          en: 'The ones who are singing are my friends.',
        },
      ],
      check: {
        q: "How do you say 'the one (male) with the hat'?",
        options: ['el del sombrero', 'el sombrero', 'él con de sombrero'],
        answer: 0,
        explain: 'EL + DE + EL sombrero → el del sombrero.',
      },
    },
    questions: [
      {
        q: 'Which mule driver does she love?',
        options: ['The one with the grey mule', 'The shortest one', 'The one with the horse'],
        answer: 0,
        explain: "'El de la mula torda': torda = grey.",
      },
      {
        q: "What is 'marío'?",
        options: ['Husband, as said in Andalusia', 'A boy called Mario', 'A river'],
        answer: 0,
        explain: 'Marido → marío: the D between vowels often disappears.',
      },
    ],
  },
  {
    id: 'la-guanena',
    title: 'La guaneña',
    performer: 'Grupo nariñense (canal Música Nariñense y del sur)',
    origin: 'Traditional (Colombia, Nariño)',
    country: 'colombia',
    genre: 'Bambuco',
    level: 'B1',
    youtubeId: 'wx1v8sJrf_M',
    emoji: '🌋',
    color: '#B03A2E',
    intro:
      'He gave her his money, and she never came back. Dance to the anthem of Pasto and learn to say how you do something while you do something else.',
    culture:
      "La guaneña is the unofficial anthem of Nariño, in the south of Colombia, and you hear it everywhere at the Carnival of Blacks and Whites in Pasto every January. Legend says the guaneñas were the women who went to war with the soldiers. 'Riales' is how people said reales, old coins, and Pandiaco is a neighbourhood in Pasto. In the video, other songs from Nariño follow this one.",
    lines: [
      {
        es: 'Guay que sí, guay que no,',
        en: 'Oh yes, oh no,',
        similar: ['Guay que sí, guay que sí,', 'Guay que no, guay que no,'],
      },
      {
        es: 'la guaneña me engañó.',
        en: 'the guaneña deceived me.',
        similar: ['la guaneña me abrazó.', 'la guaneña me cantó.'],
      },
      {
        es: 'Con un peso y cuatro riales',
        en: 'With one peso and four reales',
        similar: ['Con un beso y cuatro riales', 'Con un peso y cinco riales'],
      },
      {
        es: 'se me fue y nunca volvió.',
        en: 'she left me and never came back.',
        similar: ['se me fue y luego volvió.', 'se me fue y nunca llamó.'],
      },
      {
        es: 'A Pandiaco me voy',
        en: "I'm off to Pandiaco",
        similar: ['A Pandiaco volvió', 'De Pandiaco me voy'],
      },
      {
        es: 'con los aires de mi canción,',
        en: 'with the tunes of my song,',
        similar: ['con los versos de mi canción,', 'con los aires de mi región,'],
      },
      {
        es: 'llevándome la guaneña',
        en: 'taking the guaneña with me',
        similar: ['buscándome la guaneña', 'llamándome la guaneña'],
      },
      {
        es: 'aquí dentro del corazón.',
        en: 'here inside my heart.',
        similar: ['aquí cerca del corazón.', 'aquí dentro de mi canción.'],
      },
    ],
    grammar: {
      title: 'Llevándome: -ando / -iendo + pronoun',
      explain:
        'The gerund can say HOW you do something: me voy llevándome la guaneña (I leave taking her with me). Verbs in -ar take -ando; verbs in -er / -ir take -iendo. The pronoun is joined to the end, and you need an accent: llevándome.',
      examples: [
        {
          es: 'Salió de casa cantando.',
          en: 'He left the house singing.',
        },
        {
          es: 'Aprendo español escuchándolo.',
          en: 'I learn Spanish by listening to it.',
        },
      ],
      check: {
        q: 'Complete: Se despidió ____ un beso.',
        options: ['dándome', 'me dando', 'darme'],
        answer: 0,
        explain: 'Gerund of dar + me, in one word and with an accent: dándome.',
      },
    },
    questions: [
      {
        q: 'What did the guaneña do?',
        options: ['She tricked him and left', 'She married him', 'She asked him to dance'],
        answer: 0,
        explain:
          "'Me engañó… se me fue y nunca volvió' = she deceived me, left and never came back.",
      },
      {
        q: 'Where does he carry her now?',
        options: ['In his heart', 'On his horse', 'In a letter'],
        answer: 0,
        explain: "'Aquí dentro del corazón' = here inside my heart.",
      },
    ],
  },
  {
    id: 'adios-pueblo-de-ayacucho',
    title: 'Adiós, pueblo de Ayacucho',
    performer: 'Nelly Munguía',
    origin: 'Traditional (Peru, Ayacucho)',
    country: 'peru',
    genre: 'Huayno',
    level: 'B1',
    youtubeId: 'HFPSomZEDoo',
    emoji: '🏔️',
    color: '#5B6C9E',
    intro:
      'Leaving the town you love is hard. This Andean goodbye will teach you to say that something makes somebody do something.',
    culture:
      "This huayno is almost an anthem in Ayacucho, in the Andes of Peru. Nobody knows who wrote it; it was first recorded in 1930. People often sing it half in Spanish and half in Quechua, and in the video you will also hear verses in Quechua that are not in this lesson. 'Perlaschallay' mixes both languages: perla (pearl) plus Quechua endings that mean 'my dear little…'.",
    lines: [
      {
        es: 'Adiós, pueblo de Ayacucho, perlaschallay,',
        en: 'Goodbye, town of Ayacucho, my little pearl,',
        similar: [
          'Adiós, tierra de Ayacucho, perlaschallay,',
          'Adiós, pueblo de Huamanga, perlaschallay,',
        ],
      },
      {
        es: 'donde he padecido tanto, perlaschallay.',
        en: 'where I have suffered so much, my little pearl.',
        similar: [
          'donde he trabajado tanto, perlaschallay.',
          'donde he padecido poco, perlaschallay.',
        ],
      },
      {
        es: 'Ciertas malas voluntades, perlaschallay,',
        en: "Certain people's ill will, my little pearl,",
        similar: [
          'Muchas malas voluntades, perlaschallay,',
          'Ciertas buenas voluntades, perlaschallay,',
        ],
      },
      {
        es: 'hacen que yo me retire, perlaschallay.',
        en: 'makes me go away, my little pearl.',
        similar: [
          'quieren que yo me retire, perlaschallay.',
          'hacen que yo me despida, perlaschallay.',
        ],
      },
      {
        es: 'Por más lejos que me vaya, perlaschallay,',
        en: 'However far away I go, my little pearl,',
        similar: [
          'Por más tarde que me vaya, perlaschallay,',
          'Por más lejos que te vayas, perlaschallay,',
        ],
      },
      {
        es: 'no creas que te olvide, perlaschallay.',
        en: "don't think that I'll forget you, my little pearl.",
        similar: [
          'no pienses que te olvide, perlaschallay.',
          'no creas que te deje, perlaschallay.',
        ],
      },
    ],
    grammar: {
      title: 'Hacer que + subjunctive',
      explain:
        'To say that something makes somebody do something, use HACER QUE + subjunctive: hacen que yo me retire (they make me go away). Retirar: que me retire, que te retires, que se retire…',
      examples: [
        {
          es: 'Esta canción hace que yo piense en mi pueblo.',
          en: 'This song makes me think of my town.',
        },
        {
          es: 'El profesor hace que los alumnos canten.',
          en: 'The teacher makes the students sing.',
        },
      ],
      check: {
        q: 'Complete: La lluvia hace que nosotros ____ en casa.',
        options: ['nos quedemos', 'nos quedamos', 'quedarnos'],
        answer: 0,
        explain: 'HACER QUE + subjunctive: que nos quedemos.',
      },
    },
    questions: [
      {
        q: 'Why is the singer leaving?',
        options: ['Because of ill will', 'To look for gold', 'To get married'],
        answer: 0,
        explain:
          "'Ciertas malas voluntades hacen que yo me retire': some people's ill will makes the singer go.",
      },
      {
        q: 'What does the singer promise?',
        options: ['Not to forget', 'To come back tomorrow', 'To write a letter'],
        answer: 0,
        explain: "'No creas que te olvide' = don't think that I'll forget you.",
      },
    ],
  },
  {
    id: 'tristezas',
    title: 'Tristezas',
    performer: 'Dúo Voces Latinas',
    origin: 'José «Pepe» Sánchez (Cuba, 1883)',
    country: 'cuba',
    genre: 'Bolero',
    level: 'B1',
    youtubeId: 'SlEMQuFfAcE',
    emoji: '💌',
    color: '#8E5572',
    intro:
      'The first bolero ever: slow, clear and full of feeling. Learn to say that something you need or look for does not exist.',
    culture:
      'Pepe Sánchez, a tailor from Santiago de Cuba who never studied music, wrote it around 1883, and it is considered the first bolero. From Cuba the bolero travelled to Mexico and the rest of Latin America. In 2023 UNESCO added the bolero to its list of cultural heritage. The video shows the Dúo Voces Latinas, from the trova tradition of Santiago.',
    lines: [
      {
        es: 'Tristezas me dan tus quejas, mujer,',
        en: 'Your complaints make me sad, woman,',
        similar: ['Tristezas me dan tus cartas, mujer,', 'Tristezas me dan tus penas, mujer,'],
      },
      {
        es: 'profundo dolor que dudes de mí;',
        en: 'deep pain that you doubt me;',
        similar: ['profundo dolor que huyas de mí;', 'profundo temor que dudes de mí;'],
      },
      {
        es: 'no hay prueba de amor que deje entrever',
        en: 'there is no proof of love that gives a glimpse of',
        similar: [
          'no hay carta de amor que deje entrever',
          'no hay prueba de amor que pueda ofrecer',
        ],
      },
      {
        es: 'cuánto sufro y padezco por ti.',
        en: 'how much I suffer and ache for you.',
        similar: ['cuánto lloro y padezco por ti.', 'cuánto sufro y suspiro por ti.'],
      },
      {
        es: 'La suerte es adversa conmigo,',
        en: 'Luck is against me,',
        similar: ['La vida es adversa conmigo,', 'La suerte es amable conmigo,'],
      },
      {
        es: 'no deja ensanchar mi pasión;',
        en: 'it does not let my passion grow;',
        similar: ['no deja mostrar mi pasión;', 'no deja ensanchar mi ilusión;'],
      },
      {
        es: 'un beso me diste un día',
        en: 'you gave me a kiss one day',
        similar: ['un beso te di yo un día', 'un verso me diste un día'],
      },
      {
        es: 'y lo guardo en mi corazón.',
        en: 'and I keep it in my heart.',
        similar: ['y lo llevo en mi corazón.', 'y lo guardo en mi habitación.'],
      },
    ],
    grammar: {
      title: 'No hay… que + subjunctive',
      explain:
        'When you say that something does not exist, the verb after QUE goes in the subjunctive: no hay prueba que deje entrever… (there is no proof that gives a glimpse). If it does exist, use the indicative: hay una prueba que deja ver…',
      examples: [
        {
          es: 'No hay nadie que me entienda.',
          en: 'There is nobody who understands me.',
        },
        {
          es: 'No hay ningún bolero que sea más antiguo.',
          en: 'There is no bolero that is older.',
        },
      ],
      check: {
        q: 'Complete: No hay ninguna canción que me ____ más.',
        options: ['guste', 'gusta', 'gustar'],
        answer: 0,
        explain: 'It does not exist, so use the subjunctive: que me guste.',
      },
    },
    questions: [
      {
        q: 'What makes him sad?',
        options: ['Her complaints and doubts', 'The rain', 'Leaving Cuba'],
        answer: 0,
        explain: "'Tristezas me dan tus quejas… que dudes de mí'.",
      },
      {
        q: 'What does he keep in his heart?',
        options: ['A kiss', 'A secret', 'A song'],
        answer: 0,
        explain: "'Un beso me diste un día y lo guardo en mi corazón'.",
      },
    ],
  },
  {
    id: 'temporal',
    title: 'Temporal',
    performer: 'Neftalí Rivera y Grupo Borikuas',
    origin: 'Traditional (Puerto Rico)',
    country: 'puerto-rico',
    genre: 'Plena',
    level: 'B1',
    youtubeId: 'ur1sxP5niT8',
    emoji: '🌀',
    color: '#2E7D8C',
    intro:
      'A hurricane is coming! Sing the chorus of this famous plena and learn to talk about what will happen when…',
    culture:
      "The plena is called 'the sung newspaper' because it told the news of the neighbourhood. This one is usually linked to San Felipe, the huge hurricane of September 1928, and people sang it again after Hurricane María in 2017. Borinquen is the Taíno name of the island. A soloist sings and the chorus answers. This lesson uses the chorus; the video may have more verses.",
    lines: [
      {
        es: 'Temporal, temporal,',
        en: 'Storm, storm,',
        similar: ['Carnaval, carnaval,', 'Temporal, vendaval,'],
      },
      {
        es: 'allá viene el temporal.',
        en: 'here comes the storm.',
        similar: ['allá viene el vendaval.', 'ya se marcha el temporal.'],
      },
      {
        es: '¿Qué será de mi Borinquen cuando llegue el temporal?',
        en: 'What will become of my Borinquen when the storm arrives?',
        short: {
          es: 'cuando llegue el temporal',
          en: 'when the storm arrives',
        },
        similar: [
          '¿Qué será de mi Borinquen cuando pase el temporal?',
          '¿Qué será de mi familia cuando llegue el temporal?',
        ],
      },
      {
        es: '¿Qué será de Puerto Rico cuando llegue el temporal?',
        en: 'What will become of Puerto Rico when the storm arrives?',
        short: {
          es: 'Qué será de Puerto Rico',
          en: 'What will become of Puerto Rico',
        },
        similar: [
          '¿Qué será de Puerto Rico cuando vuelva el temporal?',
          '¿Qué se sabe en Puerto Rico cuando llega el temporal?',
        ],
      },
    ],
    grammar: {
      title: 'Cuando + subjunctive',
      explain:
        'To talk about the future, CUANDO takes the subjunctive, never the future: cuando llegue el temporal (when the storm arrives). The other verb can go in the future: ¿qué será de mi isla? For habits, use the indicative: cuando llega el verano, hace calor.',
      examples: [
        {
          es: 'Cuando termine la clase, te llamaré.',
          en: 'When the class ends, I will call you.',
        },
        {
          es: 'Cuando vayas a Puerto Rico, escucha plena.',
          en: 'When you go to Puerto Rico, listen to plena.',
        },
      ],
      check: {
        q: 'Complete: Cuando ____ a casa, cenaremos.',
        options: ['llegues', 'llegarás', 'llegas'],
        answer: 0,
        explain: 'CUANDO + future idea = subjunctive: cuando llegues.',
      },
    },
    questions: [
      {
        q: "What is a 'temporal' in this song?",
        options: ['A hurricane, a big storm', 'A short job', 'A clock'],
        answer: 0,
        explain: 'In Puerto Rico, un temporal is a hurricane or a big storm.',
      },
      {
        q: "What is 'Borinquen'?",
        options: ['Another name for Puerto Rico', 'The name of the hurricane', 'A dance'],
        answer: 0,
        explain: 'It comes from the Taíno name of the island.',
      },
    ],
  },
  {
    id: 'la-golondrina',
    title: 'La golondrina',
    performer: 'Guadalupe Pineda',
    origin: 'Narciso Serradell (Mexico, 1862)',
    country: 'mexico',
    genre: 'Canción mexicana de despedida',
    level: 'B2',
    youtubeId: 'IU_8XFBuNHU',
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
        es: '¿O si en el viento se hallará extraviada',
        en: 'Or will it find itself lost in the wind',
        similar: [
          '¿O si en el aire se hallará extraviada',
          '¿O si en el viento se hallará perdida',
        ],
      },
      {
        es: 'buscando abrigo y no lo encontrará?',
        en: 'looking for shelter and not finding it?',
        similar: ['buscando refugio y no lo encontrará?', 'buscando abrigo y no lo hallará?'],
      },
      {
        es: 'Junto a mi lecho le pondré su nido',
        en: 'Beside my bed I will put its nest',
        similar: ['Junto a mi puerta le pondré su nido', 'Junto a mi lecho le haré su nido'],
      },
      {
        es: 'adonde pueda la estación pasar.',
        en: 'where it can spend the season.',
        similar: ['adonde pueda el invierno pasar.', 'adonde quiera la estación pasar.'],
      },
      {
        es: 'También yo estoy en la región perdido,',
        en: 'I too am lost in this region,',
        similar: [
          'También yo estoy en la ciudad perdido,',
          'También yo vivo en la región perdido,',
        ],
      },
      {
        es: '¡oh, cielo santo!, y sin poder volar.',
        en: 'oh, good heavens!, and unable to fly.',
        similar: [
          '¡oh, cielo santo!, y sin poder andar.',
          '¡oh, cielo santo!, y sin querer volar.',
        ],
      },
      {
        es: 'Dejé también mi patria idolatrada,',
        en: 'I also left my beloved homeland,',
        similar: ['Dejé también mi tierra idolatrada,', 'Perdí también mi patria idolatrada,'],
      },
      {
        es: 'esa mansión que me vio nacer.',
        en: 'that mansion that saw me born.',
        similar: ['esa mansión que me vio crecer.', 'esa ciudad que me vio nacer.'],
      },
      {
        es: 'Mi vida es hoy errante y angustiada',
        en: 'My life today is wandering and full of anguish',
        similar: ['Mi vida es hoy errante y solitaria', 'Mi alma es hoy errante y angustiada'],
      },
      {
        es: 'y ya no puedo a mi mansión volver.',
        en: 'and I can no longer return to my mansion.',
        similar: ['y ya no quiero a mi mansión volver.', 'y ya no puedo a mi país volver.'],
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
        q: "Where will the singer put the swallow's nest?",
        options: ['Beside the bed', 'In a tree', 'On the roof'],
        answer: 0,
        explain:
          "'Junto a mi lecho le pondré su nido': junto a = beside; lecho is a poetic word for bed.",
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
        short: { es: 'Yo me subí a un pino verde', en: 'I climbed a green pine tree' },
        similar: [
          'Yo me trepé a un pino verde por ver si la divisaba',
          'Yo me subí a un pino verde por ver si la encontraba',
        ],
      },
      {
        es: 'y solo divisé el polvo del coche que la llevaba',
        en: 'and I only spotted the dust of the carriage that was taking her away',
        short: {
          es: 'y solo divisé el polvo del coche',
          en: 'and I only spotted the dust of the carriage',
        },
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
        short: { es: 'mataron a una paloma', en: 'they killed a dove' },
        similar: [
          'En la calle de los Muros hirieron a una paloma',
          'En la plaza de los Muros mataron a una paloma',
        ],
      },
      {
        es: 'yo cortaré con mis manos las flores de su corona',
        en: 'I will cut the flowers for her wreath with my own hands',
        short: {
          es: 'yo cortaré con mis manos las flores',
          en: 'I will cut the flowers with my own hands',
        },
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
  {
    id: 'conde-olinos',
    title: 'Romance del conde Olinos',
    performer: 'Joaquín Díaz',
    origin: 'Traditional ballad (Spain)',
    country: 'espana',
    genre: 'Romance',
    level: 'B2',
    youtubeId: 'mon5uRklIBM',
    emoji: '🏰',
    color: '#4A6FA5',
    intro:
      'A count sings by the sea at dawn and a queen hears him from her palace. Step into a medieval love story and learn to paint a scene that is moving.',
    culture:
      "Romances are story-songs that passed from parents to children for centuries. This one also exists in many versions in Latin America and among Sephardic Jews. In the song the queen has the count killed, the princess dies of love, and the two come back as plants and birds. Joaquín Díaz, one of Spain's great folklorists, sings a version collected in Mojados (Valladolid) and introduces the story first, so the song starts at about 1:30. This lesson uses the beginning. Notice 'la mar': poets and sailors often make mar feminine.",
    lines: [
      {
        es: 'Madrugaba el conde Olinos,',
        en: 'Count Olinos was up at dawn,',
        similar: ['Madrugaba el rey Olinos,', 'Cabalgaba el conde Olinos,'],
      },
      {
        es: 'mañanita de San Juan,',
        en: "on St John's Day morning,",
        similar: ['mañanita de San Blas,', 'nochecita de San Juan,'],
      },
      {
        es: 'a dar agua a su caballo',
        en: 'to give water to his horse',
        similar: ['a dar hierba a su caballo', 'a dar agua a su rebaño'],
      },
      {
        es: 'a las orillas del mar.',
        en: 'on the shores of the sea.',
        similar: ['a la orilla del canal.', 'a las arenas del mar.'],
      },
      {
        es: 'Mientras el caballo bebe,',
        en: 'While the horse drinks,',
        similar: ['Mientras el caballo duerme,', 'Cuando el caballo no bebe,'],
      },
      {
        es: 'canta un hermoso cantar;',
        en: 'he sings a beautiful song;',
        similar: ['canta un antiguo cantar;', 'oye un hermoso cantar;'],
      },
      {
        es: 'las aves que iban volando',
        en: 'the birds that were flying by',
        similar: ['las aves que iban cantando', 'las naves que iban pasando'],
      },
      {
        es: 'se paraban a escuchar.',
        en: 'would stop to listen.',
        similar: ['se paraban a cantar.', 'se posaban a escuchar.'],
      },
      {
        es: 'La reina lo estaba oyendo',
        en: 'The queen was hearing him',
        similar: ['La reina lo estaba viendo', 'La niña lo estaba oyendo'],
      },
      {
        es: 'desde su palacio real:',
        en: 'from her royal palace:',
        similar: ['desde su jardín real:', 'detrás de su ventanal:'],
      },
      {
        es: '—Mira, hija, cómo canta',
        en: '"See, daughter, how she sings,',
        similar: ['—Mira, hija, cómo nada', '—Oye, hija, cómo canta'],
      },
      {
        es: 'la sirena de la mar.',
        en: 'the mermaid of the sea."',
        similar: ['la doncella de la mar.', 'la sirena del lugar.'],
      },
      {
        es: '—No es la sirenita, madre,',
        en: '"It is not the little mermaid, mother,',
        similar: ['—Sí es la sirenita, madre,', '—No es la princesita, madre,'],
      },
      {
        es: 'que esa tiene otro cantar;',
        en: 'for she has a different song;',
        similar: ['que esa tiene otro lugar;', 'que esa tiene un buen cantar;'],
      },
      {
        es: 'es la voz del conde Olinos,',
        en: 'it is the voice of Count Olinos,',
        similar: ['es la voz del rey Olinos,', 'es la flor del conde Olinos,'],
      },
      {
        es: 'que me canta a mí un cantar.',
        en: 'who is singing a song to me."',
        similar: ['que te canta a ti un cantar.', 'que me manda a mí un cantar.'],
      },
    ],
    grammar: {
      title: 'Ir / estar + gerund in the imperfect',
      explain:
        'ESTABA + gerund shows an action in progress: la reina lo estaba oyendo. IBA + gerund adds movement or gradual progress: las aves que iban volando (flying along). The plain imperfect gives the repeated or background action: se paraban a escuchar.',
      examples: [
        {
          es: 'Yo iba caminando y cantando.',
          en: 'I was walking along, singing.',
        },
        {
          es: 'Poco a poco iba entendiendo la historia.',
          en: 'Little by little I was understanding the story.',
        },
      ],
      check: {
        q: 'Complete: Poco a poco, los invitados ____.',
        options: ['iban llegando', 'iban llegado', 'estaban llegar'],
        answer: 0,
        explain: 'IR (imperfect) + gerund: iban llegando = they were gradually arriving.',
      },
    },
    questions: [
      {
        q: 'Who does the queen think is singing?',
        options: ['A mermaid', 'Her husband', 'A bird'],
        answer: 0,
        explain: "'Mira, hija, cómo canta la sirena de la mar'.",
      },
      {
        q: 'Why is the daughter sure it is not a mermaid?',
        options: [
          "A mermaid's song is different",
          'She can see the count',
          'Mermaids do not exist',
        ],
        answer: 0,
        explain: "'Que esa tiene otro cantar': here QUE means 'because, for'.",
      },
    ],
  },
  {
    id: 'la-bayamesa',
    title: 'La bayamesa',
    performer: 'Eduardo Sosa, Annie Garcés y Luis Franco',
    origin: 'Céspedes, Fornaris & Castillo (Cuba, 1851)',
    country: 'cuba',
    genre: 'Canción trovadoresca',
    level: 'B2',
    youtubeId: 'q-q16qWIBug',
    emoji: '🪟',
    color: '#9C4F7C',
    intro:
      "A serenade under a window in Bayamo, full of sighs and elegant words. Learn to say 'let us…' the poetic way.",
    culture:
      "On 27 March 1851, three friends, Carlos Manuel de Céspedes, José Fornaris and Francisco Castillo, had this song sung at the window of Luz Vázquez, Castillo's sweetheart. It is often called the first Cuban romantic song. In 1868 Céspedes began Cuba's war of independence. Do not confuse it with the national anthem, which was also first called 'La bayamesa'. A bayamesa is a woman from Bayamo. This lesson leaves out one verse in the middle.",
    lines: [
      {
        es: '¿No recuerdas, gentil bayamesa,',
        en: "Don't you remember, lovely woman of Bayamo,",
        similar: ['¿No recuerdas, feliz bayamesa,', '¿No conoces, gentil bayamesa,'],
      },
      {
        es: 'que tú fuiste mi sol refulgente,',
        en: 'that you were my shining sun,',
        similar: ['que tú eres mi sol refulgente,', 'que tú fuiste mi amor más ardiente,'],
      },
      {
        es: 'y risueño en tu lánguida frente',
        en: 'and, smiling, on your languid forehead',
        similar: ['y sereno en tu lánguida frente', 'y risueño en tu cándida frente'],
      },
      {
        es: 'blando beso imprimí con ardor?',
        en: 'I placed a soft kiss with passion?',
        similar: ['dulce beso imprimí con ardor?', 'blando beso imprimí con temor?'],
      },
      {
        es: 'Ven y asoma a tu reja sonriendo;',
        en: 'Come and appear at your window, smiling;',
        similar: ['Ven y asoma a tu puerta sonriendo;', 'Ven y canta a tu reja sonriendo;'],
      },
      {
        es: 'ven y escucha amorosa mi canto;',
        en: 'come and listen lovingly to my song;',
        similar: ['ven y escucha amorosa mi llanto;', 'ven y escucha orgullosa mi canto;'],
      },
      {
        es: 'ven, no duermas, acude a mi llanto,',
        en: 'come, do not sleep, answer my weeping,',
        similar: ['ven, no llores, acude a mi canto,', 'ven, no duermas, responde a mi llanto,'],
      },
      {
        es: 'pon alivio a mi negro dolor.',
        en: 'bring relief to my dark pain.',
        similar: ['pon remedio a mi negro dolor.', 'pon alivio a mi eterno dolor.'],
      },
      {
        es: 'Recordando las glorias pasadas,',
        en: 'Remembering past glories,',
        similar: ['Olvidando las glorias pasadas,', 'Recordando las penas pasadas,'],
      },
      {
        es: 'disipemos, mi bien, las tristezas,',
        en: 'let us drive away, my love, the sorrows,',
        similar: ['disipemos, mi bien, las sospechas,', 'compartamos, mi bien, las tristezas,'],
      },
      {
        es: 'y juntemos los dos la cabeza,',
        en: 'and let us both put our heads together,',
        similar: ['y bajemos los dos la cabeza,', 'y juntemos los dos la tristeza,'],
      },
      {
        es: 'moribundos de dicha y amor.',
        en: 'dying of happiness and love.',
        similar: ['moribundos de pena y amor.', 'moribundos de dicha y dolor.'],
      },
    ],
    grammar: {
      title: 'Let us…: disipemos, juntemos',
      explain:
        "To say 'let us do something', formal and poetic Spanish uses the nosotros form of the subjunctive: disipemos (let us drive away), juntemos (let us join). In everyday speech you will hear 'vamos a' + infinitive: vamos a olvidar las tristezas.",
      examples: [
        {
          es: 'Cantemos juntos esta canción.',
          en: 'Let us sing this song together.',
        },
        {
          es: 'No perdamos la esperanza.',
          en: 'Let us not lose hope.',
        },
      ],
      check: {
        q: "'Let us speak slowly' is…",
        options: ['Hablemos despacio', 'Hablamos despacio', 'Hablaremos despacio'],
        answer: 0,
        explain: 'Hablar → hablemos, the nosotros form of the subjunctive.',
      },
    },
    questions: [
      {
        q: 'Where does he want her to appear?',
        options: ['At her window', 'At the church', 'On the beach'],
        answer: 0,
        explain: "'Asoma a tu reja': la reja is the iron grille on the window.",
      },
      {
        q: "Who is 'mi bien'?",
        options: ['The woman he loves', 'His money', 'His best friend'],
        answer: 0,
        explain: "'Mi bien' is an old, tender way to say 'my love'.",
      },
    ],
  },
  {
    id: 'la-valentina',
    title: 'La Valentina',
    performer: 'Los Hermanos Záizar',
    origin: 'Traditional corrido (Mexico)',
    country: 'mexico',
    genre: 'Corrido',
    level: 'B2',
    youtubeId: 'qkENP6VqmP4',
    emoji: '🌵',
    color: '#C0562F',
    intro:
      "Love, tequila and no fear of death: a song from the days of the Mexican Revolution. Learn to say 'if it has to happen, let it happen!'",
    culture:
      "'La Valentina' was popular with the soldiers of the Mexican Revolution (1910–1920). Like 'La Adelita', it is often linked to the soldaderas, the women who travelled and fought with the troops. Its most famous lines, 'si me han de matar mañana, que me maten de una vez', became almost a saying in Mexico. 'No le hace' is a Mexican way to say 'it doesn't matter', and the song names two strong drinks, tequila and sherry.",
    lines: [
      {
        es: 'Valentina, Valentina,',
        en: 'Valentina, Valentina,',
        similar: ['Valentina, Adelina,', 'Adelita, Valentina,'],
      },
      {
        es: 'yo te quisiera decir',
        en: 'I would like to tell you',
        similar: ['yo te quisiera pedir', 'yo te pudiera decir'],
      },
      {
        es: 'que una pasión me domina',
        en: 'that a passion rules me',
        similar: ['que una ilusión me domina', 'que una pasión me ilumina'],
      },
      {
        es: 'y es la que me hizo venir.',
        en: 'and it is what made me come.',
        similar: ['y es la que me hizo sufrir.', 'y es la que me hace venir.'],
      },
      {
        es: 'Dicen que por tus amores',
        en: 'They say that because of your love',
        similar: ['Dicen que por tus errores', 'Creen que por tus amores'],
      },
      {
        es: 'un mal me van a seguir;',
        en: 'some harm will follow me;',
        similar: ['un mal me van a pedir;', 'un bien me van a seguir;'],
      },
      {
        es: 'no le hace que sean el diablo,',
        en: "it doesn't matter if they are the devil,",
        similar: ['no le hace que sean mil diablos,', 'no creo que sean el diablo,'],
      },
      {
        es: 'yo también me sé morir.',
        en: 'I know how to die too.',
        similar: ['yo también me sé reír.', 'yo tampoco sé morir.'],
      },
      {
        es: 'Si porque tomo tequila,',
        en: 'If it is because I drink tequila,',
        similar: ['Si porque bebo tequila,', 'Si porque compro tequila,'],
      },
      {
        es: 'mañana tomo jerez;',
        en: 'tomorrow I will drink sherry;',
        similar: ['mañana tomo café;', 'mañana compro jerez;'],
      },
      {
        es: 'si porque me ves borracho,',
        en: 'if it is because you see me drunk,',
        similar: ['si porque me ves muchacho,', 'si porque me ven borracho,'],
      },
      {
        es: 'mañana ya no me ves.',
        en: 'tomorrow you will not see me any more.',
        similar: ['mañana ya no me crees.', 'mañana ya no te ves.'],
      },
      {
        es: 'Valentina, Valentina,',
        en: 'Valentina, Valentina,',
        similar: ['Valentina, Adelina,', 'Adelita, Valentina,'],
      },
      {
        es: 'rendido estoy a tus pies;',
        en: 'I am at your feet, surrendered;',
        similar: ['rendido caigo a tus pies;', 'dormido estoy a tus pies;'],
      },
      {
        es: 'si me han de matar mañana,',
        en: 'if they are to kill me tomorrow,',
        similar: ['si me han de buscar mañana,', 'si me quieren matar mañana,'],
      },
      {
        es: 'que me maten de una vez.',
        en: 'let them kill me right now.',
        similar: ['que me maten otra vez.', 'que me manden de una vez.'],
      },
    ],
    grammar: {
      title: 'Haber de… / que + subjunctive',
      explain:
        "HABER DE + infinitive means 'to be (destined) to': si me han de matar (if they are to kill me). QUE + subjunctive, with no main verb, means 'let…': que me maten de una vez (let them do it right now). You use the same pattern in wishes: ¡Que te vaya bien!",
      examples: [
        {
          es: 'Si ha de llover, que llueva.',
          en: 'If it has to rain, let it rain.',
        },
        {
          es: 'Que pasen todos.',
          en: 'Let everybody come in.',
        },
      ],
      check: {
        q: "'If they want to come, let them come' is…",
        options: [
          'Si quieren venir, que vengan',
          'Si quieren venir, que vienen',
          'Si quieran venir, que vengan',
        ],
        answer: 0,
        explain: 'QUE + subjunctive = let them…: que vengan.',
      },
    },
    questions: [
      {
        q: 'What brought the singer to Valentina?',
        options: ['His passion for her', 'A letter', 'The war'],
        answer: 0,
        explain: "'Una pasión me domina y es la que me hizo venir'.",
      },
      {
        q: "What does 'de una vez' mean here?",
        options: ['Right now, once and for all', 'Once a year', 'Some other time'],
        answer: 0,
        explain: "'De una vez' = now, without waiting any longer.",
      },
    ],
  },
  {
    id: 'morillas-de-jaen',
    title: 'Las morillas de Jaén',
    performer: 'Ana Belén',
    origin: 'Traditional (Spain, 15th century)',
    country: 'espana',
    genre: 'Canción antigua',
    level: 'B2',
    youtubeId: 'Yz62kJ--f3c',
    emoji: '🫒',
    color: '#6B7B3A',
    intro:
      'Three girls, an olive grove and a mystery, sung in Spanish from more than 500 years ago. Learn to read old word order.',
    culture:
      "This song comes from the time when Muslims, Jews and Christians lived in Jaén, in Andalusia, today the olive oil capital of the world. Axa, Fátima and Marién are Arabic names, and the girls explain that they were once Moorish and are now Christian. 'Morica' and 'morilla' both mean 'little Moorish girl'; they are old words, and 'moro' can be offensive today. Federico García Lorca collected and arranged the song, and Ana Belén sings his version with the jazz pianist Chano Domínguez.",
    lines: [
      {
        es: 'Tres moricas me enamoran en Jaén:',
        en: 'Three Moorish girls make me fall in love in Jaén:',
        similar: ['Tres moricas me acompañan en Jaén:', 'Dos moricas me enamoran en Jaén:'],
      },
      {
        es: 'Axa y Fátima y Marién.',
        en: 'Axa and Fátima and Marién.',
        similar: ['Axa y Fátima también.', 'Marta y Fátima y Marién.'],
      },
      {
        es: 'Tres moricas tan garridas',
        en: 'Three Moorish girls, so graceful,',
        similar: ['Tres moricas tan queridas', 'Tres vecinas tan garridas'],
      },
      {
        es: 'iban a coger olivas',
        en: 'were going to pick olives',
        similar: ['iban a vender olivas', 'iban a coger espigas'],
      },
      {
        es: 'y hallábanlas cogidas en Jaén.',
        en: 'and found them already picked in Jaén.',
        similar: ['y hallábanlas caídas en Jaén.', 'y dejábanlas cogidas en Jaén.'],
      },
      {
        es: 'Tres moricas tan lozanas',
        en: 'Three Moorish girls, so full of life,',
        similar: ['Tres moricas tan gitanas', 'Tres hermanas tan lozanas'],
      },
      {
        es: 'iban a coger manzanas',
        en: 'were going to pick apples',
        similar: ['iban a comer manzanas', 'iban a coger castañas'],
      },
      {
        es: 'y hallábanlas tomadas en Jaén.',
        en: 'and found them already taken in Jaén.',
        similar: ['y hallábanlas doradas en Jaén.', 'y hallábanlas tiradas en Jaén.'],
      },
      {
        es: 'Díjeles: «¿Quién sois, señoras,',
        en: 'I said to them: "Who are you, ladies,',
        similar: ['Díjeles: «¿Dónde vais, señoras,', 'Díjeme: «¿Quién sois, señoras,'],
      },
      {
        es: 'de mi vida robadoras?»',
        en: 'thieves of my life?"',
        similar: ['de mi alma robadoras?»', 'de mi vida salvadoras?»'],
      },
      {
        es: '«Cristianas que éramos moras en Jaén».',
        en: '"Christians who used to be Moors in Jaén."',
        similar: ['«Cristianas que amamos moras en Jaén».', '«Hermanas que éramos moras en Jaén».'],
      },
    ],
    grammar: {
      title: 'Old word order: díjeles, hallábanlas',
      explain:
        'In old Spanish the pronoun was often joined to the end of a conjugated verb: díjeles = les dije (I said to them); hallábanlas = las hallaban (they found them). Today this only happens with infinitives, gerunds and affirmative commands: decirles, hallándolas, diles. You will still meet the old order in literature.',
      examples: [
        {
          es: 'Díjeles la verdad. → Les dije la verdad.',
          en: 'I told them the truth.',
        },
        {
          es: 'Mirábanlo todos. → Todos lo miraban.',
          en: 'Everybody was looking at him.',
        },
      ],
      check: {
        q: "How do we say 'hallábanlas' today?",
        options: ['Las hallaban', 'Hallaban ellas', 'Las hallan'],
        answer: 0,
        explain: 'Imperfect of hallar, with the pronoun in front: las hallaban.',
      },
    },
    questions: [
      {
        q: 'What happened to the olives?',
        options: ['Somebody had already picked them', 'The girls ate them', 'They were too small'],
        answer: 0,
        explain: "'Hallábanlas cogidas' = they found them already picked.",
      },
      {
        q: 'What does the singer call the girls?',
        options: ['Thieves of his life', 'Queens of Jaén', 'His sisters'],
        answer: 0,
        explain: "'De mi vida robadoras': they have stolen his heart.",
      },
    ],
  },
  {
    id: 'la-isla',
    title: 'La Isla',
    performer: 'Alfonso Gardi ft. Antonio Lizana',
    origin: 'Lyrics: Ana Brenes & Alfonso Gardi · Music: Alfonso Gardi (Spain)',
    country: 'espana',
    genre: 'Canción de autor',
    level: 'B2',
    youtubeId: '-Yqn0ENq0NM',
    emoji: '⛵',
    color: '#2A7F9E',
    intro:
      "A love song to a place by the sea. There are bigger and richer ones, but only this one is home. You'll learn to talk about what is always on your mind.",
    culture:
      "'La Isla' is what local people call San Fernando, a town in the Bay of Cádiz, in the south of Spain. It is surrounded by sea, channels and salt pans (salinas), so the song calls it both 'marinera' (of the sea) and 'salinera' (of the salt pans). The great flamenco singer Camarón de la Isla was born there. The words were written by Ana Brenes, the teacher who created Musiccando, together with Alfonso Gardi. Antonio Lizana plays the saxophone.",
    lines: [
      {
        es: 'Marinera navega,',
        en: 'Woman of the sea, sail,',
        similar: ['Marinera espera,', 'Marinero navega,'],
      },
      {
        es: 've surcando mis mares.',
        en: 'go sailing across my seas.',
        similar: ['ve cruzando mis mares.', 've surcando mis aires.'],
      },
      {
        es: 'Salinera navega,',
        en: 'Woman of the salt pans, sail,',
        similar: ['Salinera regresa,', 'Salinero navega,'],
      },
      {
        es: 'Hay otras más firmes que tú,',
        en: 'There are others steadier than you,',
        similar: ['Hay otras más libres que tú,', 'No hay otras más firmes que tú,'],
      },
      {
        es: 'con menos cadenas que tú,',
        en: 'with fewer chains than you,',
        similar: ['con menos condenas que tú,', 'con muchas cadenas, no tú,'],
      },
      {
        es: 'más oro en sus arcas que tú,',
        en: 'more gold in their coffers than you,',
        similar: ['más oro en sus barcas que tú,', 'menos oro en sus arcas que tú,'],
      },
      {
        es: 'pero tú, tú eres mi fuente.',
        en: 'but you, you are my source.',
        similar: ['pero tú, tú eres mi puente.', 'pero tú, tú eres mi suerte.'],
      },
      {
        es: 'Voy surcando tus mares.',
        en: 'I go sailing across your seas.',
        similar: ['Voy buscando tus mares.', 'Voy surcando tus calles.'],
      },
      {
        es: 'Hay otras más grandes que tú,',
        en: 'There are others bigger than you,',
        similar: ['Hay otras más bellas que tú,', 'No hay otras más grandes que tú,'],
      },
      {
        es: 'con menos laberintos que tú,',
        en: 'with fewer labyrinths than you,',
        similar: ['con más laberintos que tú,', 'con menos recintos que tú,'],
      },
      {
        es: 'con más titulitos que tú,',
        en: 'with more little titles than you,',
        similar: ['con más pajaritos que tú,', 'con menos titulitos que tú,'],
      },
      {
        es: 'Siempre pensando en volver',
        en: 'Always thinking about',
        similar: ['Nunca pensando en volver', 'Siempre soñando con volver'],
      },
      {
        es: 'a marcharme de tus costas.',
        en: 'leaving your shores again.',
        similar: ['a acercarme a tus costas.', 'a marcharme de tus cosas.'],
      },
    ],
    grammar: {
      title: 'Pensar en + infinitive, volver a + infinitive',
      explain:
        'After a preposition, Spanish uses the infinitive, never the gerund: pensar EN volver (to think about returning). VOLVER A + infinitive means to do something again: volver a marcharse = to leave again. The pronoun goes at the end of the infinitive and changes with the person: marcharME, marcharTE, marcharSE.',
      examples: [
        {
          es: 'Siempre pienso en volver a mi pueblo.',
          en: 'I always think about going back to my home town.',
        },
        {
          es: 'No quiero volver a marcharme.',
          en: "I don't want to leave again.",
        },
      ],
      check: {
        q: 'Complete: Estoy pensando ____ de trabajo.',
        options: ['en cambiar', 'en cambiando', 'cambiando'],
        answer: 0,
        explain: 'Pensar EN + infinitive: pensando en cambiar.',
      },
    },
    questions: [
      {
        q: 'What do the other places have that this one does not?',
        options: ['More gold', 'More sea', 'More chains'],
        answer: 0,
        explain: "'Más oro en sus arcas que tú': arcas are the chests where treasure is kept.",
      },
      {
        q: "What does 'volver a marcharme' mean here?",
        options: ['To leave again', 'To come back and stay', 'To walk slowly'],
        answer: 0,
        explain: 'VOLVER A + infinitive = to do something again.',
      },
    ],
  },
];

export const findSong = (id) => SONGS.find((song) => song.id === id);

export const SONGS_BY_LEVEL = [...SONGS].sort((a, i) => levelIndex(a.level) - levelIndex(i.level));

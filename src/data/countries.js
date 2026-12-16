// Países del mapa musical: estilos, instrumentos y una palabra local.

export const COUNTRIES = [
  {
    id: 'espana',
    name: 'España',
    flag: '🇪🇸',
    x: 84,
    y: 18,
    fact: 'Spain has many musical regions: flamenco in Andalusia, bagpipes in Galicia, jota in Aragón.',
    word: {
      es: 'olé',
      en: 'bravo! (shouted in flamenco)',
    },
    genres: [
      {
        name: 'Flamenco',
        desc: 'Guitar, singing (cante), dance (baile) and hand-clapping (palmas) from Andalusia. UNESCO heritage since 2010.',
        youtube: 'flamenco tradicional',
      },
      {
        name: 'Jota',
        desc: 'Fast dance in triple time from Aragón, with castanets and bandurria.',
        youtube: 'jota aragonesa',
      },
      {
        name: 'Muiñeira',
        desc: 'Galician dance music played with gaita (bagpipes) and tambourines.',
        youtube: 'muiñeira gaita gallega',
      },
    ],
    instruments: ['guitarra', 'castanuelas', 'cajon', 'gaita'],
  },
  {
    id: 'mexico',
    name: 'México',
    flag: '🇲🇽',
    x: 20,
    y: 37,
    fact: "Mariachi music from Jalisco is UNESCO intangible heritage. Every region has its own 'son'.",
    word: {
      es: '¡órale!',
      en: 'wow! / come on! / OK!',
    },
    genres: [
      {
        name: 'Mariachi / ranchera',
        desc: 'Violins, trumpets, vihuela and guitarrón. Songs of love, pride and the countryside.',
        youtube: 'mariachi vargas',
      },
      {
        name: 'Son jarocho',
        desc: 'From Veracruz: harp, jarana and requinto, danced on a wooden platform (tarima).',
        youtube: 'son jarocho',
      },
      {
        name: 'Corrido',
        desc: 'Story-telling ballads about heroes, revolutions and real events.',
        youtube: 'corrido mexicano tradicional',
      },
    ],
    instruments: ['vihuela', 'guitarron', 'arpa', 'jarana', 'marimba'],
  },
  {
    id: 'cuba',
    name: 'Cuba',
    flag: '🇨🇺',
    x: 38,
    y: 40,
    fact: 'Cuban son is the grandparent of salsa. Habaneras even travelled back to Spain.',
    word: {
      es: 'asere',
      en: 'buddy, mate (Cuban slang)',
    },
    genres: [
      {
        name: 'Son cubano',
        desc: 'Mix of Spanish guitar and African rhythm: tres, bongó, maracas and claves.',
        youtube: 'son cubano buena vista social club',
      },
      {
        name: 'Bolero',
        desc: 'Slow, romantic songs that conquered the whole Spanish-speaking world.',
        youtube: 'bolero cubano',
      },
      {
        name: 'Guajira',
        desc: "Country music from the Cuban countryside, like 'Guantanamera'.",
        youtube: 'guajira cubana',
      },
    ],
    instruments: ['tres', 'bongo', 'claves', 'maracas'],
  },
  {
    id: 'puerto-rico',
    name: 'Puerto Rico',
    flag: '🇵🇷',
    x: 60,
    y: 45,
    fact: 'Puerto Rico gave the world bomba, plena and, more recently, reggaeton.',
    word: {
      es: 'boricua',
      en: 'Puerto Rican',
    },
    genres: [
      {
        name: 'Bomba',
        desc: "Afro-Puerto Rican drumming where the dancer 'talks' to the lead drum.",
        youtube: 'bomba puertorriqueña',
      },
      {
        name: 'Plena',
        desc: "'The sung newspaper': songs about everyday news with hand drums (panderos).",
        youtube: 'plena puertorriqueña',
      },
    ],
    instruments: ['guiro', 'cuatro-pr'],
  },
  {
    id: 'dominicana',
    name: 'Rep. Dominicana',
    flag: '🇩🇴',
    x: 50,
    y: 42,
    fact: 'Merengue and bachata are both Dominican — and both UNESCO heritage.',
    word: {
      es: 'chévere',
      en: 'cool, great',
    },
    genres: [
      {
        name: 'Merengue',
        desc: 'Fast 2/4 dance music with accordion, tambora and güira.',
        youtube: 'merengue típico',
      },
      {
        name: 'Bachata',
        desc: 'Guitar-led romantic music, once rural, now global.',
        youtube: 'bachata tradicional',
      },
    ],
    instruments: ['guira', 'acordeon'],
  },
  {
    id: 'colombia',
    name: 'Colombia',
    flag: '🇨🇴',
    x: 38,
    y: 58,
    fact: "Cumbia was born on Colombia's Caribbean coast and spread to all of Latin America.",
    word: {
      es: 'bacano',
      en: 'awesome, cool',
    },
    genres: [
      {
        name: 'Cumbia',
        desc: 'Indigenous flutes, African drums and Spanish verses. Danced with candles.',
        youtube: 'cumbia colombiana tradicional',
      },
      {
        name: 'Vallenato',
        desc: 'Accordion, caja vallenata and guacharaca tell stories of the Caribbean coast.',
        youtube: 'vallenato tradicional',
      },
    ],
    instruments: ['acordeon', 'guacharaca', 'maracas'],
  },
  {
    id: 'venezuela',
    name: 'Venezuela',
    flag: '🇻🇪',
    x: 49,
    y: 55,
    fact: 'Joropo is the music of the llanos (plains): harp, cuatro and maracas.',
    word: {
      es: 'chamo',
      en: 'kid, buddy',
    },
    genres: [
      {
        name: 'Joropo',
        desc: 'Fast, virtuoso harp music with stamping dance (zapateo).',
        youtube: 'joropo llanero',
      },
      {
        name: 'Gaita zuliana',
        desc: 'Festive Christmas music from Maracaibo with furro and charrasca.',
        youtube: 'gaita zuliana',
      },
    ],
    instruments: ['cuatro', 'arpa', 'maracas'],
  },
  {
    id: 'peru',
    name: 'Perú',
    flag: '🇵🇪',
    x: 36,
    y: 76,
    fact: 'The cajón was invented by Afro-Peruvians and later adopted by flamenco.',
    word: {
      es: 'chévere / bacán',
      en: 'cool',
    },
    genres: [
      {
        name: 'Huayno',
        desc: 'Andean music with quena, charango and harp, sung in Spanish and Quechua.',
        youtube: 'huayno andino',
      },
      {
        name: 'Festejo',
        desc: 'Afro-Peruvian party rhythm played on the cajón.',
        youtube: 'festejo afroperuano',
      },
    ],
    instruments: ['cajon', 'quena', 'charango'],
  },
  {
    id: 'bolivia',
    name: 'Bolivia',
    flag: '🇧🇴',
    x: 46,
    y: 82,
    fact: 'The Carnival of Oruro is a UNESCO masterpiece, full of brass bands and masked dancers.',
    word: {
      es: '¡jallalla!',
      en: 'cheers! / hooray! (Aymara)',
    },
    genres: [
      {
        name: 'Morenada',
        desc: 'Slow, heavy carnival dance with brass bands and matracas (rattles).',
        youtube: 'morenada oruro',
      },
      {
        name: 'Música andina',
        desc: 'Panpipes, charango and quena echo through the mountains.',
        youtube: 'música andina bolivia',
      },
    ],
    instruments: ['zampona', 'charango', 'quena'],
  },
  {
    id: 'chile',
    name: 'Chile',
    flag: '🇨🇱',
    x: 39,
    y: 102,
    fact: "The cueca is Chile's national dance — dancers wave handkerchiefs.",
    word: {
      es: '¿cachai?',
      en: 'you get it? (Chilean slang)',
    },
    genres: [
      {
        name: 'Cueca',
        desc: 'Couple dance with handkerchiefs, guitar, harp and tambourine.',
        youtube: 'cueca chilena',
      },
      {
        name: 'Nueva canción',
        desc: '1960s folk movement of Violeta Parra and Víctor Jara with Andean instruments.',
        youtube: 'violeta parra',
      },
    ],
    instruments: ['guitarra', 'charango'],
  },
  {
    id: 'argentina',
    name: 'Argentina',
    flag: '🇦🇷',
    x: 50,
    y: 104,
    fact: 'Tango was born in the port neighbourhoods of Buenos Aires and Montevideo.',
    word: {
      es: 'che',
      en: 'hey, mate',
    },
    genres: [
      {
        name: 'Tango',
        desc: 'Dramatic music and dance led by the bandoneón.',
        youtube: 'tango argentino orquesta',
      },
      {
        name: 'Chacarera',
        desc: 'Lively folk dance from the north with guitar, violin and bombo legüero.',
        youtube: 'chacarera santiagueña',
      },
    ],
    instruments: ['bandoneon', 'bombo'],
  },
  {
    id: 'uruguay',
    name: 'Uruguay',
    flag: '🇺🇾',
    x: 59,
    y: 98,
    fact: 'In Montevideo, candombe drum groups parade through the streets every Sunday.',
    word: {
      es: 'bo',
      en: 'hey (Uruguayan)',
    },
    genres: [
      {
        name: 'Candombe',
        desc: 'Afro-Uruguayan drumming with three drums: chico, repique and piano.',
        youtube: 'candombe montevideo',
      },
      {
        name: 'Murga',
        desc: 'Carnival choirs that sing satire about politics and daily life.',
        youtube: 'murga uruguaya',
      },
    ],
    instruments: ['candombe', 'bandoneon'],
  },
];

export const findCountry = (id) => COUNTRIES.find((country) => country.id === id);

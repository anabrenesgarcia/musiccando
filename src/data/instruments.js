// Instrumentos del mapa musical y cuánta XP hace falta para desbloquearlos.

export const FAMILY_IN_ENGLISH = {
  cuerda: 'strings',
  viento: 'wind',
  percusión: 'percussion',
};

export const INSTRUMENTS = [
  {
    id: 'guitarra',
    name: 'Guitarra española',
    emoji: '🎸',
    family: 'cuerda',
    countries: ['espana', 'chile'],
    unlockXp: 0,
    desc: 'Six nylon strings and the heart of flamenco. It travelled with the Spanish to every corner of Latin America.',
    words: [
      {
        es: 'las cuerdas',
        en: 'the strings',
      },
      {
        es: 'rasguear',
        en: 'to strum',
      },
    ],
  },
  {
    id: 'maracas',
    name: 'Maracas',
    emoji: '🪇',
    family: 'percusión',
    countries: ['venezuela', 'colombia', 'cuba'],
    unlockXp: 0,
    desc: 'Gourds filled with seeds. Indigenous to the Caribbean and essential in joropo, cumbia and son.',
    words: [
      {
        es: 'agitar',
        en: 'to shake',
      },
      {
        es: 'las semillas',
        en: 'the seeds',
      },
    ],
  },
  {
    id: 'castanuelas',
    name: 'Castañuelas',
    emoji: '🌰',
    family: 'percusión',
    countries: ['espana'],
    unlockXp: 40,
    desc: 'Two small wooden shells clicked in the hand. Named after the chestnut (castaña) because of their shape.',
    words: [
      {
        es: 'la castaña',
        en: 'the chestnut',
      },
      {
        es: 'el ritmo',
        en: 'the rhythm',
      },
    ],
  },
  {
    id: 'cajon',
    name: 'Cajón',
    emoji: '📦',
    family: 'percusión',
    countries: ['peru', 'espana'],
    unlockXp: 80,
    desc: 'A wooden box you sit on and slap. Afro-Peruvian invention, adopted by flamenco in the 1970s thanks to Paco de Lucía.',
    words: [
      {
        es: 'la caja',
        en: 'the box',
      },
      {
        es: 'golpear',
        en: 'to hit',
      },
    ],
  },
  {
    id: 'vihuela',
    name: 'Vihuela mexicana',
    emoji: '🪕',
    family: 'cuerda',
    countries: ['mexico'],
    unlockXp: 120,
    desc: 'A small, round-backed five-string guitar that gives mariachi its bright rhythm.',
    words: [
      {
        es: 'el mariachi',
        en: 'mariachi band / musician',
      },
      {
        es: 'agudo',
        en: 'high-pitched',
      },
    ],
  },
  {
    id: 'guitarron',
    name: 'Guitarrón',
    emoji: '🎻',
    family: 'cuerda',
    countries: ['mexico'],
    unlockXp: 160,
    desc: 'A huge, deep six-string guitar: the bass of the mariachi band.',
    words: [
      {
        es: 'grave',
        en: 'low-pitched, deep',
      },
      {
        es: 'grande',
        en: 'big',
      },
    ],
  },
  {
    id: 'arpa',
    name: 'Arpa llanera / jarocha',
    emoji: '🪉',
    family: 'cuerda',
    countries: ['venezuela', 'mexico'],
    unlockXp: 200,
    desc: 'Spanish harps adapted in Venezuela (joropo) and Veracruz (son jarocho), played standing up.',
    words: [
      {
        es: 'el arpa',
        en: 'the harp',
      },
      {
        es: 'puntear',
        en: 'to pluck',
      },
    ],
  },
  {
    id: 'jarana',
    name: 'Jarana jarocha',
    emoji: '🪕',
    family: 'cuerda',
    countries: ['mexico'],
    unlockXp: 240,
    desc: 'A small eight-string guitar used to keep the rhythm in son jarocho — and in La bamba!',
    words: [
      {
        es: 'la fiesta',
        en: 'the party',
      },
      {
        es: 'el fandango',
        en: 'traditional son jarocho party',
      },
    ],
  },
  {
    id: 'marimba',
    name: 'Marimba',
    emoji: '🎹',
    family: 'percusión',
    countries: ['mexico'],
    unlockXp: 280,
    desc: 'Wooden keys hit with mallets. National instrument of Guatemala and Chiapas (Mexico).',
    words: [
      {
        es: 'la madera',
        en: 'the wood',
      },
      {
        es: 'las baquetas',
        en: 'the mallets / sticks',
      },
    ],
  },
  {
    id: 'tres',
    name: 'Tres cubano',
    emoji: '🎸',
    family: 'cuerda',
    countries: ['cuba'],
    unlockXp: 320,
    desc: 'Three pairs of strings that play the catchy melodic patterns (tumbaos) of Cuban son.',
    words: [
      {
        es: 'tres',
        en: 'three',
      },
      {
        es: 'el tumbao',
        en: 'repeating groove',
      },
    ],
  },
  {
    id: 'bongo',
    name: 'Bongó',
    emoji: '🥁',
    family: 'percusión',
    countries: ['cuba'],
    unlockXp: 360,
    desc: 'Two small joined drums held between the knees. Born in eastern Cuba.',
    words: [
      {
        es: 'el tambor',
        en: 'the drum',
      },
      {
        es: 'las rodillas',
        en: 'the knees',
      },
    ],
  },
  {
    id: 'claves',
    name: 'Claves',
    emoji: '🥢',
    family: 'percusión',
    countries: ['cuba'],
    unlockXp: 400,
    desc: "Two wooden sticks that play the 'clave', the rhythmic key of Cuban music.",
    words: [
      {
        es: 'la clave',
        en: 'the key / rhythmic pattern',
      },
      {
        es: 'el palo',
        en: 'the stick',
      },
    ],
  },
  {
    id: 'guiro',
    name: 'Güiro',
    emoji: '🎋',
    family: 'percusión',
    countries: ['puerto-rico', 'cuba'],
    unlockXp: 440,
    desc: 'A ridged gourd scraped with a stick. Taíno indigenous origin.',
    words: [
      {
        es: 'raspar',
        en: 'to scrape',
      },
      {
        es: 'la calabaza',
        en: 'the gourd',
      },
    ],
  },
  {
    id: 'cuatro-pr',
    name: 'Cuatro puertorriqueño',
    emoji: '🎸',
    family: 'cuerda',
    countries: ['puerto-rico'],
    unlockXp: 480,
    desc: "Puerto Rico's national instrument: ten strings in five pairs, carved from one block of wood.",
    words: [
      {
        es: 'el jíbaro',
        en: 'rural Puerto Rican',
      },
      {
        es: 'tallar',
        en: 'to carve',
      },
    ],
  },
  {
    id: 'guira',
    name: 'Güira',
    emoji: '🥫',
    family: 'percusión',
    countries: ['dominicana'],
    unlockXp: 520,
    desc: "A metal scraper that drives merengue's fast rhythm.",
    words: [
      {
        es: 'el metal',
        en: 'metal',
      },
      {
        es: 'rápido',
        en: 'fast',
      },
    ],
  },
  {
    id: 'acordeon',
    name: 'Acordeón',
    emoji: '🪗',
    family: 'viento',
    countries: ['colombia', 'dominicana'],
    unlockXp: 560,
    desc: 'Arrived from Europe in the 1800s and became the star of vallenato and merengue típico.',
    words: [
      {
        es: 'el fuelle',
        en: 'the bellows',
      },
      {
        es: 'los botones',
        en: 'the buttons',
      },
    ],
  },
  {
    id: 'guacharaca',
    name: 'Guacharaca',
    emoji: '🌿',
    family: 'percusión',
    countries: ['colombia'],
    unlockXp: 600,
    desc: "A ridged cane scraped with a fork-like comb, one of vallenato's three instruments.",
    words: [
      {
        es: 'la caña',
        en: 'the cane',
      },
      {
        es: 'el peine',
        en: 'the comb',
      },
    ],
  },
  {
    id: 'cuatro',
    name: 'Cuatro venezolano',
    emoji: '🎸',
    family: 'cuerda',
    countries: ['venezuela'],
    unlockXp: 640,
    desc: "A small four-string guitar, Venezuela's national instrument.",
    words: [
      {
        es: 'cuatro',
        en: 'four',
      },
      {
        es: 'el llano',
        en: 'the plains',
      },
    ],
  },
  {
    id: 'quena',
    name: 'Quena',
    emoji: '🪈',
    family: 'viento',
    countries: ['peru', 'bolivia'],
    unlockXp: 680,
    desc: 'An Andean notched flute made of cane, played for thousands of years.',
    words: [
      {
        es: 'soplar',
        en: 'to blow',
      },
      {
        es: 'la flauta',
        en: 'the flute',
      },
    ],
  },
  {
    id: 'charango',
    name: 'Charango',
    emoji: '🪕',
    family: 'cuerda',
    countries: ['bolivia', 'peru', 'chile'],
    unlockXp: 720,
    desc: 'A tiny ten-string Andean guitar, traditionally made from an armadillo shell (today from wood).',
    words: [
      {
        es: 'pequeño',
        en: 'small',
      },
      {
        es: 'el armadillo',
        en: 'the armadillo',
      },
    ],
  },
  {
    id: 'zampona',
    name: 'Zampoña (siku)',
    emoji: '🎶',
    family: 'viento',
    countries: ['bolivia', 'peru'],
    unlockXp: 760,
    desc: 'Andean panpipes played in pairs: two people share one melody, note by note.',
    words: [
      {
        es: 'los tubos',
        en: 'the pipes / tubes',
      },
      {
        es: 'compartir',
        en: 'to share',
      },
    ],
  },
  {
    id: 'gaita',
    name: 'Gaita gallega',
    emoji: '🎵',
    family: 'viento',
    countries: ['espana'],
    unlockXp: 800,
    desc: 'Yes, Spain has bagpipes! Galicia and Asturias share Celtic roots.',
    words: [
      {
        es: 'la gaita',
        en: 'the bagpipe',
      },
      {
        es: 'el gaitero',
        en: 'the piper',
      },
    ],
  },
  {
    id: 'bandoneon',
    name: 'Bandoneón',
    emoji: '🪗',
    family: 'viento',
    countries: ['argentina', 'uruguay'],
    unlockXp: 860,
    desc: 'A German squeezebox that became the voice of tango in Buenos Aires.',
    words: [
      {
        es: 'el tango',
        en: 'tango',
      },
      {
        es: 'nostálgico',
        en: 'nostalgic',
      },
    ],
  },
  {
    id: 'bombo',
    name: 'Bombo legüero',
    emoji: '🥁',
    family: 'percusión',
    countries: ['argentina'],
    unlockXp: 920,
    desc: 'A big drum made of wood and animal hide; they say you can hear it a league (legua) away.',
    words: [
      {
        es: 'la legua',
        en: 'league (≈5 km)',
      },
      {
        es: 'el cuero',
        en: 'leather, hide',
      },
    ],
  },
  {
    id: 'candombe',
    name: 'Tambores de candombe',
    emoji: '🪘',
    family: 'percusión',
    countries: ['uruguay'],
    unlockXp: 980,
    desc: "Three drums — chico, repique and piano — played walking in Montevideo's streets.",
    words: [
      {
        es: 'la llamada',
        en: 'the drum parade',
      },
      {
        es: 'el barrio',
        en: 'the neighbourhood',
      },
    ],
  },
];

export const findInstrument = (id) => INSTRUMENTS.find((instrument) => instrument.id === id);

import { useState } from 'react';
import { Lock as LockIcon } from 'lucide-react';
import { Header } from '../components/Header.jsx';
import { InstrumentIcon } from '../components/InstrumentIcon.jsx';
import { COUNTRIES } from '../data/countries.js';
import { INSTRUMENTS } from '../data/instruments.js';
import { sfx } from '../lib/sounds.js';
import { unlockedInstruments, useProgress } from '../store/useProgress.js';
import { useUI } from '../store/useUI.js';
import { useT } from '../lib/i18n.js';

const LAND_SHAPES = [
  [26, 14, 24, 11],
  [14, 24, 9, 7],
  [22, 34, 9, 6],
  [17, 40, 4, 4],
  [28, 46, 4, 3],
  [33, 50, 3, 3],
  [42, 40, 4, 1.2],
  [51, 43, 2.4, 1.2],
  [56, 44, 1.4, 0.8],
  [44, 61, 13, 8],
  [45, 76, 13, 10],
  [60, 72, 10, 9],
  [49, 91, 10, 10],
  [45, 105, 7, 9],
  [43, 117, 3.5, 6],
];

const isLand = (x, y) =>
  LAND_SHAPES.some(([l, o, c, d]) => ((x - l) / c) ** 2 + ((y - o) / d) ** 2 <= 1);

const LAND_DOTS = [];

const LABEL_ABOVE = ['dominicana', 'cuba', 'venezuela'];

const SHORT_NAMES = {
  dominicana: 'R. Dominicana',
  'puerto-rico': 'P. Rico',
};

for (let a = 2; a < 128; a += 2.2) {
  for (let i = 2; i < 98; i += 2.2) {
    if (isLand(i, a)) {
      LAND_DOTS.push([i, a]);
    }
  }
}

export function MapScreen() {
  const t = useT();
  const [view, setView] = useState('map');
  const open = useUI((s) => s.open);
  const xp = useProgress((s) => s.xp);
  const unlocked = unlockedInstruments(xp);
  const instrumentQuiz = useProgress((s) => s.instrumentQuiz);
  return (
    <>
      <Header
        title={t('map.title')}
        subtitle={t('map.subtitle', {
          countries: COUNTRIES.length,
          instruments: INSTRUMENTS.length,
        })}
      />
      <div className="mx-4 -mt-3 grid grid-cols-2 rounded-2xl bg-white p-1 shadow-[0_6px_20px_-8px_rgb(0_0_0/0.2)]">
        {['map', 'instruments'].map((f) => (
          <button
            key={f}
            onClick={() => setView(f)}
            className={`rounded-xl py-2.5 text-sm font-bold ${view === f ? 'bg-brand text-white' : 'text-ink-soft'}`}
          >
            {f === 'map' ? (
              t('map.map')
            ) : (
              <>
                <InstrumentIcon instrument={{ id: 'guitarra' }} />{' '}
                {t('map.instruments', { count: `${unlocked.length}/${INSTRUMENTS.length}` })}
              </>
            )}
          </button>
        ))}
      </div>
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto pb-8">
        {view === 'map' ? (
          <>
            <div className="relative mx-4 mt-4 overflow-hidden rounded-3xl bg-gradient-to-b from-sky-100 to-sky-50 shadow-inner">
              <svg viewBox="0 0 100 130" className="w-full" role="img" aria-label={t('map.aria')}>
                {LAND_DOTS.map(([f, m], y) => (
                  <circle key={y} cx={f} cy={m} r="0.75" fill="#A8323A" opacity="0.18" />
                ))}
                <rect
                  x="70"
                  y="5"
                  width="27"
                  height="22"
                  rx="3"
                  fill="white"
                  opacity="0.85"
                  stroke="#A8323A"
                  strokeOpacity="0.2"
                />
                <path
                  d="M74 12 L80 9 L92 10 L94 15 L90 22 L80 23 L75 19 Z"
                  fill="#A8323A"
                  opacity="0.18"
                />
                <text
                  x="83.5"
                  y="25.6"
                  fontSize="2.6"
                  textAnchor="middle"
                  fill="#A8323A"
                  fontWeight="700"
                  fontFamily="Fredoka"
                >
                  {t('map.europe')}
                </text>
                <path
                  d="M70 16 Q60 22 58 34"
                  stroke="#A8323A"
                  strokeOpacity="0.25"
                  strokeDasharray="1 1"
                  fill="none"
                  strokeWidth="0.4"
                />
                {COUNTRIES.map((country) => (
                  <g
                    key={country.id}
                    onClick={() => {
                      sfx.tap();
                      open({
                        type: 'country',
                        id: country.id,
                      });
                    }}
                    className="cursor-pointer"
                    role="button"
                    aria-label={country.name}
                  >
                    <circle
                      cx={country.x}
                      cy={country.y}
                      r="4.4"
                      fill="white"
                      stroke="#A8323A"
                      strokeWidth="0.6"
                    />
                    <text x={country.x} y={country.y + 1.7} fontSize="4.8" textAnchor="middle">
                      {country.flag}
                    </text>
                    <text
                      x={country.x}
                      y={country.y + (LABEL_ABOVE.includes(country.id) ? -5.6 : 7.6)}
                      fontSize="2.6"
                      textAnchor="middle"
                      fontWeight="700"
                      fill="#1f1f1f"
                      fontFamily="Fredoka"
                    >
                      {SHORT_NAMES[country.id] ?? country.name}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
            <p className="px-5 pt-3 text-center text-sm text-ink-soft">{t('map.help')}</p>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 px-4">
              {COUNTRIES.map((country) => (
                <li key={country.id}>
                  <button
                    onClick={() =>
                      open({
                        type: 'country',
                        id: country.id,
                      })
                    }
                    className="chip flex w-full items-center gap-2 py-2.5"
                  >
                    <span className="text-2xl">{country.flag}</span>
                    <span className="min-w-0">
                      <span className="block truncate font-display font-semibold">
                        {country.name}
                      </span>
                      <span className="block truncate text-xs text-ink-soft">
                        {country.genres.map((genre) => genre.name).join(' · ')}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <ul className="mt-4 grid grid-cols-3 gap-2.5 px-4">
            {INSTRUMENTS.map((instrument) => {
              const m = unlocked.includes(instrument.id);
              return (
                <li key={instrument.id}>
                  <button
                    onClick={() =>
                      open({
                        type: 'instrument',
                        id: instrument.id,
                      })
                    }
                    className={`relative flex h-full w-full flex-col items-center rounded-2xl p-3 text-center ${m ? 'bg-white shadow-[0_3px_0_rgb(0_0_0/0.08)]' : 'bg-black/5'}`}
                  >
                    {instrumentQuiz.includes(instrument.id) && (
                      <span className="absolute top-1.5 right-1.5 text-xs">✅</span>
                    )}
                    <span className={`text-4xl ${m ? '' : 'opacity-30 grayscale'}`}>
                      <InstrumentIcon instrument={instrument} />
                    </span>
                    <span
                      className={`mt-1.5 text-[13px] leading-tight font-semibold ${m ? '' : 'text-black/40'}`}
                    >
                      {instrument.name}
                    </span>
                    {!m && (
                      <span className="mt-1 flex items-center gap-0.5 text-[11px] font-bold text-black/40">
                        <LockIcon className="size-3" /> {instrument.unlockXp}
                        {' XP'}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}

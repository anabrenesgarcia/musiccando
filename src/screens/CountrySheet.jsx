import { BottomSheet } from '../components/BottomSheet.jsx';
import { InstrumentIcon, SongIcon } from '../components/InstrumentIcon.jsx';
import { findCountry } from '../data/countries.js';
import { findInstrument } from '../data/instruments.js';
import { SONGS } from '../data/songs.js';
import { speak } from '../lib/speech.js';
import { unlockedInstruments, useProgress } from '../store/useProgress.js';
import { useUI } from '../store/useUI.js';
import { useT } from '../lib/i18n.js';

export function CountrySheet({ id, onClose }) {
  const t = useT();
  const country = findCountry(id);
  const open = useUI((s) => s.open);
  const xp = useProgress((s) => s.xp);
  const unlocked = unlockedInstruments(xp);
  if (!country) {
    return null;
  }
  const songs = SONGS.filter((song) => song.country === country.id);
  return (
    <BottomSheet open onClose={onClose} title={`${country.flag} ${country.name}`} tall>
      <p className="text-[16px] leading-relaxed">{country.fact}</p>
      <button
        onClick={() => speak(country.word.es)}
        className="mt-4 flex w-full items-center gap-3 rounded-2xl bg-sun/20 p-4 text-left"
      >
        <span className="text-2xl">🗣️</span>
        <span>
          <span className="block text-xs font-bold tracking-wide text-amber-700 uppercase">
            {t('country.word')}
          </span>
          <span className="font-display text-xl font-semibold">{country.word.es}</span>{' '}
          <span className="text-ink-soft">
            {'— '}
            {country.word.en}
          </span>
        </span>
      </button>
      <h3 className="mt-6 mb-2 text-lg font-semibold">{t('country.styles')}</h3>
      <div className="space-y-2.5">
        {country.genres.map((genre) => (
          <a
            key={genre.name}
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(genre.youtube)}`}
            target="_blank"
            rel="noreferrer"
            className="block rounded-2xl border-2 border-black/5 p-4"
          >
            <span className="flex items-center justify-between font-display text-lg font-semibold">
              {genre.name} <span className="text-sm text-brand">{t('country.listen')}</span>
            </span>
            <span className="text-[15px] text-ink-soft">{genre.desc}</span>
          </a>
        ))}
      </div>
      <h3 className="mt-6 mb-2 text-lg font-semibold">{t('country.instruments')}</h3>
      <div className="flex flex-wrap gap-2">
        {country.instruments.map((instrument) => {
          const y = findInstrument(instrument);
          if (!y) {
            return null;
          }
          const x = unlocked.includes(instrument);
          return (
            <button
              key={instrument}
              onClick={() =>
                open({
                  type: 'instrument',
                  id: instrument,
                })
              }
              className={`rounded-full px-3 py-2 text-sm font-semibold ${x ? 'bg-blush text-brand' : 'bg-black/5 text-black/40'}`}
            >
              <InstrumentIcon instrument={y} /> {y.name} {!x && '🔒'}
            </button>
          );
        })}
      </div>
      {songs.length > 0 && (
        <>
          <h3 className="mt-6 mb-2 text-lg font-semibold">{t('country.songs')}</h3>
          <div className="space-y-2">
            {songs.map((song) => (
              <button
                key={song.id}
                onClick={() =>
                  open({
                    type: 'song',
                    songId: song.id,
                  })
                }
                className="chip flex w-full items-center gap-3"
              >
                <span className="text-2xl">
                  <SongIcon song={song} />
                </span>
                <span className="flex-1 font-display font-semibold">{song.title}</span>
                <span className="rounded-lg bg-blush px-2 py-0.5 text-xs font-bold text-brand">
                  {song.level}
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </BottomSheet>
  );
}

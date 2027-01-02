import { useState } from 'react';
import { ArrowLeft as ArrowLeftIcon, Lock as LockIcon, Share2 as Share2Icon } from 'lucide-react';
import { Lyrics } from '../components/Lyrics.jsx';
import { YouTubePlayer } from '../components/YouTubePlayer.jsx';
import { findCountry } from '../data/countries.js';
import { findSong } from '../data/songs.js';
import { shareSong } from '../lib/share.js';
import { isSongUnlocked, useProgress } from '../store/useProgress.js';
import { useUI } from '../store/useUI.js';
import { useT } from '../lib/i18n.js';
import { SongIcon } from '../components/InstrumentIcon.jsx';

export function SongDetail({ songId }) {
  const t = useT();
  const song = findSong(songId);
  const state = useProgress();
  const { close, open, notify } = useUI();
  const [tab, setTab] = useState('lyrics');
  if (!song) {
    return null;
  }
  const unlocked = isSongUnlocked(song.id, state);
  const country = findCountry(song.country);
  return (
    <div className="absolute inset-0 z-40 flex flex-col bg-cream">
      <div
        className="relative shrink-0 overflow-hidden px-4 pt-[calc(max(var(--safe-top,0px),env(safe-area-inset-top))+8px)] pb-5 text-white"
        style={{
          background: `linear-gradient(160deg, ${song.color}, #A8323A)`,
        }}
      >
        <span className="pointer-events-none absolute -right-4 -bottom-6 text-[120px] opacity-25">
          <SongIcon song={song} />
        </span>
        <div className="relative flex items-center justify-between">
          <button
            onClick={close}
            aria-label={t('common.back')}
            className="grid size-10 place-items-center rounded-full bg-white/20"
          >
            <ArrowLeftIcon className="size-6" />
          </button>
          <button
            onClick={async () => notify(await shareSong(song, state.progress[song.id]?.stars))}
            aria-label={t('song.share')}
            className="grid size-10 place-items-center rounded-full bg-white/20"
          >
            <Share2Icon className="size-5" />
          </button>
        </div>
        <p className="relative mt-3 text-sm font-bold tracking-wide text-white/80 uppercase">
          {song.level}
          {' · '}
          {song.genre}
        </p>
        <h1 className="relative text-[28px] leading-tight font-bold">{song.title}</h1>
        <button
          onClick={() =>
            country &&
            open({
              type: 'country',
              id: country.id,
            })
          }
          className="relative mt-1 text-[15px] text-white/90 underline-offset-2 hover:underline"
        >
          {country?.flag} {song.origin}
        </button>
      </div>
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pt-5 pb-6">
        <YouTubePlayer id={song.youtubeId} title={`${song.title} — ${song.performer}`} />
        <div className="mt-5 grid grid-cols-3 rounded-2xl bg-black/5 p-1">
          {['lyrics', 'grammar', 'culture'].map((g) => (
            <button
              key={g}
              onClick={() => setTab(g)}
              className={`rounded-xl py-2 text-sm font-bold capitalize ${tab === g ? 'bg-white text-brand shadow' : 'text-ink-soft'}`}
            >
              {t(`song.${g}`)}
            </button>
          ))}
        </div>
        <div className="mt-4">
          {tab === 'lyrics' && <Lyrics lines={song.lines} />}
          {tab === 'grammar' && (
            <div className="rounded-2xl bg-white p-5">
              <h3 className="text-xl font-semibold">{song.grammar.title}</h3>
              <p className="mt-2 text-ink-soft">{song.grammar.explain}</p>
              <ul className="mt-3 space-y-2">
                {song.grammar.examples.map((example) => (
                  <li key={example.es} className="rounded-xl bg-cream px-3 py-2">
                    <strong>{example.es}</strong>
                    <span className="block text-sm text-ink-soft">{example.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {tab === 'culture' && (
            <div className="space-y-3">
              <p className="rounded-2xl bg-white p-5 text-[16px] leading-relaxed">{song.intro}</p>
              <p className="rounded-2xl bg-sun/20 p-5 text-[16px] leading-relaxed">
                {'🌎 '}
                {song.culture}
              </p>
              {country && (
                <button
                  onClick={() =>
                    open({
                      type: 'country',
                      id: country.id,
                    })
                  }
                  className="chip flex w-full items-center gap-3"
                >
                  <span className="text-3xl">{country.flag}</span>
                  {t('song.explore', { country: country.name })}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="shrink-0 border-t-2 border-black/5 px-5 pt-3 pb-[max(20px,env(safe-area-inset-bottom))]">
        {unlocked ? (
          <button
            className="btn-brand"
            onClick={() =>
              open({
                type: 'lesson',
                songId: song.id,
              })
            }
          >
            {t(state.progress[song.id] ? 'song.practise' : 'song.start')}
          </button>
        ) : (
          <button className="btn-off" disabled>
            <LockIcon className="size-5" />
            {t('song.locked')}
          </button>
        )}
      </div>
    </div>
  );
}

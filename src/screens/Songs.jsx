import { useState } from 'react';
import {
  ExternalLink as ExternalLinkIcon,
  Lock as LockIcon,
  Play as PlayIcon,
  Star as StarIcon,
} from 'lucide-react';
import { Header } from '../components/Header.jsx';
import { LEVELS, levelIndex } from '../data/levels.js';
import { SONGS } from '../data/songs.js';
import { isSongUnlocked, useProgress } from '../store/useProgress.js';
import { useUI } from '../store/useUI.js';

const playlistUrl = (songs) =>
  `https://www.youtube.com/watch_videos?video_ids=${songs.map((song) => song.youtubeId).join(',')}`;

export function Songs() {
  const state = useProgress();
  const open = useUI((s) => s.open);
  const [levelFilter, setLevelFilter] = useState('all');
  const songs = levelFilter === 'all' ? SONGS : SONGS.filter((song) => song.level === levelFilter);
  const playlists = [
    {
      title: `Tu playlist ${state.level}`,
      sub: 'Matched to your level',
      emoji: '🎯',
      color: '#A8323A',
      list: SONGS.filter((song) => levelIndex(song.level) <= levelIndex(state.level)).slice(-6),
    },
    {
      title: 'México lindo',
      sub: 'Rancheras, sones y corridos',
      emoji: '🇲🇽',
      color: '#2E9E6A',
      list: SONGS.filter((song) => song.country === 'mexico'),
    },
    {
      title: 'Para cantar en clase',
      sub: 'Easy & catchy',
      emoji: '🎤',
      color: '#E8553D',
      list: SONGS.filter((song) => song.level === 'A1' || song.level === 'A2'),
    },
    {
      title: 'Poesía y música',
      sub: 'Martí, los llanos…',
      emoji: '📜',
      color: '#8E44AD',
      list: SONGS.filter((song) => song.level === 'B2' || song.id === 'la-llorona'),
    },
    {
      title: 'Mis favoritas',
      sub: "Songs you've completed",
      emoji: '⭐',
      color: '#B7950B',
      list: SONGS.filter((song) => state.progress[song.id]),
    },
  ].filter((f) => f.list.length > 0);
  return (
    <>
      <Header title="Canciones" subtitle={`${SONGS.length} songs · tap any word to learn it`} />
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto pb-8">
        <h2 className="px-5 pt-5 text-xl font-semibold">Playlists for you</h2>
        <div className="no-scrollbar flex gap-3 overflow-x-auto px-5 pt-3 pb-2">
          {playlists.map((playlist) => (
            <a
              key={playlist.title}
              href={playlistUrl(playlist.list)}
              target="_blank"
              rel="noreferrer"
              className="relative flex h-40 w-36 shrink-0 flex-col justify-between overflow-hidden rounded-3xl p-4 text-white shadow-[0_4px_0_rgb(0_0_0/0.15)]"
              style={{
                background: `linear-gradient(150deg, ${playlist.color}, ${playlist.color}bb)`,
              }}
            >
              <span className="text-4xl">{playlist.emoji}</span>
              <span>
                <span className="block font-display text-[17px] leading-tight font-semibold">
                  {playlist.title}
                </span>
                <span className="mt-0.5 block text-xs text-white/85">
                  {playlist.list.length} {playlist.list.length === 1 ? 'song' : 'songs'}
                  {' · '}
                  {playlist.sub}
                </span>
              </span>
              <span className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-white/25">
                <PlayIcon className="size-4 fill-white" />
              </span>
            </a>
          ))}
        </div>
        <p className="flex items-center gap-1 px-5 text-xs text-ink-soft">
          {'Playlists open on YouTube '}
          <ExternalLinkIcon className="size-3" />
        </p>
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-5 pt-5">
          {['all', ...LEVELS].map((f) => (
            <button
              key={f}
              onClick={() => setLevelFilter(f)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold ${levelFilter === f ? 'bg-brand text-white' : 'bg-white text-ink shadow-[0_2px_0_rgb(0_0_0/0.06)]'}`}
            >
              {f === 'all' ? 'All levels' : f}
              {f === state.level && ' · you'}
            </button>
          ))}
        </div>
        <ul className="mt-4 space-y-2.5 px-4">
          {songs.map((song) => {
            const m = isSongUnlocked(song.id, state);
            const y = state.progress[song.id];
            return (
              <li key={song.id}>
                <button
                  onClick={() =>
                    open({
                      type: 'song',
                      songId: song.id,
                    })
                  }
                  className="flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-[0_2px_0_rgb(0_0_0/0.05)] active:scale-[0.99]"
                >
                  <span
                    className="grid size-14 shrink-0 place-items-center rounded-2xl text-3xl"
                    style={{
                      background: song.color + '30',
                    }}
                  >
                    {song.emoji}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-[17px] font-semibold">
                      {song.title}
                    </span>
                    <span className="block truncate text-sm text-ink-soft">
                      {song.performer}
                      {' · '}
                      {song.genre}
                    </span>
                  </span>
                  <span className="flex flex-col items-end gap-1">
                    <span className="rounded-lg bg-blush px-2 py-0.5 text-xs font-bold text-brand">
                      {song.level}
                    </span>
                    {y ? (
                      <span className="flex">
                        {[1, 2, 3].map((x) => (
                          <StarIcon
                            key={x}
                            className={`size-3.5 ${x <= y.stars ? 'fill-sun text-amber-500' : 'text-black/20'}`}
                          />
                        ))}
                      </span>
                    ) : m ? (
                      <span className="text-xs font-bold text-ok">NEW</span>
                    ) : (
                      <LockIcon className="size-4 text-black/30" />
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

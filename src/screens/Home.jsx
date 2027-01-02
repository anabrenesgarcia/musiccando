import { useEffect, useRef, useState } from 'react';
import {
  BookOpen as BookOpenIcon,
  Dumbbell as DumbbellIcon,
  Flame as FlameIcon,
  Lock as LockIcon,
  Star as StarIcon,
} from 'lucide-react';
import { BottomSheet } from '../components/BottomSheet.jsx';
import { Header } from '../components/Header.jsx';
import { ProgressRing } from '../components/ProgressRing.jsx';
import { LEVELS, UNITS } from '../data/levels.js';
import { SONGS_BY_LEVEL } from '../data/songs.js';
import { lastSevenDays } from '../lib/dates.js';
import { sfx } from '../lib/sounds.js';
import { isSongUnlocked, nextSong, useProgress, xpToday } from '../store/useProgress.js';
import { useUI } from '../store/useUI.js';
import { useLocale, useT } from '../lib/i18n.js';
import { SongIcon } from '../components/InstrumentIcon.jsx';

const PATH_OFFSETS = [0, 52, 78, 52, 0, -52, -78, -52];

export function Home() {
  const t = useT();
  const locale = useLocale();
  const state = useProgress();
  const open = useUI((s) => s.open);
  const notify = useUI((s) => s.notify);
  const [selectedSong, setSelectedSong] = useState(null);
  const [guideLevel, setGuideLevel] = useState(null);
  const next = nextSong(state);
  const todayXp = xpToday(state);
  const goalProgress = Math.min(1, todayXp / state.dailyGoal);
  const week = lastSevenDays();
  const wordCount = Object.keys(state.words).length;
  const nextSongRef = useRef(null);
  useEffect(() => {
    const T = setTimeout(
      () =>
        nextSongRef.current?.scrollIntoView({
          block: 'center',
          behavior: 'smooth',
        }),
      250,
    );
    return () => clearTimeout(T);
  }, []);
  return (
    <>
      <Header />
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
        <div className="relative z-10 mx-4 -mt-2 rounded-3xl bg-white p-4 shadow-[0_6px_20px_-8px_rgb(0_0_0/0.2)]">
          <div className="flex items-center gap-4">
            <ProgressRing pct={goalProgress} />
            <div className="min-w-0 flex-1">
              <p className="font-display text-lg font-semibold">
                {t(goalProgress >= 1 ? 'home.goalDone' : 'home.goal')}
              </p>
              <p className="text-sm text-ink-soft">
                {t('home.xpToday', { xp: todayXp, goal: state.dailyGoal })}
              </p>
              <div className="mt-2 flex gap-1.5">
                {week.map((T) => {
                  const N = state.xpByDay[T] ?? 0;
                  const M = T === week[6];
                  return (
                    <span
                      key={T}
                      title={T}
                      className={`grid size-6 place-items-center rounded-full text-[10px] font-bold ${N > 0 ? 'bg-orange-400 text-white' : M ? 'border-2 border-dashed border-orange-300 text-orange-400' : 'bg-black/5 text-black/30'}`}
                    >
                      {N > 0 ? (
                        <FlameIcon className="size-3.5 fill-white" />
                      ) : (
                        new Date(T + 'T12:00')
                          .toLocaleDateString(locale, {
                            weekday: 'narrow',
                          })
                          .toUpperCase()
                      )}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              onClick={() =>
                wordCount >= 4
                  ? open({
                      type: 'practice',
                    })
                  : notify(t('home.practiceLocked'))
              }
              className="flex items-center justify-center gap-2 rounded-2xl bg-blush py-2.5 text-sm font-bold text-brand"
            >
              <DumbbellIcon className="size-4" />
              {t('home.practice', { count: wordCount })}
            </button>
            <button
              onClick={() =>
                next &&
                open({
                  type: 'lesson',
                  songId: next.id,
                })
              }
              disabled={!next}
              className="flex items-center justify-center gap-2 rounded-2xl bg-brand py-2.5 text-sm font-bold text-white disabled:opacity-40"
            >
              {t('home.next')}
            </button>
          </div>
        </div>
        <div className="pb-10">
          {LEVELS.map((level) => {
            const N = SONGS_BY_LEVEL.filter((z) => z.level === level);
            const M = UNITS[level];
            const A = N.every((z) => state.progress[z.id]);
            return (
              <section key={level} className="mt-6">
                <div
                  className="mx-4 flex items-center justify-between rounded-2xl p-4 text-white shadow-[0_4px_0_rgb(0_0_0/0.15)]"
                  style={{
                    background: M.color,
                  }}
                >
                  <div>
                    <p className="font-display text-lg font-semibold">{t(`unit.${level}.title`)}</p>
                    <p className="text-sm text-white/90">{t(`unit.${level}.subtitle`)}</p>
                  </div>
                  <button
                    onClick={() => setGuideLevel(level)}
                    className="flex items-center gap-1.5 rounded-xl border-2 border-white/40 px-3 py-2 text-sm font-bold"
                  >
                    <BookOpenIcon className="size-4" />
                    {t('home.guide')}
                  </button>
                </div>
                <div className="relative mt-10 flex flex-col items-center gap-10">
                  {N.map((z, V) => {
                    const B = isSongUnlocked(z.id, state);
                    const G = state.progress[z.id];
                    const K = next?.id === z.id;
                    return (
                      <div
                        key={z.id}
                        ref={K ? nextSongRef : undefined}
                        style={{
                          transform: `translateX(${PATH_OFFSETS[V % PATH_OFFSETS.length]}px)`,
                        }}
                        className="relative flex flex-col items-center"
                      >
                        {K && (
                          <span className="absolute -top-11 left-1/2 z-10 -translate-x-1/2 animate-bob rounded-xl border-2 border-black/10 bg-white px-3 py-1.5 font-display text-sm font-bold whitespace-nowrap text-brand shadow">
                            {t('home.start')}
                            <span className="absolute -bottom-[7px] left-1/2 size-3 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-black/10 bg-white" />
                          </span>
                        )}
                        <button
                          onClick={() => {
                            sfx.tap();
                            if (B) {
                              setSelectedSong(z);
                            } else {
                              notify(t('home.songLocked'));
                            }
                          }}
                          aria-label={B ? z.title : t('home.lockedLabel', { title: z.title })}
                          className={`relative grid size-[76px] place-items-center rounded-full text-4xl transition active:translate-y-1 ${G ? 'bg-sun shadow-[0_6px_0_#c48f1c]' : B ? 'shadow-[0_6px_0_rgb(0_0_0/0.25)]' : 'bg-[#e3e3e3] shadow-[0_6px_0_#c4c4c4] grayscale'} ${K ? 'ring-8 ring-black/5' : ''}`}
                          style={
                            B && !G
                              ? {
                                  background: M.color,
                                }
                              : undefined
                          }
                        >
                          {B ? (
                            <SongIcon song={z} />
                          ) : (
                            <LockIcon className="size-8 text-black/30" />
                          )}
                        </button>
                        {G && (
                          <div className="absolute top-[64px] left-1/2 flex -translate-x-1/2">
                            {[1, 2, 3].map((P) => (
                              <StarIcon
                                key={P}
                                className={`size-4 ${P <= G.stars ? 'fill-sun text-amber-500' : 'fill-white text-black/20'}`}
                              />
                            ))}
                          </div>
                        )}
                        <p className="mt-5 w-32 text-center text-[12px] leading-tight font-semibold text-ink-soft">
                          {z.title}
                        </p>
                      </div>
                    );
                  })}
                  <button
                    onClick={() => {
                      if (!A) {
                        return notify(t('home.chestLocked'));
                      }
                      const z = state.openChest(level);
                      notify(z ? t('home.chestGems', { count: z }) : t('home.chestOpened'));
                      if (z) {
                        sfx.fanfare();
                      }
                    }}
                    className={`grid size-[68px] place-items-center text-5xl transition ${A && !state.chests.includes(level) ? 'animate-bob' : A ? 'opacity-50' : 'grayscale opacity-50'}`}
                    aria-label={t('home.chest')}
                  >
                    {state.chests.includes(level) ? '📭' : '🎁'}
                  </button>
                </div>
              </section>
            );
          })}
        </div>
      </div>
      <BottomSheet open={!!selectedSong} onClose={() => setSelectedSong(null)}>
        {selectedSong && (
          <div className="text-center">
            <div
              className="mx-auto grid size-20 place-items-center rounded-3xl text-5xl"
              style={{
                background: selectedSong.color + '33',
              }}
            >
              <SongIcon song={selectedSong} />
            </div>
            <h3 className="mt-3 text-2xl font-bold">{selectedSong.title}</h3>
            <p className="text-ink-soft">
              {selectedSong.level}
              {' · '}
              {selectedSong.genre}
              {' · '}
              {selectedSong.performer}
            </p>
            {state.progress[selectedSong.id] && (
              <p className="mt-2 font-semibold text-amber-600">
                {'⭐'.repeat(state.progress[selectedSong.id].stars)}{' '}
                {t('home.best', { best: state.progress[selectedSong.id].best })}
              </p>
            )}
            <div className="mt-5 grid gap-3">
              <button
                className="btn-brand"
                onClick={() => {
                  open({
                    type: 'lesson',
                    songId: selectedSong.id,
                  });
                  setSelectedSong(null);
                }}
              >
                {t(state.progress[selectedSong.id] ? 'home.again' : 'home.lesson')}
              </button>
              <button
                className="btn-ghost"
                onClick={() => {
                  open({
                    type: 'song',
                    songId: selectedSong.id,
                  });
                  setSelectedSong(null);
                }}
              >
                {t('home.listenRead')}
              </button>
            </div>
          </div>
        )}
      </BottomSheet>
      <BottomSheet
        open={!!guideLevel}
        onClose={() => setGuideLevel(null)}
        title={guideLevel ? `${t('home.guide')} · ${t(`unit.${guideLevel}.title`)}` : ''}
        tall
      >
        {guideLevel &&
          SONGS_BY_LEVEL.filter((T) => T.level === guideLevel).map((T) => (
            <div key={T.id} className="mb-4 rounded-2xl bg-cream p-4">
              <p className="text-xs font-bold tracking-wide text-coral uppercase">
                <SongIcon song={T} /> {T.title}
              </p>
              <p className="mt-1 font-display text-lg font-semibold">{T.grammar.title}</p>
              <p className="mt-1 text-[15px] text-ink-soft">{T.grammar.explain}</p>
              <ul className="mt-2 space-y-0.5 text-[15px]">
                {T.grammar.examples.map((example) => (
                  <li key={example.es}>
                    <strong>{example.es}</strong>
                    {' — '}
                    <span className="text-ink-soft">{example.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
      </BottomSheet>
    </>
  );
}

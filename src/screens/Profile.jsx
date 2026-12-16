import { useState } from 'react';
import {
  BookOpen as BookOpenIcon,
  EighthNotes as EighthNotesIcon,
  Flame as FlameIcon,
  Gem as GemIcon,
  Trophy as TrophyIcon,
  Zap as ZapIcon,
} from 'lucide-react';
import { Header } from '../components/Header.jsx';
import { INSTRUMENTS } from '../data/instruments.js';
import { LEAGUES } from '../data/league.js';
import { SONGS } from '../data/songs.js';
import { lastSevenDays } from '../lib/dates.js';
import { unlockedInstruments, useProgress } from '../store/useProgress.js';
import { useUI } from '../store/useUI.js';

export function Profile({ onRetest }) {
  const state = useProgress();
  const open = useUI((s) => s.open);
  const [confirmReset, setConfirmReset] = useState(false);
  const songsLearned = Object.keys(state.progress).length;
  const wordsFound = Object.keys(state.words).length;
  const hasPerfectSong = Object.values(state.progress).some((S) => S.stars === 3);
  const hasKaraokeStar = Object.values(state.progress).some((S) => S.karaoke >= 85);
  const week = lastSevenDays();
  const maxDayXp = Math.max(state.dailyGoal, ...week.map((S) => state.xpByDay[S] ?? 0));
  const achievements = [
    {
      emoji: '🎵',
      title: 'Primera canción',
      desc: 'Complete your first song',
      ok: songsLearned >= 1,
    },
    {
      emoji: '🔥',
      title: 'En racha',
      desc: 'Reach a 3-day streak',
      ok: state.bestStreak >= 3,
    },
    {
      emoji: '🗓️',
      title: 'Una semana',
      desc: 'Reach a 7-day streak',
      ok: state.bestStreak >= 7,
    },
    {
      emoji: '🐣',
      title: 'Nivel A1 completo',
      desc: 'Finish every A1 song',
      ok: SONGS.filter((song) => song.level === 'A1').every((S) => state.progress[S.id]),
    },
    {
      emoji: '⭐',
      title: 'Perfección',
      desc: 'Get 3 stars on a song',
      ok: hasPerfectSong,
    },
    {
      emoji: '🎤',
      title: 'Estrella del karaoke',
      desc: 'Score 85%+ singing',
      ok: hasKaraokeStar,
    },
    {
      emoji: '📚',
      title: '50 palabras',
      desc: 'Discover 50 words',
      ok: wordsFound >= 50,
    },
    {
      emoji: '🎸',
      title: 'Coleccionista',
      desc: 'Unlock 8 instruments',
      ok: unlockedInstruments(state.xp).length >= 8,
    },
    {
      emoji: '🌎',
      title: 'Trotamundos',
      desc: 'Pass 5 instrument quizzes',
      ok: state.instrumentQuiz.length >= 5,
    },
  ];
  return (
    <>
      <Header
        title={state.name || 'Perfil'}
        subtitle={`Learning since ${new Date(state.joinedAt).toLocaleDateString('es-ES', {
          month: 'long',
          year: 'numeric',
        })}`}
      />
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-4 pt-4 pb-10">
        <div className="grid grid-cols-2 gap-2.5">
          <StatCard
            icon={<FlameIcon className="size-6 fill-orange-400 text-orange-500" />}
            value={state.streak}
            label={`Day streak (best ${state.bestStreak})`}
          />
          <StatCard
            icon={<ZapIcon className="size-6 fill-sun text-amber-500" />}
            value={state.xp}
            label="Total XP"
          />
          <StatCard
            icon={<TrophyIcon className="size-6 text-amber-500" />}
            value={LEAGUES[state.tier].name}
            label="Current league"
          />
          <StatCard
            icon={<EighthNotesIcon className="size-6 text-brand" />}
            value={`${songsLearned}/${SONGS.length}`}
            label="Songs learned"
          />
          <StatCard
            icon={<BookOpenIcon className="size-6 text-sky-500" />}
            value={wordsFound}
            label="Words found"
          />
          <StatCard
            icon={<span className="text-2xl">🎸</span>}
            value={`${unlockedInstruments(state.xp).length}/${INSTRUMENTS.length}`}
            label="Instruments"
          />
        </div>
        <h3 className="mt-6 mb-2 text-lg font-semibold">This week</h3>
        <div className="flex h-36 items-end gap-2 rounded-3xl bg-white p-4">
          {week.map((S) => {
            const T = state.xpByDay[S] ?? 0;
            return (
              <div key={S} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-[10px] font-bold text-ink-soft">{T || ''}</span>
                <div
                  className="w-full rounded-lg bg-sun transition-all"
                  style={{
                    height: `${Math.max(4, (T / maxDayXp) * 80)}px`,
                    opacity: T ? 1 : 0.25,
                  }}
                />
                <span className="text-[11px] font-semibold text-ink-soft">
                  {new Date(S + 'T12:00')
                    .toLocaleDateString('es-ES', {
                      weekday: 'short',
                    })
                    .slice(0, 2)}
                </span>
              </div>
            );
          })}
        </div>
        <h3 className="mt-6 mb-2 text-lg font-semibold">Logros</h3>
        <ul className="grid grid-cols-3 gap-2.5">
          {achievements.map((achievement) => (
            <li
              key={achievement.title}
              title={achievement.desc}
              className={`flex flex-col items-center rounded-2xl p-3 text-center ${achievement.ok ? 'bg-white shadow-[0_3px_0_rgb(0_0_0/0.06)]' : 'bg-black/5'}`}
            >
              <span className={`text-3xl ${achievement.ok ? '' : 'opacity-30 grayscale'}`}>
                {achievement.emoji}
              </span>
              <span
                className={`mt-1 text-[12px] leading-tight font-bold ${achievement.ok ? '' : 'text-black/40'}`}
              >
                {achievement.title}
              </span>
              <span className="mt-0.5 text-[10px] leading-tight text-ink-soft">
                {achievement.desc}
              </span>
            </li>
          ))}
        </ul>
        <h3 className="mt-6 mb-2 text-lg font-semibold">Settings</h3>
        <div className="divide-y divide-black/5 rounded-3xl bg-white">
          <SettingRow label="Daily goal">
            <select
              value={state.dailyGoal}
              onChange={(S) =>
                state.set({
                  dailyGoal: Number(S.target.value),
                })
              }
              className="rounded-xl bg-cream px-3 py-2 font-semibold"
            >
              {[10, 20, 30, 50].map((S) => (
                <option key={S} value={S}>
                  {S}
                  {' XP'}
                </option>
              ))}
            </select>
          </SettingRow>
          <SettingRow label="Sound effects">
            <button
              onClick={() =>
                state.set({
                  sound: !state.sound,
                })
              }
              className={`h-8 w-14 rounded-full p-1 transition ${state.sound ? 'bg-ok' : 'bg-black/20'}`}
              aria-pressed={state.sound}
            >
              <span
                className={`block size-6 rounded-full bg-white transition ${state.sound ? 'translate-x-6' : ''}`}
              />
            </button>
          </SettingRow>
          <SettingRow label="Voice speed">
            <select
              value={state.ttsRate}
              onChange={(S) =>
                state.set({
                  ttsRate: Number(S.target.value),
                })
              }
              className="rounded-xl bg-cream px-3 py-2 font-semibold"
            >
              <option value={0.65}>Slow</option>
              <option value={0.85}>Normal</option>
              <option value={1}>Native</option>
            </select>
          </SettingRow>
          <SettingRow label={`Level: ${state.level}`}>
            <button
              onClick={onRetest}
              className="rounded-xl bg-blush px-3 py-2 text-sm font-bold text-brand"
            >
              Retake test
            </button>
          </SettingRow>
          <SettingRow label="Shop">
            <button
              onClick={() =>
                open({
                  type: 'shop',
                })
              }
              className="flex items-center gap-1 rounded-xl bg-sky-100 px-3 py-2 text-sm font-bold text-sky-700"
            >
              <GemIcon className="size-4" /> {state.gems}
            </button>
          </SettingRow>
        </div>
        <div className="mt-6 text-center">
          {confirmReset ? (
            <div className="rounded-2xl bg-red-50 p-4">
              <p className="font-semibold text-bad">Delete all progress on this device?</p>
              <div className="mt-3 flex justify-center gap-3">
                <button
                  onClick={() => setConfirmReset(false)}
                  className="rounded-xl bg-white px-4 py-2 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => state.reset()}
                  className="rounded-xl bg-bad px-4 py-2 font-semibold text-white"
                >
                  Reset
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setConfirmReset(true)}
              className="text-sm font-semibold text-ink-soft underline"
            >
              Reset progress
            </button>
          )}
          <p className="mt-4 text-xs text-ink-soft">
            Progress is saved on this device. Musiccando · Dra. Ana Brenes
          </p>
        </div>
      </div>
    </>
  );
}

function StatCard({ icon, value, label }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border-2 border-black/5 bg-white p-3">
      {icon}
      <div className="min-w-0">
        <p className="font-display text-xl leading-none font-bold">{value}</p>
        <p className="mt-1 text-xs leading-tight text-ink-soft">{label}</p>
      </div>
    </div>
  );
}

function SettingRow({ label, children }) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <span className="font-semibold">{label}</span>
      {children}
    </div>
  );
}

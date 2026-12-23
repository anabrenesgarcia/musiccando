import { useMemo, useState } from 'react';
import {
  Copy as CopyIcon,
  Heart as HeartIcon,
  Share2 as Share2Icon,
  UserPlus as UserPlusIcon,
} from 'lucide-react';
import { Header } from '../components/Header.jsx';
import { BOTS, LEAGUES } from '../data/league.js';
import { SONGS, findSong } from '../data/songs.js';
import { formatAgo, timeUntilWeekEnds } from '../lib/dates.js';
import { botXpSoFar, communityFeed, friendFromCode } from '../lib/league.js';
import { useProgress } from '../store/useProgress.js';
import { useUI } from '../store/useUI.js';
import { useT } from '../lib/i18n.js';

export function League() {
  const t = useT();
  const state = useProgress();
  const notify = useUI((s) => s.notify);
  const open = useUI((s) => s.open);
  const [view, setView] = useState('league');
  const [code, setCode] = useState('');
  const league = LEAGUES[state.tier];
  const weekLeft = timeUntilWeekEnds();
  const ranking = useMemo(() => {
    const g = BOTS.map((bot) => ({
      name: bot.name,
      avatar: bot.avatar,
      country: bot.country,
      xp: botXpSoFar(bot.name, bot.pace, state.tier),
      me: false,
    }));
    g.push({
      name: state.name || t('league.you'),
      avatar: '🎵',
      country: '',
      xp: state.weekXp,
      me: true,
    });
    return g.sort((v, S) => S.xp - v.xp);
  }, [state.tier, state.weekXp, state.name, t('league.you')]);
  const feed = useMemo(() => communityFeed(SONGS.map((song) => song.title)), []);
  return (
    <>
      <Header
        title={t('league.title', { name: t(league.nameKey) })}
        subtitle={t('league.subtitle', { time: t(`time.${weekLeft.unit}`, weekLeft) })}
      />
      <div className="mx-4 -mt-3 grid grid-cols-2 rounded-2xl bg-white p-1 shadow-[0_6px_20px_-8px_rgb(0_0_0/0.2)]">
        {['league', 'friends'].map((g) => (
          <button
            key={g}
            onClick={() => setView(g)}
            className={`rounded-xl py-2.5 text-sm font-bold ${view === g ? 'bg-brand text-white' : 'text-ink-soft'}`}
          >
            {t(g === 'league' ? 'league.ranking' : 'league.community')}
          </button>
        ))}
      </div>
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-4 pt-4 pb-8">
        {view === 'league' ? (
          <>
            <div className="no-scrollbar flex justify-between gap-1 pb-4">
              {LEAGUES.map((g, v) => (
                <div
                  key={g.nameKey}
                  className={`flex flex-col items-center ${v === state.tier ? '' : 'opacity-35 grayscale'}`}
                >
                  <span
                    className="grid size-11 place-items-center rounded-2xl text-2xl"
                    style={{
                      background: g.color + '33',
                    }}
                  >
                    {v <= state.tier ? g.emoji : '🔒'}
                  </span>
                  <span className="mt-1 text-[10px] font-bold">{t(g.nameKey)}</span>
                </div>
              ))}
            </div>
            <ol className="overflow-hidden rounded-3xl bg-white shadow-[0_2px_0_rgb(0_0_0/0.05)]">
              {ranking.map((g, v) => (
                <li
                  key={g.name + v}
                  className={`flex items-center gap-3 px-4 py-3 ${g.me ? 'bg-blush' : ''} ${v === 3 ? 'border-t-2 border-dashed border-ok/50' : ''}`}
                >
                  <span
                    className={`w-6 text-center font-display text-lg font-bold ${v < 3 ? 'text-ok' : 'text-ink-soft'}`}
                  >
                    {v < 3 ? ['🥇', '🥈', '🥉'][v] : v + 1}
                  </span>
                  <span className="grid size-10 place-items-center rounded-full bg-cream text-xl">
                    {g.avatar}
                  </span>
                  <span className={`flex-1 font-semibold ${g.me ? 'text-brand' : ''}`}>
                    {g.name} {g.country}
                    {g.me && ` ${t('league.me')}`}
                  </span>
                  <span className="font-display font-semibold text-ink-soft">
                    {g.xp}
                    {' XP'}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-center text-xs text-ink-soft">
              {t('league.help')}
            </p>
          </>
        ) : (
          <>
            <div className="rounded-3xl bg-white p-4">
              <p className="font-semibold">{t('league.code')}</p>
              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(state.friendCode);
                    notify(t('league.copied'));
                  } catch {
                    notify(state.friendCode);
                  }
                }}
                className="mt-2 flex w-full items-center justify-between rounded-2xl bg-cream px-4 py-3 font-display text-2xl font-bold tracking-[0.2em] text-brand"
              >
                {state.friendCode} <CopyIcon className="size-5" />
              </button>
              <form
                className="mt-3 flex gap-2"
                onSubmit={(g) => {
                  g.preventDefault();
                  if (code.trim().length < 4) {
                    return notify(t('league.codeLength'));
                  }
                  const v = friendFromCode(code.trim());
                  state.addFriend(v);
                  setCode('');
                  notify(t('league.added', { friend: `${v.avatar} ${v.name}` }));
                }}
              >
                <input
                  value={code}
                  onChange={(g) => setCode(g.target.value.toUpperCase())}
                  maxLength={6}
                  placeholder={t('league.friendCode')}
                  className="min-w-0 flex-1 rounded-2xl border-2 border-black/10 px-4 py-2.5 font-display tracking-widest uppercase outline-none focus:border-sky-400"
                />
                <button
                  className="grid w-12 place-items-center rounded-2xl bg-brand text-white"
                  aria-label={t('league.add')}
                >
                  <UserPlusIcon className="size-5" />
                </button>
              </form>
              {state.friends.length > 0 && (
                <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto">
                  {state.friends.map((friend) => (
                    <div key={friend.code} className="flex shrink-0 flex-col items-center">
                      <span className="grid size-12 place-items-center rounded-full bg-cream text-2xl">
                        {friend.avatar}
                      </span>
                      <span className="mt-1 text-xs font-semibold">{friend.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <h3 className="mt-6 mb-2 text-lg font-semibold">{t('league.activity')}</h3>
            <ul className="space-y-2.5">
              {state.shares.map((share) => {
                const v = findSong(share.songId);
                return (
                  <li key={share.at} className="rounded-2xl border-2 border-brand/20 bg-white p-4">
                    <p className="text-sm">
                      <strong>🎵 {t('league.youShared')}</strong>{' '}
                      <button
                        onClick={() =>
                          open({
                            type: 'song',
                            songId: share.songId,
                          })
                        }
                        className="font-semibold text-brand"
                      >
                        «{v?.title}»
                      </button>
                    </p>
                    <p className="mt-1 text-xs text-ink-soft">
                      {t('time.ago', {
                        time: formatAgo(Math.max(1, Math.round((Date.now() - share.at) / 60000))),
                      })}
                    </p>
                  </li>
                );
              })}
              {feed.map((g, v) => {
                const S = `feed-${v}`;
                const T = state.likes.includes(S);
                return (
                  <li key={S} className="flex items-start gap-3 rounded-2xl bg-white p-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-cream text-xl">
                      {g.who.avatar}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm">
                        <strong>{g.who.name}</strong> {g.who.country}{' '}
                        {t(g.textKey, { song: g.song })}
                      </p>
                      <p className="mt-1 text-xs text-ink-soft">
                        {t('time.ago', { time: formatAgo(g.minutesAgo) })}
                      </p>
                    </div>
                    <button
                      onClick={() => state.toggleLike(S)}
                      className={`flex items-center gap-1 text-sm font-semibold ${T ? 'text-bad' : 'text-ink-soft'}`}
                      aria-pressed={T}
                    >
                      <HeartIcon className={`size-4 ${T ? 'fill-bad' : ''}`} />{' '}
                      {g.likes + (T ? 1 : 0)}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex items-center gap-2 rounded-2xl bg-sun/15 p-3 text-xs text-ink-soft">
              <Share2Icon className="size-4 shrink-0" />
              {t('league.demo')}
            </div>
          </>
        )}
      </div>
    </>
  );
}

import {
  Flame as FlameIcon,
  Gem as GemIcon,
  Heart as HeartIcon,
  Snowflake as SnowflakeIcon,
} from 'lucide-react';
import { todayLabel } from '../lib/dates.js';
import { isStreakActive, useProgress } from '../store/useProgress.js';
import { useUI } from '../store/useUI.js';
import { useLocale, useT } from '../lib/i18n.js';

function HeaderPattern() {
  const shapes = [
    [8, 30, 'c'],
    [22, 70, 'r'],
    [40, 20, 'd'],
    [60, 75, 'c'],
    [78, 25, 'r'],
    [92, 60, 'd'],
    [50, 50, 'c'],
    [15, 90, 'd'],
    [85, 92, 'c'],
  ];
  return (
    <svg
      className="pointer-events-none absolute inset-0 size-full opacity-25"
      preserveAspectRatio="none"
      viewBox="0 0 100 100"
      aria-hidden
    >
      {shapes.map(([i, l, o], c) =>
        o === 'c' ? (
          <circle key={c} cx={i} cy={l} r="1.3" fill="#fff" />
        ) : o === 'r' ? (
          <circle key={c} cx={i} cy={l} r="2" fill="none" stroke="#fff" strokeWidth="0.7" />
        ) : (
          <line
            key={c}
            x1={i - 2}
            y1={l}
            x2={i + 2}
            y2={l - 1}
            stroke="#F4B942"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        ),
      )}
    </svg>
  );
}

export function Header({ title, subtitle }) {
  const t = useT();
  const locale = useLocale();
  const state = useProgress();
  const open = useUI((s) => s.open);
  const go = useUI((s) => s.go);
  const streakActive = isStreakActive(state);
  return (
    <header className="relative shrink-0 overflow-hidden bg-brand pt-[max(var(--safe-top,0px),env(safe-area-inset-top))] text-white">
      <HeaderPattern />
      <div className="relative flex items-center justify-between px-5 pt-3">
        <button
          onClick={() => go('profile')}
          className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-sm font-bold"
          aria-label={t('header.level', { level: state.level })}
        >
          {'🇪🇸 '}
          {state.level}
        </button>
        <div className="flex items-center gap-3 font-display text-[17px] font-semibold">
          <span
            className={`flex items-center gap-1 ${streakActive ? '' : 'opacity-60'}`}
            title={t('header.streak')}
          >
            <FlameIcon className={`size-5 ${streakActive ? 'fill-sun text-sun' : ''}`} />{' '}
            {state.streak}
            {state.freezes > 0 && <SnowflakeIcon className="size-3.5 text-sky-200" />}
          </span>
          <button
            onClick={() =>
              open({
                type: 'shop',
              })
            }
            className="flex items-center gap-1"
            title={t('header.gems')}
          >
            <GemIcon className="size-5 fill-sky-300 text-sky-200" /> {state.gems}
          </button>
          <button
            onClick={() =>
              open({
                type: 'shop',
              })
            }
            className="flex items-center gap-1"
            title={t('header.hearts')}
          >
            <HeartIcon className="size-5 fill-[#ff6b6b] text-[#ff6b6b]" /> {state.hearts}
          </button>
        </div>
      </div>
      <div className="relative px-5 pt-2 pb-5 text-center">
        <h1 className="text-[28px] leading-tight font-bold tracking-tight">
          {title ?? 'musiccando'}
        </h1>
        <p className="mt-0.5 text-[15px] font-medium text-white/85">
          {subtitle ?? t('header.today', { date: todayLabel(locale) })}
        </p>
      </div>
    </header>
  );
}

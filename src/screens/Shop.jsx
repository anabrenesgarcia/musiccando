import { useEffect, useState } from 'react';
import { Gem as GemIcon, Heart as HeartIcon, Snowflake as SnowflakeIcon } from 'lucide-react';
import { BottomSheet } from '../components/BottomSheet.jsx';
import { HEART_REFILL_MS, MAX_HEARTS, PRICES, useProgress } from '../store/useProgress.js';
import { useUI } from '../store/useUI.js';

export function Shop({ onClose }) {
  const state = useProgress();
  const notify = useUI((s) => s.notify);
  const [, setTick] = useState(0);
  useEffect(() => {
    const m = setInterval(() => setTick((y) => y + 1), 1000);
    return () => clearInterval(m);
  }, []);
  const msLeft = state.hearts >= MAX_HEARTS ? 0 : HEART_REFILL_MS - (Date.now() - state.heartsAt);
  const minutes = Math.max(0, Math.floor(msLeft / 60000));
  const seconds = Math.max(0, Math.floor((msLeft % 60000) / 1000));
  return (
    <BottomSheet open onClose={onClose} title="Tienda">
      <p className="flex items-center gap-2 font-display text-2xl font-bold text-sky-600">
        <GemIcon className="size-7 fill-sky-300" /> {state.gems}
        {' gems'}
      </p>
      <div className="mt-4 rounded-3xl border-2 border-black/5 p-4">
        <div className="flex items-center gap-1">
          {Array.from(
            {
              length: MAX_HEARTS,
            },
            (m, y) => (
              <HeartIcon
                key={y}
                className={`size-7 ${y < state.hearts ? 'fill-[#ff4b4b] text-[#ff4b4b]' : 'text-black/15'}`}
              />
            ),
          )}
        </div>
        <p className="mt-2 text-sm text-ink-soft">
          {state.hearts >= MAX_HEARTS
            ? 'Your hearts are full.'
            : `Next heart in ${minutes}:${String(seconds).padStart(2, '0')}`}
        </p>
        <button
          className={
            state.hearts < MAX_HEARTS && state.gems >= PRICES.refill
              ? 'btn-brand mt-3'
              : 'btn-off mt-3'
          }
          disabled={state.hearts >= MAX_HEARTS || state.gems < PRICES.refill}
          onClick={() => state.refillHearts() && notify('Hearts refilled ❤️')}
        >
          {'Refill hearts · '}
          <GemIcon className="size-4" /> {PRICES.refill}
        </button>
      </div>
      <div className="mt-3 rounded-3xl border-2 border-black/5 p-4">
        <p className="flex items-center gap-2 font-display text-lg font-semibold">
          <SnowflakeIcon className="size-6 text-sky-500" />
          {' Streak freeze ('}
          {state.freezes}/2)
        </p>
        <p className="mt-1 text-sm text-ink-soft">Protects your streak if you miss a day.</p>
        <button
          className={
            state.freezes < 2 && state.gems >= PRICES.freeze ? 'btn-brand mt-3' : 'btn-off mt-3'
          }
          disabled={state.freezes >= 2 || state.gems < PRICES.freeze}
          onClick={() => state.buyFreeze() && notify('Streak freeze equipped ❄️')}
        >
          {'Buy · '}
          <GemIcon className="size-4" /> {PRICES.freeze}
        </button>
      </div>
      <p className="mt-4 text-center text-sm text-ink-soft">
        Earn gems by finishing songs, opening unit chests and instrument quizzes. Practising words
        refills 1 heart.
      </p>
    </BottomSheet>
  );
}

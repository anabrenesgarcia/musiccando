import { Gem as GemIcon, Snowflake as SnowflakeIcon } from 'lucide-react';
import { BottomSheet } from '../components/BottomSheet.jsx';
import { PRICES, useProgress } from '../store/useProgress.js';
import { useUI } from '../store/useUI.js';
import { useT } from '../lib/i18n.js';

export function Shop({ onClose }) {
  const t = useT();
  const state = useProgress();
  const notify = useUI((s) => s.notify);
  return (
    <BottomSheet open onClose={onClose} title={t('shop.title')}>
      <p className="flex items-center gap-2 font-display text-2xl font-bold text-sky-600">
        <GemIcon className="size-7 fill-sky-300" /> {t('shop.gems', { count: state.gems })}
      </p>
      <div className="mt-4 rounded-3xl border-2 border-black/5 p-4">
        <p className="flex items-center gap-2 font-display text-lg font-semibold">
          <SnowflakeIcon className="size-6 text-sky-500" />
          {t('shop.freeze', { count: state.freezes })}
        </p>
        <p className="mt-1 text-sm text-ink-soft">{t('shop.freezeInfo')}</p>
        <button
          className={
            state.freezes < 2 && state.gems >= PRICES.freeze ? 'btn-brand mt-3' : 'btn-off mt-3'
          }
          disabled={state.freezes >= 2 || state.gems < PRICES.freeze}
          onClick={() => state.buyFreeze() && notify(t('shop.freezeOn'))}
        >
          {t('shop.buy')}{' · '}
          <GemIcon className="size-4" /> {PRICES.freeze}
        </button>
      </div>
      <p className="mt-4 text-center text-sm text-ink-soft">
        {t('shop.help')}
      </p>
    </BottomSheet>
  );
}

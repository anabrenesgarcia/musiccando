import { Snail as SnailIcon, Volume2 as Volume2Icon } from 'lucide-react';
import { speak } from '../lib/speech.js';
import { useProgress } from '../store/useProgress.js';
import { useT } from '../lib/i18n.js';

export function ListenButtons({ text, big = false }) {
  const t = useT();
  const ttsRate = useProgress((s) => s.ttsRate);
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => speak(text, ttsRate)}
        aria-label={t('common.listen')}
        className={`grid place-items-center rounded-2xl bg-brand text-white shadow-[0_4px_0_var(--color-brand-dark)] active:translate-y-1 ${big ? 'size-24' : 'size-12'}`}
      >
        <Volume2Icon className={big ? 'size-11' : 'size-6'} />
      </button>
      <button
        onClick={() => speak(text, 0.55)}
        aria-label={t('listen.slow')}
        className={`grid place-items-center rounded-2xl bg-blush text-brand ${big ? 'size-14' : 'size-10'}`}
      >
        <SnailIcon className={big ? 'size-7' : 'size-5'} />
      </button>
    </div>
  );
}

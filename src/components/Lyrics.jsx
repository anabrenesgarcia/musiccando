import { useState } from 'react';
import { Volume2 as Volume2Icon } from 'lucide-react';
import { TappableText } from './TappableText.jsx';
import { speak } from '../lib/speech.js';
import { useProgress } from '../store/useProgress.js';
import { useT } from '../lib/i18n.js';

export function Lyrics({ lines }) {
  const t = useT();
  const [showEnglish, setShowEnglish] = useState(true);
  const ttsRate = useProgress((s) => s.ttsRate);
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[22px] font-semibold">{t('lyrics.title')}</h2>
        <button
          onClick={() => setShowEnglish(!showEnglish)}
          className="rounded-full bg-blush px-3 py-1.5 text-sm font-semibold text-brand"
        >
          {t(showEnglish ? 'lyrics.hide' : 'lyrics.show')}
        </button>
      </div>
      <p className="mb-4 text-[15px] text-ink-soft">
        {t('lyrics.help')}
      </p>
      <ol className="space-y-3">
        {lines.map((line, d) => (
          <li
            key={d}
            className="flex gap-3 rounded-2xl bg-white p-4 shadow-[0_2px_0_rgb(0_0_0/0.05)]"
          >
            <button
              onClick={() => speak(line.es, ttsRate)}
              aria-label={t('lyrics.listenLine')}
              className="grid size-9 shrink-0 place-items-center rounded-full bg-blush text-brand"
            >
              <Volume2Icon className="size-4" />
            </button>
            <div>
              <TappableText text={line.es} className="font-display text-[19px] leading-snug" />
              {showEnglish && <p className="mt-1 text-[14px] text-ink-soft">{line.en}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

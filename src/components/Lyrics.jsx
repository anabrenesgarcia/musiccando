import { useState } from 'react';
import { Volume2 as Volume2Icon } from 'lucide-react';
import { TappableText } from './TappableText.jsx';
import { speak } from '../lib/speech.js';
import { useProgress } from '../store/useProgress.js';

export function Lyrics({ lines }) {
  const [showEnglish, setShowEnglish] = useState(true);
  const ttsRate = useProgress((s) => s.ttsRate);
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[22px] font-semibold">Read the lyrics</h2>
        <button
          onClick={() => setShowEnglish(!showEnglish)}
          className="rounded-full bg-blush px-3 py-1.5 text-sm font-semibold text-brand"
        >
          {showEnglish ? 'Hide' : 'Show'}
          {' English'}
        </button>
      </div>
      <p className="mb-4 text-[15px] text-ink-soft">
        Tap any word to see what it means. Tap 🔊 to hear a line.
      </p>
      <ol className="space-y-3">
        {lines.map((line, d) => (
          <li
            key={d}
            className="flex gap-3 rounded-2xl bg-white p-4 shadow-[0_2px_0_rgb(0_0_0/0.05)]"
          >
            <button
              onClick={() => speak(line.es, ttsRate)}
              aria-label="Escuchar línea"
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

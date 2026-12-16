import { useMemo, useState } from 'react';
import { sfx } from '../../lib/sounds.js';
import { speak } from '../../lib/speech.js';
import { shuffle } from '../../lib/text.js';
import { useProgress } from '../../store/useProgress.js';

export function PairsExercise({ ex, setValue }) {
  const left = useMemo(() => shuffle(ex.pairs.map((pair) => pair.es)), [ex]);
  const right = useMemo(() => shuffle(ex.pairs.map((pair) => pair.en)), [ex]);
  const [selected, setSelected] = useState(null);
  const [matched, setMatched] = useState([]);
  const [wrong, setWrong] = useState([]);
  const ttsRate = useProgress((s) => s.ttsRate);
  const tap = (T, N) => {
    if (T === 'l') {
      speak(N, ttsRate);
    }
    if (!selected || selected.side === T) {
      return setSelected({
        side: T,
        v: N,
      });
    }
    const M = T === 'l' ? N : selected.v;
    const A = T === 'r' ? N : selected.v;
    if (ex.pairs.some((pair) => pair.es === M && pair.en === A)) {
      sfx.correct();
      const V = [...matched, M, A];
      setMatched(V);
      if (V.length === ex.pairs.length * 2) {
        setTimeout(() => setValue('done'), 250);
      }
    } else {
      sfx.wrong();
      setWrong([M, A]);
      setTimeout(() => setWrong([]), 500);
    }
    setSelected(null);
  };
  const styleFor = (T, N) =>
    matched.includes(N)
      ? 'border-transparent bg-black/5 text-black/25 shadow-none'
      : wrong.includes(N)
        ? 'animate-shake border-bad bg-red-50 text-bad'
        : selected?.side === T && selected.v === N
          ? 'border-sky-400 bg-sky-50 text-sky-700'
          : '';
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="grid gap-3">
        {left.map((T) => (
          <button
            key={T}
            disabled={matched.includes(T)}
            onClick={() => tap('l', T)}
            className={`chip min-h-14 text-center font-display text-[17px] ${styleFor('l', T)}`}
          >
            {T}
          </button>
        ))}
      </div>
      <div className="grid gap-3">
        {right.map((T) => (
          <button
            key={T}
            disabled={matched.includes(T)}
            onClick={() => tap('r', T)}
            className={`chip min-h-14 text-center text-[15px] leading-tight ${styleFor('r', T)}`}
          >
            {T}
          </button>
        ))}
      </div>
    </div>
  );
}

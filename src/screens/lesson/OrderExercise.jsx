import { useState } from 'react';
import { sfx } from '../../lib/sounds.js';

// Ordenar los versos: se tocan en el orden en que se oyen.
export function OrderExercise({ ex, setValue, locked }) {
  const [picked, setPicked] = useState([]);
  const toggle = (line) => {
    sfx.tap();
    const next = picked.includes(line) ? picked.filter((l) => l !== line) : [...picked, line];
    setPicked(next);
    setValue(next.length === ex.lines.length ? next : null);
  };
  return (
    <div className="grid gap-3">
      {ex.shuffled.map((line) => {
        const position = picked.indexOf(line) + 1;
        return (
          <button
            key={line}
            disabled={locked}
            onClick={() => toggle(line)}
            className={`chip flex items-center gap-3 font-display text-[16px] leading-snug ${position ? 'border-sky-400 bg-sky-50 text-sky-700' : ''}`}
          >
            <span
              className={`grid size-8 shrink-0 place-items-center rounded-full font-bold ${position ? 'bg-sky-500 text-white' : 'bg-black/5'}`}
            >
              {position || ''}
            </span>
            {line}
          </button>
        );
      })}
    </div>
  );
}

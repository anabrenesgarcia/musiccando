import { useState } from 'react';
import { sfx } from '../../lib/sounds.js';

export function BuildExercise({ ex, value, setValue, locked }) {
  const chosen = Array.isArray(value) ? value : [];
  const [picked, setPicked] = useState([]);
  const pick = (x) => {
    if (locked || picked.includes(x)) {
      return;
    }
    sfx.tap();
    const g = [...picked, x];
    setPicked(g);
    setValue(g.map((v) => ex.tiles[v]));
  };
  const unpick = (x) => {
    if (locked) {
      return;
    }
    const g = picked.filter((v, S) => S !== x);
    setPicked(g);
    setValue(g.length ? g.map((v) => ex.tiles[v]) : null);
  };
  return (
    <>
      <div className="mb-4 flex items-start gap-3 rounded-2xl bg-white p-4 shadow-[0_2px_0_rgb(0_0_0/0.06)]">
        <span className="text-3xl">🎵</span>
        <p className="text-lg font-medium">“{ex.en}”</p>
      </div>
      <div className="mb-6 flex min-h-[104px] flex-wrap content-start gap-2 border-y-2 border-black/10 py-3">
        {chosen.map((x, g) => (
          <button
            key={g}
            onClick={() => unpick(g)}
            className="chip animate-pop px-3 py-2 font-display text-[17px]"
          >
            {x}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {ex.tiles.map((tile, g) => (
          <button
            key={g}
            onClick={() => pick(g)}
            disabled={picked.includes(g)}
            className={`chip px-3 py-2 font-display text-[17px] ${picked.includes(g) ? 'border-transparent bg-black/10 text-transparent shadow-none' : ''}`}
          >
            {tile}
          </button>
        ))}
      </div>
    </>
  );
}

import { useEffect, useState } from 'react';
import { useT } from '../../lib/i18n.js';
import { sfx } from '../../lib/sounds.js';

// Tras un intento fallido, `retry.slots` dice qué palabras van bien. Mientras `retry.reviewing`
// se ven en verde o rojo; después las verdes se quedan y las demás pasan a ser huecos (null).
export function BuildExercise({ ex, setValue, locked, retry }) {
  const t = useT();
  const [placed, setPlaced] = useState([]);
  const [activeGap, setActiveGap] = useState(null);
  const reviewing = retry?.reviewing ?? false;
  const frozen = locked || reviewing;
  const gapAt = activeGap !== null && placed[activeGap] === null ? activeGap : placed.indexOf(null);
  const update = (list) => {
    setPlaced(list);
    setActiveGap(null);
    const words = list.filter((tile) => tile !== null).map((tile) => ex.tiles[tile]);
    setValue(words.length ? words : null);
  };
  useEffect(() => {
    if (retry && !retry.reviewing) {
      const words = placed.filter((tile) => tile !== null);
      update(retry.slots.map((position) => (position === null ? null : words[position])));
    }
  }, [retry]);
  const pick = (tile) => {
    if (frozen || placed.includes(tile)) {
      return;
    }
    sfx.tap();
    update(gapAt === -1 ? [...placed, tile] : placed.map((t, i) => (i === gapAt ? tile : t)));
  };
  const unpick = (position) => {
    if (frozen) {
      return;
    }
    update(
      retry
        ? placed.map((tile, i) => (i === position ? null : tile))
        : placed.filter((tile, i) => i !== position),
    );
  };
  const visible = reviewing ? placed.filter((tile) => tile !== null) : placed;
  const reviewStyle = (i) =>
    reviewing
      ? retry.slots.includes(i)
        ? 'border-ok bg-green-50 text-ok-dark'
        : 'border-bad bg-red-50 text-bad'
      : '';
  return (
    <>
      <div className="mb-4 flex items-start gap-3 rounded-2xl bg-white p-4 shadow-[0_2px_0_rgb(0_0_0/0.06)]">
        <span className="text-3xl">🎵</span>
        <p className="text-lg font-medium">“{ex.en}”</p>
      </div>
      <div className="mb-6 flex min-h-[104px] flex-wrap content-start gap-2 border-y-2 border-black/10 py-3">
        {visible.map((tile, i) =>
          tile === null ? (
            <button
              key={`gap-${i}`}
              disabled={locked}
              onClick={() => setActiveGap(i)}
              aria-label={t('retry.gap')}
              className={`h-12 w-14 rounded-2xl border-2 border-dashed ${i === gapAt ? 'border-sky-400 bg-sky-50' : 'border-black/20'}`}
            />
          ) : (
            <button
              key={tile}
              onClick={() => unpick(i)}
              className={`chip animate-pop px-3 py-2 font-display text-[17px] ${reviewStyle(i)}`}
            >
              {ex.tiles[tile]}
            </button>
          ),
        )}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {ex.tiles.map((tile, g) => (
          <button
            key={g}
            onClick={() => pick(g)}
            disabled={placed.includes(g)}
            className={`chip px-3 py-2 font-display text-[17px] ${placed.includes(g) ? 'border-transparent bg-black/10 text-transparent shadow-none' : ''}`}
          >
            {tile}
          </button>
        ))}
      </div>
    </>
  );
}

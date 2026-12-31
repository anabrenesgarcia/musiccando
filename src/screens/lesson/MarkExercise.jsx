import { sfx } from '../../lib/sounds.js';
import { normalizeWord, tokenize } from '../../lib/text.js';

// Descubrir una estructura en la letra tocando palabras. Una palabra repetida se marca entera.
export function MarkExercise({ ex, value, setValue, locked }) {
  const marked = value ?? [];
  const toggle = (word) => {
    sfx.tap();
    const next = marked.includes(word) ? marked.filter((w) => w !== word) : [...marked, word];
    setValue(next.length ? next : null);
  };
  return (
    <div className="space-y-4 rounded-3xl bg-white p-5 shadow-[0_2px_0_rgb(0_0_0/0.05)]">
      {ex.lines.map((line) => (
        <p key={line} className="font-display text-[21px] leading-relaxed">
          {tokenize(line).map((token, i) => {
            const word = normalizeWord(token.text);
            return token.word ? (
              <button
                key={i}
                disabled={locked}
                aria-pressed={marked.includes(word)}
                onClick={() => toggle(word)}
                className={`rounded-lg px-1 ${marked.includes(word) ? 'bg-sky-500 text-white' : 'hover:bg-sky-50'}`}
              >
                {token.text}
              </button>
            ) : (
              <span key={i}>{token.text}</span>
            );
          })}
        </p>
      ))}
    </div>
  );
}

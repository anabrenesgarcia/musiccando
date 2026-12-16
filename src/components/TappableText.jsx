import { lookupWord } from '../data/dictionary.js';
import { normalizeWord, tokenize } from '../lib/text.js';
import { useUI } from '../store/useUI.js';

export function TappableText({ text, className = '' }) {
  const showWord = useUI((s) => s.showWord);
  return (
    <span className={className}>
      {tokenize(text).map((o, c) =>
        o.word && lookupWord(o.text) ? (
          <button
            key={c}
            type="button"
            onClick={(d) => {
              d.stopPropagation();
              showWord(normalizeWord(o.text));
            }}
            className="rounded-md decoration-coral/60 decoration-dotted decoration-2 underline-offset-4 hover:bg-sun/25 hover:underline focus-visible:bg-sun/25"
          >
            {o.text}
          </button>
        ) : (
          <span key={c}>{o.text}</span>
        ),
      )}
    </span>
  );
}

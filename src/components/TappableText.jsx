import { Fragment } from 'react';
import { lookupWord } from '../data/dictionary.js';
import { normalizeWord, tokenize } from '../lib/text.js';
import { useUI } from '../store/useUI.js';

// Agrupa cada palabra con sus signos (¡, ¿, comas) para que no se separen al cambiar de línea.
function groupBySpaces(text) {
  const groups = [[]];
  for (const token of tokenize(text)) {
    if (token.word) {
      groups.at(-1).push(token);
      continue;
    }
    token.text.split(/\s+/).forEach((piece, i) => {
      if (i > 0) groups.push([]);
      if (piece) groups.at(-1).push({ text: piece, word: false });
    });
  }
  return groups.filter((group) => group.length > 0);
}

export function TappableText({ text, className = '' }) {
  const showWord = useUI((s) => s.showWord);
  return (
    <span className={className}>
      {groupBySpaces(text).map((group, g) => (
        <Fragment key={g}>
          {g > 0 && ' '}
          <span className="whitespace-nowrap">
            {group.map((o, c) =>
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
        </Fragment>
      ))}
    </span>
  );
}

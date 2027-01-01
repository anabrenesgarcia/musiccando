import { useEffect } from 'react';
import {
  BookmarkCheck as BookmarkCheckIcon,
  ExternalLink as ExternalLinkIcon,
  Volume2 as Volume2Icon,
} from 'lucide-react';
import { BottomSheet } from './BottomSheet.jsx';
import { lookupWord } from '../data/dictionary.js';
import { SONGS } from '../data/songs.js';
import { speak } from '../lib/speech.js';
import { normalizeWord, tokenize } from '../lib/text.js';
import { useProgress } from '../store/useProgress.js';
import { useUI } from '../store/useUI.js';
import { useT } from '../lib/i18n.js';

export function WordSheet() {
  const t = useT();
  const word = useUI((s) => s.word);
  const showWord = useUI((s) => s.showWord);
  const seeWord = useProgress((s) => s.seeWord);
  const ttsRate = useProgress((s) => s.ttsRate);
  const seenCount = useProgress((s) => {
    if (word) {
      return s.words[word]?.seen ?? 0;
    } else {
      return 0;
    }
  });
  const entry = word ? lookupWord(word) : undefined;
  useEffect(() => {
    if (word) {
      seeWord(word);
      speak(word, ttsRate);
    }
  }, [word, seeWord, ttsRate]);
  const example = word
    ? SONGS.flatMap((song) =>
        song.lines.map((line) => ({
          ...line,
          song: song.title,
        })),
      ).find((m) => tokenize(m.es).some((y) => y.word && normalizeWord(y.text) === word))
    : undefined;
  return (
    <BottomSheet open={!!word} onClose={() => showWord(null)}>
      {word && (
        <div className="pt-1">
          <div className="flex items-center gap-3">
            <h2 className="text-4xl font-semibold text-brand">{word}</h2>
            <button
              onClick={() => speak(word, ttsRate)}
              aria-label={t('common.listen')}
              className="grid size-11 place-items-center rounded-full bg-blush text-brand"
            >
              <Volume2Icon className="size-5" />
            </button>
          </div>
          <p className="mt-2 text-2xl font-medium">{entry?.[0] ?? t('word.none')}</p>
          {entry?.[1] && (
            <p className="mt-2 inline-block rounded-xl bg-cream px-3 py-1.5 text-[15px] text-ink-soft">
              {entry[1]}
            </p>
          )}
          {example && (
            <div className="mt-5 rounded-2xl border-2 border-black/5 p-4">
              <p className="text-xs font-bold tracking-wide text-ink-soft uppercase">
                {t('word.in', { song: example.song })}
              </p>
              <p className="mt-1 font-medium">{example.es}</p>
              <p className="text-[15px] text-ink-soft">{example.en}</p>
            </div>
          )}
          <div className="mt-5 flex items-center justify-between text-sm text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <BookmarkCheckIcon className="size-4 text-ok" />
              {t('word.saved', { count: seenCount })}
            </span>
            <a
              href={`https://www.wordreference.com/es/en/translation.asp?spen=${encodeURIComponent(word)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-brand"
            >
              {'WordReference '}
              <ExternalLinkIcon className="size-3.5" />
            </a>
          </div>
        </div>
      )}
    </BottomSheet>
  );
}

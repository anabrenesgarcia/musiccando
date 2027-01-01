import { useState } from 'react';
import { BottomSheet } from '../components/BottomSheet.jsx';
import { InstrumentIcon } from '../components/InstrumentIcon.jsx';
import { COUNTRIES, findCountry } from '../data/countries.js';
import { FAMILY_IN_ENGLISH, findInstrument } from '../data/instruments.js';
import { sfx } from '../lib/sounds.js';
import { speak } from '../lib/speech.js';
import { shuffle } from '../lib/text.js';
import { unlockedInstruments, useProgress } from '../store/useProgress.js';
import { useLanguage } from '../store/useLanguage.js';
import { useUI } from '../store/useUI.js';
import { useT } from '../lib/i18n.js';

export function InstrumentSheet({ id, onClose }) {
  const t = useT();
  const language = useLanguage((s) => s.language);
  const instrument = findInstrument(id);
  const state = useProgress();
  const notify = useUI((s) => s.notify);
  const [picked, setPicked] = useState(null);
  const [quizOptions] = useState(() => {
    if (!instrument) {
      return [];
    }
    const g = findCountry(instrument.countries[0]);
    const v = shuffle(
      COUNTRIES.filter((country) => !instrument.countries.includes(country.id)),
    ).slice(0, 2);
    return shuffle([g, ...v]);
  });
  if (!instrument) {
    return null;
  }
  const isUnlocked = unlockedInstruments(state.xp).includes(instrument.id);
  const quizPassed = state.instrumentQuiz.includes(instrument.id);
  return (
    <BottomSheet open onClose={onClose} title={instrument.name}>
      <div className="flex items-center gap-4">
        <span
          className={`grid size-24 shrink-0 place-items-center rounded-3xl bg-blush text-6xl ${isUnlocked ? '' : 'grayscale'}`}
        >
          <InstrumentIcon instrument={instrument} />
        </span>
        <div>
          <p className="text-sm font-bold text-coral uppercase">
            {instrument.family}
            {language === 'en' && ` · ${FAMILY_IN_ENGLISH[instrument.family]}`}
          </p>
          <p className="mt-1 text-[15px] text-ink-soft">
            {instrument.countries
              .map((country) => `${findCountry(country)?.flag} ${findCountry(country)?.name}`)
              .join('  ')}
          </p>
        </div>
      </div>
      {isUnlocked ? (
        <>
          <p className="mt-5 text-[16px] leading-relaxed">{instrument.desc}</p>
          <h3 className="mt-5 mb-2 font-semibold">{t('instrument.words')}</h3>
          <div className="grid gap-2">
            {instrument.words.map((word) => (
              <button
                key={word.es}
                onClick={() => speak(word.es)}
                className="chip flex justify-between"
              >
                <span className="font-display font-semibold">
                  {'🔊 '}
                  {word.es}
                </span>
                <span className="text-ink-soft">{word.en}</span>
              </button>
            ))}
          </div>
          <a
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(instrument.name + ' instrumento sonido')}`}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost mt-4"
          >
            {t('instrument.youtube')}
          </a>
          <div className="mt-5 rounded-2xl bg-cream p-4">
            <p className="font-semibold">
              {t('instrument.quiz')} {quizPassed && '✅'}
            </p>
            <div className="mt-3 grid gap-2">
              {quizOptions.map((quizOption) => {
                const v = instrument.countries.includes(quizOption.id);
                const S = picked !== null || quizPassed;
                return (
                  <button
                    key={quizOption.id}
                    disabled={S}
                    onClick={() => {
                      setPicked(quizOption.id);
                      if (v) {
                        sfx.correct();
                        state.passInstrumentQuiz(instrument.id);
                        notify(t('instrument.reward'));
                      } else {
                        sfx.wrong();
                      }
                    }}
                    className={`chip ${S && v ? 'border-ok bg-green-50' : picked === quizOption.id ? 'border-bad bg-red-50' : ''}`}
                  >
                    {quizOption.flag} {quizOption.name}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      ) : (
        <div className="mt-5 rounded-2xl bg-black/5 p-5 text-center">
          <p className="text-3xl">🔒</p>
          <p className="mt-2 font-semibold">
            {t('instrument.unlock', { xp: instrument.unlockXp - state.xp })}
          </p>
          <div className="mt-3 h-3 overflow-hidden rounded-full bg-black/10">
            <div
              className="h-full rounded-full bg-sun"
              style={{
                width: `${Math.min(100, (state.xp / instrument.unlockXp) * 100)}%`,
              }}
            />
          </div>
        </div>
      )}
    </BottomSheet>
  );
}

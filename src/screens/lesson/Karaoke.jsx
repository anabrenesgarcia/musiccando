import { useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import {
  Mic as MicIcon,
  RotateCcw as RotateCcwIcon,
  Square as SquareIcon,
  Volume2 as Volume2Icon,
} from 'lucide-react';
import { TappableText } from '../../components/TappableText.jsx';
import { sfx } from '../../lib/sounds.js';
import { canRecognize, listen, markSungWords, scoreSinging, speak } from '../../lib/speech.js';
import { useProgress } from '../../store/useProgress.js';
import { useT } from '../../lib/i18n.js';

export function Karaoke({ lines, onDone }) {
  const t = useT();
  const [started, setStarted] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [phase, setPhase] = useState('idle');
  const [heard, setHeard] = useState('');
  const [scores, setScores] = useState([]);
  const [error, setError] = useState(null);
  const [micBlocked, setMicBlocked] = useState(false);
  const stopRef = useRef(() => {});
  const ttsRate = useProgress((s) => s.ttsRate);
  const canSing = canRecognize();
  const line = lines[lineIndex];
  const score = phase === 'scored' ? scoreSinging(line.es, heard) : 0;
  const startListening = async () => {
    setError(null);
    setHeard('');
    setPhase('listening');
    const { promise, stop } = listen((k) => setHeard(k));
    stopRef.current = stop;
    try {
      const k = await promise;
      setHeard(k);
      setPhase('scored');
      if (scoreSinging(line.es, k) >= 60) {
        sfx.correct();
      } else {
        sfx.wrong();
      }
    } catch (k) {
      setPhase('idle');
      const U = ['not-allowed', 'service-not-allowed', 'audio-capture'].includes(k.message);
      if (U) {
        setMicBlocked(true);
      }
      setError(
        U
          ? Capacitor.isNativePlatform()
            ? t('karaoke.micApp')
            : t('karaoke.micWeb')
          : t('karaoke.notHeard'),
      );
    }
  };
  // K es null si se salta la línea; las líneas saltadas no cuentan en la nota.
  const nextLine = (K) => {
    const P = K === null ? scores : [...scores, K];
    setScores(P);
    setPhase('idle');
    setHeard('');
    setError(null);
    if (lineIndex + 1 >= lines.length) {
      onDone(P.length ? Math.round(P.reduce((k, U) => k + U, 0) / P.length) : null);
    } else {
      setLineIndex(lineIndex + 1);
    }
  };
  if (!started) {
    return (
      <div className="flex flex-1 flex-col items-center text-center">
        <div className="my-auto">
          <p className="text-7xl">🎤</p>
          <h2 className="mt-4 text-3xl font-bold">{t('karaoke.ask')}</h2>
          <p className="mt-2 text-ink-soft">{t('karaoke.askInfo', { count: lines.length })}</p>
        </div>
        <div className="grid w-full gap-3 pt-6">
          <button className="btn-brand" onClick={() => setStarted(true)}>
            <MicIcon className="size-5" />
            {t('karaoke.singIt')}
          </button>
          <button className="btn-ghost" onClick={() => onDone(null)}>
            {t('karaoke.skipIt')}
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex items-center justify-between">
        <h2 className="text-[22px] font-semibold">{t('karaoke.title')}</h2>
        <span className="rounded-full bg-blush px-3 py-1 text-sm font-bold text-brand">
          {lineIndex + 1}/{lines.length}
        </span>
      </div>
      <p className="mt-1 text-[15px] text-ink-soft">{t('karaoke.help')}</p>
      <div className="relative mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-coral p-6 text-white shadow-lg">
        <span className="pointer-events-none absolute -top-4 -right-2 text-7xl opacity-20">♫</span>
        {phase === 'scored' ? (
          <p className="font-display text-2xl leading-snug font-semibold">
            {markSungWords(line.es, heard).map((K, P) => (
              <span
                key={P}
                className={K.ok ? 'text-white' : 'text-white/40 line-through decoration-sun'}
              >
                {K.w}{' '}
              </span>
            ))}
          </p>
        ) : (
          <TappableText
            text={line.es}
            className="font-display text-2xl leading-snug font-semibold"
          />
        )}
        <p className="mt-2 text-[15px] text-white/80">{line.en}</p>
        <button
          onClick={() => speak(line.es, ttsRate)}
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-semibold"
        >
          <Volume2Icon className="size-4" />
          {t('common.listen')}
        </button>
      </div>
      <div className="mt-6 flex min-h-12 items-center justify-center text-center">
        {phase === 'listening' && (
          <p className="text-lg text-ink-soft italic">{heard || t('karaoke.listening')}</p>
        )}
        {phase === 'scored' && (
          <div className="animate-pop">
            <p
              className={`font-display text-4xl font-bold ${score >= 80 ? 'text-ok' : score >= 50 ? 'text-sun' : 'text-bad'}`}
            >
              {score}%
            </p>
            <p className="text-sm text-ink-soft">
              {score >= 80
                ? '¡Perfecto! 🌟'
                : score >= 50
                  ? t('karaoke.almost')
                  : heard
                    ? t('karaoke.keep')
                    : t('karaoke.nothing')}
            </p>
          </div>
        )}
        {error && <p className="text-sm text-bad">{error}</p>}
      </div>
      <div className="mt-auto flex flex-col items-center gap-3 pt-6">
        {canSing && phase !== 'scored' && (
          <button
            onClick={() => (phase === 'listening' ? stopRef.current() : startListening())}
            className={`grid size-24 place-items-center rounded-full text-white shadow-xl transition ${phase === 'listening' ? 'animate-pulse bg-bad' : 'bg-brand hover:scale-105'}`}
            aria-label={t(phase === 'listening' ? 'karaoke.stop' : 'karaoke.sing')}
          >
            {phase === 'listening' ? (
              <SquareIcon className="size-9 fill-white" />
            ) : (
              <MicIcon className="size-11" />
            )}
          </button>
        )}
        {phase === 'scored' && (
          <div className="grid w-full grid-cols-[auto_1fr] gap-3">
            <button
              onClick={startListening}
              className="btn-ghost w-auto px-4"
              aria-label={t('karaoke.again')}
            >
              <RotateCcwIcon className="size-5" />
            </button>
            <button onClick={() => nextLine(score)} className="btn-ok">
              {t('common.continue')}
            </button>
          </div>
        )}
        {(!canSing || micBlocked) && (
          <>
            {!canSing && (
              <p className="text-center text-sm text-ink-soft">{t('karaoke.unsupported')}</p>
            )}
            <button onClick={() => nextLine(70)} className="btn-ok">
              {t('karaoke.sang')}
            </button>
          </>
        )}
        {canSing && !micBlocked && phase === 'idle' && (
          <button
            onClick={() => nextLine(null)}
            className="text-sm font-semibold text-ink-soft underline"
          >
            {t('karaoke.skip')}
          </button>
        )}
      </div>
    </div>
  );
}

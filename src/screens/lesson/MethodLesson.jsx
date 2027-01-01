import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2 as Volume2Icon } from 'lucide-react';
import { Lyrics } from '../../components/Lyrics.jsx';
import { YouTubePlayer } from '../../components/YouTubePlayer.jsx';
import { findCountry } from '../../data/countries.js';
import {
  isCorrect,
  repeatExercise,
  songVocabulary,
  verdictAfterMiss,
} from '../../lib/exercises.js';
import { useT, useTr } from '../../lib/i18n.js';
import { buildMethodSteps, METHOD_PHASES } from '../../lib/method.js';
import { sfx } from '../../lib/sounds.js';
import { speak } from '../../lib/speech.js';
import { shuffle } from '../../lib/text.js';
import { useProgress } from '../../store/useProgress.js';
import { useUI } from '../../store/useUI.js';
import { Exercise } from './Exercise.jsx';
import { ExerciseFooter, FOOTER_COLORS } from './ExerciseFooter.jsx';
import { Karaoke } from './Karaoke.jsx';
import { LessonComplete } from './LessonComplete.jsx';
import { LessonFrame } from './LessonFrame.jsx';
import { SpeakTask, WriteTask } from './FreeTasks.jsx';

export function MethodLesson({ song, method }) {
  const t = useT();
  const tr = useTr();
  const close = useUI((s) => s.close);
  const completeLesson = useProgress((s) => s.completeLesson);
  const loseHeart = useProgress((s) => s.loseHeart);
  const [steps, setSteps] = useState(() => buildMethodSteps(song, method, tr));
  const baseSteps = steps.filter((s) => !s.repeat);
  const total = baseSteps.filter((s) => s.kind === 'exercise').length;
  const [index, setIndex] = useState(0);
  const [choices, setChoices] = useState({ imagine: [], predict: [], feel: [] });
  const [answer, setAnswer] = useState(null);
  const [verdict, setVerdict] = useState(null);
  const [tries, setTries] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [karaoke, setKaraoke] = useState(0);
  const [result, setResult] = useState(null);
  const scrollRef = useRef(null);
  const step = steps[index];
  const ex = step.ex;
  const order = useMemo(
    () => (ex?.kind === 'question' ? shuffle(ex.q.options.map((_, i) => i)) : []),
    [ex],
  );

  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0);
  }, [index]);
  useEffect(() => {
    if (ex?.kind === 'pairs' && answer === 'done' && verdict === null) {
      check();
    }
  }, [answer]);

  function check() {
    if (isCorrect(ex, answer, order)) {
      sfx.correct();
      setVerdict('right');
      if (tries === 0 && !step.repeat) setCorrect((n) => n + 1);
    } else {
      sfx.wrong();
      const miss = verdictAfterMiss(ex, tries);
      setVerdict(miss);
      if (miss !== 'retry') {
        loseHeart();
        repeatLater();
      }
    }
  }
  // El ejercicio vuelve al final de su fase hasta acertarlo.
  function repeatLater() {
    setSteps((list) => {
      const end = list.findLastIndex((s) => s.phase === step.phase) + 1;
      return [
        ...list.slice(0, end),
        { ...step, ex: repeatExercise(ex), repeat: true },
        ...list.slice(end),
      ];
    });
  }
  function retry() {
    setTries((n) => n + 1);
    setAnswer(null);
    setVerdict(null);
  }
  function next() {
    setAnswer(null);
    setVerdict(null);
    setTries(0);
    if (index + 1 < steps.length) {
      return setIndex(index + 1);
    }
    setResult(
      completeLesson({ songId: song.id, correct, total, karaoke, words: songVocabulary(song) }),
    );
    sfx.fanfare();
  }
  const pick = (key, value, multiple) => {
    sfx.tap();
    setChoices((all) => {
      const chosen = all[key];
      const list = chosen.includes(value)
        ? chosen.filter((v) => v !== value)
        : multiple
          ? [...chosen, value]
          : [value];
      return { ...all, [key]: list };
    });
  };

  if (result) {
    return (
      <LessonComplete
        song={song}
        result={result}
        accuracy={Math.round((correct / total) * 100)}
        karaoke={karaoke}
        onClose={close}
      />
    );
  }

  const needsChoice = ['imagine', 'predict', 'feel'].includes(step.kind);
  const ready = !needsChoice || choices[step.kind].length > 0;
  let footer = (
    <button className={ready ? 'btn-brand' : 'btn-off'} disabled={!ready} onClick={next}>
      {t(index === steps.length - 1 ? 'method.finish' : 'common.continue')}
    </button>
  );
  if (step.kind === 'exercise') {
    footer = (
      <ExerciseFooter
        ex={ex}
        answer={answer}
        verdict={verdict}
        onCheck={check}
        onRetry={retry}
        onNext={next}
      />
    );
  } else if (step.kind === 'karaoke') {
    footer = null;
  }

  return (
    <LessonFrame
      progress={steps.slice(0, index).filter((s) => !s.repeat).length / baseSteps.length}
      needsHearts={step.kind === 'exercise' && verdict === null}
      onClose={close}
      footer={footer}
      footerClass={FOOTER_COLORS[verdict]}
      scrollRef={scrollRef}
    >
      <p className="mb-3 text-sm font-bold text-coral">
        {METHOD_PHASES.indexOf(step.phase) + 1}/{METHOD_PHASES.length} ·{' '}
        {t(`method.phase.${step.phase}`)}
      </p>
      {/* El vídeo queda fuera del contenido de cada paso para que siga sonando al avanzar. */}
      {step.video && (
        <div className="mb-5 shrink-0">
          <YouTubePlayer id={song.youtubeId} title={song.title} />
        </div>
      )}
      <motion.div
        key={index}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-1 flex-col"
      >
        {step.kind === 'imagine' && (
          <>
            <Title sub={tr(method.imagine.question)}>{tr(method.imagine.title)}</Title>
            <div className="grid grid-cols-2 gap-3">
              {method.imagine.options.map((option) => (
                <Choice
                  key={option.es}
                  selected={choices.imagine.includes(option.es)}
                  onClick={() => pick('imagine', option.es, true)}
                >
                  <span
                    className="size-8 shrink-0 rounded-full border-2 border-black/10"
                    style={{ background: option.color }}
                  />
                  {option.es}
                </Choice>
              ))}
            </div>
            <Note>{t('method.noWrong')}</Note>
          </>
        )}
        {step.kind === 'cards' && (
          <>
            <Title sub={t('method.cardsHelp')}>{t('method.cards')}</Title>
            <ul className="grid gap-3">
              {method.cards.map((card) => (
                <li
                  key={card.es}
                  className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-[0_2px_0_rgb(0_0_0/0.05)]"
                >
                  <span className="text-4xl">{card.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg leading-tight font-semibold">{card.es}</p>
                    <p className="text-sm text-ink-soft">{card.en}</p>
                    <p className="mt-1 text-[15px]">{card.example}</p>
                  </div>
                  <SpeakButton text={`${card.es}. ${card.example}`} />
                </li>
              ))}
            </ul>
          </>
        )}
        {step.kind === 'predict' && (
          <>
            <Title sub={tr(method.predict.question)}>{t('method.predict')}</Title>
            <div className="grid gap-3">
              {method.predict.options.map((option, i) => (
                <Choice
                  key={option.es}
                  selected={choices.predict.includes(i)}
                  onClick={() => pick('predict', i, false)}
                >
                  {tr(option)}
                </Choice>
              ))}
            </div>
            <Note>{t('method.predictNote')}</Note>
          </>
        )}
        {step.kind === 'feel' && (
          <>
            <Title sub={t('method.feel')}>{t('method.listen1')}</Title>
            <div className="grid grid-cols-2 gap-3">
              {method.feelings.map((feeling) => (
                <Choice
                  key={feeling.es}
                  selected={choices.feel.includes(feeling.es)}
                  onClick={() => pick('feel', feeling.es, true)}
                >
                  <span className="text-2xl">{feeling.emoji}</span>
                  <span className="leading-tight">{tr(feeling)}</span>
                </Choice>
              ))}
            </div>
            <Note>{t('method.noWrong')}</Note>
          </>
        )}
        {step.kind === 'exercise' && (
          <>
            {step.repeat && (
              <p className="mb-2 text-sm font-bold text-coral">{t('lesson.mistake')}</p>
            )}
            {step.titleKey && <p className="mb-1 text-[15px] text-ink-soft">{t(step.titleKey)}</p>}
            <Exercise
              key={tries}
              ex={ex}
              value={answer}
              setValue={setAnswer}
              locked={verdict !== null}
              order={order}
            />
          </>
        )}
        {step.kind === 'lyrics' && (
          <>
            <div className="mb-5 rounded-2xl bg-sun/20 p-4 text-[15px]">
              {choices.predict.length > 0 && (
                <p>
                  <strong>{t('method.youSaid')}</strong>{' '}
                  {tr(method.predict.options[choices.predict[0]])}.
                </p>
              )}
              <p className="mt-1">{tr(method.predict.answer)}</p>
            </div>
            <Lyrics lines={song.lines} />
          </>
        )}
        {step.kind === 'culture' && (
          <>
            <Title sub={`${findCountry(song.country)?.flag ?? ''} ${song.origin}`}>
              🌎 {t('method.culture')}
            </Title>
            <div className="space-y-4 text-[17px] leading-relaxed">
              {method.culture.paragraphs.map((paragraph) => (
                <p key={paragraph.es}>{tr(paragraph)}</p>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-sun/20 p-4">
              <p className="text-sm font-bold text-ink-soft">{t('method.think')}</p>
              <p className="mt-1 font-display text-lg font-semibold">
                {tr(method.culture.question)}
              </p>
            </div>
          </>
        )}
        {step.kind === 'grammar' && (
          <>
            <Title>{tr(method.grammar.title)}</Title>
            <ul className="grid gap-3">
              {method.grammar.points.map((point) => (
                <li
                  key={point.text.es}
                  className="rounded-2xl bg-white p-4 shadow-[0_2px_0_rgb(0_0_0/0.05)]"
                >
                  <p className="text-[16px]">{tr(point.text)}</p>
                  {point.examples.map((example) => (
                    <p key={example} className="mt-1 font-display text-lg font-semibold text-brand">
                      {example}
                    </p>
                  ))}
                </li>
              ))}
            </ul>
          </>
        )}
        {step.kind === 'tip' && (
          <>
            <Title>👄 {t('method.tip')}</Title>
            <p className="text-[17px] leading-relaxed">{tr(method.pronunciation.text)}</p>
            <ul className="mt-5 grid gap-3">
              {method.pronunciation.words.map((word) => (
                <li
                  key={word}
                  className="flex items-center justify-between rounded-2xl bg-white p-4 font-display text-xl font-semibold shadow-[0_2px_0_rgb(0_0_0/0.05)]"
                >
                  {word}
                  <SpeakButton text={word} />
                </li>
              ))}
            </ul>
          </>
        )}
        {step.kind === 'karaoke' && (
          <Karaoke
            lines={song.lines.slice(0, 3)}
            onDone={(score) => {
              setKaraoke(score);
              next();
            }}
          />
        )}
        {step.kind === 'write' && <WriteTask songId={song.id} task={method.write} />}
        {step.kind === 'speak' && <SpeakTask task={method.speak} />}
      </motion.div>
    </LessonFrame>
  );
}

function Title({ children, sub }) {
  return (
    <div className="mb-5">
      <h2 className="text-[24px] leading-tight font-semibold">{children}</h2>
      {sub && <p className="mt-1.5 text-[17px] text-ink-soft">{sub}</p>}
    </div>
  );
}

function Note({ children }) {
  return <p className="mt-4 text-center text-sm text-ink-soft">{children}</p>;
}

function Choice({ selected, onClick, children }) {
  return (
    <button
      aria-pressed={selected}
      onClick={onClick}
      className={`chip flex items-center gap-3 text-[17px] ${selected ? 'border-sky-400 bg-sky-50 text-sky-700' : ''}`}
    >
      {children}
    </button>
  );
}

function SpeakButton({ text }) {
  const t = useT();
  const ttsRate = useProgress((s) => s.ttsRate);
  return (
    <button
      onClick={() => speak(text, ttsRate)}
      aria-label={t('common.listen')}
      className="grid size-11 shrink-0 place-items-center rounded-full bg-blush text-brand"
    >
      <Volume2Icon className="size-5" />
    </button>
  );
}

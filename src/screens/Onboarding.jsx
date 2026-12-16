import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft as ArrowLeftIcon, Check as CheckIcon } from 'lucide-react';
import {
  DAILY_GOALS,
  LEVEL_DESCRIPTIONS,
  PLACEMENT_QUESTIONS,
  REASONS,
  levelFromScore,
} from '../data/onboarding.js';
import { SONGS } from '../data/songs.js';
import { sfx } from '../lib/sounds.js';
import { speak } from '../lib/speech.js';
import { shuffle } from '../lib/text.js';
import { useProgress } from '../store/useProgress.js';

export function Onboarding({ retest = false, onDone }) {
  const finishOnboarding = useProgress((s) => s.finishOnboarding);
  const state = useProgress();
  const [step, setStep] = useState(retest ? 'test' : 'welcome');
  const [name, setName] = useState(state.name);
  const [reason, setReason] = useState(state.reason);
  const [dailyGoal, setDailyGoal] = useState(state.dailyGoal);
  const [level, setLevel] = useState('A1');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const question = PLACEMENT_QUESTIONS[questionIndex];
  const order = useMemo(() => shuffle(question.options.map((option, he) => he)), [question]);
  const BACK_TO = {
    name: 'welcome',
    reason: 'name',
    goal: 'reason',
    know: 'goal',
  };
  const progress = {
    welcome: 0,
    name: 0.15,
    reason: 0.3,
    goal: 0.45,
    know: 0.6,
    test: 0.6 + (questionIndex / PLACEMENT_QUESTIONS.length) * 0.35,
    result: 1,
  }[step];
  const check = () => {
    if (selected !== null) {
      if (!checked) {
        const te = order[selected] === question.answer;
        if (te) {
          sfx.correct();
        } else {
          sfx.wrong();
        }
        if (te) {
          setScore((he) => he + 1);
        }
        setChecked(true);
        return;
      }
      setChecked(false);
      setSelected(null);
      if (questionIndex + 1 < PLACEMENT_QUESTIONS.length) {
        setQuestionIndex(questionIndex + 1);
      } else {
        setLevel(levelFromScore(score));
        setStep('result');
        sfx.fanfare();
      }
    }
  };
  const finish = () => {
    if (retest) {
      useProgress.getState().set({
        level,
      });
      onDone?.();
      return;
    }
    finishOnboarding({
      name,
      level,
      dailyGoal,
      reason,
    });
  };
  return (
    <div className="flex h-full flex-col bg-cream pt-[max(var(--safe-top,0px),env(safe-area-inset-top))]">
      {step !== 'welcome' && (
        <div className="flex items-center gap-3 px-4 pt-3">
          <button
            onClick={() => BACK_TO[step] && setStep(BACK_TO[step])}
            className={`grid size-10 place-items-center rounded-full ${BACK_TO[step] ? 'text-black/50' : 'invisible'}`}
            aria-label="Atrás"
          >
            <ArrowLeftIcon className="size-6" />
          </button>
          <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-black/10">
            <motion.div
              className="h-full rounded-full bg-ok"
              animate={{
                width: `${progress * 100}%`,
              }}
            />
          </div>
        </div>
      )}
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto px-6 pt-6 pb-6">
        {step === 'welcome' && (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <motion.div
              initial={{
                scale: 0.6,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              className="relative grid size-36 place-items-center rounded-[2.5rem] bg-brand text-7xl shadow-[0_10px_0_var(--color-brand-dark)]"
            >
              🎸<span className="absolute -top-3 -right-3 animate-bob text-4xl">🎵</span>
              <span className="absolute -bottom-2 -left-4 animate-bob text-3xl [animation-delay:0.5s]">
                🪇
              </span>
            </motion.div>
            <h1 className="mt-10 font-display text-[40px] leading-none font-bold">
              mu<span className="text-coral">s</span>iccando
            </h1>
            <p className="mt-4 max-w-xs text-lg text-ink-soft">
              Learn Spanish the fun way: through the songs of Spain and Latin America.
            </p>
            <ul className="mt-6 space-y-2 text-left text-[15px]">
              {[
                '🎧 Songs matched to your level',
                '👆 Tap any word to understand it',
                '🎤 Sing along and get scored',
                '🔥 Streaks, XP and leagues',
              ].map((te) => (
                <li key={te}>{te}</li>
              ))}
            </ul>
          </div>
        )}
        {step === 'name' && (
          <TeacherBubble text="¡Hola! I'm Ana, your Spanish teacher. What should I call you?">
            <input
              autoFocus
              value={name}
              onChange={(te) => setName(te.target.value)}
              onKeyDown={(te) => te.key === 'Enter' && name.trim() && setStep('reason')}
              placeholder="Your name"
              maxLength={24}
              className="mt-6 w-full rounded-2xl border-2 border-black/10 bg-white px-4 py-4 text-lg outline-none focus:border-sky-400"
            />
          </TeacherBubble>
        )}
        {step === 'reason' && (
          <TeacherBubble
            text={`Nice to meet you, ${name.trim() || 'amigo'}! Why are you learning Spanish?`}
          >
            <div className="mt-6 grid gap-3">
              {REASONS.map((te) => (
                <button
                  key={te.id}
                  onClick={() => setReason(te.id)}
                  className={`chip flex items-center gap-3 ${reason === te.id ? 'border-sky-400 bg-sky-50' : ''}`}
                >
                  <span className="text-2xl">{te.emoji}</span> {te.label}
                </button>
              ))}
            </div>
          </TeacherBubble>
        )}
        {step === 'goal' && (
          <TeacherBubble text="Pick a daily goal. You can change it later.">
            <div className="mt-6 grid gap-3">
              {DAILY_GOALS.map((te) => (
                <button
                  key={te.xp}
                  onClick={() => setDailyGoal(te.xp)}
                  className={`chip flex items-center justify-between ${dailyGoal === te.xp ? 'border-sky-400 bg-sky-50' : ''}`}
                >
                  <span>
                    <strong className="font-display text-lg">{te.label}</strong>
                    <span className="block text-sm text-ink-soft">{te.sub}</span>
                  </span>
                  <span className="font-semibold text-ink-soft">
                    {te.xp}
                    {' XP / day'}
                  </span>
                </button>
              ))}
            </div>
          </TeacherBubble>
        )}
        {step === 'know' && (
          <TeacherBubble text="How much Spanish do you know?">
            <div className="mt-6 grid gap-3">
              <button
                className="chip flex items-center gap-4"
                onClick={() => {
                  setLevel('A1');
                  setStep('result');
                }}
              >
                <span className="text-4xl">🌱</span>
                <span>
                  <strong className="font-display text-lg">I'm new to Spanish</strong>
                  <span className="block text-sm text-ink-soft">Start from the very beginning</span>
                </span>
              </button>
              <button className="chip flex items-center gap-4" onClick={() => setStep('test')}>
                <span className="text-4xl">🧭</span>
                <span>
                  <strong className="font-display text-lg">Find my level</strong>
                  <span className="block text-sm text-ink-soft">Take a quick 10-question test</span>
                </span>
              </button>
            </div>
          </TeacherBubble>
        )}
        {step === 'test' && (
          <div key={questionIndex} className="flex flex-1 flex-col">
            <p className="text-sm font-bold tracking-wide text-coral uppercase">
              {'Placement test · '}
              {questionIndex + 1}/{PLACEMENT_QUESTIONS.length}
            </p>
            <h2 className="mt-2 text-2xl font-semibold">{question.q}</h2>
            {question.prompt && (
              <button
                onClick={() => speak(question.prompt.replace('___', '…'))}
                className="mt-4 self-start rounded-2xl border-2 border-black/10 bg-white px-4 py-3 text-left font-display text-xl"
              >
                {question.prompt}
              </button>
            )}
            <div className="mt-6 grid gap-3">
              {order.map((te, he) => {
                const ze = te === question.answer;
                const we = checked
                  ? ze
                    ? 'border-ok bg-green-50 text-green-700'
                    : selected === he
                      ? 'border-bad bg-red-50 text-bad'
                      : 'opacity-50'
                  : selected === he
                    ? 'border-sky-400 bg-sky-50 text-sky-700'
                    : '';
                return (
                  <button
                    key={te}
                    disabled={checked}
                    onClick={() => setSelected(he)}
                    className={`chip flex items-center justify-between ${we}`}
                  >
                    {question.options[te]}
                    {checked && ze && <CheckIcon className="size-5" />}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => {
                setLevel(levelFromScore(score));
                setStep('result');
              }}
              className="mt-6 self-center text-sm font-semibold text-ink-soft underline"
            >
              I don't know — stop here
            </button>
          </div>
        )}
        {step === 'result' && (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <motion.div
              initial={{
                scale: 0,
              }}
              animate={{
                scale: 1,
              }}
              transition={{
                type: 'spring',
              }}
              className="grid size-32 place-items-center rounded-full bg-brand font-display text-5xl font-bold text-white shadow-[0_8px_0_var(--color-brand-dark)]"
            >
              {level}
            </motion.div>
            <h2 className="mt-8 text-3xl font-bold">
              {retest ? 'Your new level' : '¡Todo listo!'}
            </h2>
            <p className="mt-3 max-w-xs text-lg text-ink-soft">{LEVEL_DESCRIPTIONS[level]}</p>
            <p className="mt-6 rounded-2xl bg-white px-4 py-3 text-[15px] shadow">
              {'🎶 '}
              <strong>
                {SONGS.filter((song) => song.level === level).length}
                {' songs'}
              </strong>
              {' are waiting for you at '}
              {level}
              {level !== 'A1' && ', and earlier levels are unlocked too'}.
            </p>
          </div>
        )}
      </div>
      <div className="shrink-0 px-6 pt-2 pb-[max(24px,env(safe-area-inset-bottom))]">
        {step === 'welcome' && (
          <button className="btn-brand" onClick={() => setStep('name')}>
            Get started
          </button>
        )}
        {step === 'name' && (
          <button
            className={name.trim() ? 'btn-brand' : 'btn-off'}
            disabled={!name.trim()}
            onClick={() => setStep('reason')}
          >
            Continue
          </button>
        )}
        {step === 'reason' && (
          <button
            className={reason ? 'btn-brand' : 'btn-off'}
            disabled={!reason}
            onClick={() => setStep('goal')}
          >
            Continue
          </button>
        )}
        {step === 'goal' && (
          <button className="btn-brand" onClick={() => setStep('know')}>
            Continue
          </button>
        )}
        {step === 'test' && (
          <button
            className={selected === null ? 'btn-off' : checked ? 'btn-ok' : 'btn-brand'}
            disabled={selected === null}
            onClick={check}
          >
            {checked ? 'Continue' : 'Check'}
          </button>
        )}
        {step === 'result' && (
          <button className="btn-ok" onClick={finish}>
            Start learning
          </button>
        )}
      </div>
    </div>
  );
}

function TeacherBubble({ text, children }) {
  return (
    <div>
      <div className="flex items-end gap-3">
        <div className="grid size-16 shrink-0 place-items-center rounded-full bg-brand text-3xl">
          👩🏽‍🏫
        </div>
        <p className="relative rounded-2xl border-2 border-black/10 bg-white px-4 py-3 font-display text-lg font-medium">
          {text}
        </p>
      </div>
      {children}
    </div>
  );
}

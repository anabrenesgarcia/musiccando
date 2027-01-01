import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check as CheckIcon,
  CircleX as CircleXIcon,
  Gem as GemIcon,
  Heart as HeartIcon,
  X as XIcon,
} from 'lucide-react';
import { Lyrics } from '../../components/Lyrics.jsx';
import { Popup } from '../../components/Popup.jsx';
import { YouTubePlayer } from '../../components/YouTubePlayer.jsx';
import { findSong } from '../../data/songs.js';
import {
  alignBuildWords,
  buildLessonExercises,
  buildPracticeExercises,
  correctAnswerText,
  isCorrect,
  reshuffleExercise,
  songVocabulary,
} from '../../lib/exercises.js';
import { sfx } from '../../lib/sounds.js';
import { pickRandom, shuffle } from '../../lib/text.js';
import { Exercise } from './Exercise.jsx';
import { Karaoke } from './Karaoke.jsx';
import { LessonComplete } from './LessonComplete.jsx';
import { PRICES, useProgress } from '../../store/useProgress.js';
import { useUI } from '../../store/useUI.js';

// Intentos fallidos en "Write this in Spanish" antes de ofrecer la respuesta.
const TRIES_BEFORE_ANSWER = 3;

export function Lesson({ songId, practice = false }) {
  const song = songId ? findSong(songId) : undefined;
  const close = useUI((s) => s.close);
  const state = useProgress();
  const knownWords = useMemo(() => Object.keys(useProgress.getState().words), []);
  const [exercises, setExercises] = useState(() =>
    song ? buildLessonExercises(song) : buildPracticeExercises(knownWords),
  );
  const [baseCount] = useState(exercises.length);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState(song ? 'intro' : 'exercises');
  const [answer, setAnswer] = useState(null);
  const [verdict, setVerdict] = useState(null);
  const [retry, setRetry] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [mistakes, setMistakes] = useState(new Set());
  const [karaokeScore, setKaraokeScore] = useState(0);
  const [result, setResult] = useState(null);
  const [confirmQuit, setConfirmQuit] = useState(false);
  const ex = exercises[index];
  const order = useMemo(
    () => (ex?.kind === 'question' ? shuffle(ex.q.options.map((option, J) => J)) : []),
    [ex],
  );
  const totalSteps = (song ? 2 : 0) + baseCount + (song ? 1 : 0);
  const doneSteps =
    (song ? (phase === 'intro' ? 0 : phase === 'lyrics' ? 1 : 2) : 0) +
    Math.min(index, baseCount) +
    (phase === 'karaoke' || phase === 'done' ? 1 : 0);
  const outOfHearts = !practice && state.hearts <= 0 && phase === 'exercises' && verdict === null;
  useEffect(() => {
    if (ex?.kind === 'pairs' && answer === 'done' && verdict === null) {
      check();
    }
  }, [answer]);
  function check() {
    if (!ex || answer === null) {
      return;
    }
    const Q = isCorrect(ex, answer, order);
    if (!Q && ex.kind === 'build') {
      // Se puede reintentar sin perder vidas, viendo qué palabras van bien y cuáles no.
      sfx.wrong();
      setMistakes((J) => new Set(J).add(index));
      setRetry((J) => ({
        tries: (J?.tries ?? 0) + 1,
        slots: alignBuildWords(ex, answer),
        reviewing: true,
      }));
      return;
    }
    settle(Q);
  }
  function settle(Q) {
    setVerdict(Q);
    if (Q) {
      sfx.correct();
      if (!mistakes.has(index) && index < baseCount) {
        setCorrectCount((J) => J + 1);
      }
    } else {
      sfx.wrong();
      if (!practice) {
        state.loseHeart();
      }
      setMistakes((J) => new Set(J).add(index));
      setExercises((J) => [...J, reshuffleExercise(ex)]);
    }
  }
  function next() {
    setVerdict(null);
    setAnswer(null);
    setRetry(null);
    if (index + 1 < exercises.length) {
      return setIndex(index + 1);
    }
    if (song) {
      setPhase('karaoke');
    } else {
      finishPractice();
    }
  }
  function finishPractice() {
    const Q = exercises.flatMap((exercise) =>
      exercise.kind === 'meaning'
        ? [exercise.word]
        : exercise.kind === 'pairs'
          ? exercise.pairs.map((pair) => pair.es)
          : [],
    );
    state.addPracticeXp(10, Q);
    sfx.fanfare();
    setResult({
      xp: 10,
      gems: 0,
      stars: 0,
      streakUp: false,
      newInstruments: [],
    });
    setPhase('done');
  }
  function finishLesson(Q, J) {
    // Q es null si el alumno decidió no cantar.
    setKaraokeScore(Q);
    const F = state.completeLesson({
      songId: J.id,
      correct: correctCount,
      total: baseCount,
      karaoke: Q,
      words: songVocabulary(J),
    });
    sfx.fanfare();
    setResult(F);
    setPhase('done');
  }
  const karaokeLines = useMemo(
    () => (song ? song.lines.slice(0, Math.min(3, song.lines.length)) : []),
    [song],
  );
  if (phase === 'done' && result) {
    return (
      <LessonComplete
        song={song}
        result={result}
        accuracy={Math.round((correctCount / baseCount) * 100)}
        karaoke={karaokeScore}
        onClose={close}
        practice={!song}
      />
    );
  } else {
    return (
      <div className="absolute inset-0 z-50 flex flex-col bg-cream pt-[max(var(--safe-top,0px),env(safe-area-inset-top))]">
        <div className="flex items-center gap-3 px-4 pt-3 pb-2">
          <button
            onClick={() => setConfirmQuit(true)}
            aria-label="Salir"
            className="grid size-10 place-items-center rounded-full text-black/40 hover:bg-black/5"
          >
            <XIcon className="size-7" />
          </button>
          <div className="h-4 flex-1 overflow-hidden rounded-full bg-black/10">
            <motion.div
              className="h-full rounded-full bg-ok"
              animate={{
                width: `${Math.max(4, (doneSteps / totalSteps) * 100)}%`,
              }}
              transition={{
                type: 'spring',
                stiffness: 120,
                damping: 20,
              }}
            >
              <div className="mx-2 mt-1 h-1 rounded-full bg-white/40" />
            </motion.div>
          </div>
          <span className="flex items-center gap-1 font-display text-lg font-bold text-[#ff4b4b]">
            <HeartIcon className="size-6 fill-[#ff4b4b]" /> {practice ? '∞' : state.hearts}
          </span>
        </div>
        <div className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pt-3 pb-4">
          {phase === 'intro' && song && (
            <div className="animate-pop">
              <p className="text-sm font-bold tracking-wide text-coral uppercase">
                {song.level}
                {' · '}
                {song.genre}
              </p>
              <h2 className="mt-1 text-[28px] leading-tight font-bold">
                {song.emoji} {song.title}
              </h2>
              <p className="mb-4 text-[15px] text-ink-soft">
                {song.performer}
                {' · '}
                {song.origin}
              </p>
              <YouTubePlayer id={song.youtubeId} title={song.title} />
              <p className="mt-4 text-[16px] leading-relaxed">{song.intro}</p>
              <div className="mt-4 rounded-2xl bg-sun/20 p-4 text-[15px]">
                <strong className="font-display">🌎 ¿Sabías que…?</strong> {song.culture}
              </div>
            </div>
          )}
          {phase === 'lyrics' && song && (
            <div className="animate-pop">
              <Lyrics lines={song.lines} />
              <div className="mt-5 rounded-2xl border-2 border-dashed border-brand/30 bg-white p-4">
                <p className="text-xs font-bold tracking-wide text-brand uppercase">
                  Grammar spotlight
                </p>
                <p className="mt-1 font-display text-lg font-semibold">{song.grammar.title}</p>
                <p className="mt-1 text-[15px] text-ink-soft">{song.grammar.explain}</p>
                <ul className="mt-2 space-y-1 text-[15px]">
                  {song.grammar.examples.map((example) => (
                    <li key={example.es}>
                      <strong>{example.es}</strong>{' '}
                      <span className="text-ink-soft">
                        {'— '}
                        {example.en}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          {phase === 'exercises' && ex && (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: 30,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              className="flex flex-1 flex-col"
            >
              {mistakes.has(index) && index >= baseCount && (
                <p className="mb-2 text-sm font-bold text-coral">↻ Previous mistake</p>
              )}
              <Exercise
                ex={ex}
                value={answer}
                setValue={setAnswer}
                locked={verdict !== null}
                order={order}
                retry={retry}
              />
            </motion.div>
          )}
          {phase === 'karaoke' && song && (
            <Karaoke lines={karaokeLines} onDone={(Q) => finishLesson(Q, song)} />
          )}
        </div>
        {phase !== 'karaoke' && (
          <div
            className={`relative shrink-0 px-5 pt-4 pb-[max(20px,env(safe-area-inset-bottom))] transition-colors ${verdict === true ? 'bg-green-100' : verdict === false ? 'bg-red-100' : 'border-t-2 border-black/5 bg-cream'}`}
          >
            {verdict !== null && ex && (
              <div className="mb-3 flex items-start gap-3">
                {verdict ? (
                  <CheckIcon className="size-8 shrink-0 rounded-full bg-ok p-1 text-white" />
                ) : (
                  <CircleXIcon className="size-8 shrink-0 fill-bad text-white" />
                )}
                <div>
                  <p
                    className={`font-display text-xl font-bold ${verdict ? 'text-ok-dark' : 'text-bad'}`}
                  >
                    {verdict
                      ? pickRandom(['¡Excelente!', '¡Muy bien!', '¡Genial!', '¡Perfecto!'])
                      : 'Correct answer:'}
                  </p>
                  {!verdict && <p className="font-medium text-red-700">{correctAnswerText(ex)}</p>}
                  {ex.kind === 'question' && (
                    <p className={`mt-0.5 text-sm ${verdict ? 'text-green-800' : 'text-red-700'}`}>
                      {ex.q.explain}
                    </p>
                  )}
                </div>
              </div>
            )}
            {retry && verdict === null && (
              <div className="mb-3 flex items-center justify-between gap-3" role="status">
                <div>
                  <p className="font-display text-lg font-bold text-coral">
                    {retry.reviewing ? 'Not yet!' : 'Fill in the gaps'}
                  </p>
                  <p className="text-sm text-ink-soft">
                    {retry.reviewing
                      ? 'Green words are right. Red words are wrong or in the wrong place.'
                      : 'Tap the words you need to complete the line.'}
                  </p>
                </div>
                {retry.tries >= TRIES_BEFORE_ANSWER && (
                  <button
                    className="shrink-0 text-sm font-semibold text-ink-soft underline"
                    onClick={() => settle(false)}
                  >
                    Show answer
                  </button>
                )}
              </div>
            )}
            {phase === 'intro' && (
              <button className="btn-brand" onClick={() => setPhase('lyrics')}>
                Read the lyrics
              </button>
            )}
            {phase === 'lyrics' && (
              <button className="btn-brand" onClick={() => setPhase('exercises')}>
                Start exercises
              </button>
            )}
            {phase === 'exercises' &&
              (verdict === null ? (
                ex?.kind === 'pairs' ? (
                  <button className="btn-off" disabled>
                    Match all the pairs
                  </button>
                ) : retry?.reviewing ? (
                  <button
                    className="btn-brand"
                    onClick={() => setRetry({ ...retry, reviewing: false })}
                  >
                    Try again
                  </button>
                ) : (
                  <button
                    className={answer === null ? 'btn-off' : 'btn-ok'}
                    disabled={answer === null}
                    onClick={check}
                  >
                    Check
                  </button>
                )
              ) : (
                <button className={verdict ? 'btn-ok' : 'btn-bad'} onClick={next}>
                  Continue
                </button>
              ))}
          </div>
        )}
        <Popup open={outOfHearts}>
          <p className="text-6xl">💔</p>
          <h3 className="mt-3 text-2xl font-bold">You ran out of hearts</h3>
          <p className="mt-2 text-ink-soft">
            Hearts come back over time (1 every 30 min), or refill them now.
          </p>
          <button
            className={state.gems >= PRICES.refill ? 'btn-brand mt-5' : 'btn-off mt-5'}
            disabled={state.gems < PRICES.refill}
            onClick={() => state.refillHearts()}
          >
            {'Refill for '}
            <GemIcon className="size-5 fill-sky-300 text-sky-200" /> {PRICES.refill}
          </button>
          <button className="btn-ghost mt-3" onClick={close}>
            Quit lesson
          </button>
        </Popup>
        <Popup open={confirmQuit}>
          <p className="text-6xl">🎶</p>
          <h3 className="mt-3 text-2xl font-bold">Wait, don't go!</h3>
          <p className="mt-2 text-ink-soft">You'll lose your progress in this lesson.</p>
          <button className="btn-brand mt-5" onClick={() => setConfirmQuit(false)}>
            Keep learning
          </button>
          <button className="mt-4 font-display font-semibold text-bad uppercase" onClick={close}>
            End lesson
          </button>
        </Popup>
      </div>
    );
  }
}

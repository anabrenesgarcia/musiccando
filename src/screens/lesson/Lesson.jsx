import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Lyrics } from '../../components/Lyrics.jsx';
import { YouTubePlayer } from '../../components/YouTubePlayer.jsx';
import { findSong } from '../../data/songs.js';
import {
  alignBuildWords,
  buildLessonExercises,
  buildPracticeExercises,
  isCorrect,
  repeatExercise,
  songVocabulary,
  verdictAfterMiss,
} from '../../lib/exercises.js';
import { useT } from '../../lib/i18n.js';
import { sfx } from '../../lib/sounds.js';
import { shuffle } from '../../lib/text.js';
import { useProgress } from '../../store/useProgress.js';
import { useUI } from '../../store/useUI.js';
import { Exercise } from './Exercise.jsx';
import { ExerciseFooter, FOOTER_COLORS } from './ExerciseFooter.jsx';
import { Karaoke } from './Karaoke.jsx';
import { LessonComplete } from './LessonComplete.jsx';
import { LessonFrame } from './LessonFrame.jsx';
import { SongIcon } from '../../components/InstrumentIcon.jsx';

// Lección normal y práctica de palabras (sin songId). Las canciones con ficha en
// data/methods.js usan MethodLesson.
export function Lesson({ songId }) {
  const t = useT();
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
  const [correctCount, setCorrectCount] = useState(0);
  const [karaokeScore, setKaraokeScore] = useState(0);
  const [result, setResult] = useState(null);
  const [tries, setTries] = useState(0);
  const [buildRetry, setBuildRetry] = useState(null);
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
  useEffect(() => {
    if (ex?.kind === 'pairs' && answer === 'done' && verdict === null) {
      check();
    }
  }, [answer]);
  function check() {
    if (!ex || answer === null) {
      return;
    }
    if (isCorrect(ex, answer, order)) {
      sfx.correct();
      setVerdict('right');
      if (tries === 0 && !buildRetry && index < baseCount) {
        setCorrectCount((n) => n + 1);
      }
      return;
    }
    sfx.wrong();
    if (ex.kind === 'build') {
      // Intentos sin límite: se ve qué palabras van bien y se completan los huecos.
      setBuildRetry((last) => ({
        tries: (last?.tries ?? 0) + 1,
        slots: alignBuildWords(ex, answer),
        reviewing: true,
      }));
      return;
    }
    const miss = verdictAfterMiss(ex, tries);
    if (miss === 'retry') {
      setVerdict('retry');
    } else {
      failExercise(miss);
    }
  }
  // No se sabe la respuesta: cuesta una vida y el ejercicio vuelve al final hasta acertarlo.
  function failExercise(miss) {
    setVerdict(miss);
    if (song) {
      state.loseHeart();
    }
    setExercises((list) => [...list, repeatExercise(ex)]);
  }
  function retry() {
    setTries((n) => n + 1);
    setAnswer(null);
    setVerdict(null);
  }
  function next() {
    setVerdict(null);
    setAnswer(null);
    setTries(0);
    setBuildRetry(null);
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
  let footer = null;
  if (phase === 'intro') {
    footer = (
      <button className="btn-brand" onClick={() => setPhase('lyrics')}>
        {t('lyrics.title')}
      </button>
    );
  } else if (phase === 'lyrics') {
    footer = (
      <button className="btn-brand" onClick={() => setPhase('exercises')}>
        {t('lesson.start')}
      </button>
    );
  } else if (phase === 'exercises' && ex) {
    footer = (
      <ExerciseFooter
        ex={ex}
        answer={answer}
        verdict={verdict}
        onCheck={check}
        onRetry={retry}
        onNext={next}
        buildRetry={buildRetry}
        onFillGaps={() => setBuildRetry({ ...buildRetry, reviewing: false })}
        onShowAnswer={() => failExercise('wrong')}
        practice={!song}
      />
    );
  }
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
      <LessonFrame
        progress={doneSteps / totalSteps}
        onClose={close}
        footer={footer}
        footerClass={FOOTER_COLORS[verdict]}
        practice={!song}
        needsHearts={phase === 'exercises' && verdict === null}
      >
        {phase === 'intro' && song && (
          <div className="animate-pop">
            <p className="text-sm font-bold tracking-wide text-coral uppercase">
              {song.level}
              {' · '}
              {song.genre}
            </p>
            <h2 className="mt-1 text-[28px] leading-tight font-bold">
              <SongIcon song={song} /> {song.title}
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
                {t('lesson.grammar')}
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
            {index >= baseCount && (
              <p className="mb-2 text-sm font-bold text-coral">{t('lesson.mistake')}</p>
            )}
            <Exercise
              key={tries}
              ex={ex}
              value={answer}
              setValue={setAnswer}
              locked={verdict !== null}
              order={order}
              retry={buildRetry}
            />
          </motion.div>
        )}
        {phase === 'karaoke' && song && (
          <Karaoke lines={karaokeLines} onDone={(Q) => finishLesson(Q, song)} />
        )}
      </LessonFrame>
    );
  }
}

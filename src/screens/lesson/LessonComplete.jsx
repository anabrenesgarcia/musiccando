import { motion } from 'framer-motion';
import {
  Check as CheckIcon,
  Flame as FlameIcon,
  Gem as GemIcon,
  Heart as HeartIcon,
  Share2 as Share2Icon,
  Zap as ZapIcon,
} from 'lucide-react';
import { Confetti } from '../../components/Confetti.jsx';
import { findInstrument } from '../../data/instruments.js';
import { shareSong } from '../../lib/share.js';
import { useProgress } from '../../store/useProgress.js';
import { useUI } from '../../store/useUI.js';
import { useT } from '../../lib/i18n.js';
import { InstrumentIcon, SongIcon } from '../../components/InstrumentIcon.jsx';

export function LessonComplete({ song, result, accuracy, karaoke, onClose, practice }) {
  const t = useT();
  const streak = useProgress((s) => s.streak);
  const notify = useUI((s) => s.notify);
  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center overflow-y-auto bg-cream px-6 pt-[calc(max(var(--safe-top,0px),env(safe-area-inset-top))+24px)] pb-8 text-center">
      <Confetti />
      <motion.div
        initial={{
          scale: 0.5,
          rotate: -10,
        }}
        animate={{
          scale: 1,
          rotate: 0,
        }}
        transition={{
          type: 'spring',
        }}
        className="text-8xl"
      >
        {practice ? '💪' : song ? <SongIcon song={song} /> : '🎉'}
      </motion.div>
      <h2 className="mt-4 text-3xl font-bold text-brand">
        {practice ? '¡Práctica completada!' : '¡Canción completada!'}
      </h2>
      {song && <p className="mt-1 text-ink-soft">{song.title}</p>}
      {!practice && (
        <div className="mt-4 flex gap-2 text-5xl">
          {[1, 2, 3].map((y) => (
            <motion.span
              key={y}
              initial={{
                scale: 0,
              }}
              animate={{
                scale: 1,
              }}
              transition={{
                delay: 0.3 + y * 0.2,
                type: 'spring',
              }}
              className={y <= result.stars ? '' : 'opacity-20 grayscale'}
            >
              ⭐
            </motion.span>
          ))}
        </div>
      )}
      <div className="mt-6 grid w-full grid-cols-3 gap-3">
        <ResultStat
          color="#F4B942"
          label="XP"
          value={`+${result.xp}`}
          icon={<ZapIcon className="size-5 fill-current" />}
        />
        {practice ? (
          <ResultStat
            color="#ff4b4b"
            label={t('complete.heart')}
            value="+1"
            icon={<HeartIcon className="size-5 fill-current" />}
          />
        ) : (
          <ResultStat
            color="#22c55e"
            label={t('complete.accuracy')}
            value={`${accuracy}%`}
            icon={<CheckIcon className="size-5" />}
          />
        )}
        {practice ? (
          <ResultStat
            color="#38bdf8"
            label={t('complete.gems')}
            value="+0"
            icon={<GemIcon className="size-5" />}
          />
        ) : (
          <ResultStat
            color="#E8553D"
            label={t('complete.singing')}
            value={karaoke === null ? t('complete.skipped') : `${karaoke}%`}
            icon={<span>🎤</span>}
          />
        )}
      </div>
      {!practice && (
        <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-4 py-2 font-semibold text-sky-700">
          <GemIcon className="size-4" />
          {t('complete.gemsWon', { count: result.gems })}
        </p>
      )}
      {result.streakUp && (
        <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 font-bold text-orange-600">
          <FlameIcon className="size-5 fill-orange-500" /> {t('complete.streak', { count: streak })}
        </p>
      )}
      {result.newInstruments.map((newInstrument) => {
        const x = findInstrument(newInstrument);
        if (x) {
          return (
            <p
              key={newInstrument}
              className="mt-3 rounded-2xl bg-white px-4 py-3 font-semibold shadow"
            >
              <InstrumentIcon instrument={x} /> {t('complete.instrument', { name: x.name })}
            </p>
          );
        } else {
          return null;
        }
      })}
      <div className="mt-auto grid w-full gap-3 pt-8">
        {song && (
          <button
            className="btn-ghost"
            onClick={async () => {
              const y = await shareSong(song, result.stars);
              notify(y);
            }}
          >
            <Share2Icon className="size-5" />
            {t('complete.share')}
          </button>
        )}
        <button className="btn-ok" onClick={onClose}>
          {t('common.continue')}
        </button>
      </div>
    </div>
  );
}

function ResultStat({ color, label, value, icon }) {
  return (
    <div
      className="overflow-hidden rounded-2xl border-2"
      style={{
        borderColor: color,
      }}
    >
      <p
        className="py-1 text-xs font-bold text-white uppercase"
        style={{
          background: color,
        }}
      >
        {label}
      </p>
      <p
        className="flex items-center justify-center gap-1 py-3 font-display text-xl font-bold"
        style={{
          color,
        }}
      >
        {icon} {value}
      </p>
    </div>
  );
}

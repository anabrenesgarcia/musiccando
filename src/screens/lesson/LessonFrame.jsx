import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown as ArrowDownIcon,
  Gem as GemIcon,
  Heart as HeartIcon,
  X as XIcon,
} from 'lucide-react';
import { Popup } from '../../components/Popup.jsx';
import { useT } from '../../lib/i18n.js';
import { PRICES, useProgress } from '../../store/useProgress.js';

// Marco común de las lecciones: salir, barra de progreso, contenido y botones de abajo.
// needsHearts: el paso actual no se puede hacer sin vidas.
export function LessonFrame({
  progress,
  onClose,
  footer,
  footerClass,
  scrollRef,
  practice = false,
  needsHearts = false,
  children,
}) {
  const t = useT();
  const hearts = useProgress((s) => s.hearts);
  const gems = useProgress((s) => s.gems);
  const refillHearts = useProgress((s) => s.refillHearts);
  const [confirmQuit, setConfirmQuit] = useState(false);
  const ownRef = useRef(null);
  const boxRef = scrollRef ?? ownRef;
  const contentRef = useRef(null);
  const [moreBelow, setMoreBelow] = useState(false);
  // Avisa cuando queda contenido escondido debajo del botón.
  const measure = () => {
    const box = boxRef.current;
    setMoreBelow(!!box && box.scrollHeight - box.scrollTop - box.clientHeight > 40);
  };
  useEffect(() => {
    const observer = new ResizeObserver(measure);
    observer.observe(boxRef.current);
    observer.observe(contentRef.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-cream pt-[max(var(--safe-top,0px),env(safe-area-inset-top))]">
      <div className="flex items-center gap-3 px-4 pt-3 pr-6 pb-2">
        <button
          onClick={() => setConfirmQuit(true)}
          aria-label={t('lesson.exit')}
          className="grid size-10 place-items-center rounded-full text-black/40 hover:bg-black/5"
        >
          <XIcon className="size-7" />
        </button>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-black/10">
          <motion.div
            className="h-full rounded-full bg-ok"
            animate={{ width: `${Math.max(4, progress * 100)}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          >
            <div className="mx-2 mt-1 h-1 rounded-full bg-white/40" />
          </motion.div>
        </div>
        <span
          className="flex items-center gap-1 font-display text-lg font-bold text-[#ff4b4b]"
          title={t('header.hearts')}
        >
          <HeartIcon className="size-6 fill-[#ff4b4b]" /> {practice ? '∞' : hearts}
        </span>
      </div>
      <div
        ref={boxRef}
        onScroll={measure}
        className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pt-3 pb-4"
      >
        <div ref={contentRef} className="flex shrink-0 grow flex-col">
          {children}
        </div>
      </div>
      {moreBelow && (
        <div className="relative z-10 h-0">
          <button
            onClick={() => boxRef.current.scrollBy({ top: 260, behavior: 'smooth' })}
            className="absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold whitespace-nowrap text-white shadow-lg"
          >
            <ArrowDownIcon className="size-4" /> {t('lesson.more')}
          </button>
        </div>
      )}
      {footer && (
        <div
          className={`relative shrink-0 px-5 pt-4 pb-[max(20px,env(safe-area-inset-bottom))] transition-colors ${footerClass ?? 'border-t-2 border-black/5 bg-cream'}`}
        >
          {footer}
        </div>
      )}
      <Popup open={needsHearts && !practice && hearts <= 0}>
        <p className="text-6xl">💔</p>
        <h3 className="mt-3 text-2xl font-bold">{t('lesson.noHearts')}</h3>
        <p className="mt-2 text-ink-soft">{t('lesson.noHeartsInfo')}</p>
        <button
          className={gems >= PRICES.refill ? 'btn-brand mt-5' : 'btn-off mt-5'}
          disabled={gems < PRICES.refill}
          onClick={refillHearts}
        >
          {t('lesson.refill')} <GemIcon className="size-5 fill-sky-300 text-sky-200" />{' '}
          {PRICES.refill}
        </button>
        <button className="btn-ghost mt-3" onClick={onClose}>
          {t('lesson.quit')}
        </button>
      </Popup>
      <Popup open={confirmQuit}>
        <p className="text-6xl">🎶</p>
        <h3 className="mt-3 text-2xl font-bold">{t('lesson.wait')}</h3>
        <p className="mt-2 text-ink-soft">{t('lesson.lose')}</p>
        <button className="btn-brand mt-5" onClick={() => setConfirmQuit(false)}>
          {t('lesson.keep')}
        </button>
        <button className="mt-4 font-display font-semibold text-bad uppercase" onClick={onClose}>
          {t('lesson.end')}
        </button>
      </Popup>
    </div>
  );
}

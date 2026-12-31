import { useState } from 'react';
import { motion } from 'framer-motion';
import { X as XIcon } from 'lucide-react';
import { Popup } from '../../components/Popup.jsx';
import { useT } from '../../lib/i18n.js';

// Marco común de las lecciones: salir, barra de progreso, contenido y botones de abajo.
export function LessonFrame({ progress, onClose, footer, footerClass, scrollRef, children }) {
  const t = useT();
  const [confirmQuit, setConfirmQuit] = useState(false);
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
      </div>
      <div
        ref={scrollRef}
        className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pt-3 pb-4"
      >
        {children}
      </div>
      {footer && (
        <div
          className={`relative shrink-0 px-5 pt-4 pb-[max(20px,env(safe-area-inset-bottom))] transition-colors ${footerClass ?? 'border-t-2 border-black/5 bg-cream'}`}
        >
          {footer}
        </div>
      )}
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

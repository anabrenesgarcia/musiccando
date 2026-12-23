import { AnimatePresence, motion } from 'framer-motion';
import { X as XIcon } from 'lucide-react';
import { useT } from '../lib/i18n.js';

export function BottomSheet({ open, onClose, children, title, tall = false }) {
  const t = useT();
  return (
    <AnimatePresence>
      {open && (
        <div className="absolute inset-0 z-[70]">
          <motion.button
            aria-label={t('common.close')}
            className="absolute inset-0 bg-black/40"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-label={title}
            className={`absolute inset-x-0 bottom-0 flex flex-col rounded-t-[2rem] bg-white shadow-2xl ${tall ? 'h-[88%]' : 'max-h-[85%]'}`}
            initial={{
              y: '100%',
            }}
            animate={{
              y: 0,
            }}
            exit={{
              y: '100%',
            }}
            transition={{
              type: 'spring',
              damping: 30,
              stiffness: 320,
            }}
            drag="y"
            dragConstraints={{
              top: 0,
              bottom: 0,
            }}
            dragElastic={{
              top: 0,
              bottom: 0.6,
            }}
            onDragEnd={(d, f) => f.offset.y > 120 && onClose()}
          >
            <div className="flex items-center justify-between px-5 pt-3">
              <span className="mx-auto h-1.5 w-12 rounded-full bg-black/15" />
            </div>
            <div className="flex items-center justify-between px-5 pt-2 pb-1">
              {title ? <h2 className="text-xl font-semibold">{title}</h2> : <span />}
              <button
                onClick={onClose}
                aria-label={t('common.close')}
                className="grid size-9 place-items-center rounded-full bg-black/5"
              >
                <XIcon className="size-5" />
              </button>
            </div>
            <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pb-8">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

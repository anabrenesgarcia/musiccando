import { AnimatePresence, motion } from 'framer-motion';

export function Popup({ open, children }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="absolute inset-0 z-[80] flex items-end bg-black/45"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
        >
          <motion.div
            className="w-full rounded-t-[2rem] bg-white p-6 pb-10 text-center"
            initial={{
              y: 200,
            }}
            animate={{
              y: 0,
            }}
            exit={{
              y: 200,
            }}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

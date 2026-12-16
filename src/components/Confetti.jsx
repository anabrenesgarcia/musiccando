import { motion } from 'framer-motion';

const CONFETTI_COLORS = ['#A8323A', '#E8553D', '#F4B942', '#22c55e', '#3BA6E0', '#ffffff'];

export function Confetti({ count = 60 }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from(
        {
          length: count,
        },
        (i, l) => {
          const o = Math.random() * 100;
          const c = Math.random() * 720 - 360;
          const d = Math.random() * 0.4;
          const f = 6 + Math.random() * 8;
          return (
            <motion.span
              key={l}
              className="absolute top-0 block"
              style={{
                left: `${o}%`,
                width: f,
                height: f * 0.5,
                background: CONFETTI_COLORS[l % CONFETTI_COLORS.length],
                borderRadius: 2,
              }}
              initial={{
                y: -20,
                opacity: 1,
                rotate: 0,
              }}
              animate={{
                y: 900,
                opacity: [1, 1, 0],
                rotate: c,
                x: (Math.random() - 0.5) * 120,
              }}
              transition={{
                duration: 2.2 + Math.random(),
                delay: d,
                ease: 'easeIn',
              }}
            />
          );
        },
      )}
    </div>
  );
}

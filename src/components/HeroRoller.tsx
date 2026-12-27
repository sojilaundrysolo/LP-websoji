import { useEffect, useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { heroRollerItems } from '../data/content';

export function HeroRoller() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % heroRollerItems.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <span
        className="relative block h-[1.24em] w-full overflow-hidden mt-1 text-light-primary font-claude-italic"
        aria-live="polite"
      >
        <AnimatePresence initial={false} mode="sync">
          <motion.span
            key={heroRollerItems[index]}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{
              y: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
            }}
            className="absolute inset-0 block whitespace-nowrap will-change-transform"
          >
            {heroRollerItems[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </MotionConfig>
  );
}

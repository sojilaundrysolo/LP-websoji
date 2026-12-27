import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, MotionConfig } from 'framer-motion';

const springEase = [0.22, 1, 0.36, 1] as const;

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function FadeIn({ children, delay = 0, y = 20, className = '' }: FadeInProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, delay, ease: springEase }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  useDot?: boolean;
  className?: string;
}

export function AnimatedCounter({
  target,
  suffix = '',
  useDot = false,
  className = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [display, setDisplay] = useState(() =>
    useDot ? target.toLocaleString('id-ID') + suffix : `${target}${suffix}`
  );

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.0,
      ease: springEase,
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        setDisplay(
          (useDot ? rounded.toLocaleString('id-ID') : String(rounded)) + suffix
        );
      },
    });
    return () => controls.stop();
  }, [inView, target, suffix, useDot]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

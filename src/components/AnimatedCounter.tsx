import { useEffect, useRef } from 'react';
import { useInView, useMotionValue, useSpring } from 'framer-motion';

interface AnimatedCounterProps {
  to: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}

/**
 * AnimatedCounter — counts up when scrolled into view.
 * Uses a spring rather than a linear tween so the count has natural deceleration.
 */
export function AnimatedCounter({ to, prefix = '', suffix = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 60, damping: 20, mass: 1 });

  useEffect(() => {
    if (isInView) motionValue.set(to);
  }, [isInView, to, motionValue]);

  useEffect(() => {
    const unsub = spring.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = `${prefix}${Math.round(latest).toLocaleString('pt-PT')}${suffix}`;
      }
    });
    return unsub;
  }, [spring, prefix, suffix]);

  return <span ref={ref} className="spec-counter">{prefix}0{suffix}</span>;
}

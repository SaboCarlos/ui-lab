import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface TiltCardProps {
  children: ReactNode;
  maxTilt?: number; // degrees
}

/**
 * TiltCard — 3D perspective tilt that tracks pointer position.
 * Uses Framer Motion's spring-backed motion values for buttery interpolation.
 */
export function TiltCard({ children, maxTilt = 12 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const springConfig = { stiffness: 150, damping: 20, mass: 0.5 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const rotateX = useTransform(ySpring, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(xSpring, [0, 1], [-maxTilt, maxTilt]);
  const glowX = useTransform(xSpring, [0, 1], ['0%', '100%']);
  const glowY = useTransform(ySpring, [0, 1], ['0%', '100%']);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  }

  function handleMouseLeave() {
    x.set(0.5);
    y.set(0.5);
  }

  return (
    <motion.div
      ref={ref}
      className="spec-tilt-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 800,
      }}
    >
      <motion.div
        className="spec-tilt-card__glow"
        style={{
          background: `radial-gradient(circle at ${glowX} ${glowY}, var(--accent-soft), transparent 60%)`,
        }}
      />
      <div className="spec-tilt-card__content">{children}</div>
    </motion.div>
  );
}

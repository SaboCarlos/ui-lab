import { motion } from 'framer-motion';

interface OrbitLoaderProps {
  size?: number;
}

/**
 * OrbitLoader — three dots orbiting at staggered phase offsets.
 * Pure CSS-driven keyframe orbit, each dot delayed to read as a single rotating system.
 */
export function OrbitLoader({ size = 48 }: OrbitLoaderProps) {
  const dots = [0, 1, 2];
  return (
    <div className="spec-orbit" style={{ width: size, height: size }}>
      {dots.map((i) => (
        <motion.span
          key={i}
          className="spec-orbit__dot"
          animate={{ rotate: 360 }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            ease: 'linear',
            delay: i * -0.466,
          }}
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  );
}

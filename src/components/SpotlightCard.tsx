import { useRef, useState, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
}

/**
 * SpotlightCard — radial highlight that follows the cursor across the card surface.
 * Pure CSS custom-property approach (no Framer Motion needed) — cheap and GPU-friendly.
 */
export function SpotlightCard({ children }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [opacity, setOpacity] = useState(0);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      className="spec-spotlight"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      style={{ '--spot-opacity': opacity } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

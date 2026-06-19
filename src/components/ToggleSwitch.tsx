import { motion } from 'framer-motion';

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

/**
 * ToggleSwitch — spring-driven thumb with layout animation.
 * The `layout` prop lets Framer Motion animate position changes automatically.
 */
export function ToggleSwitch({ checked, onChange, label }: ToggleSwitchProps) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`spec-toggle ${checked ? 'spec-toggle--on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <motion.span
        className="spec-toggle__thumb"
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </button>
  );
}

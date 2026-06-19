/**
 * codeSnippets.ts — display-only source strings shown in each Specimen's
 * "Code" view. Kept separate from the actual component implementations
 * so the showcase strings can be trimmed for readability without touching
 * the real, fully-typed component source in /components.
 */

export const snippets = {
  magneticButton: `function MagneticButton({ children, strength = 0.4 }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent) {
    const rect = ref.current!.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    setPos({ x: relX * strength, y: relY * strength });
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
    >
      {children}
    </motion.button>
  );
}`,

  tiltCard: `function TiltCard({ children, maxTilt = 12 }: Props) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const xSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const ySpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(ySpring, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(xSpring, [0, 1], [-maxTilt, maxTilt]);

  function handleMouseMove(e: React.MouseEvent) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0.5); y.set(0.5); }}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
    >
      {children}
    </motion.div>
  );
}`,

  toggleSwitch: `function ToggleSwitch({ checked, onChange }: Props) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={checked ? 'toggle toggle--on' : 'toggle'}
    >
      <motion.span
        className="toggle__thumb"
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </button>
  );
}`,

  animatedCounter: `function AnimatedCounter({ to, prefix = '', suffix = '' }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const value = useMotionValue(0);
  const spring = useSpring(value, { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (isInView) value.set(to);
  }, [isInView, to]);

  useEffect(() => spring.on('change', (latest) => {
    ref.current!.textContent = \`\${prefix}\${Math.round(latest)}\${suffix}\`;
  }), [spring]);

  return <span ref={ref}>{prefix}0{suffix}</span>;
}`,

  textScramble: `function TextScramble({ text, speed = 35 }: Props) {
  const [display, setDisplay] = useState(text);
  const frame = useRef(0);

  useEffect(() => {
    const queue = [...text].map((char, i) => ({
      to: char,
      start: Math.floor(Math.random() * 20),
      end: Math.floor(Math.random() * 20) + 20,
    }));

    const interval = setInterval(() => {
      const output = queue.map((q) =>
        frame.current >= q.end ? q.to
        : frame.current >= q.start ? randomChar()
        : '\\u00A0'
      ).join('');
      setDisplay(output);
      frame.current++;
    }, speed);

    return () => clearInterval(interval);
  }, [text]);

  return <span>{display}</span>;
}`,

  accordion: `function Accordion({ items }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);

  return items.map((item) => (
    <div key={item.id}>
      <button onClick={() => setOpenId(
        openId === item.id ? null : item.id
      )}>
        {item.title}
      </button>
      <AnimatePresence initial={false}>
        {openId === item.id && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {item.content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  ));
}`,

  springModal: `function SpringModal({ open, onClose, title, children }: Props) {
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="backdrop"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog" aria-modal="true"
          >
            <h4>{title}</h4>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}`,

  orbitLoader: `function OrbitLoader({ size = 48 }: Props) {
  return (
    <div style={{ width: size, height: size }}>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="orbit-dot"
          animate={{ rotate: 360 }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            ease: 'linear',
            delay: i * -0.466,
          }}
        />
      ))}
    </div>
  );
}`,

  spotlightCard: `function SpotlightCard({ children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent) {
    const rect = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty('--x', \`\${e.clientX - rect.left}px\`);
    ref.current!.style.setProperty('--y', \`\${e.clientY - rect.top}px\`);
  }

  return (
    <div ref={ref} className="spotlight" onMouseMove={handleMouseMove}>
      {children}
    </div>
  );
}

/* CSS */
.spotlight::before {
  background: radial-gradient(
    circle at var(--x) var(--y),
    rgba(110, 86, 207, 0.15), transparent 60%
  );
}`,
};

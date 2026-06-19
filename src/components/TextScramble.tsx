import { useEffect, useState, useRef } from 'react';

interface TextScrambleProps {
  text: string;
  trigger?: boolean; // re-scrambles whenever this flips
  charset?: string;
  speed?: number; // ms between frames
}

const DEFAULT_CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*';

/**
 * TextScramble — "hacker decode" reveal effect.
 * Each character resolves at a randomized frame, scrambling through charset until then.
 */
export function TextScramble({ text, trigger, charset = DEFAULT_CHARSET, speed = 35 }: TextScrambleProps) {
  const [display, setDisplay] = useState(text);
  const frameRef = useRef(0);
  const queueRef = useRef<{ from: string; to: string; start: number; end: number }[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    scramble();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, trigger]);

  function scramble() {
    if (intervalRef.current) clearInterval(intervalRef.current);
    const length = text.length;
    queueRef.current = Array.from({ length }, (_, i) => {
      const start = Math.floor(Math.random() * 20);
      const end = start + Math.floor(Math.random() * 20);
      return { from: '', to: text[i], start, end };
    });
    frameRef.current = 0;

    intervalRef.current = setInterval(() => {
      let output = '';
      let complete = 0;
      for (const q of queueRef.current) {
        if (frameRef.current >= q.end) {
          complete++;
          output += q.to;
        } else if (frameRef.current >= q.start) {
          output += charset[Math.floor(Math.random() * charset.length)];
        } else {
          output += '\u00A0';
        }
      }
      setDisplay(output);
      if (complete === queueRef.current.length && intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      frameRef.current++;
    }, speed);
  }

  return <span className="spec-scramble mono">{display}</span>;
}

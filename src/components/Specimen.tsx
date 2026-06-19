import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SpecimenProps {
  index: string;        // "01", "02"...
  name: string;
  description: string;
  tags: string[];
  code: string;
  children: ReactNode;  // the live component
}

/**
 * Specimen — the catalog-entry wrapper for every component on the page.
 * This IS the signature interaction: every piece is presented as a lab specimen
 * with a datasheet (name, tags, index) and a Live/Code toggle that swaps the
 * rendered component for its source, so visitors can both feel and read the work.
 */
export function Specimen({ index, name, description, tags, code, children }: SpecimenProps) {
  const [view, setView] = useState<'live' | 'code'>('live');
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <article className="specimen">
      <header className="specimen__header">
        <div className="specimen__heading">
          <span className="specimen__index mono">{index}</span>
          <div>
            <h3 className="specimen__name">{name}</h3>
            <p className="specimen__desc">{description}</p>
          </div>
        </div>

        <div className="specimen__controls">
          <div className="specimen__viewtoggle" role="tablist" aria-label="Alternar vista">
            <button
              role="tab"
              aria-selected={view === 'live'}
              className={`specimen__viewbtn ${view === 'live' ? 'specimen__viewbtn--active' : ''}`}
              onClick={() => setView('live')}
            >
              <span className="specimen__dot" /> Live
            </button>
            <button
              role="tab"
              aria-selected={view === 'code'}
              className={`specimen__viewbtn ${view === 'code' ? 'specimen__viewbtn--active' : ''}`}
              onClick={() => setView('code')}
            >
              {'</>'} Code
            </button>
          </div>
        </div>
      </header>

      <div className="specimen__stage">
        <AnimatePresence mode="wait">
          {view === 'live' ? (
            <motion.div
              key="live"
              className="specimen__stage-live"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {children}
            </motion.div>
          ) : (
            <motion.div
              key="code"
              className="specimen__stage-code"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <button className="specimen__copy" onClick={handleCopy}>
                {copied ? 'Copiado ✓' : 'Copiar'}
              </button>
              <pre className="specimen__pre mono"><code>{code}</code></pre>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer className="specimen__footer">
        {tags.map((tag) => (
          <span key={tag} className="specimen__tag mono">{tag}</span>
        ))}
      </footer>
    </article>
  );
}

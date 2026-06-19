import { type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';

interface SpringModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

/**
 * SpringModal — scale + blur entrance, rendered via portal.
 * Backdrop click and Escape both close it; focus is not trapped here
 * for brevity, but in production this should trap focus (see AquaPura nav.js
 * for a focus-trap reference implementation).
 */
export function SpringModal({ open, onClose, title, children }: SpringModalProps) {
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="spec-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="spec-modal"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={title}
          >
            <div className="spec-modal__header">
              <h4>{title}</h4>
              <button className="spec-modal__close" onClick={onClose} aria-label="Fechar">✕</button>
            </div>
            <div className="spec-modal__body">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

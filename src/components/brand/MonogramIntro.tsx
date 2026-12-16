import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Short, non-blocking architectural monogram intro shown once per session.
 * Never gates navigation or hides page content under prefers-reduced-motion.
 */
export function MonogramIntro() {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return !sessionStorage.getItem('dr-intro-played');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (reducedMotion || !visible) return;
    try {
      sessionStorage.setItem('dr-intro-played', '1');
    } catch {
      // Ignore storage errors in private browsing
    }
    const timer = window.setTimeout(() => setVisible(false), 720);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, visible]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0, opacity: 1 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-105%', transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-dark text-ink-light pointer-events-none select-none"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.svg
              width="84"
              height="84"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <rect width="64" height="64" rx="14" fill="#1B2640" stroke="#3548F4" strokeOpacity="0.45" strokeWidth="1.5" />
              <motion.path
                d="M16 18H26.5C33.4036 18 39 23.5964 39 30.5V33.5C39 40.4036 33.4036 46 26.5 46H16V18Z"
                stroke="#F3F5FA"
                strokeWidth="3.2"
                strokeLinejoin="round"
                strokeDasharray="130"
                initial={{ strokeDashoffset: 130 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.42, ease: 'easeOut' }}
              />
              <motion.path
                d="M35 18H43.5C47.6421 18 51 21.3579 51 25.5C51 29.6421 47.6421 33 43.5 33H35M43 33L51 46"
                stroke="#3548F4"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="90"
                initial={{ strokeDashoffset: 90 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.42, delay: 0.1, ease: 'easeOut' }}
              />
              <motion.circle
                cx="49.5"
                cy="14.5"
                r="3.75"
                fill="#FF806B"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.25, delay: 0.28 }}
              />
            </motion.svg>
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.18 }}
              className="font-mono text-xs tracking-[0.22em] uppercase text-accent-secondary"
            >
              DR · Backend Systems
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

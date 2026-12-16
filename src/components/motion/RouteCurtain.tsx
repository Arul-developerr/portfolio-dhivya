import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

/**
 * Coordinates smooth route scroll reset and displays a crisp 380ms cobalt-navy
 * architectural panel sweep on route changes without blocking clicks.
 */
export function RouteCurtain() {
  const { pathname } = useLocation();
  const reducedMotion = usePrefersReducedMotion();
  const firstRender = useRef(true);
  const [sweeping, setSweeping] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    if (reducedMotion) return;

    setSweeping(true);
    const timer = window.setTimeout(() => setSweeping(false), 380);
    return () => window.clearTimeout(timer);
  }, [pathname, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {sweeping && (
        <motion.div
          key={pathname}
          aria-hidden="true"
          initial={{ y: '100%' }}
          animate={{ y: '-100%' }}
          transition={{ duration: 0.38, ease: [0.72, 0, 0.28, 1] }}
          className="fixed inset-0 z-[90] pointer-events-none bg-accent-primary flex items-center justify-center shadow-2xl"
        >
          <span className="font-display font-bold text-3xl tracking-tight text-white/90">
            DR<span className="text-accent-coral">.</span>
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

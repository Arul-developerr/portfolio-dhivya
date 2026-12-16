import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

export function IntroPreloader() {
  const { prefersReducedMotion, isLowEnd } = useDeviceCapabilities();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return !sessionStorage.getItem('dr-multipage-intro');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (prefersReducedMotion || !visible) return;
    try {
      sessionStorage.setItem('dr-multipage-intro', '1');
    } catch {}
    const timer = window.setTimeout(() => setVisible(false), isLowEnd ? 600 : 1150);
    return () => window.clearTimeout(timer);
  }, [isLowEnd, prefersReducedMotion, visible]);

  if (prefersReducedMotion) return null;

  const letters = PORTFOLIO_DATA.owner.name.split('');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Welcome intro"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[140] bg-canvas flex flex-col items-center justify-center px-6 text-center overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute w-96 h-96 rounded-full -z-10"
            style={{
              background:
                'radial-gradient(circle, rgba(194,65,127,0.18) 0%, rgba(184,161,232,0.2) 55%, transparent 75%)',
            }}
          />

          <motion.svg
            width="84"
            height="84"
            viewBox="0 0 88 88"
            fill="none"
            className="mb-5"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            aria-hidden="true"
          >
            <circle cx="44" cy="44" r="38" stroke="var(--border-hairline)" strokeWidth="1.5" />
            <motion.circle
              cx="44"
              cy="44"
              r="38"
              stroke="var(--accent-primary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="239"
              initial={{ strokeDashoffset: 239 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: isLowEnd ? 0.45 : 0.9, ease: [0.16, 1, 0.3, 1] }}
            />
            {[0, 60, 120, 180, 240, 300].map((deg, idx) => (
              <motion.ellipse
                key={deg}
                cx="44"
                cy="31"
                rx="4.5"
                ry="11"
                fill="var(--accent-primary)"
                fillOpacity="0.24"
                stroke="var(--accent-gold)"
                strokeWidth="0.9"
                transform={`rotate(${deg} 44 44)`}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.08 + idx * 0.04, duration: 0.3 }}
              />
            ))}
            <circle cx="44" cy="44" r="4" fill="var(--accent-gold)" />
          </motion.svg>

          <p className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-aubergine flex flex-wrap justify-center max-w-xl">
            {letters.map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: Math.min(0.45, idx * 0.018),
                  duration: 0.28,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={char === ' ' ? 'w-2.5' : 'inline-block'}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.35 }}
            className="font-script text-2xl sm:text-3xl text-orchid mt-2"
          >
            Ideas into working systems
          </motion.p>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="mt-7 min-h-[40px] px-4 rounded-full border border-[var(--border-hairline)] text-xs font-mono uppercase tracking-[0.18em] text-aubergine-muted hover:text-aubergine transition-colors"
          >
            Enter Portfolio
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

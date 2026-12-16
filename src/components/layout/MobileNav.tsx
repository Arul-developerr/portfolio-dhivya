import { useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, FileText, MapPin, X } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from './Header';
import { PROFILE } from '../../data/profile';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const { pathname } = useLocation();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      window.setTimeout(() => closeBtnRef.current?.focus(), 30);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.25 }}
          className="fixed inset-0 z-50 lg:hidden bg-bg-dark/95 backdrop-blur-md text-ink-light flex flex-col overflow-y-auto"
        >
          <div className="flex items-center justify-between px-5 h-16 border-b border-line-dark shrink-0">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent-secondary">
              Navigation · {PROFILE.monogram}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border border-line-dark bg-surface-dark text-ink-light hover:border-accent-secondary"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <motion.nav
            aria-label="Mobile"
            initial={reducedMotion ? false : { y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 px-5 py-6 flex flex-col gap-1.5"
          >
            {PRIMARY_NAV_ITEMS.map((item, idx) => {
              const isProjectNested =
                item.to === '/projects' && pathname.startsWith('/projects/');
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) => {
                    const active = isActive || isProjectNested;
                    return `flex items-center justify-between min-h-[52px] px-4 rounded-xl border transition-colors duration-150 ${
                      active
                        ? 'bg-accent-primary border-accent-primary text-white'
                        : 'bg-surface-dark/50 border-line-dark text-ink-light hover:border-accent-secondary'
                    }`;
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs opacity-70">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-xl font-semibold">{item.label}</span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 opacity-80" aria-hidden="true" />
                </NavLink>
              );
            })}

            <NavLink
              to="/resume"
              onClick={onClose}
              className={({ isActive }) =>
                `mt-3 flex items-center justify-between min-h-[54px] px-4 rounded-xl font-semibold border transition-colors duration-150 ${
                  isActive
                    ? 'bg-white text-ink-main border-white'
                    : 'bg-accent-secondary text-ink-main border-accent-secondary'
                }`
              }
            >
              <span className="flex items-center gap-2.5 font-display text-lg">
                <FileText className="w-5 h-5" aria-hidden="true" />
                View Résumé
              </span>
              <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </NavLink>
          </motion.nav>

          <div className="px-5 py-5 border-t border-line-dark text-xs text-ink-mutedDark flex items-center justify-between gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-accent-coral" aria-hidden="true" />
              {PROFILE.location}
            </span>
            <span className="font-mono">B.Tech IT · 2028</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

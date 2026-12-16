import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Compass,
  FileText,
  Home,
  Layers,
  Mail,
  MoreHorizontal,
  Sparkles,
  User,
  X,
} from 'lucide-react';

const PRIMARY_TABS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/projects', label: 'Work', icon: Briefcase },
  { to: '/skills', label: 'Skills', icon: Sparkles },
  { to: '/journey', label: 'Journey', icon: Compass },
  { to: '/contact', label: 'Contact', icon: Mail },
];

const MORE_TABS = [
  { to: '/about', label: 'About Me', icon: User },
  { to: '/experience', label: 'Experience & Education', icon: Briefcase },
  { to: '/showcase', label: '3D Showcase', icon: Layers },
  { to: '/achievements', label: 'Achievements & Certs', icon: Award },
  { to: '/resume', label: 'Résumé', icon: FileText },
];

export function MobileBottomNav() {
  const [moreOpen, setMoreOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!moreOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [moreOpen]);

  const isMoreRouteActive = MORE_TABS.some((t) => pathname === t.to);

  return (
    <>
      <AnimatePresence>
        {moreOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="More portfolio pages"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setMoreOpen(false);
            }}
            className="fixed inset-0 z-40 lg:hidden bg-aubergine/50 backdrop-blur-sm flex items-end justify-center pb-24 px-4"
          >
            <motion.div
              initial={{ y: 24, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 18, opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-sm rounded-3xl glass-panel p-4 space-y-2 shadow-2xl"
            >
              <div className="flex items-center justify-between px-2 pb-2 border-b border-[var(--border-hairline)]">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-ink">
                  More Pages
                </span>
                <button
                  type="button"
                  onClick={() => setMoreOpen(false)}
                  aria-label="Close more pages menu"
                  className="w-9 h-9 rounded-full border border-[var(--border-aubergine)] flex items-center justify-center text-aubergine"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {MORE_TABS.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMoreOpen(false)}
                      className={`flex items-center gap-3 min-h-[46px] px-4 rounded-2xl text-sm font-medium transition-colors ${
                        active
                          ? 'bg-orchid text-white'
                          : 'text-aubergine hover:bg-orchid-blush/50'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav
        aria-label="Mobile navigation bar"
        className="fixed bottom-3 inset-x-0 z-50 lg:hidden flex justify-center px-2 pointer-events-none no-print"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="pointer-events-auto glass-panel rounded-full px-1.5 py-1.5 flex items-center gap-0.5 shadow-xl max-w-[96vw]">
          {PRIMARY_TABS.map((tab) => {
            const Icon = tab.icon;
            const active =
              tab.to === '/'
                ? pathname === '/'
                : pathname === tab.to || pathname.startsWith(`${tab.to}/`);

            return (
              <Link
                key={tab.to}
                to={tab.to}
                className={`relative min-w-[52px] min-h-[44px] px-2.5 rounded-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
                  active ? 'text-white' : 'text-aubergine-muted hover:text-aubergine'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-orchid -z-10"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" aria-hidden="true" />
                <span className="relative z-10">{tab.label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen((v) => !v)}
            aria-expanded={moreOpen}
            aria-label="More pages"
            className={`relative min-w-[52px] min-h-[44px] px-2.5 rounded-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
              isMoreRouteActive || moreOpen
                ? 'text-white'
                : 'text-aubergine-muted hover:text-aubergine'
            }`}
          >
            {(isMoreRouteActive || moreOpen) && (
              <motion.span
                layoutId="mobile-nav-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-orchid -z-10"
              />
            )}
            <MoreHorizontal className="w-4 h-4 relative z-10" aria-hidden="true" />
            <span className="relative z-10">More</span>
          </button>
        </div>
      </nav>
    </>
  );
}

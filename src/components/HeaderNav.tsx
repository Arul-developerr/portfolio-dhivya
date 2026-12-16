import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Moon, Sun } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ThemeMode } from '../hooks/useTheme';
import { MagneticButton } from './MagneticButton';

interface HeaderNavProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const DESKTOP_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/experience', label: 'Experience' },
  { to: '/showcase', label: 'Showcase' },
  { to: '/journey', label: 'Journey' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/contact', label: 'Contact' },
];

export function HeaderNav({ theme, onToggleTheme }: HeaderNavProps) {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const { pathname } = useLocation();

  useEffect(() => {
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 140 && y > lastY.current + 8) {
        setHidden(true);
      } else if (y < lastY.current - 6 || y <= 80) {
        setHidden(false);
      }
      lastY.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-transform duration-300 ease-out no-print ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3">
        <div className="glass-panel rounded-full px-3 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2">
          {/* Logo */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 min-h-[44px] pr-1 rounded-full group shrink-0"
            aria-label={`${PORTFOLIO_DATA.owner.name} — Home`}
          >
            <span className="w-9 h-9 rounded-full bg-aubergine text-canvas flex items-center justify-center font-serif font-bold text-base border border-gold/60 transition-transform duration-200 group-hover:scale-105">
              {PORTFOLIO_DATA.owner.monogram}
            </span>
            <span className="font-serif text-lg sm:text-xl font-semibold text-aubergine tracking-tight">
              {PORTFOLIO_DATA.owner.firstName}
            </span>
          </Link>

          {/* Desktop Navigation with Sliding Active Pill */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5">
            {DESKTOP_LINKS.map((item) => {
              const active =
                item.to === '/'
                  ? pathname === '/'
                  : pathname === item.to || pathname.startsWith(`${item.to}/`);

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`relative px-2.5 xl:px-3 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${
                    active ? 'text-white' : 'text-aubergine-muted hover:text-aubergine'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="desktop-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-orchid shadow-sm -z-10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'light'
                  ? 'Switch to midnight plum dark mode'
                  : 'Switch to warm ivory light mode'
              }
              className="min-w-[42px] min-h-[42px] inline-flex items-center justify-center rounded-full border border-[var(--border-hairline)] bg-elevated/85 text-aubergine hover:border-orchid transition-colors"
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Sun className="w-4 h-4 text-gold" aria-hidden="true" />
              )}
            </button>

            <MagneticButton className="inline-flex">
              <Link
                to="/resume"
                className={`inline-flex items-center gap-1.5 min-h-[42px] px-3.5 sm:px-4 rounded-full text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap ${
                  pathname === '/resume'
                    ? 'bg-orchid text-white border-orchid'
                    : 'bg-aubergine text-canvas border-gold/50 hover:bg-orchid hover:border-orchid hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Résumé</span>
              </Link>
            </MagneticButton>
          </div>
        </div>
      </div>
    </header>
  );
}

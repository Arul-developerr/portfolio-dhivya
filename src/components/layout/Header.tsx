import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FileText, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { MonogramMark } from '../brand/MonogramMark';
import { MobileNav } from './MobileNav';
import { PROFILE } from '../../data/profile';

export const PRIMARY_NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
  { label: 'Showcase', to: '/showcase' },
  { label: 'Journey', to: '/journey' },
  { label: 'Achievements', to: '/achievements' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-accent-primary focus:text-white focus:font-semibold"
      >
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-bg-main/90 backdrop-blur-md border-line-light'
            : 'bg-bg-main/75 backdrop-blur-sm border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Brand lockup */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 min-h-[44px] pr-1 sm:pr-2 rounded-xl group shrink-0"
            aria-label={`${PROFILE.fullName} — Home`}
          >
            <MonogramMark
              size={36}
              variant="dark"
              className="transition-transform duration-200 group-hover:scale-[1.04]"
            />
            <div className="hidden min-[380px]:flex flex-col leading-none">
              <span className="font-display font-bold text-sm sm:text-base text-ink-main tracking-tight">
                {PROFILE.firstName}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary hidden sm:inline mt-0.5">
                Backend Dev
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isProjectNested =
                item.to === '/projects' && pathname.startsWith('/projects/');
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => {
                    const active = isActive || isProjectNested;
                    return `relative px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap ${
                      active
                        ? 'text-accent-primary'
                        : 'text-ink-secondary hover:text-ink-main'
                    }`;
                  }}
                >
                  {({ isActive }) => {
                    const active = isActive || isProjectNested;
                    return (
                      <>
                        <span>{item.label}</span>
                        {active && (
                          <motion.span
                            layoutId="nav-active-underline"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-accent-primary"
                          />
                        )}
                      </>
                    );
                  }}
                </NavLink>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/resume"
              className={`inline-flex items-center gap-2 min-h-[42px] px-4 rounded-full text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap ${
                pathname === '/resume'
                  ? 'bg-bg-dark text-ink-light'
                  : 'bg-accent-primary text-white hover:bg-accent-hover shadow-[0_6px_18px_-6px_rgba(53,72,244,0.45)]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Résumé</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border border-line-light bg-surface-white text-ink-main hover:border-accent-primary transition-colors duration-150"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

import { lazy, ReactNode, Suspense, useEffect, useRef } from 'react';
import {
  BrowserRouter,
  HashRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useDeviceCapabilities } from './hooks/useDeviceCapabilities';
import { useTheme } from './hooks/useTheme';
import { IntroPreloader } from './components/IntroPreloader';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { HeaderNav } from './components/HeaderNav';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

// Code-split every route cleanly via React.lazy
const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage })),
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })),
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage })),
);
const SkillsPage = lazy(() =>
  import('./pages/SkillsPage').then((m) => ({ default: m.SkillsPage })),
);
const ExperiencePage = lazy(() =>
  import('./pages/ExperiencePage').then((m) => ({ default: m.ExperiencePage })),
);
const ShowcasePage = lazy(() =>
  import('./pages/ShowcasePage').then((m) => ({ default: m.ShowcasePage })),
);
const JourneyPage = lazy(() =>
  import('./pages/JourneyPage').then((m) => ({ default: m.JourneyPage })),
);
const AchievementsPage = lazy(() =>
  import('./pages/AchievementsPage').then((m) => ({ default: m.AchievementsPage })),
);
const ResumePage = lazy(() =>
  import('./pages/ResumePage').then((m) => ({ default: m.ResumePage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

function RouteLoadingFallback() {
  return (
    <div
      className="min-h-[70vh] flex items-center justify-center text-aubergine-muted"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
        <span className="w-2.5 h-2.5 rounded-full bg-orchid animate-pulse" aria-hidden="true" />
        <span>Loading view...</span>
      </div>
    </div>
  );
}

function AppShell() {
  const { theme, toggleTheme } = useTheme();
  const { prefersReducedMotion, isLowEnd } = useDeviceCapabilities();
  const { pathname } = useLocation();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const lenis = new Lenis({
      duration: isLowEnd ? 0.85 : 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    let raf = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isLowEnd, prefersReducedMotion]);

  // Reset scroll to top cleanly on every route navigation
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    ScrollTrigger.refresh();
  }, [pathname]);

  const scrollToTop = () => {
    if (lenisRef.current && !prefersReducedMotion) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative text-aubergine">
      <IntroPreloader />
      <AmbientBackdrop />
      <CustomCursor />
      <ScrollProgressBar />

      <HeaderNav theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content" className="flex-1">
        <LayoutGroup>
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  initial={{ scaleX: 1, opacity: 0.32 }}
                  animate={{ scaleX: 0, opacity: 0 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'right center' }}
                  className="pointer-events-none fixed inset-x-0 top-0 h-1 z-[60] bg-gradient-to-r from-orchid via-lavender to-peach"
                />
              )}
              <Suspense fallback={<RouteLoadingFallback />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                  <Route path="/skills" element={<SkillsPage />} />
                  <Route path="/experience" element={<ExperiencePage />} />
                  <Route path="/showcase" element={<ShowcasePage />} />
                  <Route path="/journey" element={<JourneyPage />} />
                  <Route path="/achievements" element={<AchievementsPage />} />
                  <Route path="/resume" element={<ResumePage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </LayoutGroup>
      </main>

      <Footer onBackToTop={scrollToTop} />
      <MobileBottomNav />
    </div>
  );
}

/**
 * Automatically selects HashRouter when running inside Capacitor / file://
 * and BrowserRouter for standard web deployments.
 */
function PlatformRouter({ children }: { children: ReactNode }) {
  const isCapacitorOrFile =
    typeof window !== 'undefined' &&
    (window.location.protocol === 'file:' ||
      window.location.protocol === 'capacitor:' ||
      Boolean((window as Window & { Capacitor?: unknown }).Capacitor));

  if (isCapacitorOrFile) {
    return <HashRouter>{children}</HashRouter>;
  }
  return <BrowserRouter>{children}</BrowserRouter>;
}

export function App() {
  return (
    <PlatformRouter>
      <AppShell />
    </PlatformRouter>
  );
}

export default App;

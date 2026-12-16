import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { useInViewport } from '../hooks/useInViewport';
import { MagneticButton } from './MagneticButton';

interface FooterProps {
  onBackToTop: () => void;
}

const MARQUEE_ITEMS = [
  'Ideas into working systems',
  'Java & SQL',
  'REST APIs',
  'Database Management',
  'MongoDB',
  'React & Next.js',
  'AI Applications',
  '200 LeetCode Solved',
  '8.76 CGPA',
];

export function Footer({ onBackToTop }: FooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const inView = useInViewport(footerRef, '80px');
  const { prefersReducedMotion, isLowEnd } = useDeviceCapabilities();

  const pauseMarquee = !inView || prefersReducedMotion || isLowEnd;

  return (
    <footer
      ref={footerRef}
      className={`border-t border-[var(--border-hairline)] bg-elevated/60 pt-10 pb-24 lg:pb-12 overflow-hidden no-print ${
        pauseMarquee ? 'marquee-paused' : ''
      }`}
    >
      <div className="border-y border-[var(--border-hairline)] py-4 mb-10 overflow-hidden">
        <div className="marquee-track flex items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 font-serif text-2xl sm:text-3xl text-aubergine"
            >
              <span>{item}</span>
              <span className="text-gold text-base" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-2.5">
          <p className="font-script text-5xl sm:text-6xl text-orchid leading-none">
            {PORTFOLIO_DATA.owner.firstName}
          </p>
          <p className="font-serif text-xl sm:text-2xl font-semibold text-aubergine">
            {PORTFOLIO_DATA.owner.name} · {PORTFOLIO_DATA.owner.role}
          </p>
          <p className="text-xs font-mono text-aubergine-muted">
            {PORTFOLIO_DATA.owner.location} · © {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/projects"
            className="inline-flex items-center min-h-[44px] px-4 rounded-full glass-panel text-xs sm:text-sm font-medium text-aubergine hover:border-orchid transition-colors"
          >
            All Projects
          </Link>
          <Link
            to="/resume"
            className="inline-flex items-center min-h-[44px] px-4 rounded-full glass-panel text-xs sm:text-sm font-medium text-aubergine hover:border-orchid transition-colors"
          >
            View Résumé
          </Link>
          <MagneticButton
            onClick={onBackToTop}
            ariaLabel="Back to top"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-aubergine text-canvas text-xs sm:text-sm font-medium border border-gold/50 hover:bg-orchid hover:border-orchid hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}

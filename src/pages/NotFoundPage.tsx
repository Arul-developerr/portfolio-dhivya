import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Briefcase } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { usePageSeo } from '../hooks/usePageSeo';

export function NotFoundPage() {
  usePageSeo({
    title: `404 Not Found — ${PORTFOLIO_DATA.owner.name}`,
    description: 'The requested portfolio page could not be found.',
  });

  const { prefersReducedMotion } = useDeviceCapabilities();

  return (
    <section className="pt-28 pb-24 px-4">
      <div className="max-w-xl mx-auto rounded-[2rem] glass-panel p-8 sm:p-12 text-center space-y-6">
        {/* Cute Animated Blooming Flower / Orbital 404 Mark */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-24 h-24 mx-auto"
          aria-hidden="true"
        >
          <svg viewBox="0 0 96 96" fill="none" className="w-full h-full">
            <circle cx="48" cy="48" r="40" stroke="#D4A95A" strokeDasharray="5 5" strokeOpacity="0.6" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx="48"
                cy="30"
                rx="7"
                ry="14"
                fill="#C2417F"
                fillOpacity="0.2"
                stroke="#C2417F"
                strokeWidth="1.2"
                transform={`rotate(${deg} 48 48)`}
              />
            ))}
            <circle cx="48" cy="48" r="10" fill="#B8A1E8" />
            <circle cx="48" cy="48" r="4" fill="#FFF8F3" />
          </svg>
        </motion.div>

        <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-ink">
          404 · Page drifted away
        </p>

        <h1 className="font-serif text-5xl sm:text-6xl font-semibold text-aubergine">
          Lost in{' '}
          <em className="italic font-normal brand-gradient-text">orbit</em>
        </h1>

        <p className="text-sm sm:text-base text-aubergine-muted leading-relaxed">
          That route doesn’t exist in {PORTFOLIO_DATA.owner.firstName}’s portfolio. Let’s bring you right back to familiar territory.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-orchid text-white text-sm font-medium hover:bg-orchid-hover transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full glass-panel text-sm font-medium text-aubergine hover:border-orchid transition-colors"
          >
            <Briefcase className="w-4 h-4 text-orchid" aria-hidden="true" />
            <span>Explore Projects</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

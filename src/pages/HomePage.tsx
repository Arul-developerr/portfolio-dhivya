import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Award, Compass, FileText, Layers, MapPin, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { PROJECTS } from '../data/projects';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { useInViewport } from '../hooks/useInViewport';
import { usePageSeo } from '../hooks/usePageSeo';
import { MagneticButton } from '../components/MagneticButton';
import { StaticCrystalFallback } from '../components/StaticCrystalFallback';
import { ProjectCard } from '../components/ProjectCard';

const HeroCrystal3D = lazy(() =>
  import('../components/HeroCrystal3D').then((m) => ({ default: m.HeroCrystal3D })),
);

export function HomePage() {
  usePageSeo({
    title: `${PORTFOLIO_DATA.owner.name} — ${PORTFOLIO_DATA.owner.role}`,
    description: PORTFOLIO_DATA.owner.heroDescription,
  });

  const { enable3D, prefersReducedMotion } = useDeviceCapabilities();
  const heroRef = useRef<HTMLElement | null>(null);
  const inView = useInViewport(heroRef);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || !inView) return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PORTFOLIO_DATA.owner.rotatingRoles.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [inView, prefersReducedMotion]);

  const firstChars = PORTFOLIO_DATA.owner.firstName.split('');
  const lastChars = PORTFOLIO_DATA.owner.lastName.split('');
  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <div>
      {/* HERO SECTION */}
      <section
        ref={heroRef}
        className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono uppercase tracking-[0.16em] text-aubergine-muted">
                <span className="inline-flex items-center gap-1.5 text-orchid font-medium">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{PORTFOLIO_DATA.owner.location}</span>
                </span>
                <span className="hidden sm:inline text-gold" aria-hidden="true">
                  ✦
                </span>
                <span>B.Tech IT · Class of 2028</span>
              </div>

              <h1 className="font-serif font-semibold tracking-[-0.025em] leading-[0.96] text-aubergine text-[clamp(2.25rem,5.4vw+0.6rem,5.5rem)] break-words">
                <span className="block" aria-label={PORTFOLIO_DATA.owner.name}>
                  {firstChars.map((ch, i) => (
                    <motion.span
                      key={`f-${i}`}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: prefersReducedMotion ? 0 : i * 0.016,
                        duration: 0.44,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="inline-block"
                    >
                      {ch}
                    </motion.span>
                  ))}
                </span>
                <span className="block text-orchid">
                  {lastChars.map((ch, i) => (
                    <motion.span
                      key={`l-${i}`}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: prefersReducedMotion ? 0 : 0.24 + i * 0.02,
                        duration: 0.44,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="inline-block"
                    >
                      {ch}
                    </motion.span>
                  ))}
                </span>
              </h1>

              <div className="h-8 flex items-center gap-2.5 overflow-hidden">
                <span className="w-2 h-2 rounded-full bg-gold shrink-0" aria-hidden="true" />
                <div className="relative flex-1 h-7">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={roleIndex}
                      initial={prefersReducedMotion ? false : { y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { y: -12, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="font-mono text-xs sm:text-sm uppercase tracking-[0.16em] text-aubergine font-medium"
                    >
                      {PORTFOLIO_DATA.owner.rotatingRoles[roleIndex]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>

              <p className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-aubergine">
                {PORTFOLIO_DATA.owner.taglineBeforeItalic}{' '}
                <em className="italic font-medium brand-gradient-text">
                  {PORTFOLIO_DATA.owner.taglineItalic}
                </em>{' '}
                {PORTFOLIO_DATA.owner.taglineAfterItalic}
                <span className="text-gold-ink">.</span>
              </p>

              <p className="text-base sm:text-lg text-aubergine-muted max-w-[54ch] leading-relaxed">
                {PORTFOLIO_DATA.owner.heroDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <MagneticButton className="inline-flex">
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2.5 min-h-[48px] px-7 rounded-full bg-orchid text-white text-sm font-medium shadow-[var(--shadow-glow)] hover:bg-orchid-hover transition-colors"
                  >
                    <span>Explore 10 Projects</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </MagneticButton>

                <MagneticButton className="inline-flex">
                  <Link
                    to="/resume"
                    className="inline-flex items-center gap-2.5 min-h-[48px] px-7 rounded-full glass-panel text-aubergine text-sm font-medium hover:border-orchid transition-colors"
                  >
                    <FileText className="w-4 h-4 text-orchid" aria-hidden="true" />
                    <span>View Résumé</span>
                  </Link>
                </MagneticButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-[2.25rem] glass-panel p-4 sm:p-6 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-orchid-blush via-transparent to-lavender-mist pointer-events-none"
                />
                <div className="relative z-10">
                  {enable3D ? (
                    <Suspense fallback={<StaticCrystalFallback />}>
                      <HeroCrystal3D />
                    </Suspense>
                  ) : (
                    <StaticCrystalFallback />
                  )}
                </div>
                <div className="relative z-10 flex items-center justify-between pt-3 border-t border-[var(--border-hairline)] text-[11px] font-mono text-aubergine-muted">
                  <span>10 PROJECTS · 200 LEETCODE</span>
                  <span className="text-gold-ink font-medium">CGPA 8.76</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHORT INTRO & QUICK NAVIGATION STRIP */}
      <section className="py-14 sm:py-16 border-y border-[var(--border-hairline)] bg-elevated/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-ink font-medium">
              About Dhivyadharshini
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-aubergine">
              {PORTFOLIO_DATA.about.storyHeading}
            </h2>
            <p className="text-sm sm:text-base text-aubergine-muted leading-relaxed max-w-[62ch]">
              {PORTFOLIO_DATA.about.bio}
            </p>
            <div className="pt-1">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-orchid hover:text-orchid-hover transition-colors"
              >
                <span>Read full story &amp; background</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            {PORTFOLIO_DATA.achievements.metrics.map((m) => (
              <div key={m.id} className="rounded-2xl glass-panel p-4 space-y-1">
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-aubergine tabular-nums">
                  {m.decimals > 0 ? m.target.toFixed(m.decimals) : m.target}
                </p>
                <p className="text-xs font-medium text-orchid">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS TEASER */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-ink font-medium">
                Featured Highlights
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-aubergine">
                Selected{' '}
                <em className="italic font-normal brand-gradient-text">flagship</em>{' '}
                work
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full glass-panel text-sm font-medium text-aubergine hover:border-orchid transition-colors self-start sm:self-auto"
            >
              <span>View all 10 projects</span>
              <ArrowUpRight className="w-4 h-4 text-orchid" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project, idx) => (
              <ProjectCard key={project.slug} project={project} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* EXPLORE MORE ROOMS (CTAS TO ALL PAGES) */}
      <section className="py-14 sm:py-20 border-t border-[var(--border-hairline)] bg-elevated/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-ink font-medium">
              Explore Portfolio Pages
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-aubergine">
              Continue through every chapter
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                to: '/skills',
                title: 'Interactive Skills',
                desc: 'Physics bubble playground & categorized stack.',
                icon: Sparkles,
              },
              {
                to: '/showcase',
                title: '3D Project Deck',
                desc: 'Swipeable coverflow exhibition of all 10 projects.',
                icon: Layers,
              },
              {
                to: '/journey',
                title: '8-Chapter Dial',
                desc: 'Rotating chronological learning journey.',
                icon: Compass,
              },
              {
                to: '/achievements',
                title: 'Achievements',
                desc: 'CGPA, 200 LeetCode & 4 certificate providers.',
                icon: Award,
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="group shine-sweep rounded-3xl glass-panel p-6 flex flex-col justify-between gap-4 hover:border-orchid transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="w-5 h-5 text-orchid" aria-hidden="true" />
                    <ArrowUpRight
                      className="w-4 h-4 text-aubergine-muted group-hover:text-orchid transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-aubergine group-hover:text-orchid transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-aubergine-muted mt-1">
                      {card.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

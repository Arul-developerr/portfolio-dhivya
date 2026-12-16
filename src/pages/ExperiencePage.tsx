import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { usePageSeo } from '../hooks/usePageSeo';
import { PageHeaderBanner } from '../components/PageHeaderBanner';

gsap.registerPlugin(ScrollTrigger);

export function ExperiencePage() {
  usePageSeo({
    title: `Experience & Education — ${PORTFOLIO_DATA.owner.name}`,
    description:
      'Project experience across JanaSeva 360, FakeGuard AI, and Smart Flood Risk Watch alongside B.Tech Information Technology at Excel Engineering College.',
  });

  const { prefersReducedMotion, isLowEnd } = useDeviceCapabilities();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<SVGLineElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || isLowEnd) return;
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { strokeDashoffset: 1000 },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top 72%',
              end: 'bottom 80%',
              scrub: 0.6,
            },
          },
        );
      }

      const cards = container.querySelectorAll<HTMLElement>('[data-exp-card]');
      cards.forEach((card, idx) => {
        gsap.from(card, {
          x: idx % 2 === 0 ? -24 : 24,
          opacity: 0.15,
          duration: 0.5,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 94%',
            once: true,
          },
        });
      });
    }, container);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [isLowEnd, prefersReducedMotion]);

  return (
    <div>
      <PageHeaderBanner
        kicker="Project Experience & Education"
        titleBefore="Building foundations"
        titleItalic="step by step"
        subtitle="Academic rigor in Information Technology paired with hands-on software engineering across AI and public safety projects."
        rightSlot={
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-full glass-panel text-sm font-medium text-aubergine hover:border-orchid transition-colors"
          >
            <span>Browse All 10 Projects</span>
            <ArrowUpRight className="w-4 h-4 text-orchid" aria-hidden="true" />
          </Link>
        }
      />

      <section className="py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={containerRef} className="relative">
            {/* Self-drawing SVG timeline spine */}
            <svg
              aria-hidden="true"
              className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 h-full w-4 overflow-visible pointer-events-none"
              preserveAspectRatio="none"
            >
              <line
                x1="8"
                y1="0"
                x2="8"
                y2="100%"
                stroke="var(--border-aubergine)"
                strokeWidth="1.5"
              />
              <line
                ref={lineRef}
                x1="8"
                y1="0"
                x2="8"
                y2="100%"
                stroke="var(--accent-primary)"
                strokeWidth="2"
                strokeDasharray="1000"
                strokeDashoffset={prefersReducedMotion || isLowEnd ? 0 : 1000}
              />
            </svg>

            <div className="space-y-8 md:space-y-12">
              {PORTFOLIO_DATA.timeline.map((item, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <div
                    key={item.id}
                    className={`relative flex flex-col md:flex-row items-stretch ${
                      isLeft ? 'md:justify-start' : 'md:justify-end'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="hidden md:flex absolute left-1/2 top-8 -translate-x-1/2 w-4 h-4 rounded-full bg-elevated border-2 border-orchid items-center justify-center shadow-[0_0_16px_rgba(194,65,127,0.5)] z-10"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                    </span>

                    <article
                      data-exp-card
                      className={`w-full md:w-[45%] rounded-3xl glass-panel p-6 sm:p-7 space-y-2.5 ${
                        isLeft ? 'md:mr-auto' : 'md:ml-auto'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-mono">
                        <span className="uppercase tracking-[0.14em] text-orchid font-medium">
                          {item.kicker}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full border border-[var(--border-hairline)] text-gold-ink">
                          {item.type === 'education' ? 'Education' : 'Project'}
                        </span>
                      </div>

                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-aubergine">
                        {item.title}
                      </h2>

                      <p className="text-sm text-aubergine-muted leading-relaxed">
                        {item.description}
                      </p>

                      <p className="font-mono text-[11px] text-gold-ink pt-1">
                        {item.meta}
                      </p>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

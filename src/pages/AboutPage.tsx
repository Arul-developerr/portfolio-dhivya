import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, GraduationCap, HeartHandshake, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { usePageSeo } from '../hooks/usePageSeo';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { MagneticButton } from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export function AboutPage() {
  usePageSeo({
    title: `About — ${PORTFOLIO_DATA.owner.name}`,
    description: `Story, academic background at ${PORTFOLIO_DATA.about.facts[1].value}, strengths, and verified facts about ${PORTFOLIO_DATA.owner.name}.`,
  });

  const { prefersReducedMotion, isLowEnd } = useDeviceCapabilities();
  const doorWrapRef = useRef<HTMLDivElement | null>(null);
  const leftLeafRef = useRef<HTMLDivElement | null>(null);
  const rightLeafRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion || isLowEnd) return;
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    const wrap = doorWrapRef.current;
    if (!wrap) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: 'top 12%',
          end: '+=110%',
          pin: true,
          scrub: 0.7,
        },
      });
      if (sealRef.current && leftLeafRef.current && rightLeafRef.current) {
        tl.to(sealRef.current, { opacity: 0, scale: 1.14, duration: 0.3 }, 0)
          .to(leftLeafRef.current, { xPercent: -102, duration: 0.65, ease: 'power2.inOut' }, 0.08)
          .to(rightLeafRef.current, { xPercent: 102, duration: 0.65, ease: 'power2.inOut' }, 0.08);
      }
    }, wrap);

    return () => ctx.revert();
  }, [isLowEnd, prefersReducedMotion]);

  const showDoor = !prefersReducedMotion && !isLowEnd;

  return (
    <div>
      <PageHeaderBanner
        kicker="About & Why Me"
        titleBefore="Learning to build the"
        titleItalic="back end"
        titleAfter="of useful things"
        subtitle={PORTFOLIO_DATA.about.careerObjective}
        rightSlot={
          <MagneticButton className="inline-flex">
            <Link
              to="/resume"
              className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-orchid text-white text-sm font-medium shadow-[var(--shadow-glow)] hover:bg-orchid-hover transition-colors"
            >
              <span>View Résumé</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </MagneticButton>
        }
      />

      {/* Signature Scroll-Door Story Section */}
      <section
        ref={doorWrapRef}
        className="relative min-h-[78vh] flex items-center py-14 sm:py-20 overflow-hidden border-b border-[var(--border-hairline)] bg-elevated/45"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Morphing Blob Portrait Frame */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div
                className="relative w-64 h-80 sm:w-80 sm:h-96 glass-panel p-6 flex items-center justify-center overflow-hidden"
                style={{ borderRadius: '44% 56% 52% 48% / 38% 42% 58% 62%' }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-orchid-blush via-lavender-mist to-peach-mist"
                />
                {PORTFOLIO_DATA.owner.portraitUrl ? (
                  <img
                    src={PORTFOLIO_DATA.owner.portraitUrl}
                    alt={PORTFOLIO_DATA.owner.name}
                    width={320}
                    height={384}
                    loading="lazy"
                    className="relative z-10 w-full h-full object-cover rounded-[inherit]"
                  />
                ) : (
                  <div className="relative z-10 text-center space-y-2.5">
                    <span className="block font-serif italic text-7xl text-aubergine">
                      {PORTFOLIO_DATA.owner.monogram}
                    </span>
                    <span className="block font-script text-3xl text-orchid">
                      {PORTFOLIO_DATA.owner.firstName}
                    </span>
                    <span className="inline-block font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-1 rounded-full border border-[var(--border-hairline)] bg-canvas/75 text-aubergine-muted">
                      [Portrait placeholder]
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Bio & Verified Facts */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-aubergine">
                {PORTFOLIO_DATA.about.storyHeading}
              </h2>
              <p className="text-base sm:text-lg text-aubergine-muted leading-relaxed">
                {PORTFOLIO_DATA.about.bio}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 border-t border-[var(--border-hairline)]">
                {PORTFOLIO_DATA.about.facts.map((fact) => (
                  <div key={fact.label} className="rounded-2xl glass-panel p-4 space-y-1">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold-ink">
                      {fact.label}
                    </dt>
                    <dd className="font-serif text-xl font-semibold text-aubergine">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Desktop Curtain Doors */}
        {showDoor && (
          <div className="hidden lg:block absolute inset-0 z-20 pointer-events-none" aria-hidden="true">
            <div
              ref={leftLeafRef}
              className="absolute inset-y-0 left-0 w-1/2 border-r border-gold/45"
              style={{
                background: 'linear-gradient(135deg, var(--bg-mesh-peach) 0%, var(--bg-canvas) 100%)',
              }}
            />
            <div
              ref={rightLeafRef}
              className="absolute inset-y-0 right-0 w-1/2 border-l border-gold/45"
              style={{
                background: 'linear-gradient(225deg, var(--bg-mesh-lavender) 0%, var(--bg-canvas) 100%)',
              }}
            />
            <div ref={sealRef} className="absolute inset-0 flex items-center justify-center px-6">
              <div className="glass-panel rounded-t-full rounded-b-3xl px-10 py-14 text-center max-w-sm border border-gold/60">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-ink mb-2">
                  About Story
                </p>
                <p className="font-serif text-4xl font-semibold text-aubergine leading-tight">
                  Ideas into <em className="italic text-orchid font-normal">working</em> systems
                </p>
                <p className="font-script text-2xl text-orchid mt-3">
                  {PORTFOLIO_DATA.about.doorPrompt}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Core Strengths */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-ink font-medium">
              Strengths &amp; Mindset
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-aubergine">
              Grounded in{' '}
              <em className="italic font-normal brand-gradient-text">reliability</em>{' '}
              and curiosity
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PORTFOLIO_DATA.about.strengths.map((s, idx) => {
              const Icon = idx === 0 ? Sparkles : idx === 1 ? GraduationCap : HeartHandshake;
              return (
                <article key={s.title} className="rounded-3xl glass-panel p-7 space-y-3">
                  <Icon className="w-6 h-6 text-orchid" aria-hidden="true" />
                  <h3 className="font-serif text-2xl font-semibold text-aubergine">
                    {s.title}
                  </h3>
                  <p className="text-sm text-aubergine-muted leading-relaxed">{s.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

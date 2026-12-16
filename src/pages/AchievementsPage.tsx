import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, CheckCircle2, ImageIcon, X } from 'lucide-react';
import { CertificateItem, PORTFOLIO_DATA } from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { usePageSeo } from '../hooks/usePageSeo';
import { PageHeaderBanner } from '../components/PageHeaderBanner';

gsap.registerPlugin(ScrollTrigger);

export function AchievementsPage() {
  usePageSeo({
    title: `Achievements — ${PORTFOLIO_DATA.owner.name}`,
    description:
      'Academic CGPA (8.76), 200 LeetCode problems solved, 10 built projects, and certifications across NPTEL, Oracle, IBM, and HackerRank.',
  });

  const { prefersReducedMotion } = useDeviceCapabilities();
  const metricsRef = useRef<HTMLDivElement | null>(null);
  const [counts, setCounts] = useState<number[]>(() =>
    PORTFOLIO_DATA.achievements.metrics.map((m) => (prefersReducedMotion ? m.target : 0)),
  );
  const [lightboxCert, setLightboxCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCounts(PORTFOLIO_DATA.achievements.metrics.map((m) => m.target));
      return;
    }

    const el = metricsRef.current;
    if (!el) return;

    const state = PORTFOLIO_DATA.achievements.metrics.map((m) => ({
      val: 0,
      target: m.target,
    }));

    const ctx = gsap.context(() => {
      gsap.to(state, {
        val: (i: number) => state[i].target,
        duration: 1.2,
        ease: 'power2.out',
        onUpdate: () => setCounts(state.map((s) => s.val)),
      });
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!lightboxCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxCert]);

  return (
    <div>
      <PageHeaderBanner
        kicker="Numbers & Credentials"
        titleBefore="Verified milestones &"
        titleItalic="certifications"
        subtitle="Academic performance, problem-solving consistency, built software projects, and four recognized online learning providers."
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Animated Counters + Shine Sweep Badge Cards */}
          <div ref={metricsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PORTFOLIO_DATA.achievements.metrics.map((metric, idx) => {
              const raw = counts[idx] ?? metric.target;
              const formatted =
                metric.decimals > 0 ? raw.toFixed(metric.decimals) : Math.round(raw).toString();
              return (
                <div
                  key={metric.id}
                  className="shine-sweep rounded-3xl glass-panel p-6 sm:p-7 space-y-2"
                >
                  <p className="font-serif text-5xl sm:text-6xl font-semibold text-aubergine tabular-nums">
                    {formatted}
                  </p>
                  <p className="font-medium text-base text-orchid">{metric.label}</p>
                  <p className="text-xs text-aubergine-muted leading-relaxed">{metric.detail}</p>
                </div>
              );
            })}
          </div>

          {/* Certificate Gallery */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif text-3xl font-semibold text-aubergine">
                Certification Gallery
              </h2>
              <span className="font-mono text-xs text-aubergine-muted">
                Click any card to open lightbox
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PORTFOLIO_DATA.achievements.certificates.map((cert, idx) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setLightboxCert(cert)}
                  className="shine-sweep group text-left rounded-3xl glass-panel p-6 flex flex-col justify-between gap-5 min-h-[175px] hover:border-orchid transition-colors"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-mono text-xs text-gold-ink">
                      0{idx + 1} · Verified
                    </span>
                    <Award
                      className="w-5 h-5 text-orchid transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-aubergine group-hover:text-orchid transition-colors">
                      {cert.provider}
                    </h3>
                    <p className="font-mono text-xs text-aubergine-muted mt-1">
                      {cert.credentialType}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxCert(null);
            }}
            className="fixed inset-0 z-[130] bg-aubergine/60 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="w-full max-w-lg rounded-3xl bg-elevated text-aubergine border border-[var(--border-hairline)] shadow-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-orchid">
                    {lightboxCert.credentialType}
                  </p>
                  <h3
                    id="cert-lightbox-title"
                    className="font-serif text-3xl font-semibold text-aubergine mt-1"
                  >
                    {lightboxCert.provider}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxCert(null)}
                  aria-label="Close certificate lightbox"
                  className="min-w-[44px] min-h-[44px] rounded-full border border-[var(--border-aubergine)] flex items-center justify-center text-aubergine hover:bg-orchid-blush"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {lightboxCert.imageUrl ? (
                <img
                  src={lightboxCert.imageUrl}
                  alt={`${lightboxCert.provider} certificate`}
                  width={600}
                  height={400}
                  loading="lazy"
                  className="w-full rounded-2xl border border-[var(--border-hairline)] object-contain max-h-72"
                />
              ) : (
                <div className="rounded-2xl border border-dashed border-[var(--border-hairline)] bg-canvas/70 p-8 text-center space-y-2">
                  <ImageIcon className="w-8 h-8 text-gold-ink mx-auto opacity-80" aria-hidden="true" />
                  <p className="text-sm font-medium text-aubergine">
                    Certificate Preview Placeholder
                  </p>
                  <p className="text-xs font-mono text-aubergine-muted">
                    Add imageUrl in portfolioData.ts to display the certificate scan.
                  </p>
                </div>
              )}

              <div className="flex items-start gap-2.5 text-sm text-aubergine-muted">
                <CheckCircle2 className="w-4 h-4 text-orchid shrink-0 mt-0.5" aria-hidden="true" />
                <p>{lightboxCert.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

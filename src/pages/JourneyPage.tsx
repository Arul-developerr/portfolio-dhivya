import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { usePageSeo } from '../hooks/usePageSeo';
import { PageHeaderBanner } from '../components/PageHeaderBanner';

export function JourneyPage() {
  usePageSeo({
    title: `Learning Journey — ${PORTFOLIO_DATA.owner.name}`,
    description:
      'Eight-chapter rotating dial timeline covering undergraduate studies, Java & SQL foundations, 200 LeetCode problems, certifications, and 10 built projects.',
  });

  const { prefersReducedMotion } = useDeviceCapabilities();
  const [activeIndex, setActiveIndex] = useState(0);
  const dialRef = useRef<HTMLDivElement | null>(null);
  const chapterRefs = useRef<Array<HTMLLIElement | null>>([]);
  const draggingDial = useRef(false);

  const chapters = PORTFOLIO_DATA.journey;
  const total = chapters.length;
  const activeChapter = chapters[activeIndex];
  const angleDeg = ((activeIndex + 1) / total) * 360;

  useEffect(() => {
    const onScroll = () => {
      const triggerY = window.innerHeight * 0.45;
      let idx = 0;
      chapterRefs.current.forEach((el, i) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) idx = i;
      });
      setActiveIndex(idx);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const updateFromPointer = (clientX: number, clientY: number) => {
    if (!dialRef.current) return;
    const rect = dialRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let deg = (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI + 90;
    if (deg < 0) deg += 360;
    const nextIdx = Math.min(total - 1, Math.max(0, Math.floor((deg / 360) * total)));
    setActiveIndex(nextIdx);
  };

  return (
    <div>
      <PageHeaderBanner
        kicker="Eight Chapters · Rotating Dial Timeline"
        titleBefore="Year by"
        titleItalic="year"
        titleAfter="progression"
        subtitle="Drag the circular dial or scroll through the eight verified chapters from starting B.Tech IT to preparing for backend engineering roles in 2028."
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Circular Dial */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-[2rem] glass-panel p-6 sm:p-8 space-y-6">
                <div
                  ref={dialRef}
                  role="slider"
                  tabIndex={0}
                  aria-label="Learning journey rotating chapter dial"
                  aria-valuemin={1}
                  aria-valuemax={total}
                  aria-valuenow={activeIndex + 1}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                      e.preventDefault();
                      setActiveIndex((i) => Math.min(total - 1, i + 1));
                    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                      e.preventDefault();
                      setActiveIndex((i) => Math.max(0, i - 1));
                    }
                  }}
                  onPointerDown={(e) => {
                    draggingDial.current = true;
                    e.currentTarget.setPointerCapture(e.pointerId);
                    updateFromPointer(e.clientX, e.clientY);
                  }}
                  onPointerMove={(e) => {
                    if (draggingDial.current) updateFromPointer(e.clientX, e.clientY);
                  }}
                  onPointerUp={() => {
                    draggingDial.current = false;
                  }}
                  onPointerCancel={() => {
                    draggingDial.current = false;
                  }}
                  className="relative w-56 h-56 sm:w-64 sm:h-64 mx-auto cursor-grab active:cursor-grabbing select-none touch-none"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-[var(--border-hairline)]"
                    style={{
                      background: `conic-gradient(var(--accent-primary) ${angleDeg}deg, rgba(212,169,90,0.16) 0deg)`,
                      WebkitMask:
                        'radial-gradient(farthest-side, transparent calc(100% - 10px), #000 0)',
                      mask: 'radial-gradient(farthest-side, transparent calc(100% - 10px), #000 0)',
                      transition: prefersReducedMotion
                        ? 'none'
                        : 'all 400ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 bottom-1/2 w-[2px] h-[88px] -ml-px bg-gold origin-bottom"
                    style={{
                      transform: `rotate(${angleDeg}deg)`,
                      transition: prefersReducedMotion
                        ? 'none'
                        : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <span className="block w-3 h-3 rounded-full bg-orchid -ml-[5px] -mt-1.5 shadow-md" />
                  </div>
                  <div className="absolute inset-7 rounded-full bg-canvas/90 border border-[var(--border-hairline)] flex flex-col items-center justify-center text-center p-4 pointer-events-none">
                    <span className="font-serif italic text-4xl sm:text-5xl text-orchid tabular-nums">
                      {activeChapter.chapter}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-aubergine-muted mt-1">
                      of 0{total} Chapters
                    </span>
                  </div>
                </div>

                <div className="min-h-[112px] text-center border-t border-[var(--border-hairline)] pt-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeChapter.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-1.5"
                    >
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-ink">
                        {activeChapter.label}
                      </p>
                      <h2 className="font-serif text-2xl font-semibold text-aubergine">
                        {activeChapter.title}
                      </h2>
                      <p className="text-sm text-aubergine-muted">{activeChapter.summary}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* 8 Chapters List */}
            <ol className="lg:col-span-7 space-y-5">
              {chapters.map((chapter, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <li
                    key={chapter.id}
                    ref={(el) => {
                      chapterRefs.current[idx] = el;
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`w-full text-left rounded-3xl glass-panel p-6 sm:p-7 transition-all duration-200 ${
                        isCurrent
                          ? 'border-orchid shadow-[var(--shadow-glow)]'
                          : 'opacity-85 hover:opacity-100 hover:border-orchid/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-xs uppercase tracking-[0.14em] text-orchid font-medium">
                          {chapter.label}
                        </span>
                        <span className="font-serif italic text-xl text-gold-ink">
                          {chapter.chapter}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-aubergine">
                        {chapter.title}
                      </h3>
                      <p className="text-sm text-aubergine-muted mt-1.5 leading-relaxed">
                        {chapter.summary}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {chapter.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="text-xs px-3 py-1 rounded-full bg-canvas/85 border border-[var(--border-aubergine)] text-aubergine"
                          >
                            {hl}
                          </li>
                        ))}
                      </ul>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}

import { lazy, Suspense, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { usePageSeo } from '../hooks/usePageSeo';
import { PageHeaderBanner } from '../components/PageHeaderBanner';

const ShowcaseBackdrop3D = lazy(() =>
  import('../components/ShowcaseBackdrop3D').then((m) => ({
    default: m.ShowcaseBackdrop3D,
  })),
);

export function ShowcasePage() {
  usePageSeo({
    title: `3D Showcase — ${PORTFOLIO_DATA.owner.name}`,
    description:
      'Swipeable 3D coverflow exhibition presenting all ten projects with touch, pointer drag, and keyboard controls.',
  });

  const { enable3D, prefersReducedMotion } = useDeviceCapabilities();
  const [activeIdx, setActiveIdx] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);

  const startX = useRef<number | null>(null);
  const movedRef = useRef(false);
  const total = PROJECTS.length;

  const go = (idx: number) => {
    setActiveIdx(Math.max(0, Math.min(total - 1, idx)));
    setDragOffset(0);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startX.current = e.clientX;
    movedRef.current = false;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    const delta = e.clientX - startX.current;
    if (!movedRef.current && Math.abs(delta) > 8) {
      movedRef.current = true;
      setDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (movedRef.current) setDragOffset(delta);
  };

  const onPointerEnd = () => {
    if (startX.current === null) return;
    startX.current = null;
    setDragging(false);
    if (Math.abs(dragOffset) > 60) {
      go(activeIdx - Math.sign(dragOffset));
    } else {
      setDragOffset(0);
    }
  };

  const activeProject = PROJECTS[activeIdx];

  return (
    <div>
      <PageHeaderBanner
        kicker="3D Coverflow Exhibition · 10 Projects"
        titleBefore="The"
        titleItalic="studio"
        titleAfter="showcase"
        subtitle="Swipe, drag, or use keyboard arrows to cycle through all ten project mockups and inspect any case study."
      />

      <section className="relative py-12 sm:py-16 overflow-hidden">
        {enable3D && (
          <Suspense fallback={null}>
            <ShowcaseBackdrop3D activeIndex={activeIdx} />
          </Suspense>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
          {/* 3D Coverflow Deck */}
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="3D swipeable project deck"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                go(activeIdx + 1);
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                go(activeIdx - 1);
              }
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
            className={`relative h-[390px] sm:h-[440px] w-full overflow-hidden select-none touch-pan-y focus:outline-none ${
              dragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            style={{ perspective: '1100px' }}
          >
            {PROJECTS.map((project, idx) => {
              const step = typeof window !== 'undefined' && window.innerWidth < 640 ? 270 : 350;
              const pos = activeIdx - dragOffset / step;
              const diff = idx - pos;
              const abs = Math.abs(diff);
              const clamped = Math.max(-1, Math.min(1, diff));
              const isCurrent = idx === activeIdx;

              return (
                <article
                  key={project.slug}
                  aria-hidden={abs > 2.2}
                  onClick={() => {
                    if (movedRef.current) {
                      movedRef.current = false;
                      return;
                    }
                    if (!isCurrent) go(idx);
                  }}
                  style={{
                    transform: `translate3d(calc(-50% + ${diff * step}px), 0, ${
                      -Math.min(abs, 2) * 80
                    }px) rotateY(${prefersReducedMotion ? 0 : -clamped * 30}deg) scale(${
                      1 - Math.min(abs, 2) * 0.14
                    })`,
                    opacity: abs > 2.2 ? 0 : 1 - Math.min(abs, 2) * 0.34,
                    zIndex: 40 - Math.round(abs * 10),
                    transition:
                      dragging || prefersReducedMotion
                        ? 'none'
                        : 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1), opacity 360ms ease',
                  }}
                  className={`absolute left-1/2 top-4 w-[min(78vw,340px)] sm:w-[430px] rounded-3xl glass-panel overflow-hidden ${
                    isCurrent
                      ? 'border-orchid shadow-[var(--shadow-glow)]'
                      : 'border-[var(--border-hairline)]'
                  }`}
                >
                  <div className="aspect-[16/10] bg-elevated overflow-hidden">
                    <img
                      src={project.thumbImage}
                      alt={`${project.title} showcase mockup`}
                      width={800}
                      height={500}
                      loading={abs <= 2 ? 'eager' : 'lazy'}
                      className="w-full h-full object-cover pointer-events-none"
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex items-end justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <p className="font-mono text-xs text-orchid">
                        {project.category} · {String(project.index).padStart(2, '0')}
                      </p>
                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-aubergine truncate">
                        {project.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-aubergine-muted line-clamp-1">
                        {project.description}
                      </p>
                    </div>
                    {isCurrent && (
                      <Link
                        to={`/projects/${project.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="shrink-0 inline-flex items-center gap-1 min-h-[40px] px-4 rounded-full bg-orchid text-white text-xs font-medium hover:bg-orchid-hover"
                      >
                        <span>Open</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => go(activeIdx - 1)}
                disabled={activeIdx === 0}
                aria-label="Previous project"
                className="min-w-[46px] min-h-[46px] rounded-full glass-panel flex items-center justify-center text-aubergine hover:border-orchid disabled:opacity-35"
              >
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <span aria-live="polite" className="font-mono text-base font-semibold tabular-nums px-2 text-aubergine">
                {String(activeIdx + 1).padStart(2, '0')} / {total}
              </span>
              <button
                type="button"
                onClick={() => go(activeIdx + 1)}
                disabled={activeIdx === total - 1}
                aria-label="Next project"
                className="min-w-[46px] min-h-[46px] rounded-full glass-panel flex items-center justify-center text-aubergine hover:border-orchid disabled:opacity-35"
              >
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <Link
              to={`/projects/${activeProject.slug}`}
              className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-aubergine text-canvas text-sm font-medium border border-gold/50 hover:bg-orchid hover:border-orchid hover:text-white transition-colors"
            >
              <span>Inspect {activeProject.title}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Direct 10-project Index Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
            {PROJECTS.map((proj, idx) => (
              <button
                key={proj.slug}
                type="button"
                onClick={() => go(idx)}
                className={`min-h-[44px] px-2.5 py-2 rounded-2xl border text-left transition-colors ${
                  idx === activeIdx
                    ? 'bg-orchid border-orchid text-white'
                    : 'glass-panel text-aubergine-muted hover:text-aubergine hover:border-orchid'
                }`}
              >
                <span className="block font-mono text-[10px] opacity-80">
                  {String(proj.index).padStart(2, '0')}
                </span>
                <span className="block text-xs font-medium truncate">{proj.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

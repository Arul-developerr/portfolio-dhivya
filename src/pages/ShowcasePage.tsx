import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { PROFILE } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ProjectCover } from '../components/projects/ProjectCover';

export function ShowcasePage() {
  useDocumentMeta({
    title: `Interactive Showcase — ${PROFILE.fullName}`,
    description:
      'Interactive ten-project exhibition gallery featuring smooth perspective transitions, keyboard controls, mouse drag, and mobile touch navigation.',
  });

  const [activeIdx, setActiveIdx] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const reducedMotion = usePrefersReducedMotion();
  const dragStartX = useRef<number | null>(null);
  const movedRef = useRef(false);
  const wheelLockRef = useRef(0);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);

  const total = PROJECTS.length;
  const activeProject = PROJECTS[activeIdx];

  const goTo = (index: number) => {
    const clamped = Math.max(0, Math.min(total - 1, index));
    setActiveIdx(clamped);
    setDragOffset(0);

    // Sync mobile horizontal scroll-snap track when triggered by buttons/index
    if (mobileTrackRef.current) {
      const card = mobileTrackRef.current.children[clamped] as HTMLElement | undefined;
      if (card) {
        card.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          inline: 'center',
          block: 'nearest',
        });
      }
    }
  };

  // Pointer drag handlers for desktop perspective stage
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    movedRef.current = false;
    setDragOffset(0);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    if (!movedRef.current && Math.abs(delta) > 8) {
      movedRef.current = true;
      setIsDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (movedRef.current) {
      setDragOffset(delta);
    }
  };

  const onPointerEnd = () => {
    if (dragStartX.current === null) return;
    dragStartX.current = null;
    setIsDragging(false);

    if (Math.abs(dragOffset) > 65) {
      goTo(activeIdx - Math.sign(dragOffset));
    } else {
      setDragOffset(0);
    }
  };

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    const now = Date.now();
    if (now > wheelLockRef.current && Math.abs(e.deltaX) > 16) {
      goTo(activeIdx + Math.sign(e.deltaX));
      wheelLockRef.current = now + 320;
    }
  };

  // Sync mobile scroll-snap position back to activeIdx
  useEffect(() => {
    const track = mobileTrackRef.current;
    if (!track) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const center = track.scrollLeft + track.clientWidth / 2;
        let closest = 0;
        let minDiff = Infinity;
        Array.from(track.children).forEach((child, idx) => {
          const el = child as HTMLElement;
          const elCenter = el.offsetLeft + el.offsetWidth / 2;
          const diff = Math.abs(elCenter - center);
          if (diff < minDiff) {
            minDiff = diff;
            closest = idx;
          }
        });
        setActiveIdx(closest);
      });
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="bg-bg-dark text-ink-light min-h-[calc(100vh-4rem)] flex flex-col justify-between pt-10 pb-24 sm:pt-14 sm:pb-24">
      {/* Header */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-secondary flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-coral" aria-hidden="true" />
              <span>Interactive Exhibition · 10 Projects</span>
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mt-2">
              Project{' '}
              <span className="font-editorial-italic font-normal text-accent-secondary">
                Showcase
              </span>
            </h1>
          </div>
          <p className="text-sm sm:text-base text-ink-mutedDark max-w-md">
            Drag, swipe, use arrow keys, or select any index below to inspect each project and open its technical case study.
          </p>
        </div>
      </div>

      {/* DESKTOP PERSPECTIVE EXHIBITION STAGE (md+) */}
      <div className="hidden md:block my-6">
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Project showcase deck"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              goTo(activeIdx + 1);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              goTo(activeIdx - 1);
            }
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onWheel={onWheel}
          className={`relative h-[400px] lg:h-[435px] w-full overflow-hidden select-none focus:outline-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{ perspective: '1200px', touchAction: 'pan-y' }}
        >
          {PROJECTS.map((project, idx) => {
            const stepPx = 390;
            const pos = activeIdx - dragOffset / stepPx;
            const diff = idx - pos;
            const absDiff = Math.abs(diff);
            const clamped = Math.max(-1, Math.min(1, diff));
            const isCurrent = idx === activeIdx;

            const translateX = diff * stepPx;
            const rotateY = reducedMotion ? 0 : -clamped * 28;
            const scale = 1 - Math.min(absDiff, 2) * 0.14;
            const opacity = absDiff > 2.2 ? 0 : 1 - Math.min(absDiff, 2) * 0.34;
            const zIndex = 40 - Math.round(absDiff * 10);

            return (
              <article
                key={project.slug}
                aria-hidden={absDiff > 2.2}
                style={{
                  transform: `translateX(calc(-50% + ${translateX}px)) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                  transition:
                    isDragging || reducedMotion
                      ? 'none'
                      : 'transform 0.42s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.36s ease',
                }}
                onClick={() => {
                  if (movedRef.current) {
                    movedRef.current = false;
                    return;
                  }
                  if (!isCurrent) goTo(idx);
                }}
                className={`absolute left-1/2 top-4 w-[460px] lg:w-[540px] rounded-3xl overflow-hidden border ${
                  isCurrent
                    ? 'border-accent-primary shadow-[0_24px_60px_-14px_rgba(53,72,244,0.45)]'
                    : 'border-line-dark shadow-xl'
                } bg-surface-dark`}
              >
                <ProjectCover
                  project={project}
                  compact
                  className="w-full h-[230px] lg:h-[260px]"
                />
                <div className="p-6 flex items-end justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2 font-mono text-xs text-accent-secondary">
                      <span>#{String(project.index).padStart(2, '0')}</span>
                      <span>·</span>
                      <span>{project.category}</span>
                    </div>
                    <h2 className="font-display text-2xl font-bold text-ink-light truncate">
                      {project.name}
                    </h2>
                    <p className="text-sm text-ink-mutedDark line-clamp-2">
                      {project.shortDescription}
                    </p>
                  </div>
                  {isCurrent && (
                    <Link
                      to={`/projects/${project.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="shrink-0 inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-accent-primary text-white text-xs font-semibold hover:bg-accent-hover transition-colors"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* MOBILE SWIPEABLE SCROLL-SNAP GALLERY (< md) */}
      <div className="md:hidden my-6">
        <div
          ref={mobileTrackRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 pb-4"
          style={{ scrollbarWidth: 'none' }}
          aria-label="Mobile project exhibition deck"
        >
          {PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="snap-center shrink-0 w-[86vw] max-w-[360px] rounded-3xl border border-line-dark bg-surface-dark overflow-hidden flex flex-col justify-between"
            >
              <ProjectCover project={project} compact className="w-full aspect-[16/10]" />
              <div className="p-5 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-xs text-accent-secondary">
                    <span>{project.category}</span>
                    <span>
                      {String(project.index).padStart(2, '0')} / {total}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-ink-light">
                    {project.name}
                  </h2>
                  <p className="text-sm text-ink-mutedDark leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>
                <Link
                  to={`/projects/${project.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] rounded-xl bg-accent-primary text-white text-sm font-semibold hover:bg-accent-hover"
                >
                  <span>Open Case Study</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Controls & Full Accessible Project Index */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 space-y-5 md:pr-20">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line-dark pt-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => goTo(activeIdx - 1)}
              disabled={activeIdx === 0}
              aria-label="Previous project"
              className="min-w-[46px] min-h-[46px] inline-flex items-center justify-center rounded-full border border-line-dark bg-surface-dark text-ink-light hover:border-accent-secondary disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <span
              aria-live="polite"
              className="font-mono text-lg sm:text-xl font-semibold tabular-nums min-w-[84px] text-center"
            >
              {String(activeIdx + 1).padStart(2, '0')} / {total}
            </span>
            <button
              type="button"
              onClick={() => goTo(activeIdx + 1)}
              disabled={activeIdx === total - 1}
              aria-label="Next project"
              className="min-w-[46px] min-h-[46px] inline-flex items-center justify-center rounded-full border border-line-dark bg-surface-dark text-ink-light hover:border-accent-secondary disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <Link
            to={`/projects/${activeProject.slug}`}
            className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-full bg-surface-white text-ink-main text-sm font-semibold hover:bg-accent-secondary transition-colors"
          >
            <span>Inspect {activeProject.name}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Complete 10-project direct index (works cleanly without gestures or animation) */}
        <div aria-label="Direct project index" className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
          {PROJECTS.map((proj, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={proj.slug}
                type="button"
                onClick={() => goTo(idx)}
                aria-current={active ? 'true' : undefined}
                className={`min-h-[44px] px-2.5 py-2 rounded-xl border text-left transition-colors ${
                  active
                    ? 'bg-accent-primary border-accent-primary text-white'
                    : 'bg-surface-dark/70 border-line-dark text-ink-mutedDark hover:border-accent-secondary hover:text-white'
                }`}
              >
                <span className="block font-mono text-[10px] opacity-75">
                  {String(proj.index).padStart(2, '0')}
                </span>
                <span className="block text-xs font-medium truncate">{proj.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

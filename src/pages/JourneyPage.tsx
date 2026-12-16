import { useEffect, useRef, useState } from 'react';
import { JOURNEY_CHAPTERS } from '../data/journey';
import { PROFILE } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ButtonLink } from '../components/ui/ButtonLink';

export function JourneyPage() {
  useDocumentMeta({
    title: `Learning Journey — ${PROFILE.fullName}`,
    description:
      'Eight verified chapters from starting B.Tech Information Technology at Excel Engineering College to backend engineering, 200 LeetCode problems, and 2028 readiness.',
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const chapterRefs = useRef<Array<HTMLElement | null>>([]);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const viewportTrigger = window.innerHeight * 0.4;
      let nextIdx = 0;

      chapterRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportTrigger) {
          nextIdx = idx;
        }
      });

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        nextIdx = JOURNEY_CHAPTERS.length - 1;
      }

      setActiveIndex(nextIdx);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const progressRatio = (activeIndex + 1) / JOURNEY_CHAPTERS.length;
  const angleDeg = progressRatio * 360;
  const activeChapter = JOURNEY_CHAPTERS[activeIndex];

  const scrollToChapter = (idx: number) => {
    const el = chapterRefs.current[idx];
    if (!el) return;
    el.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-bg-main bg-tech-grid-light border-b border-line-light py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-primary font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-coral" aria-hidden="true" />
            <span>Chronological Progression · 8 Chapters</span>
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink-main">
            Learning{' '}
            <span className="font-editorial-italic font-normal text-accent-primary">
              journey
            </span>
          </h1>
          <p className="text-base sm:text-lg text-ink-secondary max-w-[62ch] leading-relaxed">
            From undergraduate foundations in Information Technology at Excel Engineering College to backend architecture, 200 solved LeetCode problems, and ten built projects.
          </p>

          {/* Mobile Compact Chapter Bar (No pinned scroll hijacking) */}
          <div className="lg:hidden pt-3">
            <div className="flex items-center justify-between text-xs font-mono text-ink-secondary mb-2">
              <span>
                {activeChapter.stepLabel} · {activeChapter.title}
              </span>
              <span className="tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {JOURNEY_CHAPTERS.length}
              </span>
            </div>
            <div className="h-2 rounded-full bg-line-light overflow-hidden">
              <div
                className="h-full bg-accent-primary transition-all duration-300"
                style={{ width: `${progressRatio * 100}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Timeline Composition */}
      <section className="bg-surface-white py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Desktop Sticky Dial Column */}
            <aside className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-3xl bg-bg-dark text-ink-light border border-line-dark p-8 space-y-6 shadow-[var(--shadow-dark)]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-secondary">
                    Progression Dial
                  </span>
                  <span className="font-mono text-xs text-accent-coral">
                    {activeChapter.focusTag}
                  </span>
                </div>

                {/* Precision Dial */}
                <div className="relative w-56 h-56 mx-auto my-2 flex items-center justify-center">
                  {/* Outer graduation ring */}
                  <div
                    className="absolute inset-0 rounded-full border border-line-dark"
                    style={{
                      background: `conic-gradient(#3548F4 ${angleDeg}deg, rgba(190, 200, 255, 0.14) 0deg)`,
                      WebkitMask:
                        'radial-gradient(farthest-side, transparent calc(100% - 10px), #000 0)',
                      mask: 'radial-gradient(farthest-side, transparent calc(100% - 10px), #000 0)',
                      transition: reducedMotion ? 'none' : 'all 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                    aria-hidden="true"
                  />

                  {/* Rotated hand */}
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 bottom-1/2 w-0.5 h-[84px] -ml-px bg-accent-secondary origin-bottom"
                    style={{
                      transform: `rotate(${angleDeg}deg)`,
                      transition: reducedMotion
                        ? 'none'
                        : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <span className="block w-2.5 h-2.5 rounded-full bg-accent-coral -ml-[4px] -mt-1" />
                  </div>

                  {/* Center readout */}
                  <div className="relative z-10 w-36 h-36 rounded-full bg-surface-dark border border-line-dark flex flex-col items-center justify-center text-center">
                    <span className="font-display text-4xl font-bold tabular-nums text-ink-light">
                      {String(activeIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-secondary">
                      of 0{JOURNEY_CHAPTERS.length}
                    </span>
                  </div>
                </div>

                <div className="text-center space-y-1">
                  <p className="font-display text-xl font-bold text-ink-light">
                    {activeChapter.title}
                  </p>
                  <p className="text-xs text-ink-mutedDark leading-relaxed">
                    {activeChapter.headline}
                  </p>
                </div>

                {/* Quick Chapter Jump Index */}
                <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-line-dark">
                  {JOURNEY_CHAPTERS.map((chap, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={chap.id}
                        type="button"
                        onClick={() => scrollToChapter(idx)}
                        className={`text-left px-3 py-2 rounded-lg font-mono text-xs transition-colors ${
                          isCurrent
                            ? 'bg-accent-primary text-white font-semibold'
                            : 'text-ink-mutedDark hover:bg-surface-dark hover:text-white'
                        }`}
                      >
                        0{idx + 1}. {chap.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Right Chronological Chapters Column */}
            <div className="lg:col-span-7">
              <ol className="relative border-l-2 border-line-light ml-3 sm:ml-4 space-y-10 pb-6">
                {JOURNEY_CHAPTERS.map((chapter, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <li
                      key={chapter.id}
                      ref={(el) => {
                        chapterRefs.current[idx] = el;
                      }}
                      className="pl-7 sm:pl-10 relative"
                    >
                      {/* Node dot */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 transition-colors ${
                          isActive
                            ? 'bg-accent-primary border-white ring-4 ring-accent-primary/20'
                            : 'bg-surface-white border-accent-primary/60'
                        }`}
                      />

                      <article
                        className={`rounded-2xl border p-6 sm:p-8 transition-all duration-200 ${
                          isActive
                            ? 'bg-bg-main border-accent-primary/60 shadow-[var(--shadow-card)]'
                            : 'bg-surface-white border-line-light'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-primary font-semibold">
                            {chapter.stepLabel} · {chapter.title}
                          </span>
                          <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-surface-white border border-line-light text-ink-secondary">
                            {chapter.focusTag}
                          </span>
                        </div>

                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-main">
                          {chapter.headline}
                        </h2>

                        <p className="text-sm sm:text-base text-ink-secondary mt-3 leading-relaxed">
                          {chapter.summary}
                        </p>

                        <ul className="mt-5 space-y-2 border-t border-line-light pt-4">
                          {chapter.highlights.map((bullet) => (
                            <li
                              key={bullet}
                              className="text-sm text-ink-main flex items-start gap-2.5"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-accent-coral shrink-0 mt-2"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-8 rounded-2xl bg-bg-main border border-line-light p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-display font-bold text-lg text-ink-main">
                    Next step: explore her credentials &amp; résumé
                  </p>
                  <p className="text-sm text-ink-secondary">
                    See verified academic performance, certifications, and project catalogue.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <ButtonLink to="/achievements" variant="primary" icon="arrow">
                    Achievements
                  </ButtonLink>
                  <ButtonLink to="/resume" variant="secondary" icon="resume">
                    Résumé
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MetricItem } from '../../data/profile';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface MetricDisplayProps {
  metrics: readonly MetricItem[];
  tone?: 'light' | 'dark';
}

export function MetricDisplay({ metrics, tone = 'light' }: MetricDisplayProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [displayed, setDisplayed] = useState<number[]>(() =>
    metrics.map((m) => (reducedMotion ? m.value : 0)),
  );

  useEffect(() => {
    if (reducedMotion) {
      setDisplayed(metrics.map((m) => m.value));
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    const counters = metrics.map((m) => ({ val: 0, target: m.value }));

    const ctx = gsap.context(() => {
      gsap.to(counters, {
        val: (i: number) => counters[i].target,
        duration: 1.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          once: true,
        },
        onUpdate: () => {
          setDisplayed(counters.map((c) => c.val));
        },
      });
    }, el);

    return () => ctx.revert();
  }, [metrics, reducedMotion]);

  const isDark = tone === 'dark';

  return (
    <div
      ref={containerRef}
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x ${
        isDark
          ? 'divide-line-dark border-y border-line-dark bg-surface-dark/70'
          : 'divide-line-light border border-line-light bg-surface-white shadow-[var(--shadow-card)]'
      } rounded-2xl overflow-hidden`}
    >
      {metrics.map((metric, idx) => {
        const val = displayed[idx] ?? metric.value;
        const formatted =
          metric.decimals > 0 ? val.toFixed(metric.decimals) : Math.round(val).toString();

        return (
          <div key={metric.id} className="p-6 md:p-7 flex flex-col justify-between gap-3">
            <div className="flex items-baseline justify-between gap-2">
              <span
                className={`font-display text-4xl md:text-5xl font-bold tracking-tight tabular-nums ${
                  isDark ? 'text-ink-light' : 'text-ink-main'
                }`}
              >
                {formatted}
              </span>
              <span
                className={`font-mono text-[11px] uppercase tracking-[0.14em] px-2 py-0.5 rounded-full ${
                  isDark
                    ? 'bg-bg-dark text-accent-secondary border border-line-dark'
                    : 'bg-bg-main text-accent-primary border border-line-light'
                }`}
              >
                Verified
              </span>
            </div>
            <div>
              <p
                className={`font-semibold text-base ${
                  isDark ? 'text-ink-light' : 'text-ink-main'
                }`}
              >
                {metric.label}
              </p>
              <p
                className={`text-sm mt-1 leading-snug ${
                  isDark ? 'text-ink-mutedDark' : 'text-ink-secondary'
                }`}
              >
                {metric.caption}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

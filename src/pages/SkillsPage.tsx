import { lazy, Suspense } from 'react';
import { PROFILE } from '../data/profile';
import { SKILL_GROUPS } from '../data/skills';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SectionHeading } from '../components/ui/SectionHeading';
import { DataFlowSkillCanvas } from '../components/visualizations/DataFlowSkillCanvas';
import { ButtonLink } from '../components/ui/ButtonLink';

const SystemTopology3D = lazy(() =>
  import('../components/visualizations/SystemTopology3D').then((m) => ({
    default: m.SystemTopology3D,
  })),
);

export function SkillsPage() {
  useDocumentMeta({
    title: `Technical Skills — ${PROFILE.fullName}`,
    description:
      'Interactive system map and categorized technical stack covering Java, SQL, REST APIs, DBMS, MongoDB, React, Next.js, AI applications, and problem solving.',
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-bg-main bg-tech-grid-light border-b border-line-light py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-primary font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent-coral" aria-hidden="true" />
                <span>Technical Stack &amp; Architecture</span>
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink-main">
                How core{' '}
                <span className="font-editorial-italic font-normal text-accent-primary">
                  technologies
                </span>{' '}
                work together
              </h1>
              <p className="text-base sm:text-lg text-ink-secondary max-w-[60ch] leading-relaxed">
                Organized by architectural responsibility—from programming languages and database engines to REST API contracts, React/Next.js interfaces, and applied AI features.
              </p>
            </div>

            <div className="lg:col-span-4 h-[210px]">
              <Suspense
                fallback={
                  <div className="w-full h-full rounded-2xl bg-bg-dark border border-line-dark" />
                }
              >
                <SystemTopology3D />
              </Suspense>
            </div>
          </div>

          <DataFlowSkillCanvas />
        </div>
      </section>

      {/* Categorized Groups */}
      <section className="bg-surface-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            label="Skill Categories"
            title="Verified areas of study and practical application"
            italicWord="practical"
            subtitle="Presented honestly by functional role without arbitrary mastery percentages."
            action={
              <ButtonLink to="/projects" variant="primary" icon="arrow">
                See Applied Projects
              </ButtonLink>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_GROUPS.map((group, idx) => (
              <article
                key={group.id}
                className="rounded-2xl border border-line-light bg-bg-main/70 p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-accent-primary font-semibold">
                      0{idx + 1}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary">
                      {group.items.length} {group.items.length === 1 ? 'skill' : 'skills'}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-ink-main">
                    {group.title}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-line-light">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-xs font-medium px-3 py-1.5 rounded-lg bg-surface-white border border-line-light text-ink-main"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

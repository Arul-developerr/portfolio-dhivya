import { lazy, Suspense } from 'react';
import { Award, Code2, Compass, GraduationCap, MapPin, Server } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ButtonLink } from '../components/ui/ButtonLink';
import { MonogramMark } from '../components/brand/MonogramMark';

const SystemTopology3D = lazy(() =>
  import('../components/visualizations/SystemTopology3D').then((m) => ({
    default: m.SystemTopology3D,
  })),
);

export function AboutPage() {
  useDocumentMeta({
    title: `About — ${PROFILE.fullName}`,
    description: `Education, career goal, backend engineering interests, and academic background of ${PROFILE.fullName} at ${PROFILE.education.institution}.`,
  });

  return (
    <div>
      {/* Header Intro */}
      <section className="bg-bg-main bg-tech-grid-light border-b border-line-light py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-primary font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent-coral" aria-hidden="true" />
                <span>About &amp; Academic Foundation</span>
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink-main leading-[1.05]">
                Learning to build the{' '}
                <span className="font-editorial-italic font-normal text-accent-primary">
                  back end
                </span>{' '}
                of useful things.
              </h1>

              <p className="text-base sm:text-lg text-ink-secondary max-w-[60ch] leading-relaxed">
                {PROFILE.aboutNarrative}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ButtonLink to="/resume" variant="primary" icon="resume">
                  Open Résumé
                </ButtonLink>
                <ButtonLink to="/journey" variant="secondary" icon="arrow">
                  View 8-Chapter Journey
                </ButtonLink>
              </div>
            </div>

            {/* Profile Card / Authentic Portrait or Geometric Monogram + 3D Stack */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-bg-dark text-ink-light border border-line-dark p-6 sm:p-8 shadow-[var(--shadow-dark)] space-y-6">
                {PROFILE.portraitUrl ? (
                  <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-line-dark">
                    <img
                      src={PROFILE.portraitUrl}
                      alt={PROFILE.fullName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-[220px]">
                    <Suspense
                      fallback={
                        <div className="w-full h-full rounded-2xl bg-surface-dark border border-line-dark flex items-center justify-center">
                          <MonogramMark size={56} variant="dark" />
                        </div>
                      }
                    >
                      <SystemTopology3D />
                    </Suspense>
                  </div>
                )}

                <div className="flex items-center justify-between gap-4 border-t border-line-dark pt-5">
                  <div className="flex items-center gap-3">
                    <MonogramMark size={42} variant="dark" />
                    <div>
                      <p className="font-display font-bold text-base text-ink-light">
                        {PROFILE.fullName}
                      </p>
                      <p className="text-xs text-accent-secondary">
                        {PROFILE.professionalTitle}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-mutedDark">
                    <MapPin className="w-3.5 h-3.5 text-accent-coral" aria-hidden="true" />
                    Mayiladuthurai
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Facts Bento Grid */}
      <section className="bg-surface-white py-16 sm:py-24 border-b border-line-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            label="Profile Matrix"
            title="Academic standing, engineering interests, and project focus"
            italicWord="engineering"
          />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Education */}
            <article className="md:col-span-7 rounded-3xl border border-line-light bg-bg-main p-7 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-primary font-semibold">
                  Undergraduate Education
                </span>
                <GraduationCap className="w-5 h-5 text-accent-primary" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink-main">
                  {PROFILE.education.degree}
                </h3>
                <p className="text-base font-medium text-ink-secondary">
                  {PROFILE.education.institution}
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-line-light">
                <div>
                  <p className="font-mono text-[11px] uppercase text-ink-secondary">
                    Graduation
                  </p>
                  <p className="font-display text-2xl font-bold text-ink-main tabular-nums">
                    {PROFILE.education.expectedGraduation}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase text-ink-secondary">
                    Current CGPA
                  </p>
                  <p className="font-display text-2xl font-bold text-accent-primary tabular-nums">
                    {PROFILE.education.cgpa}
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-mono text-[11px] uppercase text-ink-secondary">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-ink-main mt-1">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </article>

            {/* Coding Practice */}
            <article className="md:col-span-5 rounded-3xl bg-bg-dark text-ink-light border border-line-dark p-7 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-secondary">
                  Problem-Solving Discipline
                </span>
                <Code2 className="w-5 h-5 text-accent-coral" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-5xl font-bold tabular-nums text-ink-light">
                  200
                </p>
                <p className="font-semibold text-lg text-ink-light mt-1">
                  LeetCode problems solved
                </p>
                <p className="text-sm text-ink-mutedDark mt-2 leading-relaxed">
                  Consistent coding practice focused on algorithmic clarity, data structures, and writing reliable backend logic.
                </p>
              </div>
              <ButtonLink to="/achievements" variant="ghost" icon="arrow">
                Achievements &amp; Certifications
              </ButtonLink>
            </article>

            {/* Backend Interests */}
            <article className="md:col-span-6 rounded-3xl border border-line-light bg-surface-white p-7 space-y-5 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-primary font-semibold">
                  Core Technical Interests
                </span>
                <Server className="w-5 h-5 text-accent-primary" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-ink-main">
                Reliable APIs, structured data, and applied intelligence
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                My academic focus and hands-on projects revolve around how backend services model data cleanly, expose predictable REST endpoints, and apply intelligent features to practical workflows.
              </p>
              <div className="flex flex-wrap gap-2">
                {PROFILE.engineeringInterests.map((interest) => (
                  <span
                    key={interest}
                    className="font-mono text-xs px-3 py-1.5 rounded-full bg-bg-main border border-line-light text-ink-main"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </article>

            {/* Approach & Career Goal */}
            <article className="md:col-span-6 rounded-3xl border border-line-light bg-bg-main p-7 flex flex-col justify-between gap-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-primary font-semibold">
                  Approach &amp; Career Goal
                </span>
                <Compass className="w-5 h-5 text-accent-coral" aria-hidden="true" />
              </div>
              <div className="space-y-3">
                <h3 className="font-display text-2xl font-bold text-ink-main">
                  Practical software built step by step
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {PROFILE.careerObjective} Across ten projects spanning citizen services, fake job detection, flood monitoring, healthcare scheduling, and community platforms, I focus on problems where structured systems make everyday coordination clearer.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-line-light text-sm">
                <span className="inline-flex items-center gap-2 font-medium text-ink-main">
                  <Award className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                  4 Certification Providers
                </span>
                <ButtonLink to="/projects" variant="primary" icon="arrow">
                  Browse 10 Projects
                </ButtonLink>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

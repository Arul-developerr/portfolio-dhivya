import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Code2,
  Compass,
  FileText,
  GraduationCap,
  Layers,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_GROUPS } from '../data/skills';
import { CERTIFICATIONS } from '../data/achievements';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ButtonLink } from '../components/ui/ButtonLink';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MetricDisplay } from '../components/ui/MetricDisplay';
import { AnimatedText } from '../components/motion/AnimatedText';
import { BackendPipelineDiagram } from '../components/visualizations/BackendPipelineDiagram';
import { DataFlowSkillCanvas } from '../components/visualizations/DataFlowSkillCanvas';
import { ProjectCover } from '../components/projects/ProjectCover';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  useDocumentMeta({
    title: `${PROFILE.fullName} — ${PROFILE.professionalTitle}`,
    description: PROFILE.professionalSummary,
  });

  const heroRef = useRef<HTMLElement | null>(null);
  const featuredRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.from(heroRef.current.querySelectorAll('[data-hero-stagger]'), {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.075,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      if (featuredRef.current) {
        gsap.from(featuredRef.current.querySelectorAll('[data-project-reveal]'), {
          y: 24,
          opacity: 0,
          duration: 0.52,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: featuredRef.current,
            start: 'top 90%',
            once: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const flagship = featuredProjects[0];
  const secondaryFeatured = featuredProjects.slice(1, 3);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        className="relative bg-bg-main bg-tech-grid-light border-b border-line-light overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Typography Column */}
            <div className="lg:col-span-7 space-y-5">
              <div
                data-hero-stagger
                className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm font-mono text-ink-secondary"
              >
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent-coral shrink-0" aria-hidden="true" />
                  <span className="font-medium text-ink-main">{PROFILE.professionalTitle}</span>
                </span>
                <span aria-hidden="true" className="hidden sm:inline text-line-light">
                  /
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-accent-primary shrink-0" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </span>
              </div>

              <div data-hero-stagger className="space-y-2.5">
                <p className="font-display font-bold text-[clamp(1.75rem,3.4vw+0.5rem,3.125rem)] leading-[1.06] tracking-[-0.03em] text-ink-main break-words">
                  <span className="block sm:inline">{PROFILE.firstName} </span>
                  <span className="block sm:inline text-accent-primary">{PROFILE.lastName}</span>
                </p>

                <h1 className="display-hero font-bold text-ink-main">
                  Building{' '}
                  <span className="font-editorial-italic font-normal text-accent-primary">
                    systems
                  </span>{' '}
                  that matter.
                </h1>
              </div>

              <p
                data-hero-stagger
                className="text-base sm:text-lg text-ink-secondary max-w-[56ch] leading-relaxed"
              >
                {PROFILE.supportingText}
              </p>

              <div data-hero-stagger className="flex flex-wrap items-center gap-3 pt-1">
                <ButtonLink to="/projects" variant="primary" icon="arrow">
                  Explore Projects
                </ButtonLink>
                <ButtonLink to="/resume" variant="secondary" icon="resume">
                  View Résumé
                </ButtonLink>
              </div>

              <div
                data-hero-stagger
                className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-ink-secondary"
              >
                <span>{PROFILE.education.degree}</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span>{PROFILE.education.institution}</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span>Class of {PROFILE.education.expectedGraduation}</span>
              </div>
            </div>

            {/* Right Interactive System Visualization Column */}
            <div data-hero-stagger className="lg:col-span-5">
              {PROFILE.portraitUrl ? (
                <div className="space-y-4">
                  <div className="rounded-3xl overflow-hidden border border-line-light shadow-[var(--shadow-card)] aspect-[4/5] bg-surface-white">
                    <img
                      src={PROFILE.portraitUrl}
                      alt={PROFILE.fullName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <BackendPipelineDiagram />
                </div>
              ) : (
                <BackendPipelineDiagram />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. VERIFIED CREDIBILITY METRICS */}
      <section aria-label="Verified academic and engineering metrics" className="bg-surface-white py-12 sm:py-16 border-b border-line-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MetricDisplay metrics={PROFILE.metrics} tone="light" />
        </div>
      </section>

      {/* 3. ABOUT PREVIEW (DARK EDITORIAL SECTION) */}
      <section className="bg-bg-dark text-ink-light py-20 sm:py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-secondary flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-accent-coral" aria-hidden="true" />
                <span>About &amp; Engineering Focus</span>
              </p>

              <AnimatedText
                as="h2"
                text={PROFILE.aboutStatement}
                accentWord="back"
                className="display-section font-bold text-ink-light"
              />

              <p className="text-base sm:text-lg text-ink-mutedDark max-w-[60ch] leading-relaxed">
                {PROFILE.professionalSummary}
              </p>

              <div className="pt-2">
                <ButtonLink to="/about" variant="ghost" icon="arrow">
                  Read Full Profile &amp; Education
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-surface-dark border border-line-dark p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-line-dark">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent-secondary">
                    Academic Profile
                  </span>
                  <GraduationCap className="w-5 h-5 text-accent-coral" aria-hidden="true" />
                </div>

                <dl className="space-y-4 text-sm">
                  <div className="flex justify-between gap-4 border-b border-line-dark/70 pb-3">
                    <dt className="text-ink-mutedDark">Program</dt>
                    <dd className="font-semibold text-ink-light text-right">
                      {PROFILE.education.degree}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-line-dark/70 pb-3">
                    <dt className="text-ink-mutedDark">Institution</dt>
                    <dd className="font-semibold text-ink-light text-right">
                      {PROFILE.education.institution}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-line-dark/70 pb-3">
                    <dt className="text-ink-mutedDark">Expected Graduation</dt>
                    <dd className="font-mono font-semibold text-accent-secondary">
                      {PROFILE.education.expectedGraduation}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-ink-mutedDark">Current CGPA</dt>
                    <dd className="font-mono font-semibold text-accent-coral">
                      {PROFILE.education.cgpa}
                    </dd>
                  </div>
                </dl>

                <div className="pt-2 border-t border-line-dark">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mutedDark mb-2">
                    Career Objective
                  </p>
                  <p className="text-sm text-ink-light leading-relaxed">
                    {PROFILE.careerObjective}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS (LIGHT EDITORIAL SECTION) */}
      <section ref={featuredRef} className="bg-bg-main py-20 sm:py-28 border-b border-line-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            label="Featured Work"
            title="Systems built for real civic and user challenges"
            italicWord="real"
            subtitle="Three flagship projects from her ten-project portfolio, focused on intelligent assistance, risk detection, and public safety."
            action={
              <ButtonLink to="/projects" variant="dark" icon="arrow">
                All 10 Projects
              </ButtonLink>
            }
          />

          {/* Flagship Project: JanaSeva 360 */}
          {flagship && (
            <article
              data-project-reveal
              className="rounded-3xl border border-line-light bg-surface-white overflow-hidden shadow-[var(--shadow-card)] grid grid-cols-1 lg:grid-cols-12"
            >
              <Link
                to={`/projects/${flagship.slug}`}
                className="lg:col-span-7 block overflow-hidden group"
                aria-label={`Read ${flagship.name} case study`}
              >
                <ProjectCover
                  project={flagship}
                  className="w-full h-full aspect-[16/10] lg:aspect-auto lg:min-h-[360px] transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </Link>
              <div className="lg:col-span-5 p-6 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-primary font-semibold">
                      Featured · {flagship.category}
                    </span>
                    <span className="font-mono text-xs text-ink-secondary">
                      01 / 10
                    </span>
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-ink-main">
                    {flagship.name}
                  </h3>
                  <p className="text-base text-ink-secondary leading-relaxed">
                    {flagship.shortDescription} {flagship.objective}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {flagship.verifiedFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="text-xs font-medium text-ink-main bg-bg-main border border-line-light rounded-lg px-3 py-2 flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-primary shrink-0" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-line-light flex items-center justify-between">
                  <Link
                    to={`/projects/${flagship.slug}`}
                    className="inline-flex items-center gap-2 min-h-[44px] font-semibold text-sm text-accent-primary hover:text-accent-hover"
                  >
                    <span>Explore {flagship.name} Case Study</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* Secondary Featured Pair: FakeGuard AI & Smart Flood Risk Watch */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {secondaryFeatured.map((project) => (
              <article
                key={project.slug}
                data-project-reveal
                className="group rounded-3xl border border-line-light bg-surface-white overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-200 flex flex-col"
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className="block overflow-hidden"
                  aria-label={`Read ${project.name} case study`}
                >
                  <ProjectCover
                    project={project}
                    className="w-full aspect-[16/10] transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-primary font-semibold">
                        {project.category}
                      </span>
                      <span className="font-mono text-xs text-ink-secondary">
                        0{project.index} / 10
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink-main group-hover:text-accent-primary transition-colors">
                      <Link to={`/projects/${project.slug}`}>{project.name}</Link>
                    </h3>
                    <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                      {project.shortDescription}
                    </p>
                    <ul className="space-y-1.5 pt-1">
                      {project.verifiedFeatures.map((feat) => (
                        <li
                          key={feat}
                          className="text-sm text-ink-main flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-coral shrink-0" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                    {project.confirmedTechStack.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.confirmedTechStack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-bg-main border border-line-light text-ink-main"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="pt-4 border-t border-line-light flex items-center justify-between">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 min-h-[44px] font-semibold text-sm text-accent-primary hover:text-accent-hover"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-surface-white border border-line-light p-5 sm:p-6">
            <div>
              <p className="font-display font-semibold text-lg text-ink-main">
                Explore the complete 10-project archive &amp; interactive exhibition
              </p>
              <p className="text-sm text-ink-secondary">
                Filter across AI, Public Safety, Management, and Community domains, or browse the perspective deck.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink to="/projects" variant="primary" icon="arrow">
                Project Catalogue
              </ButtonLink>
              <ButtonLink to="/showcase" variant="secondary" icon="arrow">
                Interactive Showcase
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TECHNICAL SKILLS PREVIEW (WHITE SURFACE) */}
      <section className="bg-surface-white py-20 sm:py-28 border-b border-line-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            label="Technical Stack"
            title="Connecting Java, APIs, and databases into cohesive software"
            italicWord="cohesive"
            subtitle="Structured across programming fundamentals, backend services, relational & NoSQL persistence, frontend interfaces, and intelligent features."
            action={
              <ButtonLink to="/skills" variant="secondary" icon="arrow">
                Detailed Skills Matrix
              </ButtonLink>
            }
          />

          <DataFlowSkillCanvas compact />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-line-light bg-bg-main/60 p-5 space-y-3"
              >
                <h3 className="font-display font-semibold text-base text-ink-main">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-surface-white border border-line-light text-ink-main"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ACHIEVEMENTS & JOURNEY BENTO PREVIEW (DARK SECTION) */}
      <section className="bg-bg-dark text-ink-light py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            tone="dark"
            label="Milestones & Credentials"
            title="Consistent practice paired with verified academic focus"
            italicWord="Consistent"
          />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* LeetCode + CGPA card */}
            <div className="md:col-span-5 rounded-3xl bg-surface-dark border border-line-dark p-7 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between">
                <Code2 className="w-6 h-6 text-accent-secondary" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent-coral">
                  Problem Solving
                </span>
              </div>
              <div className="space-y-2">
                <p className="font-display text-5xl sm:text-6xl font-bold tabular-nums text-ink-light">
                  200
                </p>
                <p className="text-lg font-semibold text-ink-light">
                  LeetCode problems solved
                </p>
                <p className="text-sm text-ink-mutedDark leading-relaxed">
                  Ongoing algorithmic and data-structure practice alongside an 8.76 CGPA in B.Tech Information Technology.
                </p>
              </div>
              <Link
                to="/achievements"
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-accent-secondary hover:text-white"
              >
                <span>View Achievements</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* 4 Certification Providers */}
            <div className="md:col-span-7 rounded-3xl bg-surface-dark border border-line-dark p-7 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between">
                <Award className="w-6 h-6 text-accent-coral" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent-secondary">
                  4 Certification Providers
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-xl bg-bg-dark/80 border border-line-dark p-4 flex flex-col justify-between gap-1"
                  >
                    <p className="font-display font-bold text-lg text-ink-light">
                      {cert.provider}
                    </p>
                    <p className="font-mono text-xs text-accent-secondary">
                      {cert.credentialType}
                    </p>
                  </div>
                ))}
              </div>
              <Link
                to="/achievements"
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-accent-secondary hover:text-white"
              >
                <span>Inspect Certification Details</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Journey & Showcase Portal Cards */}
            <Link
              to="/journey"
              className="md:col-span-6 rounded-3xl bg-accent-primary text-white p-7 flex flex-col justify-between gap-5 hover:bg-accent-hover transition-colors"
            >
              <div className="flex items-center justify-between">
                <Compass className="w-6 h-6 text-white/90" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-white/85">
                  8 Chapters
                </span>
              </div>
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  Learning &amp; Engineering Journey
                </h3>
                <p className="text-sm text-white/85 mt-2">
                  Follow the progression from undergraduate foundations to backend architecture, 200 LeetCode problems, and 2028 readiness.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <span>Open Interactive Timeline</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </Link>

            <Link
              to="/showcase"
              className="md:col-span-6 rounded-3xl bg-surface-dark border border-line-dark text-ink-light p-7 flex flex-col justify-between gap-5 hover:border-accent-secondary transition-colors"
            >
              <div className="flex items-center justify-between">
                <Layers className="w-6 h-6 text-accent-coral" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent-secondary">
                  10 Exhibits
                </span>
              </div>
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  Interactive Project Gallery
                </h3>
                <p className="text-sm text-ink-mutedDark mt-2">
                  Step through all ten projects in an interactive perspective exhibition built for pointer, keyboard, and touch navigation.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-secondary">
                <span>Enter Showcase</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FINAL CONTACT INVITATION */}
      <section className="bg-bg-main py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-primary font-semibold">
            Internship &amp; Collaboration Readiness
          </p>
          <h2 className="display-section font-bold text-ink-main">
            Ready to contribute to{' '}
            <span className="font-editorial-italic font-normal text-accent-primary">
              scalable
            </span>{' '}
            backend engineering.
          </h2>
          <p className="text-base sm:text-lg text-ink-secondary max-w-[56ch] mx-auto leading-relaxed">
            Available for backend engineering internships, technical interviews, and meaningful software collaborations.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <ButtonLink to="/contact" variant="primary" icon="arrow">
              Contact &amp; Links
            </ButtonLink>
            <Link
              to="/resume"
              className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full border border-line-light bg-surface-white text-ink-main text-sm font-medium hover:border-accent-primary hover:text-accent-primary transition-colors"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>View Printable Résumé</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

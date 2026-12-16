import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Hash,
  Layers,
} from 'lucide-react';
import { getProjectBySlug, PROJECTS } from '../data/projects';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { usePageSeo } from '../hooks/usePageSeo';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);
  const { prefersReducedMotion } = useDeviceCapabilities();

  usePageSeo({
    title: project
      ? `${project.title} — ${PORTFOLIO_DATA.owner.name}`
      : `Project Not Found — ${PORTFOLIO_DATA.owner.name}`,
    description: project
      ? `${project.title}: ${project.description}`
      : 'Project detail route was not found.',
  });

  if (!project) {
    return (
      <section className="pt-28 pb-24 px-4">
        <div className="max-w-lg mx-auto rounded-3xl glass-panel p-10 text-center space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-orchid">
            Project Not Found
          </p>
          <h1 className="font-serif text-4xl font-semibold text-aubergine">
            Missing case study
          </h1>
          <p className="text-sm text-aubergine-muted">
            Return to the gallery to browse all 10 projects.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-orchid text-white text-sm font-medium hover:bg-orchid-hover"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All 10 Projects</span>
          </Link>
        </div>
      </section>
    );
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div className="pt-24 sm:pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Back Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-aubergine-muted hover:text-orchid transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-gold-ink">
            Project {String(project.index).padStart(2, '0')} of {PROJECTS.length}
          </span>
        </div>

        {/* Hero Title & Mockup Cover */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono uppercase tracking-[0.14em]">
              <span className="px-3 py-1 rounded-full bg-orchid-blush text-orchid font-semibold">
                {project.category}
              </span>
              <span className="text-aubergine-muted">· {project.role}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-aubergine">
              {project.title}
            </h1>

            <p className="text-lg sm:text-xl text-aubergine-muted leading-relaxed">
              {project.description}
            </p>
          </div>

          <motion.div
            layoutId={
              prefersReducedMotion ? undefined : `project-cover-${project.slug}`
            }
            className="rounded-3xl glass-panel overflow-hidden border border-[var(--border-hairline)]"
          >
            <img
              src={project.coverImage}
              alt={`${project.title} showcase mockup`}
              width={1600}
              height={1000}
              loading="lazy"
              className="w-full h-auto block"
            />
          </motion.div>
        </motion.div>

        {/* Problem & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="rounded-3xl glass-panel p-6 sm:p-8 space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-orchid font-medium">
              Problem
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-aubergine">
              Challenge addressed
            </h2>
            <p className="text-sm sm:text-base text-aubergine-muted leading-relaxed">
              {project.problem}
            </p>
          </article>

          <article className="rounded-3xl glass-panel p-6 sm:p-8 space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold-ink font-medium">
              Solution &amp; Goal
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-aubergine">
              System approach
            </h2>
            <p className="text-sm sm:text-base text-aubergine-muted leading-relaxed">
              {project.solution}
            </p>
          </article>
        </div>

        {/* Features & Confirmed Tech Stack */}
        {(project.features.length > 0 || project.tech.length > 0 || project.referenceId) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {project.features.length > 0 && (
              <div
                className={`${
                  project.tech.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'
                } rounded-3xl glass-panel p-6 sm:p-8 space-y-4`}
              >
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-aubergine">
                  Verified Features
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-aubergine)] bg-canvas/70 p-3.5 text-sm text-aubergine"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-orchid shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(project.tech.length > 0 || project.referenceId) && (
              <div className="lg:col-span-5 rounded-3xl glass-panel p-6 sm:p-8 space-y-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-aubergine flex items-center gap-2">
                  <Layers className="w-5 h-5 text-orchid" aria-hidden="true" />
                  <span>Confirmed Stack</span>
                </h2>
                {project.tech.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-xs px-3.5 py-1.5 rounded-full border border-[var(--border-hairline)] bg-canvas text-aubergine"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
                {project.referenceId && (
                  <div className="rounded-xl border border-[var(--border-aubergine)] bg-canvas/75 px-3.5 py-2.5 text-xs font-mono text-aubergine-muted flex items-center gap-2 break-all">
                    <Hash className="w-3.5 h-3.5 text-orchid shrink-0" aria-hidden="true" />
                    <span>
                      Ref ID: <strong className="text-aubergine">{project.referenceId}</strong>{' '}
                      (not a public URL)
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* GitHub & Live Links */}
        <div className="rounded-3xl glass-panel p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {project.links.live ? (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-orchid text-white text-sm font-medium hover:bg-orchid-hover"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex items-center min-h-[44px] px-4 rounded-full border border-dashed border-[var(--border-hairline)] text-xs font-mono text-aubergine-muted">
                Live Demo: [Add links.live in projects.ts]
              </span>
            )}

            {project.links.github ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-[var(--border-hairline)] text-sm font-medium text-aubergine hover:border-orchid"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub Repo</span>
              </a>
            ) : (
              <span className="inline-flex items-center min-h-[44px] px-4 rounded-full border border-dashed border-[var(--border-hairline)] text-xs font-mono text-aubergine-muted">
                GitHub: [Add links.github in projects.ts]
              </span>
            )}
          </div>
        </div>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label="Adjacent projects"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[var(--border-hairline)]"
        >
          <Link
            to={`/projects/${prevProject.slug}`}
            className="group rounded-2xl glass-panel p-5 flex items-center justify-between gap-4 hover:border-orchid transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <ArrowLeft
                className="w-5 h-5 text-orchid shrink-0 transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase text-aubergine-muted">
                  Previous Project
                </p>
                <p className="font-serif text-xl font-semibold text-aubergine truncate">
                  {prevProject.title}
                </p>
              </div>
            </div>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="group rounded-2xl glass-panel p-5 flex items-center justify-end text-right gap-4 hover:border-orchid transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase text-aubergine-muted">
                  Next Project
                </p>
                <p className="font-serif text-xl font-semibold text-aubergine truncate">
                  {nextProject.title}
                </p>
              </div>
              <ArrowRight
                className="w-5 h-5 text-orchid shrink-0 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </Link>
        </nav>
      </div>
    </div>
  );
}

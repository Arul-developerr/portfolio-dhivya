import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Github,
  Hash,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import { getProjectBySlug, getRelatedProjects } from '../data/projects';
import { PROFILE } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ProjectCover } from '../components/projects/ProjectCover';
import { ProjectCard } from '../components/projects/ProjectCard';
import { ButtonLink } from '../components/ui/ButtonLink';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);
  const [sampleRisk, setSampleRisk] = useState<number>(78);

  useDocumentMeta({
    title: project
      ? `${project.name} — Case Study | ${PROFILE.fullName}`
      : `Project Not Found | ${PROFILE.fullName}`,
    description: project
      ? `${project.name}: ${project.shortDescription}`
      : 'Requested project case study was not found.',
  });

  if (!project) {
    return (
      <section className="bg-bg-main py-24 px-4 text-center">
        <div className="max-w-lg mx-auto rounded-3xl border border-line-light bg-surface-white p-10 space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-coral-ink font-semibold">
            Case Study Not Found
          </p>
          <h1 className="font-display text-3xl font-bold text-ink-main">
            This project route does not exist.
          </h1>
          <p className="text-sm text-ink-secondary">
            Return to the project catalogue to browse all ten verified projects.
          </p>
          <ButtonLink to="/projects" variant="primary" icon="arrow">
            Browse All 10 Projects
          </ButtonLink>
        </div>
      </section>
    );
  }

  const related = getRelatedProjects(project, 3);

  return (
    <div>
      {/* Case Study Hero */}
      <section className="bg-bg-main bg-tech-grid-light border-b border-line-light py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-ink-secondary hover:text-accent-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Project Catalogue</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-accent-primary text-white font-medium">
                  {project.category}
                </span>
                <span className="font-mono text-xs text-ink-secondary">
                  Project #{String(project.index).padStart(2, '0')} of 10
                </span>
                {!project.hasDetailedDocumentation && (
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-surface-white border border-line-light text-ink-secondary">
                    Concise Overview
                  </span>
                )}
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-ink-main">
                {project.name}
              </h1>

              <p className="text-lg sm:text-xl text-ink-secondary leading-relaxed">
                {project.shortDescription}
              </p>

              {/* Verified Reference / External Links */}
              {(project.referenceId || project.liveDemoUrl || project.repoUrl) && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-accent-primary text-white text-sm font-semibold hover:bg-accent-hover"
                    >
                      <span>Live Demonstration</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-surface-white border border-line-light text-ink-main text-sm font-semibold hover:border-accent-primary"
                    >
                      <span>GitHub Repository</span>
                      <Github className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  {project.referenceId && (
                    <div className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl bg-surface-white border border-line-light text-xs font-mono text-ink-main break-all">
                      <Hash className="w-3.5 h-3.5 text-accent-primary shrink-0" aria-hidden="true" />
                      <span>
                        Ref ID: <strong>{project.referenceId}</strong>{' '}
                        <span className="text-ink-secondary">(identifier, not a URL)</span>
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-line-light shadow-[var(--shadow-card)] bg-surface-white">
                <ProjectCover project={project} className="w-full aspect-[16/10]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Body */}
      <section className="bg-surface-white py-14 sm:py-20 border-b border-line-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Problem & Objective */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="rounded-2xl border border-line-light bg-bg-main p-6 sm:p-8 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-coral-ink font-semibold">
                Real-World Problem
              </p>
              <h2 className="font-display text-2xl font-bold text-ink-main">
                Why this system matters
              </h2>
              <p className="text-base text-ink-secondary leading-relaxed">
                {project.problem}
              </p>
            </article>

            <article className="rounded-2xl border border-line-light bg-bg-main p-6 sm:p-8 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-primary font-semibold">
                Project Objective
              </p>
              <h2 className="font-display text-2xl font-bold text-ink-main">
                Intended system outcome
              </h2>
              <p className="text-base text-ink-secondary leading-relaxed">
                {project.objective}
              </p>
            </article>
          </div>

          {/* Confirmed Features & Stack (Rendered only when documented) */}
          {(project.verifiedFeatures.length > 0 || project.confirmedTechStack.length > 0) && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {project.verifiedFeatures.length > 0 && (
                <div
                  className={`${
                    project.confirmedTechStack.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'
                  } rounded-2xl border border-line-light bg-surface-white p-6 sm:p-8 space-y-4`}
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl font-bold text-ink-main">
                      Confirmed Features
                    </h2>
                    <span className="font-mono text-xs text-accent-primary font-medium">
                      Verified Scope
                    </span>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.verifiedFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 p-3.5 rounded-xl bg-bg-main border border-line-light text-sm font-medium text-ink-main"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-accent-primary shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.confirmedTechStack.length > 0 && (
                <div className="lg:col-span-5 rounded-2xl bg-bg-dark text-ink-light border border-line-dark p-6 sm:p-8 space-y-4">
                  <h2 className="font-display text-2xl font-bold text-ink-light">
                    Confirmed Technology Stack
                  </h2>
                  <p className="text-sm text-ink-mutedDark">
                    Verified implementation technologies documented for {project.name}:
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {project.confirmedTechStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-sm px-3.5 py-2 rounded-xl bg-surface-dark border border-line-dark text-accent-secondary font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Special Interactive Risk-Score Model Explorer for FakeGuard AI */}
          {project.slug === 'fakeguard-ai' && (
            <div className="rounded-3xl bg-bg-dark text-ink-light border border-line-dark p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-coral">
                    Illustrative Concept Preview
                  </p>
                  <h2 className="font-display text-2xl font-bold mt-1">
                    0–100 Risk Scoring &amp; Explanation Model
                  </h2>
                </div>
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-surface-dark border border-line-dark text-accent-secondary">
                  Conceptual Visualization
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-6 space-y-3">
                  <label htmlFor="fakeguard-risk-slider" className="block text-sm text-ink-mutedDark">
                    Inspect sample score bands ({sampleRisk} / 100):
                  </label>
                  <input
                    id="fakeguard-risk-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={sampleRisk}
                    onChange={(e) => setSampleRisk(Number(e.target.value))}
                    className="w-full accent-[#3548F4]"
                  />
                  <div className="flex justify-between font-mono text-[11px] text-ink-mutedDark">
                    <span>0 · Low Risk</span>
                    <span>50 · Caution</span>
                    <span>100 · High Risk</span>
                  </div>
                </div>
                <div className="md:col-span-6 rounded-2xl bg-surface-dark border border-line-dark p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-accent-secondary uppercase">
                      Classification Band
                    </p>
                    <p className="font-display text-xl font-bold text-ink-light mt-1">
                      {sampleRisk >= 70
                        ? 'High Suspicion — Clear warning flags explained'
                        : sampleRisk >= 35
                          ? 'Moderate Risk — Verify employer details'
                          : 'Low Risk — Standard listing structure'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <ShieldAlert
                      className={`w-6 h-6 ${
                        sampleRisk >= 70 ? 'text-accent-coral' : 'text-accent-secondary'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-3xl font-bold tabular-nums text-white">
                      {sampleRisk}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Documented User Journey (if supplied) */}
          {project.userJourney && project.userJourney.length > 0 && (
            <div className="space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-main">
                User Journey
              </h2>
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {project.userJourney.map((step, idx) => (
                  <li
                    key={step}
                    className="rounded-2xl border border-line-light bg-bg-main p-5 space-y-2"
                  >
                    <span className="font-mono text-xs text-accent-primary font-semibold">
                      STEP 0{idx + 1}
                    </span>
                    <p className="text-sm text-ink-main leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Proposed Conceptual Architecture (explicitly distinguished from implemented facts) */}
          <div className="rounded-3xl border border-line-light bg-bg-main p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Layers className="w-5 h-5 text-accent-primary" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-ink-main">
                  Proposed Conceptual Architecture
                </h2>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-surface-white border border-line-light text-ink-secondary">
                Conceptual Design Model · Distinct from Verified Stack
              </span>
            </div>
            <p className="text-sm text-ink-secondary max-w-3xl">
              To distinguish verified facts from architectural planning, the layers below illustrate how a backend system for {project.name} structures responsibilities cleanly.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {project.proposedArchitecture.map((tier, idx) => (
                <div
                  key={tier.layer}
                  className="rounded-2xl bg-surface-white border border-line-light p-5 space-y-2"
                >
                  <span className="font-mono text-xs text-accent-primary">
                    LAYER 0{idx + 1}
                  </span>
                  <h3 className="font-display font-bold text-base text-ink-main">
                    {tier.layer}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {tier.responsibility}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="bg-bg-main py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-main">
              Related Projects
            </h2>
            <Link
              to="/projects"
              className="text-sm font-semibold text-accent-primary hover:underline"
            >
              View all 10 projects
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel) => (
              <ProjectCard key={rel.slug} project={rel} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

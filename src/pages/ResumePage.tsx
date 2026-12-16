import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Download, MapPin, Printer } from 'lucide-react';
import { buildResumePlainText, PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { FLAT_SKILL_LABELS, SKILL_GROUPS } from '../data/skills';
import { CERTIFICATIONS } from '../data/achievements';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ToastBanner } from '../components/ui/ToastBanner';

export function ResumePage() {
  useDocumentMeta({
    title: `Résumé — ${PROFILE.fullName}`,
    description:
      'Print-ready professional résumé of Dhivyadharshini Ramesh — Aspiring Backend Developer (B.Tech IT 2028, 8.76 CGPA, 200 LeetCode, 10 Projects).',
  });

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2800);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = async () => {
    const text = buildResumePlainText(
      PROJECTS.map((p) => p.name),
      FLAT_SKILL_LABELS,
      CERTIFICATIONS.map((c) => `${c.provider} (${c.credentialType})`),
    );

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        notify('Résumé text copied to clipboard.');
      } else {
        notify('Clipboard API unavailable — select text directly to copy.');
      }
    } catch {
      notify('Could not access clipboard — please copy text manually.');
    }
  };

  return (
    <div className="bg-bg-main py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Controls Toolbar (hidden during print) */}
        <div className="no-print rounded-2xl border border-line-light bg-surface-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-[var(--shadow-card)]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-primary font-semibold">
              Recruiter-Ready Format
            </p>
            <p className="text-sm text-ink-secondary">
              Clean print-formatted résumé without motion or visual clutter.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-accent-primary text-white text-sm font-semibold hover:bg-accent-hover transition-colors"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-bg-main border border-line-light text-ink-main text-sm font-medium hover:border-accent-primary transition-colors"
            >
              <Copy className="w-4 h-4" aria-hidden="true" />
              <span>Copy Text</span>
            </button>
            {PROFILE.resumePdfUrl && (
              <a
                href={PROFILE.resumePdfUrl}
                download
                className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-bg-dark text-ink-light text-sm font-medium hover:bg-surface-dark transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            )}
          </div>
        </div>

        {/* Printable HTML Resume Sheet */}
        <article className="print-only-sheet rounded-3xl border border-line-light bg-surface-white p-6 sm:p-10 md:p-12 shadow-[var(--shadow-card)] space-y-8">
          {/* Top Identity Header */}
          <header className="border-b-2 border-ink-main pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink-main">
                {PROFILE.fullName}
              </h1>
              <p className="text-base sm:text-lg font-semibold text-accent-primary">
                {PROFILE.professionalTitle}
              </p>
            </div>
            <div className="text-sm text-ink-secondary space-y-1 sm:text-right">
              <p className="inline-flex sm:justify-end items-center gap-1.5">
                <MapPin className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </p>
              <p className="font-mono text-xs text-ink-secondary">
                {PROFILE.socialLinks.some((s) => s.url)
                  ? PROFILE.socialLinks
                      .filter((s) => s.url)
                      .map((s) => s.label)
                      .join(' · ')
                  : 'Contact channels configurable via portfolio profile'}
              </p>
            </div>
          </header>

          {/* Objective & Summary */}
          <section className="space-y-2.5">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-primary font-semibold">
              Career Objective &amp; Summary
            </h2>
            <p className="text-sm sm:text-base font-medium text-ink-main">
              {PROFILE.careerObjective}
            </p>
            <p className="text-sm text-ink-secondary leading-relaxed">
              {PROFILE.professionalSummary}
            </p>
          </section>

          {/* Education */}
          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-primary font-semibold">
              Education
            </h2>
            <div className="rounded-xl border border-line-light bg-bg-main/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-display font-bold text-base text-ink-main">
                  {PROFILE.education.degree}
                </h3>
                <p className="text-sm text-ink-secondary">
                  {PROFILE.education.institution}
                </p>
              </div>
              <div className="sm:text-right font-mono text-xs text-ink-main space-y-0.5">
                <p>Expected Graduation: {PROFILE.education.expectedGraduation}</p>
                <p className="font-semibold text-accent-primary">
                  Current CGPA: {PROFILE.education.cgpa}
                </p>
              </div>
            </div>
          </section>

          {/* Technical Skills */}
          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-primary font-semibold">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="rounded-xl border border-line-light p-3.5 text-sm"
                >
                  <p className="font-semibold text-ink-main">{group.title}</p>
                  <p className="text-ink-secondary mt-0.5">{group.items.join(', ')}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-primary font-semibold">
                Projects ({PROJECTS.length})
              </h2>
              <Link
                to="/projects"
                className="no-print text-xs font-semibold text-accent-primary hover:underline"
              >
                Explore Case Studies
              </Link>
            </div>
            <div className="space-y-3">
              {PROJECTS.map((project) => (
                <div
                  key={project.slug}
                  className="border-b border-line-light pb-3 last:border-b-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display font-bold text-base text-ink-main">
                      {project.name}
                    </h3>
                    <span className="font-mono text-[11px] uppercase text-ink-secondary">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-sm text-ink-secondary mt-0.5">
                    {project.shortDescription}
                  </p>
                  {project.verifiedFeatures.length > 0 && (
                    <p className="text-xs text-ink-main mt-1">
                      <strong>Features:</strong> {project.verifiedFeatures.join(' · ')}
                    </p>
                  )}
                  {project.confirmedTechStack.length > 0 && (
                    <p className="text-xs font-mono text-accent-primary mt-0.5">
                      Stack: {project.confirmedTechStack.join(', ')}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Problem Solving & Certifications */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-line-light">
            <section className="space-y-2">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-primary font-semibold">
                Problem Solving
              </h2>
              <p className="text-sm font-semibold text-ink-main">
                200 LeetCode problems solved
              </p>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Consistent practice focused on algorithms, data structures, and backend problem reasoning.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-primary font-semibold">
                Certifications (4 Providers)
              </h2>
              <ul className="space-y-1 text-sm text-ink-main">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.id} className="flex justify-between gap-2">
                    <span className="font-medium">{cert.provider}</span>
                    <span className="text-xs text-ink-secondary">{cert.credentialType}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </div>

      <ToastBanner message={toastMsg} tone="success" />
    </div>
  );
}

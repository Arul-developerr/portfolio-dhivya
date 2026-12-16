import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Download, MapPin, Printer } from 'lucide-react';
import { buildResumeText, PORTFOLIO_DATA } from '../data/portfolioData';
import { PROJECTS } from '../data/projects';
import { usePageSeo } from '../hooks/usePageSeo';
import { PageHeaderBanner } from '../components/PageHeaderBanner';

export function ResumePage() {
  usePageSeo({
    title: `Résumé — ${PORTFOLIO_DATA.owner.name}`,
    description:
      'Printable recruiter résumé of Dhivyadharshini Ramesh — Aspiring Backend Developer (B.Tech IT 2028, 8.76 CGPA, 200 LeetCode solved, 10 projects).',
  });

  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildResumeText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <div className="no-print">
        <PageHeaderBanner
          kicker="Curriculum Vitae"
          titleBefore="Recruiter-ready"
          titleItalic="résumé"
          subtitle="Structured academic, skills, certification, and project summary ready for print or PDF export."
          rightSlot={
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-orchid text-white text-sm font-medium hover:bg-orchid-hover transition-colors"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print / Save PDF</span>
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full glass-panel text-sm font-medium text-aubergine hover:border-orchid transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-orchid" aria-hidden="true" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-orchid" aria-hidden="true" />
                    <span>Copy Text</span>
                  </>
                )}
              </button>
              {PORTFOLIO_DATA.owner.resumePdfUrl ? (
                <a
                  href={PORTFOLIO_DATA.owner.resumePdfUrl}
                  download
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full glass-panel text-sm font-medium text-aubergine hover:border-orchid"
                >
                  <Download className="w-4 h-4 text-orchid" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              ) : (
                <span className="font-mono text-[11px] text-aubergine-muted px-2">
                  [PDF link placeholder]
                </span>
              )}
            </div>
          }
        />
      </div>

      <section className="py-10 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <article className="print-resume-sheet rounded-3xl glass-panel p-6 sm:p-10 md:p-12 space-y-8">
            <div className="border-b border-[var(--border-hairline)] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-aubergine">
                  {PORTFOLIO_DATA.owner.name}
                </h2>
                <p className="text-base font-medium text-orchid">{PORTFOLIO_DATA.owner.role}</p>
              </div>
              <div className="text-xs sm:text-sm text-aubergine-muted sm:text-right space-y-1">
                <p className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-orchid" aria-hidden="true" />
                  <span>{PORTFOLIO_DATA.owner.location}</span>
                </p>
                <p className="font-mono text-[11px]">
                  {PORTFOLIO_DATA.contact.email || '[Email placeholder — configure in portfolioData.ts]'}
                </p>
              </div>
            </div>

            <section className="space-y-2">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-gold-ink font-semibold">
                Career Objective &amp; Summary
              </h3>
              <p className="text-sm font-medium text-aubergine">
                {PORTFOLIO_DATA.about.careerObjective}
              </p>
              <p className="text-sm text-aubergine-muted leading-relaxed">
                {PORTFOLIO_DATA.about.bio}
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-gold-ink font-semibold">
                Education
              </h3>
              <div className="rounded-2xl border border-[var(--border-aubergine)] bg-canvas/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-aubergine">B.Tech Information Technology</p>
                  <p className="text-sm text-aubergine-muted">Excel Engineering College</p>
                </div>
                <div className="sm:text-right font-mono text-xs">
                  <p className="text-aubergine-muted">Expected Graduation: 2028</p>
                  <p className="font-semibold text-orchid">Current CGPA: 8.76</p>
                </div>
              </div>
            </section>

            <section className="space-y-2">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-gold-ink font-semibold">
                Technical Skills
              </h3>
              <p className="text-sm text-aubergine">
                {PORTFOLIO_DATA.skills.map((s) => s.name).join(' · ')}
              </p>
            </section>

            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-gold-ink font-semibold">
                  Projects (10)
                </h3>
                <Link to="/projects" className="no-print text-xs font-medium text-orchid hover:underline">
                  View gallery
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROJECTS.map((p) => (
                  <div
                    key={p.slug}
                    className="rounded-2xl border border-[var(--border-aubergine)] bg-canvas/65 p-3.5"
                  >
                    <p className="font-semibold text-sm text-aubergine">{p.title}</p>
                    <p className="text-xs text-aubergine-muted mt-0.5">{p.description}</p>
                    {p.tech.length > 0 && (
                      <p className="font-mono text-[11px] text-orchid mt-1">
                        {p.tech.join(', ')}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[var(--border-aubergine)]">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-gold-ink font-semibold">
                  Problem Solving
                </h3>
                <p className="text-sm font-medium text-aubergine mt-1">
                  200 LeetCode problems solved
                </p>
              </div>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-gold-ink font-semibold">
                  Certifications (4 Providers)
                </h3>
                <p className="text-sm text-aubergine mt-1">
                  {PORTFOLIO_DATA.achievements.certificates
                    .map((c) => `${c.provider} (${c.credentialType})`)
                    .join(' · ')}
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}

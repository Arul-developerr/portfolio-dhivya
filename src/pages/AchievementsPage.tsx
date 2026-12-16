import { useState } from 'react';
import { Award, CheckCircle2, ExternalLink, FileCheck2 } from 'lucide-react';
import { CERTIFICATIONS, CertificationEntry } from '../data/achievements';
import { PROFILE } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { MetricDisplay } from '../components/ui/MetricDisplay';
import { SectionHeading } from '../components/ui/SectionHeading';
import { AccessibleDialog } from '../components/ui/AccessibleDialog';
import { ButtonLink } from '../components/ui/ButtonLink';

export function AchievementsPage() {
  useDocumentMeta({
    title: `Achievements & Certifications — ${PROFILE.fullName}`,
    description:
      'Academic CGPA (8.76), 200 LeetCode problems solved, 10 software projects, and certifications across NPTEL, Oracle, IBM, and HackerRank.',
  });

  const [selectedCert, setSelectedCert] = useState<CertificationEntry | null>(null);

  return (
    <div>
      {/* Header & Metrics */}
      <section className="bg-bg-main bg-tech-grid-light border-b border-line-light py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-primary font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-coral" aria-hidden="true" />
              <span>Verified Milestones &amp; Credentials</span>
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink-main">
              Academic metrics &amp;{' '}
              <span className="font-editorial-italic font-normal text-accent-primary">
                certifications
              </span>
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              Verified academic standing, problem-solving consistency, built projects, and online certification providers.
            </p>
          </div>

          <MetricDisplay metrics={PROFILE.metrics} tone="light" />
        </div>
      </section>

      {/* Certifications Directory */}
      <section className="bg-surface-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            label="Certification Providers"
            title="Four confirmed learning and assessment platforms"
            italicWord="confirmed"
            subtitle="Select any provider below to inspect confirmed status. Certificate document previews open automatically when files are attached."
            action={
              <ButtonLink to="/resume" variant="secondary" icon="resume">
                View in Résumé
              </ButtonLink>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CERTIFICATIONS.map((cert, idx) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="group text-left rounded-2xl border border-line-light bg-bg-main/60 hover:bg-surface-white hover:border-accent-primary hover:shadow-[var(--shadow-card-hover)] p-6 sm:p-7 transition-all duration-200 flex items-start justify-between gap-4 min-h-[112px]"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-accent-primary font-semibold">
                      0{idx + 1}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink-secondary">
                      {cert.credentialType}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-ink-main group-hover:text-accent-primary transition-colors">
                    {cert.provider}
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {cert.summary}
                  </p>
                </div>
                <div className="w-11 h-11 rounded-xl bg-surface-white border border-line-light text-accent-primary flex items-center justify-center shrink-0 group-hover:bg-accent-primary group-hover:text-white transition-colors">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Certificate Dialog */}
      <AccessibleDialog
        open={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        title={selectedCert?.provider ?? ''}
        subtitle={selectedCert?.credentialType}
      >
        {selectedCert && (
          <div className="space-y-5">
            <div className="rounded-xl bg-bg-main border border-line-light p-4 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-accent-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-ink-main">
                  Confirmed Credential Provider
                </p>
                <p className="text-sm text-ink-secondary mt-1">
                  {selectedCert.summary}
                </p>
              </div>
            </div>

            {selectedCert.fileUrl ? (
              <div className="space-y-3">
                <a
                  href={selectedCert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full bg-accent-primary text-white text-sm font-semibold hover:bg-accent-hover"
                >
                  <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                  <span>Open / Download Certificate File</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-line-light p-4 text-sm text-ink-secondary">
                No downloadable certificate PDF or image asset has been attached to this portfolio entry yet. Provider confirmation is preserved accurately without fabricated verification IDs.
              </div>
            )}
          </div>
        )}
      </AccessibleDialog>
    </div>
  );
}

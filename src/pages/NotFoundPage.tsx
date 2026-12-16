import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, FolderKanban } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta({
    title: `Page Not Found (404) — ${PROFILE.fullName}`,
    description: 'The requested portfolio route could not be found.',
  });

  return (
    <section className="bg-bg-main bg-tech-grid-light py-24 sm:py-32 px-4">
      <div className="max-w-2xl mx-auto rounded-3xl border border-line-light bg-surface-white p-8 sm:p-12 text-center shadow-[var(--shadow-card)] space-y-6">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent-coral-ink font-semibold">
          <span className="w-2 h-2 rounded-full bg-accent-coral" aria-hidden="true" />
          <span>404 · Route Not Found</span>
        </div>

        <h1 className="font-display text-5xl sm:text-6xl font-bold text-ink-main tracking-tight">
          Endpoint{' '}
          <span className="font-editorial-italic font-normal text-accent-primary">
            unavailable
          </span>
        </h1>

        <p className="text-base text-ink-secondary max-w-md mx-auto leading-relaxed">
          The page you requested does not match any active route in {PROFILE.fullName}’s portfolio.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-accent-primary text-white text-sm font-semibold hover:bg-accent-hover transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-full border border-line-light bg-bg-main text-ink-main text-sm font-medium hover:border-accent-primary transition-colors"
          >
            <FolderKanban className="w-4 h-4" aria-hidden="true" />
            <span>View 10 Projects</span>
          </Link>
          <Link
            to="/resume"
            className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-full border border-line-light bg-bg-main text-ink-main text-sm font-medium hover:border-accent-primary transition-colors"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Open Résumé</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

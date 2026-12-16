import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-line-light bg-surface-white p-10 text-center max-w-lg mx-auto my-8">
      <div className="w-12 h-12 rounded-xl bg-bg-main border border-line-light text-accent-primary flex items-center justify-center mx-auto mb-4">
        <SearchX className="w-6 h-6" aria-hidden="true" />
      </div>
      <h3 className="text-xl font-semibold text-ink-main">{title}</h3>
      <p className="mt-2 text-sm text-ink-secondary leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex items-center justify-center min-h-[44px] px-5 rounded-full bg-accent-primary text-white text-sm font-semibold hover:bg-accent-hover transition-colors duration-150"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

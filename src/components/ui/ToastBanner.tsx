import { CheckCircle2, Info } from 'lucide-react';

interface ToastBannerProps {
  message: string | null;
  tone?: 'info' | 'success';
}

export function ToastBanner({ message, tone = 'info' }: ToastBannerProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[130] w-[calc(100%-2rem)] max-w-md pointer-events-none"
    >
      <div className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl bg-bg-dark text-ink-light border border-line-dark shadow-xl">
        {tone === 'success' ? (
          <CheckCircle2 className="w-5 h-5 text-accent-secondary shrink-0" aria-hidden="true" />
        ) : (
          <Info className="w-5 h-5 text-accent-coral shrink-0" aria-hidden="true" />
        )}
        <p className="text-sm font-medium">{message}</p>
      </div>
    </div>
  );
}

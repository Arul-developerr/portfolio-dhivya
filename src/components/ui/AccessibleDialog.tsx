import { ReactNode, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface AccessibleDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function AccessibleDialog({
  open,
  onClose,
  title,
  subtitle,
  children,
}: AccessibleDialogProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = 'hidden';
      window.setTimeout(() => closeBtnRef.current?.focus(), 20);
    } else {
      document.body.style.overflow = '';
      previousFocusRef.current?.focus();
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-bg-dark/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="accessible-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-xl bg-surface-white text-ink-main rounded-t-3xl sm:rounded-2xl border border-line-light shadow-2xl max-h-[88vh] overflow-y-auto p-6 md:p-8">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-line-light">
          <div>
            {subtitle && (
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-primary mb-1">
                {subtitle}
              </p>
            )}
            <h2 id="accessible-dialog-title" className="text-2xl font-bold text-ink-main">
              {title}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full border border-line-light text-ink-main hover:bg-bg-main transition-colors duration-150"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <div className="pt-5">{children}</div>
      </div>
    </div>
  );
}

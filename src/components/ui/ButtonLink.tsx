import { Link } from 'react-router-dom';
import { ArrowUpRight, FileText } from 'lucide-react';
import { ReactNode } from 'react';

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'dark' | 'ghost';
  className?: string;
  icon?: 'arrow' | 'resume' | 'none';
}

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  className = '',
  icon = 'arrow',
}: ButtonLinkProps) {
  const styles: Record<NonNullable<ButtonLinkProps['variant']>, string> = {
    primary:
      'bg-accent-primary text-white hover:bg-accent-hover shadow-[0_10px_24px_-8px_rgba(53,72,244,0.45)]',
    secondary:
      'bg-surface-white text-ink-main border border-line-light hover:border-accent-primary hover:text-accent-primary',
    dark: 'bg-bg-dark text-ink-light hover:bg-surface-dark border border-line-dark',
    ghost:
      'bg-transparent text-ink-light border border-line-dark hover:border-accent-secondary hover:text-accent-secondary',
  };

  return (
    <Link
      to={to}
      className={`group inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-150 active:scale-[0.98] ${styles[variant]} ${className}`}
    >
      <span>{children}</span>
      {icon === 'arrow' && (
        <ArrowUpRight
          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
      {icon === 'resume' && <FileText className="w-4 h-4" aria-hidden="true" />}
    </Link>
  );
}

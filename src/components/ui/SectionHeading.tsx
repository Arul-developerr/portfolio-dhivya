import { ReactNode } from 'react';

interface SectionHeadingProps {
  label?: string;
  title: string;
  italicWord?: string;
  subtitle?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  action?: ReactNode;
}

export function SectionHeading({
  label,
  title,
  italicWord,
  subtitle,
  tone = 'light',
  align = 'left',
  action,
}: SectionHeadingProps) {
  const isDark = tone === 'dark';
  const words = title.split(' ');

  return (
    <div
      className={`flex flex-col gap-4 ${
        align === 'center'
          ? 'items-center text-center mx-auto max-w-3xl'
          : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={align === 'center' ? 'flex flex-col items-center' : 'max-w-3xl'}>
        {label && (
          <p
            className={`font-mono text-xs uppercase tracking-[0.18em] flex items-center gap-2.5 mb-3 ${
              isDark ? 'text-accent-secondary' : 'text-ink-secondary'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-accent-coral shrink-0" aria-hidden="true" />
            <span>{label}</span>
          </p>
        )}
        <h2
          className={`display-section font-semibold ${
            isDark ? 'text-ink-light' : 'text-ink-main'
          }`}
        >
          {words.map((word, idx) => {
            const stripped = word.replace(/[.,!?:;]/g, '');
            const match =
              italicWord && stripped.toLowerCase() === italicWord.toLowerCase();
            return (
              <span key={`${word}-${idx}`}>
                {match ? (
                  <span
                    className={`font-editorial-italic font-normal ${
                      isDark ? 'text-accent-secondary' : 'text-accent-primary'
                    }`}
                  >
                    {word}
                  </span>
                ) : (
                  word
                )}
                {idx < words.length - 1 ? ' ' : ''}
              </span>
            );
          })}
        </h2>
        {subtitle && (
          <p
            className={`mt-4 text-base md:text-lg leading-relaxed max-w-[60ch] ${
              isDark ? 'text-ink-mutedDark' : 'text-ink-secondary'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

interface PageHeaderBannerProps {
  kicker: string;
  titleBefore: string;
  titleItalic: string;
  titleAfter?: string;
  subtitle: string;
  rightSlot?: ReactNode;
}

export function PageHeaderBanner({
  kicker,
  titleBefore,
  titleItalic,
  titleAfter = '',
  subtitle,
  rightSlot,
}: PageHeaderBannerProps) {
  const { prefersReducedMotion } = useDeviceCapabilities();

  return (
    <section className="pt-24 sm:pt-28 pb-10 sm:pb-14 border-b border-[var(--border-hairline)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="space-y-3 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-ink font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orchid" aria-hidden="true" />
              <span>{kicker}</span>
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-aubergine leading-[1.04]">
              {titleBefore}{' '}
              <em className="italic font-normal brand-gradient-text">{titleItalic}</em>
              {titleAfter ? ` ${titleAfter}` : ''}
            </h1>
            <p className="text-base sm:text-lg text-aubergine-muted leading-relaxed max-w-[60ch]">
              {subtitle}
            </p>
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </motion.div>
      </div>
    </section>
  );
}

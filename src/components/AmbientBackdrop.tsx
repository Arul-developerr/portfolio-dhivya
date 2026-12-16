import { useRef } from 'react';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { useInViewport } from '../hooks/useInViewport';

export function AmbientBackdrop() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInViewport(ref);
  const { isLowEnd } = useDeviceCapabilities();

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`fixed inset-0 -z-20 pointer-events-none overflow-hidden ${
        !inView ? 'aurora-paused' : ''
      }`}
    >
      {/* Subtle paper/editorial texture */}
      <div className="absolute inset-0 grain-overlay opacity-70" />

      {/* Drifting soft aurora orbs */}
      <div
        className="aurora-orb absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full opacity-70"
        style={{
          background: 'radial-gradient(circle, var(--bg-mesh-blush) 0%, transparent 70%)',
        }}
      />
      <div
        className="aurora-orb absolute top-[32%] -right-24 w-[460px] h-[460px] rounded-full opacity-65"
        style={{
          animationDelay: '-5s',
          background: 'radial-gradient(circle, var(--bg-mesh-lavender) 0%, transparent 70%)',
        }}
      />
      {!isLowEnd && (
        <div
          className="aurora-orb absolute bottom-[-8%] left-[24%] w-[400px] h-[400px] rounded-full opacity-60"
          style={{
            animationDelay: '-10s',
            background: 'radial-gradient(circle, var(--bg-mesh-peach) 0%, transparent 70%)',
          }}
        />
      )}

      {/* Subtle gold hairline sparkles & drifting petals (sparse, paused offscreen) */}
      {!isLowEnd && (
        <>
          <svg
            className="aurora-orb absolute top-28 right-[14%] w-5 h-5 text-gold opacity-60"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2L13.9 9.1L21 11L13.9 12.9L12 20L10.1 12.9L3 11L10.1 9.1L12 2Z" />
          </svg>
          <svg
            className="aurora-orb aurora-orb-slow absolute top-[38%] left-[7%] w-4 h-4 text-rose opacity-35"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2C14.8 6.4 17.5 10.6 17.5 14.5C17.5 17.8 15 20.5 12 20.5C9 20.5 6.5 17.8 6.5 14.5C6.5 10.6 9.2 6.4 12 2Z" />
          </svg>
          <svg
            className="aurora-orb aurora-orb-reverse absolute bottom-[22%] right-[9%] w-3.5 h-3.5 text-lavender opacity-45"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 3L13.5 9.5L20 11L13.5 12.5L12 19L10.5 12.5L4 11L10.5 9.5L12 3Z" />
          </svg>
        </>
      )}
    </div>
  );
}

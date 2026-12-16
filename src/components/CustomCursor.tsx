import { useEffect, useRef } from 'react';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

export function CustomCursor() {
  const { enableCursor } = useDeviceCapabilities();
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!enableCursor) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');

    let tx = -100;
    let ty = -100;
    let rx = -100;
    let ry = -100;
    let hovering = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.opacity = '1';
        dotRef.current.style.transform = `translate3d(${tx - 4}px, ${ty - 4}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = '1';
      }
      const el = e.target as HTMLElement | null;
      hovering = Boolean(el?.closest('a, button, input, textarea, [data-cursor="grow"]'));
    };

    const tick = () => {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx - 20}px, ${ry - 20}px, 0) scale(${
          hovering ? 1.55 : 1
        })`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [enableCursor]);

  if (!enableCursor) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[150] pointer-events-none">
      <div
        ref={ringRef}
        style={{
          opacity: 0,
          boxShadow: '0 0 22px rgba(194, 65, 127, 0.28)',
        }}
        className="w-10 h-10 rounded-full border border-gold/85 bg-orchid/10"
      />
      <div
        ref={dotRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-orchid"
      />
    </div>
  );
}

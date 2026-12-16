import { useEffect, useState } from 'react';

export interface DeviceCapabilities {
  isLowEnd: boolean;
  prefersReducedMotion: boolean;
  isTouchDevice: boolean;
  enable3D: boolean;
  enablePhysics: boolean;
  enableCursor: boolean;
  enableGlassBlur: boolean;
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia?.('(pointer: coarse)').matches ||
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0
    );
  });

  const [isLowHardware] = useState<boolean>(() => {
    if (typeof navigator === 'undefined') return false;
    const cores = navigator.hardwareConcurrency ?? 8;
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    return cores <= 4 || mem <= 4;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqPointer = window.matchMedia('(pointer: coarse)');

    const onMotion = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    const onPointer = (e: MediaQueryListEvent) => setIsTouchDevice(e.matches);

    mqMotion.addEventListener('change', onMotion);
    mqPointer.addEventListener('change', onPointer);
    return () => {
      mqMotion.removeEventListener('change', onMotion);
      mqPointer.removeEventListener('change', onPointer);
    };
  }, []);

  const isLowEnd = isLowHardware || prefersReducedMotion;

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('low-end', isLowEnd);
  }, [isLowEnd]);

  return {
    isLowEnd,
    prefersReducedMotion,
    isTouchDevice,
    enable3D: !isLowEnd,
    enablePhysics: !isLowEnd,
    enableCursor: !isTouchDevice && !isLowEnd,
    enableGlassBlur: !isLowEnd,
  };
}

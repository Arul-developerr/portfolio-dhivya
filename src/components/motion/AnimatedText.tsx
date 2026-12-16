import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  accentWord?: string;
  delay?: number;
  scrollTriggered?: boolean;
}

/**
 * Editorial masked word reveal that keeps text readable in DOM at all times
 * and gracefully skips spatial motion under prefers-reduced-motion.
 */
export function AnimatedText({
  text,
  as: Tag = 'h2',
  className = '',
  accentWord,
  delay = 0,
  scrollTriggered = true,
}: AnimatedTextProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const words = el.querySelectorAll<HTMLElement>('[data-word]');
    if (!words.length) return;

    const ctx = gsap.context(() => {
      gsap.from(words, {
        yPercent: 95,
        opacity: 0,
        duration: 0.56,
        stagger: 0.032,
        delay,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        ...(scrollTriggered
          ? {
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                once: true,
              },
            }
          : {}),
      });
    }, el);

    return () => ctx.revert();
  }, [delay, reducedMotion, scrollTriggered, text]);

  const tokens = text.split(' ');

  return (
    <Tag ref={containerRef as never} className={className}>
      {tokens.map((word, idx) => {
        const cleanWord = word.replace(/[.,!?:;]/g, '');
        const isAccent =
          accentWord && cleanWord.toLowerCase() === accentWord.toLowerCase();
        return (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0">
            <span
              data-word
              className={`inline-block ${
                isAccent ? 'font-editorial-italic text-accent-primary dark:text-accent-secondary' : ''
              }`}
            >
              {word}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}

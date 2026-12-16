import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, FileText, MapPin } from 'lucide-react';
import { MonogramMark } from '../brand/MonogramMark';
import { PROFILE } from '../../data/profile';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = footerRef.current;
    if (!el || reducedMotion) return;

    const inner = el.querySelector<HTMLElement>('[data-footer-reveal]');
    if (!inner) return;

    const ctx = gsap.context(() => {
      gsap.from(inner, {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 96%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  const year = new Date().getFullYear();

  return (
    <footer
      ref={footerRef}
      className="bg-bg-dark text-ink-light border-t border-line-dark relative overflow-hidden"
    >
      <div
        data-footer-reveal
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-line-dark">
          {/* Identity Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <MonogramMark size={42} variant="dark" />
              <div>
                <p className="font-display font-bold text-lg text-ink-light">
                  {PROFILE.fullName}
                </p>
                <p className="text-sm text-accent-secondary">
                  {PROFILE.professionalTitle}
                </p>
              </div>
            </div>
            <p className="text-sm text-ink-mutedDark max-w-md leading-relaxed">
              {PROFILE.careerObjective}
            </p>
            <p className="inline-flex items-center gap-2 text-xs font-mono text-ink-mutedDark">
              <MapPin className="w-3.5 h-3.5 text-accent-coral" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </p>
          </div>

          {/* Navigation Column 1 */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-secondary">
              Explore
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-ink-mutedDark hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-ink-mutedDark hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-ink-mutedDark hover:text-white transition-colors">
                  Projects (10)
                </Link>
              </li>
              <li>
                <Link to="/showcase" className="text-ink-mutedDark hover:text-white transition-colors">
                  Showcase
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation Column 2 */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-secondary">
              Engineering
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/skills" className="text-ink-mutedDark hover:text-white transition-colors">
                  Technical Skills
                </Link>
              </li>
              <li>
                <Link to="/journey" className="text-ink-mutedDark hover:text-white transition-colors">
                  Learning Journey
                </Link>
              </li>
              <li>
                <Link to="/achievements" className="text-ink-mutedDark hover:text-white transition-colors">
                  Achievements
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-ink-mutedDark hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Résumé & Links Column */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-secondary">
              Connect &amp; Résumé
            </h2>
            <div className="flex flex-col gap-2.5">
              <Link
                to="/resume"
                className="inline-flex items-center justify-between min-h-[44px] px-4 rounded-xl bg-accent-primary text-white text-sm font-semibold hover:bg-accent-hover transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  View Résumé
                </span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-between min-h-[44px] px-4 rounded-xl bg-surface-dark border border-line-dark text-ink-light text-sm font-medium hover:border-accent-secondary transition-colors"
              >
                <span>Collaboration &amp; Links</span>
                <ArrowUpRight className="w-4 h-4 text-accent-secondary" aria-hidden="true" />
              </Link>
            </div>
            <p className="text-xs text-ink-mutedDark leading-relaxed pt-1">
              {PROFILE.socialLinks.some((l) => l.url)
                ? 'Configured social links are live on Contact.'
                : 'External GitHub, LinkedIn, and Email links are configurable via profile settings.'}
            </p>
          </div>
        </div>

        {/* Bottom signature bar */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-display font-bold text-2xl sm:text-3xl md:text-4xl tracking-tight text-ink-light/95">
              {PROFILE.fullName}
              <span className="text-accent-coral">.</span>
            </p>
            <p className="font-mono text-xs text-ink-mutedDark mt-1">
              {PROFILE.education.degree} · {PROFILE.education.institution} ({PROFILE.education.expectedGraduation})
            </p>
          </div>
          <p className="font-mono text-xs text-ink-mutedDark">
            © {year} {PROFILE.fullName}
          </p>
        </div>
      </div>
    </footer>
  );
}

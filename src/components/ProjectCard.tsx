import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';

interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const { isLowEnd, isTouchDevice, prefersReducedMotion } = useDeviceCapabilities();
  const enableTilt = !isLowEnd && !isTouchDevice;
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!enableTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 7, ry: nx * 7, px: nx * 10, py: ny * 10 });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0, px: 0, py: 0 });

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: prefersReducedMotion ? 0 : Math.min(0.35, index * 0.045),
        duration: 0.42,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Link
        to={`/projects/${project.slug}`}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={
          enableTilt
            ? {
                transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition:
                  tilt.rx === 0 && tilt.ry === 0
                    ? 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1)'
                    : 'transform 80ms linear',
              }
            : undefined
        }
        className="group shine-sweep block rounded-3xl glass-panel overflow-hidden border border-[var(--border-hairline)] hover:border-orchid transition-colors h-full flex flex-col"
      >
        <motion.div
          layoutId={
            prefersReducedMotion ? undefined : `project-cover-${project.slug}`
          }
          className="relative overflow-hidden aspect-[16/10] bg-elevated"
        >
          <img
            src={project.thumbImage}
            alt={`${project.title} laptop and mobile preview`}
            width={800}
            height={500}
            loading="lazy"
            style={
              enableTilt
                ? {
                    transform: `scale(1.04) translate3d(${tilt.px * -0.6}px, ${tilt.py * -0.6}px, 0)`,
                    transition:
                      tilt.px === 0 ? 'transform 450ms ease' : 'transform 90ms linear',
                  }
                : undefined
            }
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </motion.div>

        <div className="p-6 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs font-mono">
              <span className="uppercase tracking-[0.14em] text-orchid font-medium">
                {project.category}
              </span>
              <span className="text-gold-ink">
                #{String(project.index).padStart(2, '0')}
              </span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-aubergine group-hover:text-orchid transition-colors">
              {project.title}
            </h3>

            <p className="text-sm text-aubergine-muted leading-relaxed">
              {project.description}
            </p>

            {project.tech.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-[var(--border-hairline)] bg-canvas/85 text-aubergine"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[var(--border-aubergine)] flex items-center justify-between text-sm font-medium text-aubergine">
            <span className="group-hover:text-orchid transition-colors">View project</span>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-canvas border border-[var(--border-hairline)] text-orchid transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:bg-orchid group-hover:text-white">
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

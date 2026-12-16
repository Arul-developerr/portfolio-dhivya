import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { ProjectItem } from '../../data/projects';
import { ProjectCover } from './ProjectCover';

interface ProjectCardProps {
  project: ProjectItem;
  featuredStyle?: boolean;
}

export function ProjectCard({ project, featuredStyle = false }: ProjectCardProps) {
  return (
    <article className="group flex flex-col rounded-2xl border border-line-light bg-surface-white overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:border-accent-primary/50 transition-all duration-200">
      <Link
        to={`/projects/${project.slug}`}
        className="block overflow-hidden focus-visible:outline-none"
        aria-label={`Inspect ${project.name} case study`}
      >
        <div className="overflow-hidden">
          <ProjectCover
            project={project}
            className={`w-full transition-transform duration-300 group-hover:scale-[1.03] ${
              featuredStyle ? 'aspect-[16/10]' : 'aspect-[16/10]'
            }`}
          />
        </div>
      </Link>

      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-primary font-semibold">
              {project.category}
            </span>
            <span className="font-mono text-xs text-ink-secondary tabular-nums">
              #{String(project.index).padStart(2, '0')}
            </span>
          </div>

          <h3 className="font-display text-2xl font-bold text-ink-main group-hover:text-accent-primary transition-colors duration-150">
            <Link to={`/projects/${project.slug}`}>{project.name}</Link>
          </h3>

          <p className="text-sm text-ink-secondary leading-relaxed">
            {project.shortDescription}
          </p>

          {project.confirmedTechStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.confirmedTechStack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-bg-main text-ink-main border border-line-light"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-line-light flex items-center justify-between gap-3 flex-wrap">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-accent-primary hover:text-accent-hover transition-colors"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <div className="flex items-center gap-2">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[40px] px-3 rounded-full border border-line-light text-xs font-medium text-ink-main hover:border-accent-primary"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[40px] px-3 rounded-full border border-line-light text-xs font-medium text-ink-main hover:border-accent-primary"
              >
                <span>GitHub</span>
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

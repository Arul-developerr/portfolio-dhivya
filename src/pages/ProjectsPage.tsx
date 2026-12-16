import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { PROJECT_CATEGORIES, ProjectCategory, PROJECTS } from '../data/projects';
import { PROFILE } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ProjectCard } from '../components/projects/ProjectCard';
import { EmptyState } from '../components/ui/EmptyState';
import { ButtonLink } from '../components/ui/ButtonLink';

export function ProjectsPage() {
  useDocumentMeta({
    title: `Projects (10) — ${PROFILE.fullName}`,
    description:
      'Complete searchable catalogue of ten software and AI projects by Dhivyadharshini Ramesh across AI, Public Safety, Management, and Community domains.',
  });

  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = [
        project.name,
        project.category,
        project.shortDescription,
        project.objective,
        ...project.verifiedFeatures,
        ...project.confirmedTechStack,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [selectedCategory, searchQuery]);

  const clearFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-bg-main bg-tech-grid-light border-b border-line-light py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-primary font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent-coral" aria-hidden="true" />
                <span>Complete Catalogue · 10 Systems</span>
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink-main">
                All ten{' '}
                <span className="font-editorial-italic font-normal text-accent-primary">
                  projects
                </span>
              </h1>
              <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
                Explore projects spanning AI citizen assistance, fake job risk analysis, public safety alerts, campus and clinic management, and community coordination.
              </p>
            </div>
            <ButtonLink to="/showcase" variant="secondary" icon="arrow">
              Open Interactive Showcase
            </ButtonLink>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="rounded-2xl bg-surface-white border border-line-light p-4 sm:p-5 shadow-[var(--shadow-card)] space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Search Box */}
              <div className="relative flex-1 max-w-md">
                <label htmlFor="project-search-input" className="sr-only">
                  Search projects by name, feature, or technology
                </label>
                <Search
                  className="w-4 h-4 text-ink-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="project-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by project, feature, or stack (e.g. React, Flood)..."
                  className="w-full min-h-[46px] pl-10 pr-10 rounded-xl border border-line-light bg-bg-main text-sm text-ink-main placeholder:text-ink-secondary focus:border-accent-primary focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center rounded-lg text-ink-secondary hover:text-ink-main"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Result Count & Reset */}
              <div className="flex items-center justify-between md:justify-end gap-3 text-sm">
                <span className="font-mono text-xs text-ink-secondary tabular-nums">
                  Showing <strong className="text-ink-main">{filteredProjects.length}</strong> of{' '}
                  {PROJECTS.length} projects
                </span>
                {(selectedCategory !== 'All' || searchQuery.trim() !== '') && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="min-h-[38px] px-3 rounded-full border border-line-light text-xs font-semibold text-accent-primary hover:bg-bg-main"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>

            {/* Category Filters (Horizontally scrollable container on small phones) */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex items-center gap-2 overflow-x-auto pb-1"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                const count =
                  category === 'All'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`shrink-0 inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full text-sm font-medium border transition-colors duration-150 ${
                      active
                        ? 'bg-accent-primary border-accent-primary text-white shadow-sm'
                        : 'bg-bg-main border-line-light text-ink-main hover:border-accent-primary/60'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`font-mono text-[11px] px-1.5 py-0.5 rounded-full ${
                        active ? 'bg-white/20 text-white' : 'bg-surface-white text-ink-secondary'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-surface-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No matching projects found"
              description={`No projects match "${searchQuery}" in the ${selectedCategory} category. Reset filters to inspect all ten projects.`}
              actionLabel="Reset all filters"
              onAction={clearFilters}
            />
          )}
        </div>
      </section>
    </div>
  );
}

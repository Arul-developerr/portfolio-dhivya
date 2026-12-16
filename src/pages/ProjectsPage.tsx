import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  CONFIRMED_TECH_FILTERS,
  PROJECT_CATEGORIES,
  ProjectCategory,
  PROJECTS,
} from '../data/projects';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { usePageSeo } from '../hooks/usePageSeo';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { ProjectCard } from '../components/ProjectCard';

export function ProjectsPage() {
  usePageSeo({
    title: `Projects (10) — ${PORTFOLIO_DATA.owner.name}`,
    description:
      'Gallery of all 10 projects by Dhivyadharshini Ramesh with category and technology filters.',
  });

  const [categoryFilter, setCategoryFilter] = useState<'All' | ProjectCategory>('All');
  const [techFilter, setTechFilter] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (categoryFilter !== 'All' && p.category !== categoryFilter) return false;
      if (techFilter !== 'All' && !p.tech.includes(techFilter)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q)) ||
        p.features.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [categoryFilter, techFilter, query]);

  const clearAll = () => {
    setCategoryFilter('All');
    setTechFilter('All');
    setQuery('');
  };

  return (
    <div>
      <PageHeaderBanner
        kicker="Selected Work · 10 Projects"
        titleBefore="Crafted"
        titleItalic="projects"
        titleAfter="catalogue"
        subtitle="Filter across domains or confirmed technology stack, or open any card for full problem, solution, features, and links."
        rightSlot={
          <Link
            to="/showcase"
            className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-full glass-panel text-sm font-medium text-aubergine hover:border-orchid transition-colors"
          >
            <span>Open 3D Showcase</span>
            <ArrowUpRight className="w-4 h-4 text-orchid" aria-hidden="true" />
          </Link>
        }
      />

      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Search + Category & Tech Stack Filters */}
          <div className="rounded-3xl glass-panel p-5 sm:p-6 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <label htmlFor="projects-search" className="sr-only">
                  Search projects
                </label>
                <Search
                  className="w-4 h-4 text-aubergine-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="projects-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects, features, or stack..."
                  className="w-full min-h-[44px] pl-10 pr-10 rounded-full border border-[var(--border-aubergine)] bg-canvas text-sm text-aubergine placeholder:text-aubergine-muted focus:border-orchid focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-aubergine-muted hover:text-aubergine"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3 text-xs font-mono text-aubergine-muted">
                <span>
                  Showing <strong className="text-aubergine">{filtered.length}</strong> of{' '}
                  {PROJECTS.length}
                </span>
                {(categoryFilter !== 'All' || techFilter !== 'All' || query) && (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="px-3 py-1.5 rounded-full border border-[var(--border-hairline)] text-orchid hover:bg-orchid-blush/40"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <div
                role="group"
                aria-label="Filter by category"
                className="flex items-center gap-2 overflow-x-auto pb-1"
              >
                {PROJECT_CATEGORIES.map((cat) => {
                  const active = categoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCategoryFilter(cat)}
                      className={`shrink-0 min-h-[40px] px-4 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                        active
                          ? 'bg-orchid text-white border-orchid'
                          : 'bg-canvas/75 border-[var(--border-hairline)] text-aubergine-muted hover:text-aubergine'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div
                role="group"
                aria-label="Filter by confirmed tech stack"
                className="flex items-center gap-1.5 overflow-x-auto pb-1"
              >
                <span className="font-mono text-[11px] text-gold-ink uppercase mr-1 shrink-0">
                  Tech:
                </span>
                {['All', ...CONFIRMED_TECH_FILTERS].map((tech) => {
                  const active = techFilter === tech;
                  return (
                    <button
                      key={tech}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setTechFilter(tech)}
                      className={`shrink-0 min-h-[36px] px-3 rounded-full text-xs font-mono border transition-colors ${
                        active
                          ? 'bg-aubergine text-canvas border-aubergine'
                          : 'bg-canvas/60 border-[var(--border-aubergine)] text-aubergine-muted hover:text-aubergine'
                      }`}
                    >
                      {tech}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filtered.map((project, idx) => (
                <ProjectCard key={project.slug} project={project} index={idx} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl glass-panel p-10 text-center max-w-md mx-auto space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-aubergine">
                No matching projects
              </h2>
              <p className="text-sm text-aubergine-muted">
                No projects match your current filter combination. Clear filters to view all 10 projects.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="min-h-[44px] px-5 rounded-full bg-orchid text-white text-sm font-medium hover:bg-orchid-hover"
              >
                Show all 10 projects
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

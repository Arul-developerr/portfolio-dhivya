import { useState, KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Cpu, Database, Layers, LayoutGrid, Server } from 'lucide-react';
import { SKILL_NODES, SkillNode } from '../../data/skills';
import { PROJECTS } from '../../data/projects';

interface DataFlowSkillCanvasProps {
  compact?: boolean;
}

const LAYER_ORDER: Array<{
  role: SkillNode['layerRole'];
  title: string;
  icon: typeof Layers;
}> = [
  { role: 'interface', title: 'Frontend Layer', icon: LayoutGrid },
  { role: 'api', title: 'API Contract', icon: Server },
  { role: 'logic', title: 'Backend & Logic', icon: Cpu },
  { role: 'storage', title: 'Data & DBMS', icon: Database },
  { role: 'intelligence', title: 'AI Applications', icon: Layers },
];

export function DataFlowSkillCanvas({ compact = false }: DataFlowSkillCanvasProps) {
  const [selectedId, setSelectedId] = useState<string>('java');
  const selectedSkill =
    SKILL_NODES.find((s) => s.id === selectedId) ?? SKILL_NODES[0];

  const handleKeyNavigation = (e: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = SKILL_NODES[(currentIndex + 1) % SKILL_NODES.length];
      setSelectedId(next.id);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev =
        SKILL_NODES[(currentIndex - 1 + SKILL_NODES.length) % SKILL_NODES.length];
      setSelectedId(prev.id);
    }
  };

  const relatedProjects = PROJECTS.filter((p) =>
    selectedSkill.relatedProjectSlugs.includes(p.slug),
  );

  return (
    <div className="rounded-3xl border border-line-light bg-surface-white shadow-[var(--shadow-card)] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Interactive System Architecture Columns */}
        <div className="lg:col-span-8 p-5 sm:p-8 bg-bg-main/55 bg-tech-grid-light border-b lg:border-b-0 lg:border-r border-line-light">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-primary font-semibold">
                Interactive System Topology
              </p>
              <p className="text-sm text-ink-secondary mt-0.5">
                Select or use arrow keys on any technology node to inspect how layers connect.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-3">
            {LAYER_ORDER.map((layer) => {
              const Icon = layer.icon;
              const nodes = SKILL_NODES.filter((n) => n.layerRole === layer.role);
              return (
                <div
                  key={layer.role}
                  className="rounded-2xl bg-surface-white border border-line-light p-3.5 flex flex-col gap-2.5"
                >
                  <div className="flex items-center gap-2 pb-2 border-b border-line-light">
                    <Icon className="w-4 h-4 text-accent-primary shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary font-semibold">
                      {layer.title}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    {nodes.map((node) => {
                      const isSelected = node.id === selectedSkill.id;
                      const isConnected = selectedSkill.connectsTo.includes(node.id);
                      const globalIndex = SKILL_NODES.findIndex((s) => s.id === node.id);

                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setSelectedId(node.id)}
                          onKeyDown={(e) => handleKeyNavigation(e, globalIndex)}
                          aria-pressed={isSelected}
                          className={`w-full min-h-[44px] text-left px-3 py-2.5 rounded-xl border text-sm font-medium transition-all duration-150 flex items-center justify-between gap-2 ${
                            isSelected
                              ? 'bg-accent-primary text-white border-accent-primary shadow-md'
                              : isConnected
                                ? 'bg-accent-secondary/25 text-ink-main border-accent-primary/50'
                                : 'bg-bg-main text-ink-main border-line-light hover:border-accent-primary/50'
                          }`}
                        >
                          <span className="truncate">{node.name}</span>
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${
                              isSelected
                                ? 'bg-accent-coral'
                                : isConnected
                                  ? 'bg-accent-primary'
                                  : 'bg-line-light'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Node Details */}
        <div className="lg:col-span-4 p-6 sm:p-8 bg-bg-dark text-ink-light flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-secondary">
                {selectedSkill.categoryLabel}
              </span>
              <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-surface-dark border border-line-dark text-accent-coral">
                Active Node
              </span>
            </div>

            <h3 className="font-display text-3xl font-bold text-ink-light">
              {selectedSkill.name}
            </h3>

            <p className="text-sm text-ink-mutedDark leading-relaxed">
              {selectedSkill.summary}
            </p>

            <div className="rounded-xl bg-surface-dark border border-line-dark p-4 space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-secondary">
                Role in System Flow
              </p>
              <p className="text-sm text-ink-light leading-relaxed">
                {selectedSkill.systemConnection}
              </p>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mutedDark mb-2">
                Connected Technologies
              </p>
              <div className="flex flex-wrap gap-1.5">
                {selectedSkill.connectsTo.map((targetId) => {
                  const target = SKILL_NODES.find((n) => n.id === targetId);
                  if (!target) return null;
                  return (
                    <button
                      key={target.id}
                      type="button"
                      onClick={() => setSelectedId(target.id)}
                      className="min-h-[34px] px-3 py-1 rounded-full bg-surface-dark border border-line-dark text-xs font-mono text-accent-secondary hover:border-accent-secondary hover:text-white transition-colors"
                    >
                      {target.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {!compact && relatedProjects.length > 0 && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-mutedDark mb-2">
                  Related Projects
                </p>
                <div className="flex flex-wrap gap-2">
                  {relatedProjects.map((proj) => (
                    <Link
                      key={proj.slug}
                      to={`/projects/${proj.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-ink-light underline decoration-accent-primary underline-offset-4 hover:text-accent-secondary"
                    >
                      <span>{proj.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {compact && (
            <Link
              to="/skills"
              className="inline-flex items-center justify-between min-h-[46px] px-4 rounded-xl bg-accent-primary text-white text-sm font-semibold hover:bg-accent-hover transition-colors"
            >
              <span>Explore Full Skills Architecture</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

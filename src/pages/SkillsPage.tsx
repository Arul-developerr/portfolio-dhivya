import { lazy, Suspense, useState } from 'react';
import { Grid, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA, SkillItem } from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { usePageSeo } from '../hooks/usePageSeo';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { getSkillIcon } from '../components/skillIcons';

const SkillsMatterCanvas = lazy(() =>
  import('../components/SkillsMatterCanvas').then((m) => ({
    default: m.SkillsMatterCanvas,
  })),
);

const SKILL_GROUP_ORDER: SkillItem['group'][] = [
  'Programming',
  'Backend',
  'Databases',
  'Frontend',
  'Additional Areas',
];

export function SkillsPage() {
  usePageSeo({
    title: `Skills — ${PORTFOLIO_DATA.owner.name}`,
    description:
      'Interactive Matter.js physics skill bubbles and categorized backend, database, frontend, and problem-solving skills.',
  });

  const { enablePhysics } = useDeviceCapabilities();
  const [physicsOn, setPhysicsOn] = useState(true);
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(PORTFOLIO_DATA.skills[0]);

  const showPhysics = enablePhysics && physicsOn;

  return (
    <div>
      <PageHeaderBanner
        kicker="Technical Stack · Interactive Playground"
        titleBefore="The stack,"
        titleItalic="in your hands"
        subtitle={
          showPhysics
            ? 'Drag and toss the physics bubbles below, or switch to a calm structured grid.'
            : 'Select any technology card to inspect how it fits into backend and full-stack software.'
        }
        rightSlot={
          enablePhysics ? (
            <button
              type="button"
              onClick={() => setPhysicsOn((v) => !v)}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full glass-panel text-xs font-mono uppercase tracking-[0.14em] text-aubergine hover:border-orchid transition-colors"
            >
              {physicsOn ? (
                <>
                  <Grid className="w-4 h-4 text-orchid" aria-hidden="true" />
                  <span>Calm Grid View</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-orchid" aria-hidden="true" />
                  <span>Physics Bubbles</span>
                </>
              )}
            </button>
          ) : undefined
        }
      />

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Interactive Physics or Gentle Grid */}
          {showPhysics ? (
            <Suspense
              fallback={
                <div className="h-[420px] rounded-3xl glass-panel flex items-center justify-center font-mono text-xs text-aubergine-muted">
                  Loading physics playground...
                </div>
              }
            >
              <SkillsMatterCanvas
                selectedId={selectedSkill.id}
                onSelect={(skill) => setSelectedSkill(skill)}
              />
            </Suspense>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {PORTFOLIO_DATA.skills.map((skill) => {
                const Icon = getSkillIcon(skill.id);
                const active = skill.id === selectedSkill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    aria-pressed={active}
                    className={`min-h-[104px] rounded-3xl glass-panel p-5 text-left flex flex-col justify-between gap-2 transition-transform hover:-translate-y-0.5 ${
                      active
                        ? 'border-orchid ring-2 ring-orchid/30'
                        : 'hover:border-orchid'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <Icon className="w-4 h-4 text-orchid" aria-hidden="true" />
                      <span className="font-mono text-[10px] uppercase text-gold-ink">
                        {skill.group}
                      </span>
                    </div>
                    <span className="font-serif text-2xl font-semibold text-aubergine">
                      {skill.name}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Selected Skill Readout */}
          <div className="rounded-3xl glass-panel p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-orchid font-medium">
                {selectedSkill.group} · {selectedSkill.focusTag}
              </p>
              <h2 className="font-serif text-3xl font-semibold text-aubergine">
                {selectedSkill.name}
              </h2>
              <p className="text-sm sm:text-base text-aubergine-muted">
                {selectedSkill.summary}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 sm:max-w-sm justify-start sm:justify-end">
              {PORTFOLIO_DATA.skills.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSkill(s)}
                  className={`text-xs font-mono px-3 py-1 rounded-full border transition-colors ${
                    s.id === selectedSkill.id
                      ? 'bg-orchid text-white border-orchid'
                      : 'border-[var(--border-aubergine)] text-aubergine-muted hover:text-aubergine'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          {/* Categorized Skill Directory */}
          <div className="space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-aubergine">
              Categorized Skill Stack
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SKILL_GROUP_ORDER.map((group) => {
                const items = PORTFOLIO_DATA.skills.filter((s) => s.group === group);
                return (
                  <article key={group} className="rounded-3xl glass-panel p-6 space-y-4">
                    <h3 className="font-serif text-2xl font-semibold text-aubergine">
                      {group}
                    </h3>
                    <div className="space-y-3">
                      {items.map((item) => {
                        const Icon = getSkillIcon(item.id);
                        return (
                          <div
                            key={item.id}
                            className="rounded-2xl border border-[var(--border-aubergine)] bg-canvas/70 p-3.5 flex items-start justify-between gap-3"
                          >
                            <div className="flex items-start gap-2.5">
                              <Icon className="w-4 h-4 text-orchid shrink-0 mt-1" aria-hidden="true" />
                              <div>
                                <p className="font-medium text-sm text-aubergine">
                                  {item.name}
                                </p>
                                <p className="text-xs text-aubergine-muted mt-0.5">
                                  {item.summary}
                                </p>
                              </div>
                            </div>
                            <span className="shrink-0 font-mono text-[10px] uppercase px-2 py-0.5 rounded-full bg-orchid-blush text-orchid font-medium">
                              {item.focusTag}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

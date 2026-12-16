import { useState } from 'react';
import { Database, Globe, Server, ShieldAlert, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import { MonogramMark } from '../brand/MonogramMark';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface PipelineScenario {
  id: string;
  label: string;
  method: 'POST' | 'GET';
  route: string;
  clientLabel: string;
  serviceLabel: string;
  dataLabel: string;
  outputLabel: string;
}

const SCENARIOS: PipelineScenario[] = [
  {
    id: 'janaseva',
    label: 'JanaSeva Query',
    method: 'POST',
    route: '/api/v1/schemes/assist',
    clientLabel: 'Citizen query & eligibility context',
    serviceLabel: 'AI guidance & scheme matching rules',
    dataLabel: 'Schemes, deadlines & complaint logs',
    outputLabel: 'Matched schemes + escalation status',
  },
  {
    id: 'fakeguard',
    label: 'FakeGuard Score',
    method: 'POST',
    route: '/api/v1/jobs/analyze',
    clientLabel: 'Job posting description payload',
    serviceLabel: 'Indicator scan & 0–100 risk engine',
    dataLabel: 'MongoDB text record + SQL audit trail',
    outputLabel: 'Risk score (0–100) + explanation',
  },
  {
    id: 'flood',
    label: 'Flood Alert',
    method: 'GET',
    route: '/api/v1/flood-watch/status',
    clientLabel: 'Regional monitoring view request',
    serviceLabel: 'Risk evaluation & alert threshold check',
    dataLabel: 'Zone readings & historical status',
    outputLabel: 'Risk tier visualization + alerts',
  },
];

export function BackendPipelineDiagram() {
  const [activeIdx, setActiveIdx] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const active = SCENARIOS[activeIdx];

  const steps = [
    {
      id: 'client',
      title: 'Client Request',
      sub: `${active.method} ${active.route}`,
      detail: active.clientLabel,
      icon: Globe,
      tone: 'bg-surface-white text-ink-main border-line-light',
    },
    {
      id: 'api',
      title: 'REST API & Service Logic',
      sub: 'Java · Validation · Routing',
      detail: active.serviceLabel,
      icon: Server,
      tone: 'bg-accent-primary text-white border-accent-primary',
    },
    {
      id: 'db',
      title: 'Database & Persistence',
      sub: 'SQL · MongoDB · DBMS',
      detail: active.dataLabel,
      icon: Database,
      tone: 'bg-surface-dark text-ink-light border-line-dark',
    },
  ];

  return (
    <div className="relative rounded-3xl bg-bg-dark text-ink-light border border-line-dark p-4 sm:p-6 shadow-[var(--shadow-dark)] overflow-hidden">
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-tech-grid-dark pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 space-y-4">
        {/* Top panel bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-line-dark">
          <div className="flex items-center gap-3">
            <MonogramMark size={34} variant="dark" />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-secondary">
                Request Architecture Flow
              </p>
              <p className="text-xs text-ink-mutedDark">
                Illustrative end-to-end backend trace
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-full bg-surface-dark border border-line-dark text-accent-coral">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-coral" aria-hidden="true" />
            REST / DB Model
          </span>
        </div>

        {/* Scenario Switcher */}
        <div
          role="tablist"
          aria-label="Select backend flow scenario"
          className="flex flex-wrap gap-2"
        >
          {SCENARIOS.map((item, idx) => {
            const selected = idx === activeIdx;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveIdx(idx)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-full font-mono text-xs transition-all duration-150 border ${
                  selected
                    ? 'bg-accent-primary border-accent-primary text-white font-medium'
                    : 'bg-surface-dark/80 border-line-dark text-ink-mutedDark hover:text-white hover:border-accent-secondary/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Pipeline Nodes */}
        <div className="space-y-2.5">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={step.id}>
                <motion.div
                  layout={!reducedMotion}
                  transition={{ duration: 0.25 }}
                  className={`rounded-2xl border p-4 transition-colors ${
                    idx === 1
                      ? 'bg-accent-primary/20 border-accent-primary/70'
                      : 'bg-surface-dark/90 border-line-dark'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          idx === 1
                            ? 'bg-accent-primary text-white'
                            : 'bg-bg-dark text-accent-secondary border border-line-dark'
                        }`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display font-semibold text-sm text-ink-light">
                          {step.title}
                        </p>
                        <p className="font-mono text-[11px] text-accent-secondary break-all mt-0.5">
                          {step.sub}
                        </p>
                        <p className="text-xs text-ink-mutedDark mt-1.5 leading-relaxed">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-ink-mutedDark shrink-0">
                      0{idx + 1}
                    </span>
                  </div>
                </motion.div>

                {idx < steps.length - 1 && (
                  <div className="h-5 flex items-center justify-center relative" aria-hidden="true">
                    <div className="w-px h-full bg-line-dark relative overflow-hidden">
                      {!reducedMotion && (
                        <span className="absolute inset-x-0 top-0 h-2.5 bg-accent-coral rounded-full animate-pulse" />
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Output Response Strip */}
        <div className="rounded-xl bg-bg-dark/90 border border-line-dark px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {active.id === 'fakeguard' ? (
              <ShieldAlert className="w-4 h-4 text-accent-coral shrink-0" aria-hidden="true" />
            ) : (
              <Cpu className="w-4 h-4 text-accent-secondary shrink-0" aria-hidden="true" />
            )}
            <p className="font-mono text-xs text-ink-light truncate">
              Response: {active.outputLabel}
            </p>
          </div>
          <span className="font-mono text-[11px] text-accent-secondary shrink-0">200 OK</span>
        </div>
      </div>
    </div>
  );
}

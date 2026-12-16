import { useEffect, useRef } from 'react';
import Matter from 'matter-js';
import { Cpu } from 'lucide-react';
import { PORTFOLIO_DATA, SkillItem } from '../data/portfolioData';
import { useInViewport } from '../hooks/useInViewport';
import { getSkillIcon } from './skillIcons';

interface SkillsMatterCanvasProps {
  selectedId: string;
  onSelect: (skill: SkillItem) => void;
}

export function SkillsMatterCanvas({ selectedId, onSelect }: SkillsMatterCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const inView = useInViewport(containerRef, '100px');
  const runnerRef = useRef<Matter.Runner | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;
    const radius = Math.max(
      42,
      Math.min(56, Math.sqrt((width * height * 0.42) / PORTFOLIO_DATA.skills.length / Math.PI)),
    );

    const engine = Matter.Engine.create({ gravity: { x: 0, y: 0.72, scale: 0.001 } });

    const wallOpts = { isStatic: true, restitution: 0.78, friction: 0.04 };
    const walls = [
      Matter.Bodies.rectangle(width / 2, height + 30, width + 100, 60, wallOpts),
      Matter.Bodies.rectangle(width / 2, -30, width + 100, 60, wallOpts),
      Matter.Bodies.rectangle(-30, height / 2, 60, height + 100, wallOpts),
      Matter.Bodies.rectangle(width + 30, height / 2, 60, height + 100, wallOpts),
    ];

    const bodies = PORTFOLIO_DATA.skills.map((_, idx) => {
      const cols = Math.max(2, Math.floor(width / (radius * 2.5)));
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const jitterX = ((idx * 37) % 42) - 21;
      const jitterY = ((idx * 53) % 36) - 18;
      const x = radius + 40 + col * ((width - radius * 2 - 60) / Math.max(1, cols - 1)) + jitterX;
      const y = radius + 38 + row * (radius * 2.15) + jitterY;

      const body = Matter.Bodies.circle(
        Math.min(width - radius - 12, Math.max(radius + 12, x)),
        Math.min(height - radius - 12, Math.max(radius + 12, y)),
        radius,
        { restitution: 0.78, friction: 0.03, frictionAir: 0.012, density: 0.002 },
      );
      Matter.Body.setVelocity(body, {
        x: (idx % 2 === 0 ? 1 : -1) * (1.2 + (idx % 3) * 0.6),
        y: 1.5 + (idx % 3) * 0.8,
      });
      return body;
    });

    const mouse = Matter.Mouse.create(container);
    const wheelListener = (mouse as unknown as { mousewheel?: (e: Event) => void }).mousewheel;
    if (wheelListener) mouse.element.removeEventListener('wheel', wheelListener);

    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: { stiffness: 0.22, render: { visible: false } },
    });

    Matter.World.add(engine.world, [...walls, ...bodies, mouseConstraint]);

    const runner = Matter.Runner.create();
    runnerRef.current = runner;
    Matter.Runner.run(runner, engine);

    let raf = 0;
    const sync = () => {
      bodies.forEach((body, idx) => {
        const el = nodeRefs.current[idx];
        if (!el) return;
        const size = radius * 2;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.transform = `translate3d(${body.position.x - radius}px, ${body.position.y - radius}px, 0) rotate(${body.angle.toFixed(3)}rad)`;
      });
      raf = requestAnimationFrame(sync);
    };
    raf = requestAnimationFrame(sync);

    return () => {
      cancelAnimationFrame(raf);
      Matter.Runner.stop(runner);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }, []);

  useEffect(() => {
    if (!runnerRef.current) return;
    runnerRef.current.enabled = inView;
  }, [inView]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[420px] sm:h-[450px] rounded-3xl glass-panel overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
      aria-label="Interactive physics skill playground. Drag and toss bubbles or tap to inspect."
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-orchid-blush/40 via-transparent to-lavender-mist/45 pointer-events-none"
      />
      <p className="absolute top-3.5 left-5 z-10 font-mono text-[11px] uppercase tracking-[0.16em] text-aubergine-muted pointer-events-none flex items-center gap-2">
        <Cpu className="w-3.5 h-3.5 text-orchid" aria-hidden="true" />
        <span>Drag &amp; toss bubbles · Click to inspect</span>
      </p>

      {PORTFOLIO_DATA.skills.map((skill, idx) => {
        const Icon = getSkillIcon(skill.id);
        const active = skill.id === selectedId;
        const toneGradient =
          skill.tone === 'orchid'
            ? 'from-orchid-blush/90 to-elevated/95'
            : skill.tone === 'lavender'
              ? 'from-lavender-mist/90 to-elevated/95'
              : skill.tone === 'peach'
                ? 'from-peach-mist/90 to-elevated/95'
                : 'from-gold/25 to-elevated/95';

        return (
          <button
            key={skill.id}
            ref={(el) => {
              nodeRefs.current[idx] = el;
            }}
            type="button"
            onClick={() => onSelect(skill)}
            aria-pressed={active}
            className={`absolute top-0 left-0 rounded-full flex flex-col items-center justify-center gap-1 p-2 text-center bg-gradient-to-br ${toneGradient} border transition-shadow ${
              active
                ? 'border-orchid ring-2 ring-orchid/40 shadow-lg'
                : 'border-[var(--border-hairline)] shadow-md hover:border-orchid'
            }`}
          >
            <Icon className="w-4 h-4 text-orchid shrink-0" aria-hidden="true" />
            <span className="font-sans font-semibold text-[11px] sm:text-xs text-aubergine leading-tight px-1">
              {skill.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}

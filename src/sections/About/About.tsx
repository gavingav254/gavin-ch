import { useLayoutEffect, useRef, useState } from 'react';
import { Reveal, SectionHeader } from '@/components/common/Reveal';
import { profile } from '@/data/profile';
import { usePreferences } from '@/features/theme/PreferencesContext';
import { gsap } from '@/utils/gsap';
import { cn } from '@/utils/cn';

const nodePositions: Record<string, { left: string; top: string }> = {
  communication: { left: '50%', top: '10%' },
  engineering: { left: '10%', top: '86.7%' },
  creativity: { left: '90%', top: '86.7%' },
};

const vertices: Record<string, { x: number; y: number }> = {
  communication: { x: 200, y: 30 },
  engineering: { x: 40, y: 260 },
  creativity: { x: 360, y: 260 },
};

function IntersectionDiagram() {
  const { nodes, links } = profile.intersection;
  const [activeId, setActiveId] = useState(nodes[0]?.id ?? '');
  const active = nodes.find((node) => node.id === activeId) ?? nodes[0];
  const relatedLinks = links.filter((link) => link.from === active.id || link.to === active.id);

  return (
    <div className="mt-24 grid items-center gap-12 lg:grid-cols-12">
      <Reveal className="lg:col-span-6">
        <p className="tech-label">The intersection</p>
        <h3 className="mt-4 font-display text-2xl text-soft sm:text-3xl">
          Three disciplines, one practice.
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          Select a node to see what it contributes and how it feeds the other two.
        </p>

        <div className="relative mx-auto mt-10 aspect-[4/3] w-full max-w-md">
          <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
            {links.map((link) => {
              const from = vertices[link.from];
              const to = vertices[link.to];
              if (!from || !to) return null;
              const highlighted = link.from === active.id || link.to === active.id;
              return (
                <line
                  key={`${link.from}-${link.to}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={highlighted ? '#b7ff4a' : '#e7e9ed'}
                  strokeOpacity={highlighted ? 0.8 : 0.16}
                  strokeWidth={highlighted ? 1.5 : 1}
                />
              );
            })}
          </svg>

          {nodes.map((node) => {
            const position = nodePositions[node.id];
            const selected = node.id === active.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                aria-pressed={selected}
                style={position}
                className={cn(
                  'absolute -translate-x-1/2 -translate-y-1/2 border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors',
                  selected
                    ? 'border-accent bg-obsidian text-accent'
                    : 'border-soft/20 bg-obsidian text-muted hover:border-soft/50 hover:text-soft',
                )}
              >
                {node.label}
              </button>
            );
          })}
        </div>
      </Reveal>

      <Reveal delay={0.1} className="lg:col-span-6">
        <div className="panel corner-ticks p-6 sm:p-8">
          <p className="tech-label text-accent">{active.label}</p>
          <p className="mt-4 text-base leading-relaxed text-soft/90">{active.body}</p>

          <ul className="mt-8 space-y-4 border-t border-soft/10 pt-6">
            {relatedLinks.map((link) => {
              const otherId = link.from === active.id ? link.to : link.from;
              const other = nodes.find((node) => node.id === otherId);
              return (
                <li key={`${link.from}-${link.to}`}>
                  <p className="tech-label">
                    {active.label} &times; {other?.label}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{link.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </div>
  );
}

function LearningArc() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = usePreferences();

  useLayoutEffect(() => {
    if (reducedMotion) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            end: 'bottom 65%',
            scrub: true,
          },
        },
      );
    }, containerRef);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <div ref={containerRef} className="mt-24">
      <Reveal>
        <p className="tech-label">Learning &amp; experimentation arc</p>
        <h3 className="mt-4 font-display text-2xl text-soft sm:text-3xl">
          How the work has been moving
        </h3>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          A direction of travel rather than a dated CV: what came first, what is being explored now, and what
          comes next.
        </p>
      </Reveal>

      <div className="relative mt-12 pl-8 sm:pl-12">
        <div className="absolute bottom-2 left-2 top-2 w-px bg-soft/10 sm:left-4" aria-hidden="true">
          <div ref={lineRef} className="h-full w-px origin-top bg-accent" />
        </div>

        <ol className="space-y-10">
          {profile.learningArc.map((step, index) => (
            <li key={step.id} className="relative">
              <span
                className={cn(
                  'absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full border sm:-left-[2.6rem]',
                  step.current ? 'border-accent bg-accent' : 'border-soft/40 bg-obsidian',
                )}
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-3">
                <span className="tech-label">0{index + 1}</span>
                <h4 className="font-display text-xl text-soft">{step.title}</h4>
                {step.current ? (
                  <span className="border border-accent/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                    Now
                  </span>
                ) : null}
              </div>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function About() {
  const { education } = profile;

  return (
    <section id="about" className="relative border-b border-soft/10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="BEYOND THE CODE."
          description={profile.coreStatement}
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <Reveal className="space-y-6 lg:col-span-7">
            {profile.biography.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="text-lg leading-relaxed text-soft/85 sm:text-xl">
                {paragraph}
              </p>
            ))}

            <p className="border-l-2 border-accent/60 pl-4 text-sm leading-relaxed text-muted">
              Communication and technology are not two separate tracks here. Understanding how people receive
              information is what makes an interface, a workflow or an AI system usable — and building the system
              is what turns that understanding into something people can actually use.
            </p>
          </Reveal>

          <div className="space-y-10 lg:col-span-5">
            <Reveal delay={0.1} className="panel corner-ticks p-6 sm:p-7">
              <p className="tech-label">Education</p>
              <p className="mt-3 font-display text-2xl text-soft">{education.institution}</p>
              <p className="mt-1 text-sm text-muted">{education.degree}</p>
              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-soft/10 pt-5">
                <div>
                  <dt className="tech-label">Year</dt>
                  <dd className="mt-1 text-sm text-soft">{education.year}</dd>
                </div>
                <div>
                  <dt className="tech-label">Expected graduation</dt>
                  <dd className="mt-1 text-sm text-soft">{education.expectedGraduation}</dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.18} className="space-y-5">
              <p className="tech-label">Philosophy</p>
              {profile.philosophy.map((item) => (
                <div key={item.title} className="border-l border-soft/15 pl-4">
                  <h3 className="font-display text-lg text-soft">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{item.body}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>

        <IntersectionDiagram />
        <LearningArc />
      </div>
    </section>
  );
}

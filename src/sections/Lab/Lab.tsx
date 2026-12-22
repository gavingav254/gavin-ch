import { Suspense, lazy, useState } from 'react';
import { ArrowUpRight, Network } from 'lucide-react';
import { SectionHeader, Reveal } from '@/components/common/Reveal';
import { ExperimentStatusBadge } from '@/components/common/StatusBadge';
import { TechTag } from '@/components/common/Button';
import { SceneFallback } from '@/scenes/SceneFallback';
import { experiments, getExperiment } from '@/data/experiments';
import { useSectionNavigation } from '@/features/navigation/useSectionNavigation';
import { cn } from '@/utils/cn';

const LabScene = lazy(() => import('@/scenes/LabScene'));

export function Lab() {
  const [selectedId, setSelectedId] = useState(experiments[0]?.id ?? '');
  const { goToSection } = useSectionNavigation();

  const selected = getExperiment(selectedId) ?? experiments[0];
  const demoHash = selected?.demoUrl?.startsWith('/#') ? selected.demoUrl.slice(2) : null;

  return (
    <section id="lab" className="relative border-b border-soft/10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="04"
          eyebrow="Lab"
          title="THE EXPERIMENTAL INTELLIGENCE LAB."
          description="Open questions, small studies and prototypes that are not products yet. Findings are recorded as directions and open questions — nothing here is presented as a measured result."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="panel relative h-[22rem] overflow-hidden sm:h-[28rem]">
              <Suspense fallback={<SceneFallback variant="lab" className="absolute inset-0" />}>
                <LabScene
                  experiments={experiments}
                  selectedId={selected?.id ?? ''}
                  onSelect={setSelectedId}
                  className="absolute inset-0"
                />
              </Suspense>
              <div className="pointer-events-none absolute left-4 top-4 max-w-[80%]">
                <p className="tech-label">Selected node</p>
                <p className="mt-1 font-display text-lg text-soft">{selected?.title}</p>
              </div>
              <p className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                Select a node, or use the list below
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="panel corner-ticks h-full p-6" aria-live="polite">
              {selected ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <ExperimentStatusBadge status={selected.status} />
                    <span className="tech-label">Study</span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl text-soft sm:text-3xl">{selected.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-accent/90">{selected.objective}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{selected.description}</p>

                  <div className="mt-6">
                    <p className="tech-label">Working notes</p>
                    <ul className="mt-3 space-y-2">
                      {selected.findings.map((finding) => (
                        <li key={finding} className="flex gap-3 text-sm leading-relaxed text-soft/85">
                          <span className="mt-2 h-1 w-1 shrink-0 bg-accent" aria-hidden="true" />
                          {finding}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <p className="tech-label">Technologies</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selected.technologies.map((technology) => (
                        <TechTag key={technology}>{technology}</TechTag>
                      ))}
                    </div>
                  </div>

                  {selected.related.length > 0 ? (
                    <div className="mt-6 border-t border-soft/10 pt-5">
                      <p className="tech-label">Connected studies</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {selected.related.map((relatedId) => {
                          const related = getExperiment(relatedId);
                          if (!related) return null;
                          return (
                            <button
                              key={relatedId}
                              type="button"
                              onClick={() => setSelectedId(related.id)}
                              className="inline-flex items-center gap-2 border border-soft/12 px-3 py-1.5 text-left text-xs text-muted transition-colors hover:border-accent hover:text-soft"
                            >
                              <Network className="h-3 w-3 text-accent" aria-hidden="true" />
                              {related.title}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}

                  {demoHash ? (
                    <button
                      type="button"
                      onClick={() => goToSection(demoHash)}
                      className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent hover:text-soft"
                    >
                      See it in this site
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : null}

                  {selected.demoUrl && !demoHash ? (
                    <a
                      href={selected.demoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent hover:text-soft"
                    >
                      Open the demo
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </>
              ) : null}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-8">
          <p className="tech-label">All studies ({experiments.length})</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {experiments.map((experiment, index) => {
              const isSelected = experiment.id === selected?.id;
              return (
                <li key={experiment.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(experiment.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      'flex h-full w-full flex-col justify-between border p-4 text-left transition-colors',
                      isSelected
                        ? 'border-accent bg-accent/5'
                        : 'border-soft/12 hover:border-soft/30',
                    )}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="mt-3 font-display text-base leading-snug text-soft">
                      {experiment.title}
                    </span>
                    <span className="mt-4">
                      <ExperimentStatusBadge status={experiment.status} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

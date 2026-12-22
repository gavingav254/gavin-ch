import { useState } from 'react';
import { Reveal, SectionHeader } from '@/components/common/Reveal';
import { allSkills, skillCategories, skillLevels } from '@/data/skills';
import type { SkillLevel } from '@/types';
import { cn } from '@/utils/cn';

const filters: { value: SkillLevel | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'practising', label: skillLevels.practising.label },
  { value: 'exploring', label: skillLevels.exploring.label },
  { value: 'conceptual', label: skillLevels.conceptual.label },
];

const levelStyles: Record<SkillLevel, string> = {
  practising: 'border-accent/40 text-accent',
  exploring: 'border-soft/25 text-soft',
  conceptual: 'border-soft/15 text-muted',
};

export function Capabilities() {
  const [level, setLevel] = useState<SkillLevel | 'all'>('all');
  const [selected, setSelected] = useState(allSkills[0]);

  return (
    <section id="capabilities" className="relative border-b border-soft/10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          index="02"
          eyebrow="Capabilities"
          title="THE TOOLKIT."
          description="What I build with, what I am exploring, and what I understand conceptually. Select anything to see how it is actually used."
        />

        <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Filter capabilities by level" className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const active = filter.value === level;
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setLevel(filter.value)}
                  aria-pressed={active}
                  className={cn(
                    'border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors',
                    active
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-soft/15 text-muted hover:border-soft/40 hover:text-soft',
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
          <p className="tech-label">Qualitative and self-assessed. No percentages.</p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {skillCategories.map((category, categoryIndex) => (
              <Reveal key={category.id} delay={categoryIndex * 0.04} className="panel p-6 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl text-soft">{category.title}</h3>
                  <span className="tech-label">{category.skills.length} items</span>
                </div>
                <p className="mt-2 text-sm text-muted">{category.summary}</p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const isSelected = selected.name === skill.name;
                    const dimmed = level !== 'all' && skill.level !== level;
                    return (
                      <li key={skill.name}>
                        <button
                          type="button"
                          onClick={() => setSelected({ ...skill, category: category.title, categoryId: category.id })}
                          aria-pressed={isSelected}
                          className={cn(
                            'border px-3 py-2 text-left font-mono text-[11px] uppercase tracking-[0.14em] transition-colors',
                            isSelected
                              ? 'border-accent bg-accent/10 text-soft'
                              : dimmed
                                ? 'border-soft/8 text-muted/45 hover:text-muted'
                                : 'border-soft/15 text-muted hover:border-soft/40 hover:text-soft',
                          )}
                        >
                          {skill.name}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            ))}
          </div>

          <aside className="lg:col-span-4">
            <div className="panel corner-ticks p-6 sm:p-7 lg:sticky lg:top-24">
              <p className="tech-label">{selected.category}</p>
              <h3 className="mt-3 font-display text-2xl text-soft">{selected.name}</h3>
              <p className="mt-3">
                <span
                  className={cn(
                    'inline-block border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em]',
                    levelStyles[selected.level],
                  )}
                >
                  {skillLevels[selected.level].label}
                </span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-soft/85">{selected.note}</p>

              <div className="mt-8 border-t border-soft/10 pt-5">
                <p className="tech-label">Level key</p>
                <dl className="mt-3 space-y-3">
                  {(Object.keys(skillLevels) as SkillLevel[]).map((key) => (
                    <div key={key}>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-soft/80">
                        {skillLevels[key].label}
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-muted">{skillLevels[key].description}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

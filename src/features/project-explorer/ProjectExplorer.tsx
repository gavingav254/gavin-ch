import { useMemo, useState } from 'react';
import { ProjectCard } from '@/components/cards/ProjectCard';
import type { Project, ProjectDiscipline } from '@/types';
import { cn } from '@/utils/cn';

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const filters = useMemo(() => {
    const disciplines = new Set<ProjectDiscipline>();
    projects.forEach((project) => project.disciplines.forEach((discipline) => disciplines.add(discipline)));
    return ['All', ...Array.from(disciplines)];
  }, [projects]);

  const [active, setActive] = useState('All');

  const visible =
    active === 'All'
      ? projects
      : projects.filter((project) => project.disciplines.includes(active as ProjectDiscipline));

  return (
    <div>
      <div className="mt-10 flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Filter projects by discipline" className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const selected = filter === active;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                aria-pressed={selected}
                className={cn(
                  'border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors',
                  selected
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-soft/15 text-muted hover:border-soft/40 hover:text-soft',
                )}
              >
                {filter}
              </button>
            );
          })}
        </div>
        <p className="tech-label ml-auto" aria-live="polite">
          {visible.length} of {projects.length} projects
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}

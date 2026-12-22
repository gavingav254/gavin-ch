import { useRef, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ProjectStatusBadge } from '@/components/common/StatusBadge';
import { ProjectMedia } from '@/components/common/ProjectMedia';
import { TechTag } from '@/components/common/Button';
import { usePreferences } from '@/features/theme/PreferencesContext';
import type { Project } from '@/types';

export function ProjectCard({ project }: { project: Project }) {
  const { reducedMotion } = usePreferences();
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const element = cardRef.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    element.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`);
    element.style.setProperty('--ry', `${(x * 5).toFixed(2)}deg`);
  };

  const resetTilt = () => {
    const element = cardRef.current;
    if (!element) return;
    element.style.setProperty('--rx', '0deg');
    element.style.setProperty('--ry', '0deg');
  };

  const media = project.media[0];

  return (
    <article className="h-full">
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        style={{
          transform: 'perspective(1200px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))',
          transition: 'transform 400ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="h-full"
      >
        <Link
          to={`/work/${project.slug}`}
          className="panel corner-ticks group flex h-full flex-col p-5 transition-colors hover:border-accent/40"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="tech-label text-accent">{project.index}</span>
            <ProjectStatusBadge status={project.status} />
          </div>

          {media ? <ProjectMedia media={media} showCaption={false} className="mt-5" /> : null}

          <h3 className="mt-5 font-display text-2xl text-soft transition-colors group-hover:text-accent">
            {project.name}
          </h3>
          <p className="tech-label mt-2">{project.category}</p>
          <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted">{project.summary}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.length > 0 ? (
              project.stack.slice(0, 4).map((technology) => (
                <TechTag key={technology}>{technology}</TechTag>
              ))
            ) : (
              <span className="tech-label">Stack undecided</span>
            )}
            {project.stack.length > 4 ? <TechTag>+{project.stack.length - 4}</TechTag> : null}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-soft/10 pt-4">
            <span className="tech-label text-accent">Open case study</span>
            <ArrowUpRight
              className="h-4 w-4 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </div>
        </Link>
      </div>
    </article>
  );
}

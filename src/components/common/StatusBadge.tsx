import type { ArticleStatus, ExperimentStatus, ProjectStatus } from '@/types';
import { articleStatusLabel, experimentStatusLabel, projectStatusLabel } from '@/utils/status';
import { cn } from '@/utils/cn';

interface BadgeProps {
  label: string;
  live?: boolean;
  className?: string;
}

function Badge({ label, live = false, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[10px] uppercase leading-none tracking-[0.18em]',
        live ? 'border-accent/40 text-accent' : 'border-soft/15 text-muted',
        className,
      )}
    >
      <span
        className={cn('h-1.5 w-1.5 rounded-full', live ? 'bg-accent' : 'bg-muted/70')}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}

export function ProjectStatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  return (
    <Badge
      label={projectStatusLabel(status)}
      live={status === 'deployed' || status === 'functional'}
      className={className}
    />
  );
}

export function ExperimentStatusBadge({
  status,
  className,
}: {
  status: ExperimentStatus;
  className?: string;
}) {
  return (
    <Badge label={experimentStatusLabel(status)} live={status === 'in-progress'} className={className} />
  );
}

export function ArticleStatusBadge({ status }: { status: ArticleStatus }) {
  return <Badge label={articleStatusLabel(status)} live={status === 'published'} />;
}

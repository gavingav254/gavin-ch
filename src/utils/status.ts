import type { ArticleStatus, ExperimentStatus, ProjectStatus } from '@/types';

const projectStatusLabels: Record<ProjectStatus, string> = {
  concept: 'Concept',
  research: 'Research',
  prototype: 'Prototype',
  'in-development': 'In development',
  functional: 'Functional',
  deployed: 'Deployed',
  archived: 'Archived',
};

const experimentStatusLabels: Record<ExperimentStatus, string> = {
  concept: 'Concept',
  'in-progress': 'In progress',
  exploring: 'Exploring',
  paused: 'Paused',
};

const articleStatusLabels: Record<ArticleStatus, string> = {
  planned: 'Planned',
  draft: 'Draft',
  published: 'Published',
  external: 'External',
};

export function projectStatusLabel(status: ProjectStatus): string {
  return projectStatusLabels[status];
}

export function experimentStatusLabel(status: ExperimentStatus): string {
  return experimentStatusLabels[status];
}

export function articleStatusLabel(status: ArticleStatus): string {
  return articleStatusLabels[status];
}

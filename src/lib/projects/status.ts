import type { ProjectStatus, ProjectStatusTone } from '../../data/projects';

/** Single source of truth for the color tone of each project status. */
export const STATUS_TONE: Record<ProjectStatus, ProjectStatusTone> = {
  'En desarrollo': 'cyan',
  'Diseño aprobado': 'brass',
  Prototipo: 'brass',
  'En investigación': 'muted',
};

export const STATUS_BADGE_CLASSES: Record<ProjectStatusTone, string> = {
  cyan: 'border-cyan/70 bg-cyan/10 text-cyan',
  brass: 'border-brass/75 bg-brass/15 text-brass',
  muted: 'border-border-subtle bg-void/80 text-muted',
};

export const STATUS_DOT_CLASSES: Record<ProjectStatusTone, string> = {
  cyan: 'bg-cyan',
  brass: 'bg-brass',
  muted: 'bg-muted/70',
};

export const statusBadgeClass = (status: ProjectStatus): string =>
  STATUS_BADGE_CLASSES[STATUS_TONE[status]];

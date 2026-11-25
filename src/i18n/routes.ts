import { withBase } from '../lib/url';
import type { Lang } from './lang';

export type RouteKey = 'home' | 'projects' | 'project' | 'about';

/** Single source of every internal URL. Never write an internal path by hand. */
const SEGMENTS: Record<Lang, Record<Exclude<RouteKey, 'project'>, string> & { project: string }> = {
  es: { home: '/', projects: '/proyectos', project: '/proyectos/{slug}', about: '/sobre-mi' },
  en: { home: '/en', projects: '/en/projects', project: '/en/projects/{slug}', about: '/en/about' },
};

export function path(lang: Lang, key: RouteKey, slug?: string): string {
  const raw = SEGMENTS[lang][key];
  if (raw.includes('{slug}') && !slug) throw new Error(`Route "${key}" needs a slug`);
  return withBase(slug ? raw.replace('{slug}', slug) : raw);
}

export function alternate(lang: Lang, key: RouteKey, slug?: string): { lang: Lang; href: string } {
  const other: Lang = lang === 'es' ? 'en' : 'es';
  return { lang: other, href: path(other, key, slug) };
}

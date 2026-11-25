const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefixes an absolute site path with the configured Astro `base`. */
export const withBase = (path: string): string => `${base}${path === '/' ? '/' : path}`;

export type Lang = 'es' | 'en';
export const LANGS: readonly Lang[] = ['es', 'en'];

/** Language of the current page, from Astro's i18n routing (`/en/...` → 'en'). */
export function langOf(astro: { currentLocale?: string }): Lang {
  return astro.currentLocale === 'en' ? 'en' : 'es';
}

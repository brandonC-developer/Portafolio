import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Lang } from '../i18n/lang';
import { withBase } from './url';

const CV_FILES: Record<Lang, string> = {
  es: '/cv-brandon-cardenas-estrada.pdf',
  en: '/cv-brandon-cardenas-estrada-en.pdf',
};

/**
 * Public URL of the downloadable CV for a language, or `undefined` while that PDF is not in `public/`.
 * Evaluated at build time, so the buttons only render once the file is added.
 */
export function cvHref(lang: Lang): string | undefined {
  const file = CV_FILES[lang];
  return existsSync(join(process.cwd(), 'public', file)) ? withBase(file) : undefined;
}

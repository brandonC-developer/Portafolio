import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { PROFILE } from '../data/profile';
import { withBase } from './url';

/**
 * Public URL of the downloadable CV, or `undefined` while the PDF is not in `public/`.
 * Evaluated at build time, so the buttons only render once the file is added.
 */
export const cvHref: string | undefined = existsSync(join(process.cwd(), 'public', PROFILE.cvFile))
  ? withBase(PROFILE.cvFile)
  : undefined;

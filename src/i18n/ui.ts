import type { Lang } from './lang';

const es = {
  'lang.name': 'Español',
} as const;

const en = {
  'lang.name': 'English',
} as const satisfies Record<keyof typeof es, string>;

export type UiKey = keyof typeof es;
export const ui: Record<Lang, Record<UiKey, string>> = { es, en };

/** Translator for a language; `{name}` placeholders are replaced from `vars`. */
export function t(lang: Lang) {
  return (key: UiKey, vars?: Record<string, string | number>): string => {
    let text = ui[lang][key];
    if (vars) for (const [k, v] of Object.entries(vars)) text = text.split(`{${k}}`).join(String(v));
    return text;
  };
}

// Traducción de la interfaz. Los textos están en data/ui.js.
// En componentes: const t = useT(); t('common.continue'). Fuera de React: t('…').

import { UI } from '../data/ui.js';
import { LANGUAGES, useLanguage } from '../store/useLanguage.js';

function translate(language, key, params = {}) {
  const text = UI[key]?.[language] ?? UI[key]?.en ?? key;
  return text.replace(/\{(\w+)\}/g, (match, name) => params[name] ?? match);
}

export const t = (key, params) => translate(useLanguage.getState().language, key, params);

export function useT() {
  const language = useLanguage((s) => s.language);
  return (key, params) => translate(language, key, params);
}

export function useLocale() {
  const language = useLanguage((s) => s.language);
  return LANGUAGES.find((l) => l.id === language)?.locale ?? 'en-GB';
}

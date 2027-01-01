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

// Para contenido con sus propias traducciones: { es: '…', en: '…' }. Un texto suelto se deja igual.
export function useTr() {
  const language = useLanguage((s) => s.language);
  return (value) => (typeof value === 'string' ? value : (value?.[language] ?? value?.es ?? ''));
}

export function useLocale() {
  const language = useLanguage((s) => s.language);
  return LANGUAGES.find((l) => l.id === language)?.locale ?? 'en-GB';
}

import { useT } from '../lib/i18n.js';
import { LANGUAGES, useLanguage } from '../store/useLanguage.js';

export function LanguagePicker() {
  const t = useT();
  const { language, setLanguage } = useLanguage();
  return (
    <div role="group" aria-label={t('language.label')} className="flex rounded-xl bg-black/5 p-1">
      {LANGUAGES.map((option) => (
        <button
          key={option.id}
          lang={option.id}
          onClick={() => setLanguage(option.id)}
          aria-pressed={language === option.id}
          className={`rounded-lg px-3 py-1.5 text-sm font-bold ${language === option.id ? 'bg-white text-brand shadow' : 'text-ink-soft'}`}
        >
          {option.name}
        </button>
      ))}
    </div>
  );
}

// Idioma de la interfaz. Se guarda aparte del progreso para que no se pierda al reiniciarlo.

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const LANGUAGES = [
  { id: 'es', name: 'Español', locale: 'es-ES' },
  { id: 'en', name: 'English', locale: 'en-GB' },
];

// La primera vez se usa el idioma del dispositivo: español si está en español, si no inglés.
const deviceLanguage = () =>
  typeof navigator !== 'undefined' && /^es\b/i.test(navigator.language ?? '') ? 'es' : 'en';

export const useLanguage = create()(
  persist(
    (set) => ({
      language: deviceLanguage(),
      setLanguage: (language) => set({ language }),
    }),
    { name: 'musiccando-idioma', version: 1 },
  ),
);

const syncDocument = ({ language }) => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = language;
  }
};
syncDocument(useLanguage.getState());
useLanguage.subscribe(syncDocument);

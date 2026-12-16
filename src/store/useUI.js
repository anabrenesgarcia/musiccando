// Estado de la interfaz: pestaña activa, pantalla superpuesta, palabra abierta y avisos.

import { create } from 'zustand';

let toastTimer;

export const useUI = create((set) => ({
  tab: 'home',
  overlay: null,
  word: null,
  toast: null,
  go: (tab) =>
    set({
      tab,
      overlay: null,
    }),
  open: (overlay) =>
    set({
      overlay,
    }),
  close: () =>
    set({
      overlay: null,
    }),
  showWord: (word) =>
    set({
      word,
    }),
  notify: (message) => {
    clearTimeout(toastTimer);
    set({
      toast: message,
    });
    toastTimer = setTimeout(
      () =>
        set({
          toast: null,
        }),
      2600,
    );
  },
}));

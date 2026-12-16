// Ajustes que solo se aplican dentro de la app de iPhone (Capacitor).
// En la versión web no hacen nada.

import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import { Keyboard } from '@capacitor/keyboard';
import { StatusBar, Style } from '@capacitor/status-bar';

export const isNativeApp = Capacitor.isNativePlatform();

export function setupNativeApp() {
  if (!isNativeApp) {
    return;
  }
  document.documentElement.classList.add('native-app');
  // Sin la barra de flechas y "✓" encima del teclado.
  Keyboard.setAccessoryBarVisible({ isVisible: false }).catch(() => {});
  // Los enlaces externos (YouTube, WordReference, Wikipedia…) se abren en una hoja de Safari
  // dentro de la app, y al cerrarla se vuelve al mismo sitio.
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[href^="http"]');
    if (!link) return;
    event.preventDefault();
    openExternal(link.href);
  });
  // Con el teclado abierto, la app se acorta para que los botones de abajo queden visibles.
  const root = document.documentElement;
  Keyboard.addListener('keyboardWillShow', ({ keyboardHeight }) => {
    root.style.setProperty('--keyboard-height', `${keyboardHeight}px`);
    root.classList.add('keyboard-open');
  });
  Keyboard.addListener('keyboardWillHide', () => {
    root.style.setProperty('--keyboard-height', '0px');
    root.classList.remove('keyboard-open');
  });
}

export function openExternal(url) {
  if (!isNativeApp) {
    window.open(url, '_blank', 'noreferrer');
    return;
  }
  Browser.open({ url, presentationStyle: 'popover', toolbarColor: '#A8323A' }).catch(() => {});
}

// darkText: true en pantallas claras (bienvenida, lecciones), false sobre el rojo de la marca.
export function setStatusBarDarkText(darkText) {
  if (!isNativeApp) {
    return;
  }
  StatusBar.setStyle({ style: darkText ? Style.Light : Style.Dark }).catch(() => {});
}

import './index.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.jsx';
import { useProgress } from './store/useProgress.js';
import { setupNativeApp } from './lib/native.js';

setupNativeApp();

if (new URLSearchParams(location.search).has('reset')) {
  useProgress.getState().reset();
  history.replaceState(null, '', location.pathname);
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

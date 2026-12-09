import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { MuiProvider, createEmotionCache } from '@/lib/mui';
import '@fontsource/prata/latin-400.css';
import '@fontsource-variable/albert-sans';
import './index.css';
import '@/lib/pwa';

const rootEl = document.getElementById('root');

const tree = (
  <StrictMode>
    <MuiProvider cache={createEmotionCache()}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MuiProvider>
  </StrictMode>
);

// Chaque route est pré-rendue en HTML statique (scripts/prerender.js).
// On vide le conteneur avant le rendu client : les composants dépendants du
// viewport (Reveal, Navbar au scroll) produiraient sinon un mismatch d'hydratation.
if (rootEl.hasAttribute('data-ssr')) {
  rootEl.innerHTML = '';
}

createRoot(rootEl).render(tree);

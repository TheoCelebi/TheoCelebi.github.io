import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { redirectLegacyHash } from './hooks/useRoute.js';
import './index.css';

const container = document.getElementById('root');
const redirected = redirectLegacyHash();
const app = (
  <StrictMode>
    <App path={window.location.pathname} />
  </StrictMode>
);

// Le HTML généré à la compilation est repris tel quel, sauf s'il ne correspond pas
// à l'adresse : page 404, ancienne adresse redirigée ou serveur de développement.
if (container.hasChildNodes() && !redirected && !('notFound' in container.dataset)) {
  hydrateRoot(container, app);
} else {
  container.textContent = '';
  createRoot(container).render(app);
}

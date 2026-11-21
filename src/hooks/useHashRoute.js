import { useEffect, useState } from 'react';

/**
 * Routage minimal par le fragment d'URL, sans dépendance :
 *   #/                      → accueil
 *   #/a-propos, #/projets, #/competences, #/parcours, #/contact → pages
 *   #/projets/blind-reck    → fiche détaillée d'un projet
 *   toute autre route #/…   → page 404
 * Ce format fonctionne tel quel sur un hébergement statique comme GitHub Pages.
 *
 * Les anciennes ancres de la page unique (#projets, #contact…) sont redirigées
 * vers la page correspondante sans ajouter d'entrée à l'historique.
 * Les ancres internes (#contenu du lien d'évitement, titres d'une fiche…) ne sont
 * pas des routes : la page en cours reste affichée.
 */

// Pages simples : segment d'URL → clé de page.
const PAGE_PATHS = {
  'a-propos': 'a-propos',
  projets: 'projets',
  competences: 'competences',
  parcours: 'parcours',
  contact: 'contact',
};

// Anciennes ancres de la page unique → nouvelle route.
const LEGACY_ANCHORS = {
  accueil: '#/',
  'a-propos': '#/a-propos',
  projets: '#/projets',
  competences: '#/competences',
  parcours: '#/parcours',
  contact: '#/contact',
};

// Ancres qui ne désignent jamais une page (cible du lien « Aller au contenu »).
const IN_PAGE_ANCHORS = new Set(['contenu']);

const HOME = { page: 'accueil' };

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

/**
 * Analyse un fragment. Renvoie :
 *   { page, slug? }        une route à afficher
 *   { redirect: '#/…' }    une ancienne adresse à remplacer
 *   { anchor: 'id' }       une ancre interne, sans changement de page
 */
export function parseHash(hash) {
  const raw = (hash ?? '').replace(/^#/, '');

  if (raw === '' || raw === '/') {
    return HOME;
  }

  if (!raw.startsWith('/')) {
    const anchor = safeDecode(raw);
    if (LEGACY_ANCHORS[anchor]) {
      return { redirect: LEGACY_ANCHORS[anchor] };
    }
    // Ancre interne : connue, ou présente dans la page affichée.
    if (IN_PAGE_ANCHORS.has(anchor) || document.getElementById(anchor)) {
      return { anchor };
    }
    return { page: 'introuvable' };
  }

  // Les barres obliques en trop (« #/projets/ ») sont tolérées.
  const parts = raw.split('/').filter(Boolean).map(safeDecode);

  if (parts.length === 1 && PAGE_PATHS[parts[0]]) {
    return { page: PAGE_PATHS[parts[0]] };
  }
  if (parts.length === 2 && parts[0] === 'projets') {
    return { page: 'projet', slug: parts[1] };
  }
  return { page: 'introuvable' };
}

// Résout le fragment courant, en appliquant la redirection éventuelle.
function resolve(previous) {
  const parsed = parseHash(window.location.hash);

  if (parsed.redirect) {
    // replaceState ne déclenche pas « hashchange » : la nouvelle route est analysée tout de suite.
    window.history.replaceState(window.history.state, '', parsed.redirect);
    return parseHash(parsed.redirect);
  }
  if (parsed.anchor) {
    // Une ancre interne ne change pas la page : on garde la route précédente (l'accueil au premier chargement).
    return previous ?? HOME;
  }
  return parsed;
}

export function useHashRoute() {
  const [route, setRoute] = useState(() => resolve(null));

  useEffect(() => {
    const onHashChange = () => setRoute((previous) => resolve(previous));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return route;
}

export function pageHref(key) {
  return key === 'accueil' ? '#/' : `#/${key}`;
}

export function projectHref(slug) {
  return `#/projets/${slug}`;
}

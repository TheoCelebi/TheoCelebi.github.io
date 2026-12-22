import { useEffect, useState } from 'react';

/**
 * Routage minimal par le chemin de l'URL, sans dépendance :
 *   /                       → accueil
 *   /a-propos/, /projets/, /competences/, /parcours/, /contact/ → pages
 *   /projets/blind-reck/    → fiche détaillée d'un projet
 *   toute autre adresse     → page 404
 *
 * Chaque route a son propre fichier HTML, généré à la compilation (voir scripts/routes.js) :
 * l'hébergement statique répond donc directement à chaque adresse.
 *
 * Les adresses des versions précédentes (#projets, #/projets/blind-reck…) sont
 * remplacées par la nouvelle, sans ajouter d'entrée à l'historique.
 */

const PAGE_KEYS = ['a-propos', 'projets', 'competences', 'parcours', 'contact'];
const NAVIGATE_EVENT = 'app:navigate';

/** Analyse un chemin et renvoie la route à afficher : { page, slug? }. */
export function parsePath(pathname) {
  const parts = pathname.split('/').filter(Boolean);

  if (parts.length === 0) {
    return { page: 'accueil' };
  }
  if (parts.length === 1 && PAGE_KEYS.includes(parts[0])) {
    return { page: parts[0] };
  }
  if (parts.length === 2 && parts[0] === 'projets') {
    return { page: 'projet', slug: parts[1] };
  }
  return { page: 'introuvable' };
}

/** Nouvelle adresse correspondant à un ancien fragment, ou null s'il s'agit d'une ancre interne. */
export function legacyPath(hash) {
  const raw = hash.replace(/^#/, '');
  if (raw.startsWith('/')) {
    const parts = raw.split('/').filter(Boolean);
    return parts.length > 0 ? `/${parts.join('/')}/` : '/';
  }
  if (raw === 'accueil') {
    return '/';
  }
  return PAGE_KEYS.includes(raw) ? `/${raw}/` : null;
}

function readRoute() {
  const target = window.location.pathname === '/' ? legacyPath(window.location.hash) : null;
  if (target) {
    window.history.replaceState(null, '', target);
  }
  return parsePath(window.location.pathname);
}

/** Change de page sans recharger le site. */
export function navigate(href) {
  if (href !== window.location.pathname) {
    window.history.pushState(null, '', href);
  }
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
}

// Vrai pour un clic simple sur un lien vers une page du site. Les nouveaux onglets,
// les téléchargements, les liens externes et les ancres gardent leur comportement habituel.
function isPageLink(event, link) {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) &&
    !link.target &&
    !link.hasAttribute('download') &&
    link.origin === window.location.origin &&
    link.hash === '' &&
    parsePath(link.pathname).page !== 'introuvable'
  );
}

export function useRoute() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const update = () => setRoute(readRoute());
    const onClick = (event) => {
      const link = event.target.closest?.('a[href]');
      if (link instanceof HTMLAnchorElement && isPageLink(event, link)) {
        event.preventDefault();
        navigate(link.pathname);
      }
    };

    document.addEventListener('click', onClick);
    window.addEventListener('popstate', update);
    window.addEventListener(NAVIGATE_EVENT, update);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('popstate', update);
      window.removeEventListener(NAVIGATE_EVENT, update);
    };
  }, []);

  return route;
}

export function pageHref(key) {
  return key === 'accueil' ? '/' : `/${key}/`;
}

export function projectHref(slug) {
  return `/projets/${slug}/`;
}

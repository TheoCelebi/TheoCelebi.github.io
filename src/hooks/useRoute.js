import { useEffect, useLayoutEffect, useState } from 'react';

/**
 * Routage minimal par le chemin de l'URL, sans dépendance :
 *   /                       → accueil
 *   /a-propos/, /projets/, /competences/, /parcours/, /contact/ → pages
 *   /projets/blind-reck/    → fiche détaillée d'un projet
 *   /en/…                   → les mêmes pages en anglais
 *   toute autre adresse     → page 404
 *
 * Chaque route a son propre fichier HTML, généré à la compilation (voir scripts/prerender.js) :
 * l'hébergement statique répond donc directement à chaque adresse.
 *
 * Les adresses des versions précédentes (#projets, #/projets/blind-reck…) sont
 * remplacées par la nouvelle, sans ajouter d'entrée à l'historique.
 */

const PAGE_KEYS = ['a-propos', 'projets', 'competences', 'parcours', 'contact'];
export const NAVIGATE_EVENT = 'app:navigate';

/** Analyse un chemin et renvoie la route à afficher : { lang, page, slug? }. */
export function parsePath(pathname) {
  const parts = pathname.split('/').filter(Boolean);
  const lang = parts[0] === 'en' ? 'en' : 'fr';
  if (lang === 'en') {
    parts.shift();
  }

  if (parts.length === 0) {
    return { lang, page: 'accueil' };
  }
  if (parts.length === 1 && PAGE_KEYS.includes(parts[0])) {
    return { lang, page: parts[0] };
  }
  if (parts.length === 2 && parts[0] === 'projets') {
    return { lang, page: 'projet', slug: parts[1] };
  }
  return { lang, page: 'introuvable' };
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

/** Remplace une ancienne adresse par la nouvelle. Renvoie vrai si l'adresse a changé. */
export function redirectLegacyHash() {
  const target = window.location.pathname === '/' ? legacyPath(window.location.hash) : null;
  if (target) {
    window.history.replaceState(null, '', target);
  }
  return Boolean(target);
}

/** Change de page sans recharger le site. */
export function navigate(href) {
  if (href !== window.location.pathname + window.location.search) {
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

// Le filtre de la page Projets (?techno=React) fait partie de la route, donc de l'historique.
function readRoute() {
  const techno = new URLSearchParams(window.location.search).get('techno');
  return { ...parsePath(window.location.pathname), techno };
}

/** Route active. `initialPath` est l'adresse de la page lors de la génération du HTML. */
export function useRoute(initialPath) {
  const [route, setRoute] = useState(() => parsePath(initialPath));

  // Le HTML généré ne connaît pas le filtre : il est lu juste avant le premier affichage.
  useLayoutEffect(() => {
    if (window.location.search) {
      setRoute(readRoute());
    }
  }, []);

  useEffect(() => {
    const update = () => {
      redirectLegacyHash();
      setRoute(readRoute());
    };
    const onClick = (event) => {
      const link = event.target.closest?.('a[href]');
      if (link instanceof HTMLAnchorElement && isPageLink(event, link)) {
        event.preventDefault();
        navigate(link.pathname + link.search);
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

const prefix = (lang) => (lang === 'en' ? '/en' : '');

export function pageHref(key, lang) {
  return key === 'accueil' ? `${prefix(lang)}/` : `${prefix(lang)}/${key}/`;
}

export function projectHref(slug, lang) {
  return `${prefix(lang)}/projets/${slug}/`;
}

/** Page Projets, limitée à une technologie. */
export function technoHref(tech, lang) {
  return `${pageHref('projets', lang)}?techno=${encodeURIComponent(tech)}`;
}

/** Adresse de la route donnée dans une autre langue. */
export function routeHref(route, lang) {
  if (route.page === 'projet') {
    return projectHref(route.slug, lang);
  }
  if (route.page === 'projets' && route.techno) {
    return technoHref(route.techno, lang);
  }
  return pageHref(route.page === 'introuvable' ? 'accueil' : route.page, lang);
}

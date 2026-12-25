import { jokes, suggestions } from '../../content/mascot.js';
import { pages } from '../../content/navigation.js';
import { projects } from '../../content/projects.js';
import { snakeOffers } from '../../content/snake.js';
import { pageHref, projectHref } from '../../hooks/useRoute.js';

/**
 * Ce que Pâté retient, dans le navigateur du visiteur uniquement :
 * les pages vues et les répliques déjà dites (le temps de la visite), s'ils se connaissent déjà
 * et son record au snake.
 */
function read(storage, key, fallback) {
  try {
    return JSON.parse(window[storage].getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function write(storage, key, value) {
  try {
    window[storage].setItem(key, JSON.stringify(value));
  } catch {
    // Stockage indisponible : il oubliera au prochain chargement.
  }
}

export function createMemory() {
  const seen = new Set(read('sessionStorage', 'mascot-seen', []));
  const said = new Set(read('sessionStorage', 'mascot-said', []));
  let closed = read('sessionStorage', 'mascot-closed', 0);

  const mark = (set, storageKey, value) => {
    set.add(value);
    write('sessionStorage', storageKey, [...set]);
  };

  return {
    hasMet: () => read('localStorage', 'mascot-met', false),
    meet: () => write('localStorage', 'mascot-met', true),
    hasSeen: (key) => seen.has(key),
    see: (key) => mark(seen, 'mascot-seen', key),
    /** Première réplique de la liste pas encore dite, ou null. */
    pick(key, lines = []) {
      const index = lines.findIndex((_, i) => !said.has(`${key}-${i}`));
      if (index < 0) {
        return null;
      }
      mark(said, 'mascot-said', `${key}-${index}`);
      return lines[index];
    },
    pickJoke() {
      const left = jokes.map((_, i) => i).filter((i) => !said.has(`joke-${i}`));
      if (left.length === 0) {
        return null;
      }
      const index = left[Math.floor(Math.random() * left.length)];
      mark(said, 'mascot-said', `joke-${index}`);
      return jokes[index];
    },
    /** Bulle fermée à la main : au bout de trois, il ne parle plus sans raison. */
    dismiss() {
      closed += 1;
      write('sessionStorage', 'mascot-closed', closed);
    },
    isQuiet: () => closed >= 3,
    best: () => read('localStorage', 'mascot-snake', 0),
    saveBest: (score) => write('localStorage', 'mascot-snake', score),
    /** Une partie a été proposée ou jouée : il n'insiste plus de la visite. */
    skipGame: () => mark(said, 'mascot-said', 'snake'),
    /** Une fois par visite, à partir de la deuxième page : proposer de jouer, ou null. */
    offerGame() {
      if (said.has('snake') || seen.size < 2) {
        return null;
      }
      this.skipGame();
      const best = this.best();
      return { text: best > 0 ? snakeOffers.again : snakeOffers.first, n: best };
    },
  };
}

const pageLink = (key, lang) => {
  const page = pages.find((item) => item.key === key);
  return { key, label: page.title, href: pageHref(key, lang) };
};
const projectLink = (project, lang) => ({
  key: project.slug,
  label: project.title,
  href: projectHref(project.slug, lang),
});

// Les pages qui prolongent le mieux celle qu'on lit, dans l'ordre.
const NEXT = {
  accueil: ['projets', 'a-propos'],
  'a-propos': ['parcours', 'competences'],
  projets: ['competences', 'parcours'],
  projet: ['competences', 'parcours'],
  competences: ['parcours', 'a-propos'],
  parcours: ['contact', 'a-propos'],
  contact: ['a-propos', 'parcours'],
};

/** Où aller maintenant : d'abord ce que le visiteur n'a pas encore vu. */
export function suggest({ page, slug, lang, memory }) {
  if (page === 'introuvable') {
    return { text: suggestions.lost, links: [pageLink('projets', lang), pageLink('a-propos', lang)] };
  }

  const others = projects.filter((project) => project.slug !== slug);
  const unseen = others.filter((project) => !memory.hasSeen(project.slug));
  // Sur une fiche, le projet suivant de la liste ; ailleurs, un projet au hasard.
  const position = projects.findIndex((project) => project.slug === slug);
  const nextProject =
    position >= 0
      ? (unseen.find((project) => projects.indexOf(project) > position) ?? unseen[0])
      : unseen[Math.floor(Math.random() * unseen.length)];
  const unseenPages = [...NEXT[page], ...pages.map((item) => item.key)].filter(
    (key, index, all) => key !== page && key !== 'contact' && !memory.hasSeen(key) && all.indexOf(key) === index,
  );

  if (page === 'accueil' && unseenPages.includes('projets')) {
    return { text: suggestions.start, links: NEXT.accueil.map((key) => pageLink(key, lang)) };
  }
  // Une fois le parcours lu, écrire est la suite logique.
  const second = page === 'parcours' ? 'contact' : unseenPages[0];
  if (nextProject) {
    return {
      text: unseen.length === 1 ? suggestions.lastProject : suggestions.project,
      title: nextProject.title,
      links: [projectLink(nextProject, lang), ...(second ? [pageLink(second, lang)] : [])],
    };
  }
  if (unseenPages.length > 0) {
    return { text: suggestions.page, links: unseenPages.slice(0, 2).map((key) => pageLink(key, lang)) };
  }
  return { text: suggestions.allSeen, links: page === 'contact' ? [] : [pageLink('contact', lang)] };
}

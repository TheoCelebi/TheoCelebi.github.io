/**
 * Libellés de la navigation entre pages, en français et en anglais.
 * Même format que site.js : chaque texte bilingue est un objet { fr, en }.
 */

// Pages du site, dans l'ordre du menu. La clé sert aussi de couleur d'accent (data-accent).
export const pages = [
  {
    key: 'a-propos',
    path: '/a-propos',
    label: { fr: 'À propos', en: 'About' },
    title: { fr: 'À propos', en: 'About' },
    description: {
      fr: 'Qui est Théo Celebi : études en informatique et cybersécurité à l’ESILV, projets personnels et centres d’intérêt.',
      en: 'Who Théo Celebi is: computer science and cybersecurity studies at ESILV, personal projects and interests.',
    },
    teaser: {
      fr: 'Mon parcours en quelques lignes, et ce qui me motive.',
      en: 'My path in a few lines, and what drives me.',
    },
  },
  {
    key: 'projets',
    path: '/projets',
    label: { fr: 'Projets', en: 'Projects' },
    title: { fr: 'Projets', en: 'Projects' },
    description: {
      fr: 'Tous les projets de Théo Celebi : applications web, bots, serveur HTTPS en C, robotique, et les travaux du Labo.',
      en: 'All of Théo Celebi’s projects: web apps, bots, an HTTPS server in C, robotics, and Lab coursework.',
    },
    teaser: {
      fr: 'Chaque projet a sa fiche : contexte, rôle, choix techniques.',
      en: 'Each project has its own page: context, role, technical choices.',
    },
  },
  {
    key: 'competences',
    path: '/competences',
    label: { fr: 'Compétences', en: 'Skills' },
    title: { fr: 'Compétences', en: 'Skills' },
    description: {
      fr: 'Les langages, frameworks et outils utilisés par Théo Celebi, du front-end au bas niveau.',
      en: 'The languages, frameworks and tools Théo Celebi works with, from front-end to low level.',
    },
    teaser: {
      fr: 'Langages, frameworks et outils, de l’écran à la machine.',
      en: 'Languages, frameworks and tools, from the screen to the machine.',
    },
  },
  {
    key: 'parcours',
    path: '/parcours',
    label: { fr: 'Parcours', en: 'Background' },
    title: { fr: 'Parcours', en: 'Background' },
    description: {
      fr: 'Emplois, formation et projets de Théo Celebi sur une frise, d’aujourd’hui à 2023.',
      en: 'Théo Celebi’s work, education and projects on a timeline, from today back to 2023.',
    },
    teaser: {
      fr: 'Emplois, formation et projets sur une frise, du plus récent au plus ancien.',
      en: 'Work, education and projects on a timeline, most recent first.',
    },
  },
  {
    key: 'contact',
    path: '/contact',
    label: { fr: 'Contact', en: 'Contact' },
    title: { fr: 'Contact', en: 'Contact' },
    description: {
      fr: 'Contacter Théo Celebi par e-mail, LinkedIn ou GitHub.',
      en: 'Get in touch with Théo Celebi by email, LinkedIn or GitHub.',
    },
    teaser: {
      fr: 'Une question ou une proposition ? Écris-moi.',
      en: 'A question or an offer? Drop me a line.',
    },
  },
];

export const navigation = {
  // Accueil
  homeFeaturedEyebrow: 'ls projets/ | head -3',
  homeFeaturedTitle: { fr: 'Projets à la une', en: 'Featured projects' },
  homeFeaturedIntro: {
    fr: "Un jeu multijoueur en temps réel, une revue de presse sourcée et une appli construite à trois : trois projets menés du serveur à l'écran.",
    en: 'A real-time multiplayer game, a sourced news digest and an app built as a team of three: three projects taken from the server to the screen.',
  },
  allProjects: { fr: 'Tous les projets', en: 'All projects' },
  homeExploreEyebrow: 'ls ~/',
  homeExploreTitle: { fr: 'Faire connaissance', en: 'Get to know me' },
  goTo: { fr: 'Ouvrir la page', en: 'Open page' },

  // Fiche projet
  breadcrumb: { fr: "Fil d'Ariane", en: 'Breadcrumb' },
  projectsRoot: { fr: 'Projets', en: 'Projects' },
  projectSwitcher: { fr: 'Choisir un projet', en: 'Choose a project' },
  projectPosition: { fr: 'Projet {n} sur {total}', en: 'Project {n} of {total}' },
  keyboardHint: {
    fr: 'Astuce : les flèches ← et → du clavier passent au projet précédent ou suivant.',
    en: 'Tip: the ← and → arrow keys go to the previous or next project.',
  },
  screenshots: { fr: "Captures d'écran et démo", en: 'Screenshots and demo' },
  prevNext: { fr: 'Projet précédent et suivant', en: 'Previous and next project' },

  // Page 404
  notFoundCode: '404',
  notFoundEyebrow: 'cd ./page-inconnue',
  notFoundTitle: { fr: 'Page introuvable', en: 'Page not found' },
  notFoundText: {
    fr: "Cette page n'existe pas ou a été déplacée.",
    en: 'This page does not exist or has been moved.',
  },
  projectNotFoundText: {
    fr: "Ce projet n'existe pas ou a été renommé. La liste complète est sur la page Projets.",
    en: 'This project does not exist or has been renamed. The full list is on the Projects page.',
  },
  notFoundDescription: {
    fr: 'Page introuvable sur le portfolio de Théo Celebi.',
    en: 'Page not found on Théo Celebi’s portfolio.',
  },
  backHome: { fr: "Retour à l'accueil", en: 'Back to home' },
};

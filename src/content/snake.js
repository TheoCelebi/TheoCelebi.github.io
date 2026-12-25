/**
 * Le snake de Pâté : il est la tête, sa traîne prend la couleur des gouttes qu'il avale.
 * Ici, uniquement les textes ; les règles sont dans components/snake/engine.js.
 */
export const snake = {
  title: 'Snake',
  play: { fr: 'Jouer au snake', en: 'Play snake' },
  start: { fr: 'Jouer', en: 'Play' },
  pause: { fr: 'Mettre en pause', en: 'Pause' },
  resume: { fr: 'Reprendre', en: 'Resume' },
  again: { fr: 'Rejouer', en: 'Play again' },
  leave: { fr: 'Retour au site', en: 'Back to the site' },
  close: { fr: 'Fermer le jeu', en: 'Close the game' },
  score: { fr: 'Score', en: 'Score' },
  best: { fr: 'Record', en: 'Best' },
  record: { fr: 'Nouveau record !', en: 'New record!' },
  final: { fr: 'Score : {n}.', en: 'Score: {n}.' },
  board: { fr: 'Plateau du snake', en: 'Snake board' },
  keys: {
    fr: 'Flèches ou ZQSD pour tourner, Espace pour faire une pause.',
    en: 'Arrow keys or WASD to steer, Space to pause.',
  },
  touch: { fr: 'Glisse le doigt sur le plateau, ou sers-toi des flèches.', en: 'Swipe on the board, or use the arrows.' },
  directions: {
    up: { fr: 'Haut', en: 'Up' },
    left: { fr: 'Gauche', en: 'Left' },
    down: { fr: 'Bas', en: 'Down' },
    right: { fr: 'Droite', en: 'Right' },
  },
  failed: {
    fr: "Le jeu ne s'est pas chargé. Recharge la page et retente ta chance.",
    en: 'The game did not load. Refresh the page and try again.',
  },
};

/** Quand il propose une partie de lui-même : une fois par visite. {n} est le record du visiteur. */
export const snakeOffers = {
  first: {
    fr: "Assez lu ? J'avale des gouttes, je grandis, et c'est toi qui conduis.",
    en: 'Read enough? I swallow drops, I grow, and you do the steering.',
  },
  again: { fr: "Ton record au snake : {n}. Je ne l'ai répété à personne.", en: "Your snake record: {n}. I haven't told anyone." },
};

/** Ce qu'il dit sur le plateau. */
export const snakeLines = {
  ready: {
    fr: "J'avale les gouttes, tu conduis. Évite les murs, et ma queue.",
    en: 'I swallow the drops, you steer. Mind the walls, and my tail.',
  },
  paused: { fr: 'Pause. Je retiens mon souffle.', en: 'Paused. Holding my breath.' },
  gulp: [
    { fr: 'GLOUP !', en: 'GULP!' },
    { fr: 'SLURP !', en: 'SLURP!' },
    { fr: 'MIAM !', en: 'YUM!' },
  ],
  splash: { fr: 'SPLASH !', en: 'SPLASH!' },
  wall: [
    { fr: "Le mur ne s'est pas poussé.", en: 'The wall did not move over.' },
    { fr: "Je me suis étalé. C'est un peu mon métier.", en: 'I made a splash. It is sort of my job.' },
    { fr: 'Sortie de tableau. En C, ça compile quand même.', en: 'Out of bounds. In C, that still compiles.' },
  ],
  tail: [
    { fr: "Je me suis mordu la queue. J'ai une queue ?", en: 'I bit my own tail. I have a tail?' },
    { fr: "Récursion sans condition d'arrêt.", en: 'Recursion with no base case.' },
    { fr: "J'ai un goût de trop peu. Et d'encre.", en: 'I taste of ink. Who knew.' },
  ],
  full: [{ fr: "Plus une case de libre. J'ai tout bu.", en: 'Not one free square left. I drank it all.' }],
};

/** De retour sur la page, après une partie : il ramène à la visite. */
export const snakeAfter = [
  { fr: 'Ouf, la terre ferme. On reprend la visite ?', en: 'Phew, solid ground. Back to the tour?' },
  { fr: 'Je digère. Tu peux lire pendant ce temps.', en: "I'm digesting. You can read in the meantime." },
];

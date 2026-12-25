/**
 * Pâté, la mascotte : une goutte d'encre qui accompagne le visiteur.
 * Un « pâté » est une tache d'encre ; en anglais, il s'appelle Blot.
 *
 * Une réplique ne sert qu'une fois par visite : quand une liste est épuisée, il réagit sans parler.
 * Les blagues sur les projets ne s'appuient que sur ce que disent leurs fiches.
 */

export const mascot = {
  name: { fr: 'Pâté', en: 'Blot' },
  open: {
    fr: 'Pâté, la mascotte : une blague, un snake ou une idée de page',
    en: 'Blot, the mascot: a joke, a game of snake or a page to visit',
  },
  close: { fr: 'Fermer la bulle', en: 'Close the bubble' },
  joke: { fr: 'Une blague', en: 'A joke' },
  hide: { fr: 'Masquer Pâté', en: 'Hide Blot' },
  call: { fr: 'Rappeler Pâté', en: 'Call Blot back' },
  bye: { fr: 'Je file. Tu me retrouves tout en bas de la page.', en: "I'm off. You can call me back from the bottom of the page." },
  hello: {
    fr: "Salut, moi c'est Pâté. Une goutte d'encre échappée de la page. Je t'accompagne ?",
    en: "Hi, I'm Blot. A drop of ink that escaped from the page. Mind if I tag along?",
  },
};

/** À la première visite d'une page. La clé est celle de la page, ou l'identifiant du projet. */
export const pageLines = {
  accueil: [{ fr: 'Retour à la case départ. Enfin, à la première case.', en: 'Back to square one. Well, panel one.' }],
  'a-propos': [
    {
      fr: "La photo est en noir et blanc. On a gardé la couleur pour moi.",
      en: 'The photo is black and white. They saved the colour for me.',
    },
  ],
  projets: [{ fr: "{n} façades animées. J'ai pris du pop-corn.", en: '{n} animated covers. I brought popcorn.' }],
  competences: [
    { fr: "Casque obligatoire : on descend jusqu'à la machine.", en: "Hard hats on: we're going down to the machine." },
  ],
  parcours: [
    {
      fr: "Ici, plus on descend, plus on recule dans le temps. J'ai pris mon sac.",
      en: 'The further down you go, the further back in time. I packed a bag.',
    },
  ],
  contact: [{ fr: "Tu écris ? Je fournis l'encre.", en: "Writing to him? I'll bring the ink." }],
  introuvable: [
    { fr: "Page introuvable. Pour une fois, la tache, ce n'est pas moi.", en: "Page not found. For once, the mess isn't mine." },
  ],

  'blind-reck': [{ fr: "Alerte spoiler : c'était Nina.", en: 'Spoiler alert: it was Nina.' }],
  source: [
    {
      fr: "Cette blague n'a aucune source. Elle va donc être supprimée.",
      en: 'This joke has no source. It will therefore be removed.',
    },
  ],
  'gestion-courses-cuisine': [
    {
      fr: "100 g d'oignons plus 100 g d'oignons, ça fait 200 g de larmes.",
      en: '100 g of onions plus 100 g of onions makes 200 g of tears.',
    },
  ],
  taskboard: [
    {
      fr: "Supprime-moi et Kubernetes en relance un autre. Je dis ça, ne le fais pas.",
      en: 'Delete me and Kubernetes starts another one. Please do not test that.',
    },
  ],
  'carnet-de-cuisine': [
    {
      fr: "Des nuggets à 323 kcal la portion. Moi, zéro : je suis de l'encre.",
      en: 'Nuggets at 323 kcal a serving. Me? Zero, I am made of ink.',
    },
  ],
  'bot-piscine': [
    { fr: "Une goutte à la piscine. Personne ne m'a vu plonger.", en: 'A drop at the pool. Nobody saw me dive in.' },
  ],
  jobpilot: [
    { fr: "Une note de 0 à 100 ? Mets-moi 101, pour l'audace.", en: 'A score from 0 to 100? Give me 101, for nerve.' },
  ],
  'serveur-https-c': [
    {
      fr: "Ce que je viens de dire était chiffré. Tu n'as rien compris ? Parfait.",
      en: 'What I just said was encrypted. Understood nothing? Perfect.',
    },
  ],
  'bras-pick-and-place': [
    {
      fr: "Si la pince me confond avec l'objet, préviens-moi.",
      en: 'If the gripper mistakes me for the object, let me know.',
    },
  ],
};

/** Quand le visiteur fait quelque chose. */
export const eventLines = {
  dark: [
    { fr: "Qui a éteint la lumière ? Ah. C'est toi.", en: 'Who turned off the lights? Oh. You did.' },
    { fr: "Le noir, pour une goutte d'encre, c'est la maison.", en: 'For a drop of ink, the dark is home.' },
  ],
  light: [{ fr: 'Aïe. Préviens, la prochaine fois.', en: 'Ouch. Warn me next time.' }],
  lang: [{ fr: 'En français, je redeviens Pâté. Sans croûte.', en: "In English, I'm called Blot. I didn't get a say." }],
  clac: [
    { fr: "J'ai failli me renverser !", en: 'I nearly spilled!' },
    { fr: "Encore ? Mes oreilles. Enfin, si j'en avais.", en: 'Again? My ears. If I had any.' },
    { fr: "D'accord, c'est toi à la batterie.", en: "Fine, you're on drums." },
  ],
  cv: [
    { fr: "Une page, pas une de plus. J'ai vérifié, je n'ai pas bavé.", en: "One page, not one more. I checked: no smudges." },
  ],
  mail: [{ fr: 'Bon courage pour la formule de politesse.', en: 'Good luck with the sign-off.' }],
  github: [
    { fr: 'Tu vas lire le code ? Moi, je préfère les commentaires.', en: "Off to read the code? I'm more into the comments." },
  ],
  linkedin: [{ fr: "LinkedIn, c'est comme ici, mais sans le CLAC.", en: 'LinkedIn is like this place, minus the CLACK.' }],
  motionOff: [{ fr: "D'accord, je ne bouge plus. Parler, ça compte ?", en: "Fine, I won't move. Does talking count?" }],
  motionOn: [{ fr: 'Ah, mes jambes !', en: 'Ah, my legs!' }],
  skills: [{ fr: 'Et la lumière fut. Sans toucher au thème.', en: 'Let there be light. No theme switch needed.' }],
  fast: [{ fr: "Doucement ! J'ai de toutes petites jambes.", en: 'Slow down! I have tiny legs.' }],
  top: [{ fr: "On remonte ? Je prends l'ascenseur.", en: "Going up? I'll take the lift." }],
  copy: [{ fr: 'Copier-coller. Le début de tout grand projet.', en: 'Copy and paste. How every great project starts.' }],
  back: [{ fr: "Te revoilà ! J'ai gardé ta place.", en: "You're back! I saved your spot." }],
  wake: [{ fr: 'Je ne dormais pas. Je compilais.', en: "I wasn't sleeping. I was compiling." }],
  grab: [
    { fr: 'Hé ! On ne touche pas, je tache.', en: 'Hey! Hands off, I stain.' },
    { fr: 'Attention, encre fraîche.', en: 'Careful, wet ink.' },
    { fr: 'Tu avais les mains propres ? Plus maintenant.', en: 'Were your hands clean? Not any more.' },
  ],
  hold: [{ fr: "La vue est belle, d'ici. Tu me poses quand ?", en: 'Nice view from up here. When do I get down?' }],
  shake: [
    { fr: "« Agiter avant l'emploi », c'est pour les autres encres.", en: '"Shake well before use" is for other inks.' },
  ],
  drop: [
    { fr: 'Atterrissage sans éclaboussure.', en: 'Landed without a splash.' },
    { fr: 'Merci pour la balade.', en: 'Thanks for the ride.' },
  ],
  throw: [
    { fr: 'Je vole ! Ah non. Je tombe.', en: "I'm flying! Oh no. Falling." },
    { fr: "On m'avait dit stylo plume, pas avion en papier.", en: 'They said fountain pen, not paper plane.' },
  ],
  poke: [
    { fr: 'Hé ! Je ne suis pas un bouton. Bon, techniquement, si.', en: "Hey! I'm not a button. Well, technically I am." },
  ],
};

/** Quand il filtre les projets par technologie. */
export const technoLines = {
  React: [{ fr: 'Un clic, et tout se redessine. Moi compris.', en: 'One click and everything re-renders. Me included.' }],
  'Node.js': [
    { fr: 'node_modules : le seul dossier plus lourd que mes blagues.', en: 'node_modules: the only folder heavier than my jokes.' },
  ],
  Python: [
    { fr: "En Python, un espace de travers et tout s'écroule. Respect.", en: 'In Python, one stray space and it all falls down. Respect.' },
  ],
  PostgreSQL: [
    { fr: "SELECT blague FROM pate; Une ligne trouvée : celle-ci.", en: 'SELECT joke FROM blot; One row found: this one.' },
  ],
  Docker: [
    { fr: '« Chez moi, ça marche. » Docker livre le « chez moi » avec.', en: '"Works on my machine." Docker ships the machine too.' },
  ],
  C: [{ fr: "En C, quand je déborde, ça s'appelle un buffer overflow.", en: 'In C, when I spill over, they call it a buffer overflow.' }],
};

/** Celles qu'il raconte quand on lui en demande une. */
export const jokes = [
  {
    fr: 'Pourquoi les développeurs confondent Halloween et Noël ? Parce que OCT 31 = DEC 25.',
    en: 'Why do developers mix up Halloween and Christmas? Because OCT 31 = DEC 25.',
  },
  {
    fr: "Une goutte d'encre entre dans un bar. Le barman : « Encore une tache. »",
    en: 'A drop of ink walks into a bar. The barman says: "Not another stain."',
  },
  {
    fr: "J'avais une blague sur UDP. Je ne saurai jamais si tu l'as reçue.",
    en: "I had a joke about UDP. I'll never know if you got it.",
  },
  {
    fr: "Il y a 10 sortes de gens : ceux qui comprennent le binaire et les autres.",
    en: "There are 10 kinds of people: those who understand binary and those who don't.",
  },
  {
    fr: 'Blague asynchrone : tu vas rire. Plus tard.',
    en: 'Asynchronous joke: you will laugh. Later.',
  },
  {
    fr: "Deux octets se croisent. « Tu es tout pâle. » « Je crois que j'ai perdu un bit. »",
    en: 'Two bytes meet. "You look pale." "I think I lost a bit."',
  },
  {
    fr: "J'ai une blague sur la récursivité. Mais d'abord, j'ai une blague sur la récursivité.",
    en: 'I have a joke about recursion. But first, I have a joke about recursion.',
  },
  {
    fr: "Il n'y a que deux choses difficiles en informatique : nommer les choses, vider le cache et les erreurs de un.",
    en: 'There are only two hard things in computing: naming things, clearing the cache and off-by-one errors.',
  },
];

export const jokesDone = {
  fr: "Je suis à sec. C'est un comble, pour une goutte.",
  en: "I've run dry. Not great, for a drop.",
};

/** Ses propositions de visite. {title} est remplacé par le nom du projet. */
export const suggestions = {
  start: { fr: 'Par où on commence ?', en: 'Where shall we start?' },
  project: { fr: "Tu n'as pas encore ouvert « {title} ». On y va ?", en: 'You haven’t opened "{title}" yet. Shall we?' },
  lastProject: { fr: 'Plus qu’un projet à voir : « {title} ».', en: 'Only one project left to see: "{title}".' },
  page: { fr: "Je connais un coin que tu n'as pas vu.", en: "I know a corner you haven't seen." },
  allSeen: {
    fr: "Tu as tout visité. Il ne reste plus qu'à dire bonjour.",
    en: "You've seen it all. All that's left is to say hello.",
  },
  lost: { fr: 'Je connais le chemin. Suis-moi.', en: 'I know the way. Follow me.' },
};

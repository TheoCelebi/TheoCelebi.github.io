/**
 * Compétences, rangées de l'écran à la machine.
 * `layers` : les couches d'une application, de la plus visible à la plus profonde ;
 *            `languages` s'affiche en grand, `tools` en dessous.
 * `extras` : ce qui ne tient pas dans une couche.
 * Une compétence qui figure dans la pile d'un projet devient un lien vers ce projet ;
 * « tech » donne le nom à chercher quand il diffère du libellé (voir techs.js).
 */

export const layers = [
  {
    id: 'ecran',
    title: { fr: "L'écran", en: 'The screen' },
    text: {
      fr: "Des interfaces web, une app iPhone, et l'intégration de sites chez Speedyweb.",
      en: 'Web interfaces, an iPhone app, and building sites at Speedyweb.',
    },
    languages: ['JavaScript', 'TypeScript', 'HTML / CSS', { label: 'Swift / SwiftUI', tech: 'Swift' }],
    tools: ['React', 'Vite', 'Tailwind CSS', 'Figma', 'Thelia CMS'],
  },
  {
    id: 'serveur',
    title: { fr: 'Le serveur', en: 'The server' },
    text: {
      fr: 'Des API et du temps réel, en Node.js ou en Python.',
      en: 'APIs and real-time features, in Node.js or Python.',
    },
    languages: ['Python', 'Java', 'PHP'],
    tools: ['Node.js', 'Express', 'FastAPI', 'Socket.IO', { fr: 'API REST', en: 'REST APIs' }],
  },
  {
    id: 'donnees',
    title: { fr: 'Les données', en: 'The data' },
    text: {
      fr: "Des bases relationnelles, d'un simple fichier SQLite à PostgreSQL dans un cluster.",
      en: 'Relational databases, from a single SQLite file to PostgreSQL in a cluster.',
    },
    languages: [{ label: 'SQL', tech: 'PostgreSQL' }],
    tools: ['PostgreSQL', 'SQLite', 'MySQL', 'Pandas', 'NumPy'],
  },
  {
    id: 'mise-en-ligne',
    title: { fr: 'La mise en ligne', en: 'Going live' },
    text: {
      fr: 'Des conteneurs, un déploiement sur Kubernetes et des tâches qui se lancent seules.',
      en: 'Containers, a Kubernetes deployment and jobs that run on their own.',
    },
    languages: [],
    tools: ['Docker', 'GitHub Actions', 'Kubernetes', 'Railway'],
  },
  {
    id: 'machine',
    title: { fr: 'La machine', en: 'The machine' },
    text: {
      fr: "Un serveur HTTPS écrit en C, de l'assembleur et de l'analyse de binaires.",
      en: 'An HTTPS server written in C, assembly and binary analysis.',
    },
    languages: ['C', 'C++', { fr: 'Assembleur x86-64', en: 'x86-64 assembly' }],
    tools: [
      'Linux',
      { label: 'OpenSSL / TLS', tech: 'OpenSSL' },
      { label: 'Reverse engineering', tech: 'radare2' },
      'radare2',
    ],
  },
];

export const extras = [
  {
    id: 'algo',
    title: { fr: 'Algorithmique', en: 'Algorithms' },
    items: [
      { label: { fr: 'Théorie des graphes', en: 'Graph theory' }, tech: 'Graphes' },
      {
        label: { fr: 'Recherche de chemin (BFS, UCS, A*)', en: 'Pathfinding (BFS, UCS, A*)' },
        tech: 'Recherche de chemin',
      },
    ],
  },
  {
    id: 'outils',
    title: { fr: 'Au quotidien', en: 'Every day' },
    // Git sert partout, pas seulement dans le projet qui le cite : pas de lien.
    items: [{ label: 'Git', tech: '' }, 'VS Code', { fr: 'Assistants IA', en: 'AI assistants' }],
  },
  {
    id: 'langues',
    title: { fr: 'Langues', en: 'Spoken languages' },
    items: [
      { fr: 'Français · natif', en: 'French · native' },
      { fr: 'Anglais · professionnel', en: 'English · professional' },
    ],
  },
  {
    id: 'savoir-etre',
    title: { fr: 'Savoir-être', en: 'Soft skills' },
    items: [
      { fr: "Esprit d'équipe", en: 'Team spirit' },
      { fr: 'Rigueur', en: 'Rigour' },
      { fr: 'Communication', en: 'Communication' },
      { fr: 'Curiosité', en: 'Curiosity' },
    ],
  },
];

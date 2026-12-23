/**
 * Compétences, regroupées par famille.
 * Le nom de dossier (dir) sert à l'habillage « terminal » de la section.
 * Une compétence qui figure dans la pile d'un projet devient un lien vers ce projet ;
 * « tech » donne le nom à chercher quand il diffère du libellé (voir techs.js).
 */

export const skills = [
  {
    dir: 'langages',
    title: { fr: 'Langages', en: 'Languages' },
    items: [
      'JavaScript',
      'TypeScript',
      'Python',
      'C',
      'C++',
      'Java',
      'PHP',
      { label: 'SQL', tech: 'PostgreSQL' },
      { label: 'Swift / SwiftUI', tech: 'Swift' },
      'HTML / CSS',
      { fr: 'Assembleur x86-64', en: 'x86-64 assembly' },
    ],
  },
  {
    dir: 'front',
    title: { fr: 'Front-end', en: 'Front end' },
    items: ['React', 'Vite', 'Tailwind CSS', 'Figma'],
  },
  {
    dir: 'back',
    title: { fr: 'Back-end et données', en: 'Back end and data' },
    items: [
      'Node.js',
      'Express',
      'Socket.IO',
      'FastAPI',
      { fr: 'API REST', en: 'REST APIs' },
      'PostgreSQL',
      'SQLite',
      'MySQL',
      'Pandas',
      'NumPy',
    ],
  },
  {
    dir: 'outils',
    title: { fr: 'Outils', en: 'Tools' },
    items: [
      'Git',
      'Docker',
      'Kubernetes',
      'GitHub Actions',
      'Railway',
      'VS Code',
      'Thelia CMS',
      { fr: 'Assistants IA', en: 'AI assistants' },
    ],
  },
  {
    dir: 'bas-niveau',
    title: { fr: 'Bas niveau et sécurité', en: 'Low level and security' },
    items: [
      'Linux',
      { label: 'OpenSSL / TLS', tech: 'OpenSSL' },
      { label: 'Reverse engineering', tech: 'radare2' },
      'radare2',
    ],
  },
  {
    dir: 'algo',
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
    dir: 'langues',
    title: { fr: 'Langues', en: 'Spoken languages' },
    items: [
      { fr: 'Français · natif', en: 'French · native' },
      { fr: 'Anglais · professionnel', en: 'English · professional' },
    ],
  },
  {
    dir: 'savoir-etre',
    title: { fr: 'Savoir-être', en: 'Soft skills' },
    items: [
      { fr: "Esprit d'équipe", en: 'Team spirit' },
      { fr: 'Rigueur', en: 'Rigour' },
      { fr: 'Communication', en: 'Communication' },
      { fr: 'Curiosité', en: 'Curiosity' },
    ],
  },
];

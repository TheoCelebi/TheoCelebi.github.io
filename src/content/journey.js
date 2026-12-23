/**
 * Formation et expériences professionnelles, affichées sur la frise du parcours.
 * `start` place chaque étape à sa date ; `period` est le texte affiché.
 */

// Lignes de la frise, dans l'ordre où elles commencent. Un emploi a sa propre ligne
// (même identifiant) ; les projets rejoignent « formation » ou « perso » (champ `school`).
export const lanes = [
  { id: 'hyatt', label: 'Hyatt Paris Regency' },
  { id: 'speedyweb', label: 'Speedyweb' },
  { id: 'formation', label: { fr: 'Formation', en: 'Education' } },
  { id: 'perso', label: { fr: 'Projets personnels', en: 'Personal projects' } },
];

export const education = [
  {
    id: 'esilv',
    start: '2024-09-01',
    title: { fr: 'Bachelor Informatique et Cybersécurité', en: "Bachelor's in Computer Science and Cybersecurity" },
    place: 'ESILV · Paris La Défense',
    period: { fr: 'Depuis septembre 2024', en: 'Since September 2024' },
  },
  {
    id: 'bac',
    start: '2024-06-01',
    title: { fr: 'Baccalauréat STI2D', en: 'Baccalauréat STI2D (technology track)' },
    place: 'Lycée Léonard de Vinci',
    period: { fr: 'Juin 2024', en: 'June 2024' },
    detail: {
      fr: 'Option Système Informatique Numérique.',
      en: 'Digital and information systems option.',
    },
  },
];

export const experience = [
  {
    id: 'speedyweb',
    start: '2023-02-01',
    title: { fr: 'Intégration web', en: 'Web integration' },
    place: { fr: 'Speedyweb · télétravail complet', en: 'Speedyweb · fully remote' },
    period: { fr: 'Depuis février 2023', en: 'Since February 2023' },
    detail: {
      fr: 'Intégration de sites de location à destination des loueurs.',
      en: 'Building rental websites for rental companies.',
    },
    items: [
      { fr: 'Intégration HTML et CSS.', en: 'HTML and CSS integration.' },
      {
        fr: 'Gestion des contenus textuels avec le CMS Thelia.',
        en: 'Managing text content with the Thelia CMS.',
      },
      {
        fr: 'Sélection et optimisation des visuels avec la suite Adobe.',
        en: 'Selecting and optimising visual assets with the Adobe suite.',
      },
      {
        fr: 'Déploiement sur les 8 serveurs avec FileZilla.',
        en: 'Deployment to the 8 servers with FileZilla.',
      },
    ],
  },
  {
    id: 'hyatt',
    start: '2023-01-01',
    title: { fr: 'Employé polyvalent', en: 'Multi-skilled hotel employee' },
    place: 'Hyatt Paris Regency · Paris 17e',
    period: { fr: 'Depuis janvier 2023', en: 'Since January 2023' },
    items: [
      { fr: 'Runner et room service.', en: 'Runner and room service.' },
      { fr: 'Accompagnement des clients en anglais.', en: 'Assisting guests in English.' },
      { fr: 'Réassort et gestion des stocks.', en: 'Restocking and stock management.' },
    ],
  },
];

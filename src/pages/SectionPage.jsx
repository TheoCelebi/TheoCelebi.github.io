import { HeadingLevelContext } from '../components/SectionHeading.jsx';

/**
 * Affiche une section existante (À propos, Compétences…) comme une page à part entière.
 * Le contexte fait du titre de la section le h1 de la page : pas de titre en double,
 * et les composants de section restent inchangés.
 */
export default function SectionPage({ children }) {
  return <HeadingLevelContext.Provider value={1}>{children}</HeadingLevelContext.Provider>;
}

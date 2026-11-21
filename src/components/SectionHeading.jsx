import { createContext, useContext } from 'react';
import Reveal from './Reveal.jsx';

/**
 * Niveau de titre par défaut des SectionHeading d'une partie de l'arbre.
 * Une page qui affiche une section seule (À propos, Contact…) fournit 1 :
 * le titre de la section devient alors le h1 de la page, sans toucher au composant de section.
 */
export const HeadingLevelContext = createContext(2);

/**
 * En-tête de section : une ligne de commande, puis le titre.
 * L'identifiant du titre sert d'étiquette accessible à la section (aria-labelledby).
 * La prop `level` reste prioritaire sur le niveau fourni par le contexte.
 */
export default function SectionHeading({ id, command, title, intro, level }) {
  const contextLevel = useContext(HeadingLevelContext);
  const headingLevel = level ?? contextLevel;
  const Heading = `h${headingLevel}`;
  const isPageTitle = headingLevel === 1;

  return (
    <Reveal className="mb-10 md:mb-14">
      <p className="eyebrow mb-4">
        <span aria-hidden="true">&gt; </span>
        {command}
      </p>
      <Heading
        id={id}
        // Le titre de page reçoit le focus à chaque changement de page.
        tabIndex={isPageTitle ? -1 : undefined}
        className={`section-title ${isPageTitle ? 'page-title-focus' : ''}`}
      >
        {title}
      </Heading>
      {intro ? <p className="text-muted mt-6 max-w-2xl">{intro}</p> : null}
    </Reveal>
  );
}

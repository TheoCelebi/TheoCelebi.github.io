import { useContext } from 'react';
import { lab } from '../content/lab.js';
import { projects } from '../content/projects.js';
import { labSection, projectsSection } from '../content/site.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import ProjectCard from './ProjectCard.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading, { HeadingLevelContext } from './SectionHeading.jsx';

// Classes de largeur écrites en entier pour que Tailwind les détecte.
const FEATURED_SPAN = 'md:col-span-2 lg:col-span-6';
// Grande taille : selon le nombre de cartes sur la dernière ligne (3, 2 ou 1).
const LG_SPANS = { 3: 'lg:col-span-2', 2: 'lg:col-span-3', 1: 'lg:col-span-6' };
const MD_FULL = 'md:col-span-2';

/**
 * Calcule la largeur de chaque carte, quel que soit le nombre de projets :
 * un projet phare occupe toute la ligne ; les autres se rangent par trois
 * (par deux sur tablette), et la dernière ligne incomplète s'étire pour rester pleine.
 */
export function gridSpans(list) {
  const spans = new Array(list.length).fill('');
  let run = [];

  const flush = () => {
    const count = run.length;
    const remainder = count % 3;
    run.forEach((itemIndex, position) => {
      const inLastRow = remainder !== 0 && position >= count - remainder;
      const lg = LG_SPANS[inLastRow ? remainder : 3];
      // Sur tablette (2 colonnes), une dernière carte seule prend toute la largeur.
      const md = count % 2 === 1 && position === count - 1 ? MD_FULL : '';
      spans[itemIndex] = `${md} ${lg}`.trim();
    });
    run = [];
  };

  list.forEach((project, index) => {
    if (project.featured) {
      flush();
      spans[index] = FEATURED_SPAN;
    } else {
      run.push(index);
    }
  });
  flush();

  return spans;
}

/** Grille de cartes de projets, réutilisée par la page Projets et l'accueil. */
export function ProjectGrid({ list, headingLevel = 3 }) {
  const spans = gridSpans(list);

  return (
    <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-6">
      {list.map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          featured={Boolean(project.featured)}
          headingLevel={headingLevel}
          delay={project.featured ? 0 : (index % 3) * 80}
          className={spans[index]}
        />
      ))}
    </div>
  );
}

function Lab({ headingLevel }) {
  const { t } = useLanguage();
  const Title = `h${headingLevel}`;
  const ItemTitle = `h${headingLevel + 1}`;

  return (
    <div className="mt-20 md:mt-28">
      <Reveal className="mb-8">
        <p className="eyebrow mb-3">
          <span aria-hidden="true">&gt; </span>
          {labSection.eyebrow}
        </p>
        <Title className="subhead">{t(labSection.title)}</Title>
        <p className="mt-4 max-w-2xl text-muted">{t(labSection.intro)}</p>
      </Reveal>

      <ul className="grid gap-6 md:grid-cols-3">
        {lab.map((item, index) => (
          <Reveal as="li" key={item.id} delay={index * 80} className="panel panel-sm flex flex-col p-5">
            <p className="font-mono text-xs text-muted">{t(item.kind)}</p>
            <ItemTitle className="mt-2 text-xl font-bold">{t(item.title)}</ItemTitle>
            <p className="mt-3 text-[0.95rem]">{t(item.text)}</p>
            <ul className="mt-auto flex flex-wrap gap-2 pt-5">
              {item.tags.map((tag, tagIndex) => (
                <li key={tagIndex} className="tag">
                  {t(tag)}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  // Les titres des cartes et du Labo suivent le niveau du titre de section (h1 sur la page Projets).
  const sectionLevel = useContext(HeadingLevelContext);

  return (
    <section id="projets" aria-labelledby="titre-projets" className="section">
      <div className="container-page">
        <SectionHeading
          id="titre-projets"
          command={projectsSection.eyebrow}
          title={t(projectsSection.title)}
          intro={t(projectsSection.intro)}
        />

        <ProjectGrid list={projects} headingLevel={sectionLevel + 1} />

        <Lab headingLevel={sectionLevel + 1} />
      </div>
    </section>
  );
}

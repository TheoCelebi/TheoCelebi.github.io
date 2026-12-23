import { useContext } from 'react';
import { lab } from '../content/lab.js';
import { projects } from '../content/projects.js';
import { labSection, projectsSection } from '../content/site.js';
import { countTech, filterTechs, techLabel, usesTech } from '../content/techs.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { pageHref, technoHref } from '../hooks/useRoute.js';
import MotionToggle from './MotionToggle.jsx';
import ProjectCard from './ProjectCard.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading, { HeadingLevelContext } from './SectionHeading.jsx';

// Classes de largeur écrites en entier pour que Tailwind les détecte.
// La clé est le nombre de cartes sur la rangée, dans une grille de douze colonnes.
const FEATURED_SPAN = 'md:col-span-2 lg:col-span-12';
const LG_SPANS = { 1: 'lg:col-span-12', 2: 'lg:col-span-6', 3: 'lg:col-span-4' };
const XL_SPANS = { 1: '3xl:col-span-12', 2: '3xl:col-span-6', 3: '3xl:col-span-4', 4: '3xl:col-span-3' };
const MD_FULL = 'md:col-span-2';

/** Répartit `count` cartes en rangées de `max` au plus, aussi égales que possible : 5 → 3 + 2. */
function rowSizes(count, max) {
  const rows = Math.ceil(count / max);
  return Array.from({ length: rows }, (_, row) => Math.floor(count / rows) + (row < count % rows ? 1 : 0)).flatMap(
    (size) => new Array(size).fill(size),
  );
}

/**
 * Calcule la largeur de chaque carte, quel que soit le nombre de projets : un projet phare
 * occupe toute la ligne ; les autres se rangent par deux sur tablette, trois sur ordinateur
 * et quatre sur grand écran, en rangées toujours pleines.
 */
export function gridSpans(list) {
  const spans = new Array(list.length).fill('');
  let run = [];

  const flush = () => {
    const count = run.length;
    const lg = rowSizes(count, 3);
    const xl = rowSizes(count, 4);
    run.forEach((itemIndex, position) => {
      // Sur tablette (2 colonnes), une dernière carte seule prend toute la largeur.
      const md = count % 2 === 1 && position === count - 1 ? MD_FULL : '';
      spans[itemIndex] = `${md} ${LG_SPANS[lg[position]]} ${XL_SPANS[xl[position]]}`.trim();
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
    <>
      <div className="mb-3 -mt-4 flex md:-mt-6 md:justify-end">
        <MotionToggle />
      </div>
      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-12">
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
    </>
  );
}

/** Liens de filtre : ils changent l'adresse, le résultat peut donc être partagé. */
function TechFilter({ active }) {
  const { t, lang } = useLanguage();
  // Une technologie ouverte depuis la page Compétences s'ajoute aux choix habituels.
  const techs = active && !filterTechs.includes(active) ? [...filterTechs, active] : filterTechs;
  const count = active ? countTech(active) : 0;

  return (
    <nav aria-label={t(projectsSection.filterLabel)} className="mb-10">
      <p className="meta-label" aria-hidden="true">
        {t(projectsSection.filterLabel)}
      </p>
      <ul className="flex flex-wrap gap-2">
        <li className="flex">
          <a className="tag tag-link tag-filter" href={pageHref('projets', lang)} aria-current={active ? undefined : 'true'}>
            {t(projectsSection.filterAll)}
          </a>
        </li>
        {techs.map((tech) => (
          <li key={tech} className="flex">
            <a
              className="tag tag-link tag-filter"
              href={technoHref(tech, lang)}
              aria-current={tech === active ? 'true' : undefined}
            >
              {t(techLabel(tech))}
            </a>
          </li>
        ))}
      </ul>
      <p role="status" className={active ? 'mt-4 text-muted' : 'sr-only'}>
        {active
          ? t(projectsSection.filterStatus)
              .replace('{n}', String(count))
              .replace('{s}', count > 1 ? 's' : '')
              .replace('{tech}', t(techLabel(active)))
          : ''}
      </p>
    </nav>
  );
}

function Lab({ list, headingLevel }) {
  const { t } = useLanguage();
  const Title = `h${headingLevel}`;
  const ItemTitle = `h${headingLevel + 1}`;

  return (
    <div className="mt-20 first:mt-0 md:mt-28">
      <Reveal className="mb-8">
        <p className="eyebrow mb-3">
          <span aria-hidden="true">&gt; </span>
          {labSection.eyebrow}
        </p>
        <Title className="subhead">{t(labSection.title)}</Title>
        <p className="mt-4 max-w-2xl text-muted">{t(labSection.intro)}</p>
      </Reveal>

      <ul className="grid gap-6 md:grid-cols-3">
        {list.map((item, index) => (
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

export default function Projects({ techno }) {
  const { t } = useLanguage();
  // Les titres des cartes et du Labo suivent le niveau du titre de section (h1 sur la page Projets).
  const sectionLevel = useContext(HeadingLevelContext);
  // Une technologie inconnue dans l'adresse est ignorée : tous les projets s'affichent.
  const active = techno && techLabel(techno) ? techno : null;
  const shownProjects = active ? projects.filter((project) => usesTech(project, active)) : projects;
  const shownLab = active ? lab.filter((item) => usesTech(item, active)) : lab;

  return (
    <section id="projets" aria-labelledby="titre-projets" className="section">
      <div className="container-page">
        <SectionHeading
          id="titre-projets"
          command={projectsSection.eyebrow}
          title={t(projectsSection.title)}
          intro={t(projectsSection.intro)}
        />

        <TechFilter active={active} />

        {shownProjects.length > 0 ? <ProjectGrid list={shownProjects} headingLevel={sectionLevel + 1} /> : null}
        {shownLab.length > 0 ? <Lab list={shownLab} headingLevel={sectionLevel + 1} /> : null}
      </div>
    </section>
  );
}

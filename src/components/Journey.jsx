import { useContext } from 'react';
import { education, experience } from '../content/journey.js';
import { projects } from '../content/projects.js';
import { hero, journeySection, site } from '../content/site.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { projectHref } from '../hooks/useRoute.js';
import Reveal from './Reveal.jsx';
import SectionHeading, { HeadingLevelContext } from './SectionHeading.jsx';
import { DownloadIcon } from './icons.jsx';

// Les projets datés, du plus récent au plus ancien.
const DATED_PROJECTS = projects.filter((project) => project.start).sort((a, b) => b.start.localeCompare(a.start));

/** Frise des emplois ou de la formation. */
function Timeline({ titleId, title, items }) {
  const { t } = useLanguage();
  // Titres relatifs au titre de section : h2/h3 quand le parcours est une page, h3/h4 sinon.
  const level = useContext(HeadingLevelContext);
  const Title = `h${level + 1}`;
  const ItemTitle = `h${level + 2}`;

  return (
    <Reveal>
      <Title id={titleId} className="subhead mb-8">
        {title}
      </Title>
      <ol className="timeline" aria-labelledby={titleId}>
        {items.map((item) => (
          <li key={item.id} className="timeline-item" data-current={item.current ? 'true' : undefined}>
            {item.period ? <p className="font-mono text-xs text-muted">{t(item.period)}</p> : null}
            <ItemTitle className="mt-1 text-xl font-bold">{t(item.title)}</ItemTitle>
            <p className="font-medium">{t(item.place)}</p>
            {item.detail ? <p className="mt-2 text-muted">{t(item.detail)}</p> : null}
            {item.items ? (
              <ul className="bullet-list mt-3 text-[0.95rem]">
                {item.items.map((line, index) => (
                  <li key={index}>{t(line)}</li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

/** Projets par date, repris de content/projects.js : une ligne chacun, le détail est sur la fiche. */
function DatedProjects() {
  const { t, lang } = useLanguage();
  const level = useContext(HeadingLevelContext);
  const Title = `h${level + 1}`;
  const ItemTitle = `h${level + 2}`;

  return (
    <Reveal className="mt-16 md:mt-20">
      <Title id="titre-parcours-projets" className="subhead mb-8">
        {t(journeySection.projectsTitle)}
      </Title>
      <ol className="journey-projects" aria-labelledby="titre-parcours-projets">
        {DATED_PROJECTS.map((project) => (
          <li key={project.slug}>
            <p className="font-mono text-xs leading-6 text-muted">{t(project.period)}</p>
            <div>
              <ItemTitle className="text-lg font-bold">
                <a className="link" href={projectHref(project.slug, lang)}>
                  {t(project.title)}
                </a>
              </ItemTitle>
              <p className="text-[0.95rem] text-muted">{t(project.kind)}</p>
            </div>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}

export default function Journey() {
  const { t } = useLanguage();

  return (
    <section id="parcours" aria-labelledby="titre-parcours" className="section">
      <div className="container-page">
        <SectionHeading id="titre-parcours" command={journeySection.eyebrow} title={t(journeySection.title)} />

        <div className="grid gap-14 md:grid-cols-[1.3fr_1fr] md:gap-16">
          <Timeline titleId="titre-experiences" title={t(journeySection.experienceTitle)} items={experience} />
          <Timeline titleId="titre-formation" title={t(journeySection.educationTitle)} items={education} />
        </div>

        <DatedProjects />

        {site.cvUrl ? (
          <Reveal className="panel mt-14 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium">{t(journeySection.cvText)}</p>
            <a className="btn btn-primary" href={site.cvUrl} download>
              <DownloadIcon size={18} />
              {t(hero.ctaCv)}
            </a>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

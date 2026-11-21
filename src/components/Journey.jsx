import { useContext } from 'react';
import { education, experience } from '../content/journey.js';
import { projects } from '../content/projects.js';
import { hero, journeySection, site } from '../content/site.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { projectHref } from '../hooks/useHashRoute.js';
import Reveal from './Reveal.jsx';
import SectionHeading, { HeadingLevelContext } from './SectionHeading.jsx';
import { ArrowRightIcon, DownloadIcon } from './icons.jsx';

/**
 * Frise des expériences : les emplois et les projets, du plus récent au plus ancien.
 * Les projets sont repris de content/projects.js, avec un lien vers leur fiche.
 */
function buildExperienceItems() {
  const jobs = experience.map((job) => ({ ...job, type: 'job' }));
  const projectItems = projects
    .filter((project) => project.start)
    .map((project) => ({
      id: project.slug,
      type: 'project',
      start: project.start,
      title: project.title,
      place: project.kind,
      period: project.period,
      detail: project.tagline,
      current: Boolean(project.wip),
      href: projectHref(project.slug),
    }));

  return [...jobs, ...projectItems].sort((a, b) => (b.start ?? '').localeCompare(a.start ?? ''));
}

const EXPERIENCE_ITEMS = buildExperienceItems();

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
            <p className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
              {item.type ? (
                <span className={item.type === 'project' ? 'badge' : 'tag'}>
                  {t(item.type === 'project' ? journeySection.projectBadge : journeySection.jobBadge)}
                </span>
              ) : null}
              {item.period ? <span>{t(item.period)}</span> : null}
            </p>
            <ItemTitle className="mt-1 text-xl font-bold">
              {item.href ? (
                <a className="link" href={item.href}>
                  {t(item.title)}
                </a>
              ) : (
                t(item.title)
              )}
            </ItemTitle>
            <p className="font-medium">{t(item.place)}</p>
            {item.detail ? <p className="mt-2 text-muted">{t(item.detail)}</p> : null}
            {item.items ? (
              <ul className="bullet-list mt-3 text-[0.95rem]">
                {item.items.map((line, index) => (
                  <li key={index}>{t(line)}</li>
                ))}
              </ul>
            ) : null}
            {item.href ? (
              <a className="read-more mt-2" href={item.href} aria-hidden="true" tabIndex={-1}>
                {t(journeySection.projectLink)}
                <ArrowRightIcon size={14} />
              </a>
            ) : null}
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
          <Timeline titleId="titre-experiences" title={t(journeySection.experienceTitle)} items={EXPERIENCE_ITEMS} />
          <Timeline titleId="titre-formation" title={t(journeySection.educationTitle)} items={education} />
        </div>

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

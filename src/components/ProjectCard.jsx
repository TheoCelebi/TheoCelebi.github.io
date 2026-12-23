import { shots } from '../content/shots.js';
import { projectsSection } from '../content/site.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { projectHref } from '../hooks/useRoute.js';
import Diagram from './Diagrams.jsx';
import Reveal from './Reveal.jsx';
import { ArrowRightIcon } from './icons.jsx';

export function ProjectBadges({ project, featured = false }) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      {featured ? <span className="badge">{t(projectsSection.featured)}</span> : null}
      {project.wip ? <span className="badge">{t(projectsSection.wip)}</span> : null}
      <p className="font-mono text-xs text-muted">
        {t(project.kind)} · {t(project.period)}
      </p>
    </div>
  );
}

export function Facts({ facts, className = '' }) {
  const { t } = useLanguage();

  return (
    <dl className={`grid grid-cols-2 gap-x-6 gap-y-6 ${className}`}>
      {facts.map((fact, index) => (
        <div key={index} className="fact">
          <dt className="fact-label">{t(fact.label)}</dt>
          <dd className="fact-value">{t(fact.value)}</dd>
        </div>
      ))}
    </dl>
  );
}

function CardCover({ cover, className = '' }) {
  if (cover.diagram) {
    return <Diagram name={cover.diagram} className={className} />;
  }

  return (
    <img
      className={`card-cover ${className}`}
      src={cover.src}
      width={cover.width}
      height={cover.height}
      loading="lazy"
      decoding="async"
      alt=""
    />
  );
}

export default function ProjectCard({ project, featured = false, delay = 0, className = '', headingLevel = 3 }) {
  const { t, lang } = useLanguage();
  // Niveau du titre de carte : h3 sous une section, h2 directement sous le titre de page.
  const Title = `h${headingLevel}`;
  const cover = shots[project.slug]?.cover;
  const titleId = `carte-${project.slug}`;
  const visibleStack = project.stack.slice(0, featured ? 9 : 5);
  const hiddenCount = project.stack.length - visibleStack.length;

  return (
    <Reveal
      as="article"
      delay={delay}
      aria-labelledby={titleId}
      className={`panel panel-interactive @container flex flex-col p-5 md:p-8 ${className}`}
    >
      {/* Une carte large (≥ 42rem) place son image à côté du texte plutôt qu'au-dessus. */}
      <div
        className={
          featured
            ? 'grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12 2xl:gap-20'
            : 'flex grow flex-col @2xl:grid @2xl:grid-cols-2 @2xl:gap-8'
        }
      >
        {/* Décorative : le titre et l'accroche de la carte disent déjà de quoi il s'agit. */}
        {cover && !featured ? <CardCover cover={cover} className="card-visual mb-6 @2xl:mb-0" /> : null}

        <div className="flex grow flex-col">
          <ProjectBadges project={project} featured={featured} />

          <Title id={titleId} className={`display card-title mt-4 ${featured ? 'card-title-featured' : ''}`}>
            <a className="stretched-link" href={projectHref(project.slug, lang)}>
              {t(project.title)}
            </a>
          </Title>

          <p className="mt-3 font-medium">{t(project.tagline)}</p>
          {featured ? <p className="mt-3 hidden max-w-[56ch] text-muted md:block">{t(project.summary)}</p> : null}

          <p className="mt-4 text-sm">
            <span className="font-mono text-xs text-prompt">{t(projectsSection.roleLabel)} : </span>
            {t(project.role)}
          </p>

          <ul className="card-tags mt-4 flex flex-wrap gap-2" aria-label={t(projectsSection.stackLabel)}>
            {visibleStack.map((tag, index) => (
              <li key={index} className="tag">
                {t(tag)}
              </li>
            ))}
            {hiddenCount > 0 ? <li className="tag">+{hiddenCount}</li> : null}
          </ul>

          <p className="read-more mt-auto pt-6" aria-hidden="true">
            {t(projectsSection.readMore)}
            <ArrowRightIcon size={16} />
          </p>
        </div>

        {featured ? (
          <div className="flex flex-col justify-center gap-8">
            {cover ? <CardCover cover={cover} /> : null}
            <Facts facts={project.facts} className="max-md:hidden" />
          </div>
        ) : null}
      </div>
    </Reveal>
  );
}

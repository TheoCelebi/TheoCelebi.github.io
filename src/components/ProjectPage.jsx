import { useEffect, useRef } from 'react';
import { navigation } from '../content/navigation.js';
import { findProject, projects } from '../content/projects.js';
import { projectsSection } from '../content/site.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { navigate, pageHref, projectHref } from '../hooks/useRoute.js';
import { Facts, ProjectBadges } from './ProjectCard.jsx';
import ProjectGallery from './ProjectGallery.jsx';
import { ArrowLeftIcon, ArrowRightIcon, ExternalIcon } from './icons.jsx';

// Numéro affiché devant chaque projet : 01, 02… (trois chiffres au-delà de 99).
function projectNumber(index, total) {
  return String(index + 1).padStart(Math.max(2, String(total).length), '0');
}

// Vrai dans un champ ou sur une vidéo : les flèches y gardent leur rôle (édition, avance rapide).
function isEditable(element) {
  if (!element || !(element instanceof HTMLElement)) {
    return false;
  }
  return element.isContentEditable || Boolean(element.closest('input, textarea, select, video, [contenteditable]'));
}

/** Fil d'Ariane : Projets / Nom du projet. */
function Breadcrumb({ project }) {
  const { t, lang } = useLanguage();

  return (
    <nav aria-label={t(navigation.breadcrumb)}>
      <ol className="breadcrumb">
        <li>
          <a className="nav-link inline-flex items-center gap-2" href={pageHref('projets', lang)}>
            <ArrowLeftIcon size={14} />
            {t(navigation.projectsRoot)}
          </a>
        </li>
        <li>
          <span aria-current="page">{t(project.title)}</span>
        </li>
      </ol>
    </nav>
  );
}

/**
 * Sélecteur de projets : une rangée d'onglets numérotés, toujours visible en haut de la fiche.
 * Sur petit écran, la rangée défile horizontalement et l'onglet courant est ramené au centre.
 */
function ProjectSwitcher({ current }) {
  const { t, lang } = useLanguage();
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    const active = list?.querySelector('[aria-current="page"]');
    if (!list || !active) {
      return;
    }
    // Défilement horizontal uniquement : la page, elle, ne bouge pas.
    const offset = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2;
    list.scrollLeft = Math.max(0, offset);
  }, [current]);

  return (
    <nav aria-label={t(navigation.projectSwitcher)} className="project-switcher">
      <ul ref={listRef} className="project-tabs">
        {projects.map((item, index) => {
          const isCurrent = item.slug === current.slug;
          return (
            <li key={item.slug}>
              <a
                className="project-tab"
                href={projectHref(item.slug, lang)}
                aria-current={isCurrent ? 'page' : undefined}
              >
                <span className="project-tab-num" aria-hidden="true">
                  {projectNumber(index, projects.length)}
                </span>
                <span>{t(item.title)}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Équipe : la liste des personnes quand elle existe, sinon le texte libre `team`. */
function Team({ project }) {
  const { t } = useLanguage();

  if (Array.isArray(project.people) && project.people.length > 0) {
    return (
      <ul className="grid gap-2">
        {project.people.map((person) => (
          <li key={person.name}>
            {person.linkedin ? (
              <a
                className="link inline-flex items-center gap-1 font-semibold"
                href={person.linkedin}
                target="_blank"
                rel="noreferrer noopener"
              >
                {person.name}
                <ExternalIcon size={14} />
                <span className="sr-only">{t(projectsSection.externalHint)}</span>
              </a>
            ) : (
              <span className="font-semibold">{person.name}</span>
            )}
            {person.role ? <span className="text-muted"> · {t(person.role)}</span> : null}
          </li>
        ))}
      </ul>
    );
  }

  return t(project.team);
}

/** Problèmes rencontrés : pour chacun, le constat, sa cause et la solution retenue. */
function Problems({ list }) {
  const { t } = useLanguage();

  return (
    <div className="mt-5 grid max-w-[56ch] gap-6">
      {list.map((entry, index) => (
        <dl key={index} className="problem">
          {['problem', 'cause', 'solution'].map((step) => (
            <div key={step} data-step={step}>
              <dt className="meta-label">{t(projectsSection[step])}</dt>
              <dd>{t(entry[step])}</dd>
            </div>
          ))}
        </dl>
      ))}
    </div>
  );
}

/** En bref : le besoin, ce que j'ai fait et le résultat, pour une lecture en trente secondes. */
function Brief({ brief }) {
  const { t } = useLanguage();

  return (
    <section aria-label={t(projectsSection.brief)} className="mt-10">
      <dl className="brief">
        {['need', 'done', 'result'].map((step) => (
          <div key={step}>
            <dt className="meta-label">{t(projectsSection[step])}</dt>
            <dd>{t(brief[step])}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function ProjectPage({ slug }) {
  const { t, lang } = useLanguage();
  const project = findProject(slug);
  const index = project ? projects.indexOf(project) : -1;
  const hasSiblings = projects.length > 1;
  const previous = hasSiblings && project ? projects[(index - 1 + projects.length) % projects.length] : null;
  const next = hasSiblings && project ? projects[(index + 1) % projects.length] : null;

  // Raccourcis clavier : ← projet précédent, → projet suivant.
  // Ignorés avec un modificateur (raccourcis du navigateur) ou dans un champ de saisie.
  useEffect(() => {
    if (!previous || !next) {
      return undefined;
    }
    const onKeyDown = (event) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
        return;
      }
      if (isEditable(event.target) || isEditable(document.activeElement)) {
        return;
      }
      event.preventDefault();
      navigate(projectHref(event.key === 'ArrowLeft' ? previous.slug : next.slug, lang));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previous, next, lang]);

  // Un slug inconnu est traité par la page 404 de l'application.
  if (!project) {
    return null;
  }

  const position = t(navigation.projectPosition)
    .replace('{n}', String(index + 1))
    .replace('{total}', String(projects.length));

  return (
    <article className="container-page py-10 md:py-16" aria-labelledby="titre-projet">
      <Breadcrumb project={project} />

      {hasSiblings ? (
        <div className="mt-5">
          <ProjectSwitcher current={project} />
          <p className="keyboard-hint mt-3 hidden font-mono text-xs text-muted md:block">{t(navigation.keyboardHint)}</p>
        </div>
      ) : null}

      <header className="mt-8 md:mt-10">
        <p className="eyebrow mb-3">
          <span aria-hidden="true">&gt; </span>
          {position}
        </p>
        <ProjectBadges project={project} featured={Boolean(project.featured)} />
        {/* Le focus est placé sur ce titre à chaque changement de page (voir App.jsx). */}
        <div className="2xl:grid 2xl:grid-cols-2 2xl:items-end 2xl:gap-20">
          <h1 id="titre-projet" tabIndex={-1} className="project-title display page-title-focus mt-4">
            {t(project.title)}
          </h1>
          <div>
            <p className="lead mt-5 max-w-3xl font-medium">{t(project.tagline)}</p>
            <p className="mt-4 max-w-[56ch] text-muted">{t(project.summary)}</p>
          </div>
        </div>
      </header>

      <Brief brief={project.brief} />

      <Facts facts={project.facts} className="mt-10 sm:grid-cols-4 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none" />

      <ProjectGallery slug={project.slug} label={t(navigation.screenshots)} />

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14 2xl:gap-20">
        <aside className="panel order-first self-start p-6 lg:order-last">
          <dl className="grid gap-5">
            <div>
              <dt className="meta-label">{t(projectsSection.roleLabel)}</dt>
              <dd className="font-medium">{t(project.role)}</dd>
            </div>

            {project.team || project.people?.length ? (
              <div>
                <dt className="meta-label">{t(projectsSection.teamLabel)}</dt>
                <dd>
                  <Team project={project} />
                </dd>
              </div>
            ) : null}

            <div>
              <dt className="meta-label">{t(projectsSection.stackLabel)}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((tag, tagIndex) => (
                    <li key={tagIndex} className="tag">
                      {t(tag)}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>

            {project.links.length > 0 || project.repoNote ? (
              <div>
                <dt className="meta-label">{t(projectsSection.linksLabel)}</dt>
                <dd className="grid gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      className="link inline-flex w-fit items-center gap-2"
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      {t(link.label)}
                      <ExternalIcon size={16} />
                      <span className="sr-only">{t(projectsSection.externalHint)}</span>
                    </a>
                  ))}
                  {project.repoNote ? <span className="text-muted">{t(project.repoNote)}</span> : null}
                </dd>
              </div>
            ) : null}
          </dl>
        </aside>

        <div className="project-sections">
          {project.sections.map((section, sectionIndex) => {
            const sectionId = `partie-${sectionIndex}`;
            return (
              <section key={sectionIndex} aria-labelledby={sectionId}>
                <h2 id={sectionId} className="subhead">
                  {t(section.title)}
                </h2>
                {section.note ? <p className="mt-3 font-mono text-xs text-muted">{t(section.note)}</p> : null}
                {section.problems ? <Problems list={section.problems} /> : null}
                {section.items ? (
                  <ul className="bullet-list mt-5 max-w-[56ch]">
                    {section.items.map((item, itemIndex) => (
                      <li key={itemIndex}>{t(item)}</li>
                    ))}
                  </ul>
                ) : null}
                {section.code ? (
                  <pre className="code-block mt-5">
                    <code>{section.code}</code>
                  </pre>
                ) : null}
              </section>
            );
          })}
        </div>
      </div>

      {previous && next ? (
        <nav aria-label={t(navigation.prevNext)} className="mt-16 grid gap-5 sm:grid-cols-2">
          <a
            className="panel panel-interactive block p-5 no-underline"
            href={projectHref(previous.slug, lang)}
            rel="prev"
            aria-keyshortcuts="ArrowLeft"
          >
            <span className="flex items-center gap-2 font-mono text-xs text-muted">
              <ArrowLeftIcon size={14} />
              {t(projectsSection.previous)}
              <kbd className="kbd hidden md:inline-block" aria-hidden="true">←</kbd>
            </span>
            <span className="mt-2 block text-lg font-bold">{t(previous.title)}</span>
          </a>
          <a
            className="panel panel-interactive block p-5 no-underline sm:text-right"
            href={projectHref(next.slug, lang)}
            rel="next"
            aria-keyshortcuts="ArrowRight"
          >
            <span className="flex items-center gap-2 font-mono text-xs text-muted sm:justify-end">
              <kbd className="kbd hidden md:inline-block" aria-hidden="true">→</kbd>
              {t(projectsSection.next)}
              <ArrowRightIcon size={14} />
            </span>
            <span className="mt-2 block text-lg font-bold">{t(next.title)}</span>
          </a>
        </nav>
      ) : null}
    </article>
  );
}

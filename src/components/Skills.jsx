import { useContext, useState } from 'react';
import { projects } from '../content/projects.js';
import { skillsSection } from '../content/site.js';
import { extras, layers } from '../content/skills.js';
import { countTech, usesTech } from '../content/techs.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { projectHref, technoHref } from '../hooks/useRoute.js';
import Reveal from './Reveal.jsx';
import SectionHeading, { HeadingLevelContext } from './SectionHeading.jsx';
import { ArrowRightIcon } from './icons.jsx';

/** Nom à chercher dans la pile des projets. */
const techOf = (item) => item.tech ?? (typeof item === 'string' ? item : item.fr);

const isUsed = (project, item) => usesTech(project, techOf(item));

// Technologies de la coupe, sans doublon : « SQL » et « PostgreSQL » n'en font qu'une.
const LAYER_TECHS = [...new Set(layers.flatMap((layer) => [...layer.languages, ...layer.tools]).map(techOf))];

/**
 * Une compétence, suivie d'un carré par projet qui l'utilise ; elle mène alors à ces projets.
 * Quand un projet est choisi, `lit` vaut vrai (il l'utilise) ou faux (il ne l'utilise pas).
 */
function Skill({ item, lit, large = false }) {
  const { t, lang } = useLanguage();
  const label = t(item.label ?? item);
  const count = countTech(techOf(item));
  const className = `skill ${large ? 'skill-large' : ''}`;
  const state = lit === undefined ? undefined : lit ? 'on' : 'off';

  if (count === 0) {
    return (
      <span className={className} data-state={state}>
        <span className="skill-name">{label}</span>
      </span>
    );
  }

  const usedIn = t(skillsSection.usedIn)
    .replace('{n}', String(count))
    .replace('{s}', count > 1 ? 's' : '');

  return (
    <a className={className} data-state={state} href={technoHref(techOf(item), lang)}>
      <span className="skill-name">{label}</span>
      <span className="skill-count" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <i key={index} />
        ))}
      </span>
      <span className="sr-only">({usedIn})</span>
    </a>
  );
}

function SkillList({ items, project, large, label }) {
  if (items.length === 0) {
    return null;
  }
  return (
    <ul className={large ? 'skill-list skill-list-large' : 'skill-list'} aria-label={label}>
      {items.map((item) => (
        <li key={JSON.stringify(item)}>
          <Skill item={item} large={large} lit={project ? isUsed(project, item) : undefined} />
        </li>
      ))}
    </ul>
  );
}

/** Choix d'un projet : ses technologies s'allument dans la coupe. */
function ProjectPicker({ project, onPick }) {
  const { t, lang } = useLanguage();
  const lit = project ? LAYER_TECHS.filter((tech) => usesTech(project, tech)).length : 0;

  return (
    <div className="picker" role="group" aria-labelledby="choix-projet">
      <p id="choix-projet" className="font-medium">
        {t(skillsSection.pick)}
      </p>
      <ul className="project-tabs mt-3">
        {projects.map((item) => (
          <li key={item.slug}>
            <button
              type="button"
              className="tag tag-filter picker-btn"
              aria-pressed={item === project}
              onClick={() => onPick(item === project ? null : item)}
            >
              {t(item.title)}
            </button>
          </li>
        ))}
      </ul>
      <div className="picker-result">
        <p className={project ? 'invisible' : undefined}>{t(skillsSection.legend)}</p>
        <div className="picker-lit">
          <p role="status">
            {project
              ? t(skillsSection.lit)
                  .replace('{title}', t(project.title))
                  .replace('{n}', String(lit))
                  .replace('{s}', lit > 1 ? 's' : '')
              : null}
          </p>
          {project ? (
            <a className="link inline-flex items-center gap-2" href={projectHref(project.slug, lang)}>
              {t(skillsSection.openProject)}
              <ArrowRightIcon size={16} />
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  const { t } = useLanguage();
  const [project, setProject] = useState(null);
  const Heading = `h${useContext(HeadingLevelContext) + 1}`;

  return (
    <section id="competences" aria-labelledby="titre-competences" className="section">
      <div className="container-page">
        <SectionHeading
          id="titre-competences"
          command={skillsSection.eyebrow}
          title={t(skillsSection.title)}
          intro={t(skillsSection.intro)}
        />

        <ProjectPicker project={project} onPick={setProject} />

        <div className="layers">
          {layers.map((layer) => (
            <section
              key={layer.id}
              className="layer"
              data-layer={layer.id}
              aria-labelledby={`couche-${layer.id}`}
            >
              <div className="layer-tone" aria-hidden="true" />
              <div className="layer-head">
                <Heading id={`couche-${layer.id}`} className="layer-title">
                  {t(layer.title)}
                </Heading>
                <p className="mt-2 text-muted">{t(layer.text)}</p>
              </div>
              <div className="layer-skills">
                <SkillList items={layer.languages} project={project} large label={t(skillsSection.languages)} />
                <SkillList items={layer.tools} project={project} label={t(skillsSection.tools)} />
              </div>
            </section>
          ))}
        </div>

        <Reveal className="extras">
          {extras.map((group) => (
            <div key={group.id}>
              <Heading className="text-xl font-bold">{t(group.title)}</Heading>
              <SkillList items={group.items} project={null} />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

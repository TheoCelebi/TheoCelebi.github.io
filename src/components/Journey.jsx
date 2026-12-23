import { useContext } from 'react';
import { education, experience, lanes } from '../content/journey.js';
import { projects } from '../content/projects.js';
import { hero, journeySection, projectsSection, site } from '../content/site.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { projectHref } from '../hooks/useRoute.js';
import SectionHeading, { HeadingLevelContext } from './SectionHeading.jsx';
import { DownloadIcon } from './icons.jsx';

/**
 * Le parcours est une frise verticale : aujourd'hui en haut, janvier 2023 en bas.
 * Chaque activité suivie (emploi, formation, projets personnels) est une ligne continue qui
 * descend jusqu'à sa date de début ; chaque étape est raccordée à sa ligne, à sa date.
 * Les mois sans étape gardent leur place : une graduation par mois.
 */

const monthOf = (date) => Number(date.slice(5, 7)) - 1;
const yearOf = (date) => Number(date.slice(0, 4));

const STEPS = [
  ...experience.map((item) => ({ ...item, type: 'job', lane: item.id })),
  ...education.map((item) => ({ ...item, type: 'education', lane: 'formation' })),
  ...projects
    .filter((project) => project.start)
    .map((project) => ({ ...project, id: project.slug, type: 'project', lane: project.school ? 'formation' : 'perso' })),
].sort((a, b) => b.start.localeCompare(a.start));

/** Regroupe les étapes par année et calcule les mois vides et les lignes à tracer. */
function buildYears() {
  const first = yearOf(STEPS.at(-1).start);
  const last = yearOf(STEPS[0].start);
  // Lignes encore présentes : chacune s'arrête à sa plus ancienne étape.
  const active = new Set(lanes.map((lane) => lane.id));
  const isOldest = (step) => STEPS.findLast((other) => other.lane === step.lane) === step;

  return Array.from({ length: last - first + 1 }, (_, index) => {
    const year = last - index;
    const before = [...active];
    // Mois de l'étape précédente ; l'année en cours commence à son étape la plus récente.
    let month = year === last ? monthOf(STEPS[0].start) + 1 : 12;

    const rows = STEPS.filter((step) => yearOf(step.start) === year).map((step) => {
      const current = monthOf(step.start);
      const row = { step, gap: Math.max(0, month - current - 1), ends: isOldest(step), active: [...active] };
      month = current;
      if (row.ends) {
        active.delete(step.lane);
      }
      return row;
    });

    return { year, before, rows, after: [...active], tail: year === first ? 0 : month };
  });
}

const YEARS = buildYears();

function Rails({ active, ends }) {
  return lanes.map((lane, index) =>
    active.includes(lane.id) ? (
      <span
        key={lane.id}
        className="frise-rail"
        data-lane={lane.id}
        data-ends={ends === lane.id ? 'true' : undefined}
        style={{ '--lane': index }}
        aria-hidden="true"
      />
    ) : null,
  );
}

/** Contenu d'une étape : l'essentiel à gauche, puis le détail et les technologies quand la largeur le permet. */
function StepContent({ step, level }) {
  const { t, lang } = useLanguage();
  const Title = `h${level}`;
  const period = <p className="font-mono text-xs leading-6 text-muted">{t(step.period)}</p>;

  if (step.type === 'project') {
    return (
      <div className="frise-content">
        <div>
          {period}
          <Title className="text-xl font-bold">
            <a className="link" href={projectHref(step.slug, lang)}>
              {t(step.title)}
            </a>
          </Title>
          <p className="text-muted">{t(step.kind)}</p>
        </div>
        <p className="frise-tagline">{t(step.tagline)}</p>
        <ul className="frise-tags" aria-label={t(projectsSection.stackLabel)}>
          {step.stack.slice(0, 5).map((tag, index) => (
            <li key={index} className="tag">
              {t(tag)}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="frise-content">
      <div>
        {period}
        <Title className="frise-title">{t(step.title)}</Title>
        <p className="font-medium">{t(step.place)}</p>
        {step.detail ? <p className="mt-2 text-muted">{t(step.detail)}</p> : null}
      </div>
      {step.items ? (
        <ul className="bullet-list text-[0.95rem]">
          {step.items.map((line, index) => (
            <li key={index}>{t(line)}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function Step({ row, level }) {
  const { step, gap, ends, active } = row;

  return (
    <li className="frise-step" data-type={step.type} style={{ '--gap': gap }}>
      <Rails active={active} ends={ends ? step.lane : null} />
      <span
        className="frise-link"
        data-lane={step.lane}
        style={{ '--lane': lanes.findIndex((lane) => lane.id === step.lane) }}
        aria-hidden="true"
      />
      <StepContent step={step} level={level} />
    </li>
  );
}

export default function Journey() {
  const { t } = useLanguage();
  // Titres relatifs au titre de section : h2/h3 quand le parcours est une page.
  const level = useContext(HeadingLevelContext);
  const YearTitle = `h${level + 1}`;

  return (
    <section id="parcours" aria-labelledby="titre-parcours" className="section">
      <div className="container-page">
        <SectionHeading
          id="titre-parcours"
          command={journeySection.eyebrow}
          title={t(journeySection.title)}
          intro={t(journeySection.intro)}
        />

        <div className="frise-key">
          <ul>
            {lanes.map((lane) => (
              <li key={lane.id} data-lane={lane.id}>
                {t(lane.label)}
              </li>
            ))}
          </ul>
        </div>

        <div className="frise">
          <div className="frise-year">
            <div className="frise-body frise-today">
              <Rails active={lanes.map((lane) => lane.id)} />
              <div className="panel frise-now">
                <div>
                  <YearTitle className="frise-title">{t(journeySection.today)}</YearTitle>
                  <p className="mt-1 text-muted">{t(journeySection.todayText)}</p>
                </div>
                {site.cvUrl ? (
                  <a className="btn btn-primary" href={site.cvUrl} download>
                    <DownloadIcon size={18} />
                    {t(hero.ctaCv)}
                  </a>
                ) : null}
              </div>
            </div>
          </div>

          {YEARS.map(({ year, before, rows, after, tail }) => (
            <div key={year} className="frise-year">
              <div className="frise-year-label">
                <YearTitle className="frise-year-title" id={`titre-annee-${year}`}>
                  {year}
                </YearTitle>
              </div>
              <div className="frise-body">
                <div className="frise-head" aria-hidden="true">
                  <Rails active={before} />
                </div>
                <ol aria-labelledby={`titre-annee-${year}`}>
                  {rows.map((row) => (
                    <Step key={row.step.id} row={row} level={level + 2} />
                  ))}
                </ol>
                {tail > 0 ? (
                  <div className="frise-tail" style={{ '--gap': tail }} aria-hidden="true">
                    <Rails active={after} />
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useContext } from 'react';
import { skillsSection } from '../content/site.js';
import { skills } from '../content/skills.js';
import { countTech } from '../content/techs.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { technoHref } from '../hooks/useRoute.js';
import Reveal from './Reveal.jsx';
import SectionHeading, { HeadingLevelContext } from './SectionHeading.jsx';

/** Une compétence ; elle devient un lien quand au moins un projet la met en œuvre. */
function Skill({ item }) {
  const { t, lang } = useLanguage();
  const label = t(item.label ?? item);
  const tech = item.tech ?? (typeof item === 'string' ? item : item.fr);
  const count = countTech(tech);

  if (count === 0) {
    return <span className="tag text-[0.8125rem]">{label}</span>;
  }

  const usedIn = t(skillsSection.usedIn)
    .replace('{n}', String(count))
    .replace('{s}', count > 1 ? 's' : '');

  return (
    <a className="tag tag-link text-[0.8125rem]" href={technoHref(tech, lang)}>
      {label}
      <span className="tag-count" aria-hidden="true">
        {count}
      </span>
      <span className="sr-only">({usedIn})</span>
    </a>
  );
}

export default function Skills() {
  const { t } = useLanguage();
  const GroupHeading = `h${useContext(HeadingLevelContext) + 1}`;

  return (
    <section id="competences" aria-labelledby="titre-competences" className="section">
      <div className="container-page">
        <SectionHeading
          id="titre-competences"
          command={skillsSection.eyebrow}
          title={t(skillsSection.title)}
          intro={t(skillsSection.intro)}
        />

        {/* Colonnes « en maçonnerie » : chaque groupe garde sa hauteur naturelle. */}
        <div className="gap-7 sm:columns-2 lg:columns-3 3xl:columns-4">
          {skills.map((group, index) => (
            <Reveal key={group.dir} delay={(index % 3) * 80} className="panel mb-7 break-inside-avoid p-5">
              <p className="eyebrow mb-2">
                <span aria-hidden="true">$ ls </span>
                {group.dir}/
              </p>
              <GroupHeading className="text-xl font-bold">{t(group.title)}</GroupHeading>
              <ul className="mt-4 flex flex-wrap items-center gap-2">
                {group.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex">
                    <Skill item={item} />
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

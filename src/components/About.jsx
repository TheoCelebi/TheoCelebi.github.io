import { useContext } from 'react';
import portrait from '../assets/portrait-cv.webp';
import { about } from '../content/site.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading, { HeadingLevelContext } from './SectionHeading.jsx';

export default function About() {
  const { t } = useLanguage();
  // Sous-titre un niveau sous le titre de section (h2 quand la section est une page).
  const SubHeading = `h${useContext(HeadingLevelContext) + 1}`;

  return (
    <section id="a-propos" aria-labelledby="titre-a-propos" className="section">
      <div className="container-page">
        <SectionHeading id="titre-a-propos" command={about.eyebrow} title={t(about.title)} />

        <div className="grid gap-12 md:grid-cols-[1.25fr_0.75fr] md:gap-16 xl:grid-cols-[minmax(0,1fr)_auto] 2xl:gap-24">
          <div>
            {/* Grand écran : l'introduction en grand, puis les autres paragraphes côte à côte. */}
            <Reveal className="grid gap-5 xl:max-w-[56ch] 2xl:max-w-none 2xl:grid-cols-3 2xl:gap-x-12 2xl:gap-y-10">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index} className={index === 0 ? 'lead lead-xl font-medium' : undefined}>
                  {t(paragraph)}
                </p>
              ))}
            </Reveal>

            <Reveal className="mt-10" delay={100}>
              <SubHeading className="eyebrow mb-4">
                <span aria-hidden="true">&gt; </span>
                {t(about.interestsTitle)}
              </SubHeading>
              <ul className="flex flex-wrap gap-3">
                {about.interests.map((interest, index) => (
                  <li key={index} className="panel panel-sm px-3 py-2 text-sm">
                    <span className="font-semibold">{t(interest.label)}</span>
                    {interest.detail ? <span className="text-muted"> · {t(interest.detail)}</span> : null}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal as="figure" className="panel self-start justify-self-start p-3 max-w-[calc(340px+1.5rem+6px)]" delay={150}>
            <img
              className="block h-auto w-full"
              src={portrait}
              width="340"
              height="410"
              loading="lazy"
              decoding="async"
              alt={t(about.photoAlt)}
            />
            <figcaption className="mt-3 font-mono text-xs">{t(about.photoCaption)}</figcaption>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

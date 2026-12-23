import Hero from '../components/Hero.jsx';
import { ProjectGrid } from '../components/Projects.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { ArrowRightIcon } from '../components/icons.jsx';
import { navigation, pages } from '../content/navigation.js';
import { projects } from '../content/projects.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { pageHref } from '../hooks/useRoute.js';

// Nombre de projets mis en avant sur l'accueil.
const FEATURED_COUNT = 3;

// Les projets phares d'abord, complétés par les suivants dans l'ordre du tableau.
function pickFeatured(list, count) {
  const featured = list.filter((project) => project.featured);
  const others = list.filter((project) => !project.featured);
  return [...featured, ...others].slice(0, count);
}

function FeaturedProjects() {
  const { t, lang } = useLanguage();
  const selection = pickFeatured(projects, FEATURED_COUNT);

  return (
    <section aria-labelledby="titre-projets-une" className="section">
      <div className="container-page">
        <SectionHeading
          id="titre-projets-une"
          command={navigation.homeFeaturedEyebrow}
          title={t(navigation.homeFeaturedTitle)}
          intro={t(navigation.homeFeaturedIntro)}
        />

        <ProjectGrid list={selection} headingLevel={3} />

        <Reveal className="mt-10">
          <a className="btn btn-primary" href={pageHref('projets', lang)}>
            {t(navigation.allProjects)}
            <span className="font-mono text-sm">({projects.length})</span>
            <ArrowRightIcon size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Explore() {
  const { t, lang } = useLanguage();
  const others = pages.filter((page) => page.key !== 'projets');

  return (
    <section aria-labelledby="titre-explorer" className="section pt-0">
      <div className="container-page">
        <SectionHeading id="titre-explorer" command={navigation.homeExploreEyebrow} title={t(navigation.homeExploreTitle)} />

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((page, index) => (
            <Reveal as="li" key={page.key} delay={index * 80} className="panel panel-interactive flex flex-col p-5">
              <h3 className="display text-3xl">
                <a className="stretched-link no-underline" href={pageHref(page.key, lang)}>
                  {t(page.label)}
                </a>
              </h3>
              <p className="mt-3 text-[0.95rem]">{t(page.teaser)}</p>
              <p className="read-more mt-auto pt-5" aria-hidden="true">
                {t(navigation.goTo)}
                <ArrowRightIcon size={16} />
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <Explore />
    </>
  );
}

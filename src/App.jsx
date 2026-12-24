import { useEffect, useRef, useState } from 'react';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Journey from './components/Journey.jsx';
import ProjectPage from './components/ProjectPage.jsx';
import Projects from './components/Projects.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import Skills from './components/Skills.jsx';
import { navigation, pages } from './content/navigation.js';
import { findProject } from './content/projects.js';
import { site, ui } from './content/site.js';
import { LanguageProvider, useLanguage } from './context/LanguageContext.jsx';
import { ThemeProvider, useTheme } from './context/ThemeContext.jsx';
import { useCursor } from './hooks/useCursor.js';
import { useRoute } from './hooks/useRoute.js';
import HomePage from './pages/HomePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import SectionPage from './pages/SectionPage.jsx';

// Composant affiché pour chaque page simple.
const SECTION_COMPONENTS = {
  'a-propos': About,
  projets: Projects,
  competences: Skills,
  parcours: Journey,
  contact: Contact,
};

/**
 * Traduit la route en page concrète : clé de page (accent, menu), contenu et métadonnées.
 * Un slug de projet inconnu devient une page 404.
 */
function resolvePage(route) {
  if (route.page === 'accueil') {
    return { key: 'accueil', accent: 'accueil' };
  }
  if (route.page === 'projet') {
    const project = findProject(route.slug);
    return project
      ? { key: 'projet', accent: 'projets', project }
      : { key: 'introuvable', accent: 'accueil', projectMissing: true };
  }
  const page = pages.find((item) => item.key === route.page);
  if (page && SECTION_COMPONENTS[page.key]) {
    return { key: page.key, accent: page.key, page };
  }
  return { key: 'introuvable', accent: 'accueil' };
}

function PageContent({ current, route }) {
  if (current.key === 'accueil') {
    return <HomePage />;
  }
  if (current.key === 'projet') {
    return <ProjectPage slug={route.slug} />;
  }
  if (current.page) {
    const Section = SECTION_COMPONENTS[current.key];
    return (
      <SectionPage>
        <Section techno={route.techno} />
      </SectionPage>
    );
  }
  return <NotFoundPage isProject={Boolean(current.projectMissing)} />;
}

/**
 * Pâté, la mascotte, arrive une fois la page prête : son code est chargé à part et ne retarde rien.
 * S'il ne se charge pas, le site fonctionne sans lui.
 */
function MascotSlot(props) {
  const [Mascot, setMascot] = useState(null);

  useEffect(() => {
    const load = () =>
      import('./components/mascot/Mascot.jsx').then((module) => setMascot(() => module.default)).catch(() => {});
    if (!('requestIdleCallback' in window)) {
      const timer = setTimeout(load, 1500);
      return () => clearTimeout(timer);
    }
    const idle = requestIdleCallback(load, { timeout: 4000 });
    return () => cancelIdleCallback(idle);
  }, []);

  return Mascot ? <Mascot {...props} /> : null;
}

function Shell({ route }) {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const current = resolvePage(route);
  const routeKey = `${route.page}/${route.slug ?? ''}`;
  const firstRender = useRef(true);

  // La couleur d'accent suit la page (une fiche projet reprend celle des projets).
  useEffect(() => {
    document.documentElement.dataset.accent = current.accent;
  }, [current.accent]);

  // Le pointeur de la souris reprend le thème et la couleur d'accent.
  useCursor(theme, current.accent);

  // Titre et description de la page dans la langue active.
  const { project, page } = current;
  const isMissing = current.key === 'introuvable';
  useEffect(() => {
    let title = t(ui.meta.title);
    let description = t(ui.meta.description);
    if (project) {
      title = `${t(project.title)} — ${site.name}`;
      description = t(project.tagline);
    } else if (page) {
      title = `${t(page.title)} — ${site.name}`;
      description = t(page.description);
    } else if (isMissing) {
      title = `${t(navigation.notFoundTitle)} — ${site.name}`;
      description = t(navigation.notFoundDescription);
    }
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [t, project, page, isMissing]);

  // Changement de page : retour en haut, puis focus sur le titre h1 de la nouvelle page,
  // pour que le clavier et les lecteurs d'écran repartent du début du contenu.
  // Au premier chargement, le navigateur garde son comportement habituel.
  useEffect(() => {
    // Le h1 du Hero n'a pas de tabIndex : on le rend focalisable par programme.
    const heading = document.querySelector('#contenu h1');
    if (heading && !heading.hasAttribute('tabindex')) {
      heading.setAttribute('tabindex', '-1');
      heading.classList.add('page-title-focus');
    }
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    heading?.focus({ preventScroll: true });
  }, [routeKey]);

  return (
    <>
      <a className="skip-link" href="#contenu">
        {t(ui.skipLink)}
      </a>
      <ScrollProgress />
      <Header route={route} activePage={current.accent === 'accueil' && isMissing ? null : current.accent} />
      <main id="contenu" tabIndex={-1} className="outline-none">
        {/* La clé force un nouvel affichage à chaque page : les animations d'apparition repartent. */}
        <PageContent key={routeKey} current={current} route={route} />
      </main>
      <Footer />
      <MascotSlot page={current.key} slug={project?.slug} techno={route.techno} />
    </>
  );
}

export default function App({ path }) {
  const route = useRoute(path);

  return (
    <ThemeProvider>
      <LanguageProvider lang={route.lang}>
        <Shell route={route} />
      </LanguageProvider>
    </ThemeProvider>
  );
}

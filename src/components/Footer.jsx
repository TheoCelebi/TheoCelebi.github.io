import { mascot } from '../content/mascot.js';
import { projectsSection, site, ui } from '../content/site.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import Logo from './Logo.jsx';
import { ArrowUpIcon } from './icons.jsx';

// Remonte en haut de la page en cours et rend le focus à son titre.
function scrollToTop() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  document.querySelector('#contenu h1')?.focus({ preventScroll: true });
}

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="container-page flex flex-col gap-5 py-8 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <Logo size={30} />
          <p className="font-mono text-sm whitespace-nowrap">
            © {site.name}
          </p>
        </div>
        <p className="text-muted text-sm sm:ml-6">
          {t(ui.builtWith)}{' '}
          <a className="link" href={site.source} target="_blank" rel="noreferrer noopener">
            {t(ui.sourceCode)}
            <span className="sr-only"> {t(projectsSection.externalHint)}</span>
          </a>
        </p>
        {/* Visible seulement quand la mascotte est rangée (data-mascot, posé dans index.html). */}
        <button
          type="button"
          className="mascot-call nav-link items-center self-start sm:self-auto"
          onClick={() => window.dispatchEvent(new Event('mascot:call'))}
        >
          {t(mascot.call)}
        </button>
        {/* Un bouton plutôt qu'une ancre : « #accueil » mènerait désormais à la page d'accueil. */}
        <button
          type="button"
          className="back-to-top nav-link inline-flex items-center gap-2 self-start sm:ml-auto sm:self-auto"
          onClick={scrollToTop}
        >
          <ArrowUpIcon size={16} />
          {t(ui.backToTop)}
        </button>
      </div>
    </footer>
  );
}

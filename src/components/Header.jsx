import { useEffect, useState } from 'react';
import { pages } from '../content/navigation.js';
import { ui } from '../content/site.js';
import { rememberLang, useLanguage } from '../context/LanguageContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { pageHref, routeHref } from '../hooks/useRoute.js';
import Logo from './Logo.jsx';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './icons.jsx';

// activePage : clé de la page affichée (une fiche projet donne « projets »), ou null pour la page 404.
export default function Header({ route, activePage }) {
  const { lang, t } = useLanguage();
  const otherLang = lang === 'fr' ? 'en' : 'fr';
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  // Le menu mobile se ferme avec Échap et dès que l'on change de page ou d'ancre.
  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    const close = () => setMenuOpen(false);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('popstate', close);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('popstate', close);
    };
  }, [menuOpen]);

  const links = pages.map((page) => (
    <li key={page.key}>
      <a
        className="nav-link"
        href={pageHref(page.key, lang)}
        aria-current={activePage === page.key ? 'page' : undefined}
        onClick={() => setMenuOpen(false)}
      >
        {t(page.label)}
      </a>
    </li>
  ));

  return (
    <header className="site-header sticky top-0 z-50 bg-paper">
      <div className="container-page flex h-16 items-center gap-3">
        <a
          href={pageHref('accueil', lang)}
          aria-current={activePage === 'accueil' ? 'page' : undefined}
          className="flex items-center gap-3 text-ink no-underline"
          aria-label={`theo.celebi — ${t(ui.home)}`}
        >
          <Logo size={38} />
          <span className="hidden font-mono text-sm font-medium sm:inline md:hidden lg:inline" aria-hidden="true">
            theo.celebi
          </span>
        </a>

        <nav aria-label={t(ui.mainNav)} className="ml-auto hidden md:block">
          <ul className="flex items-center gap-4 lg:gap-6">{links}</ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-4">
          <a
            className="icon-btn"
            href={routeHref(route, otherLang)}
            hrefLang={otherLang}
            onClick={() => rememberLang(otherLang)}
          >
            {/* Le nom accessible reprend le texte visible « FR / EN », précédé de l'action. */}
            <span className="sr-only" lang={otherLang}>
              {t(ui.switchLang)} :{' '}
            </span>
            <span className="flex items-center gap-1">
              <span className={lang === 'fr' ? 'lang-on' : 'lang-off'}>FR</span>
              <span className="lang-off">/</span>
              <span className={lang === 'en' ? 'lang-on' : 'lang-off'}>EN</span>
            </span>
          </a>

          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={t(theme === 'dark' ? ui.toLight : ui.toDark)}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            className="icon-btn md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={t(menuOpen ? ui.closeMenu : ui.openMenu)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <nav
        id="menu-mobile"
        aria-label={t(ui.mainNav)}
        className="mobile-menu md:hidden"
        hidden={!menuOpen}
      >
        <ul className="container-page flex flex-col gap-1 py-4">{links}</ul>
      </nav>
    </header>
  );
}

import { ArrowLeftIcon, ArrowRightIcon } from '../components/icons.jsx';
import { navigation } from '../content/navigation.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { pageHref } from '../hooks/useRoute.js';

/** Page 404 : route inconnue, ou fiche de projet introuvable (`isProject`). */
export default function NotFoundPage({ isProject = false }) {
  const { t, lang } = useLanguage();

  return (
    <section aria-labelledby="titre-introuvable" className="section">
      <div className="container-page">
        <p className="eyebrow mb-4">
          <span aria-hidden="true">&gt; </span>
          {navigation.notFoundEyebrow}
        </p>
        <p className="not-found-code display" aria-hidden="true">
          {navigation.notFoundCode}
        </p>
        <h1 id="titre-introuvable" tabIndex={-1} className="section-title page-title-focus mt-6">
          {t(navigation.notFoundTitle)}
        </h1>
        <p className="lead mt-8 max-w-2xl">{t(isProject ? navigation.projectNotFoundText : navigation.notFoundText)}</p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a className="btn btn-primary" href={pageHref('accueil', lang)}>
            <ArrowLeftIcon size={18} />
            {t(navigation.backHome)}
          </a>
          <a className="btn btn-ghost" href={pageHref('projets', lang)}>
            {t(navigation.allProjects)}
            <ArrowRightIcon size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

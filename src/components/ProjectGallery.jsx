import { shots } from '../content/shots.js';
import { useLanguage } from '../context/LanguageContext.jsx';

/** Captures d'écran d'un projet. Rien n'est affiché pour un projet sans capture. */
export default function ProjectGallery({ slug, label }) {
  const { t } = useLanguage();
  const gallery = shots[slug]?.gallery;

  if (!gallery) {
    return null;
  }

  return (
    <section aria-label={label} className={`shots ${gallery[0].phone ? 'shots-phone' : ''} mt-12`}>
      {gallery.map((shot) => (
        <figure key={shot.src}>
          <img
            className="shot"
            src={shot.src}
            width={shot.width}
            height={shot.height}
            loading="lazy"
            decoding="async"
            alt={t(shot.caption)}
          />
          <figcaption className="mt-4 text-sm text-muted" aria-hidden="true">
            {t(shot.caption)}
          </figcaption>
        </figure>
      ))}
    </section>
  );
}

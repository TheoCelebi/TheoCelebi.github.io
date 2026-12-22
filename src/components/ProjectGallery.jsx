import { shots } from '../content/shots.js';
import { useLanguage } from '../context/LanguageContext.jsx';

/** Une image ; un grand schéma s'ouvre en taille réelle au clic. */
function Picture({ shot }) {
  const { t } = useLanguage();
  const image = (
    <img
      className="shot"
      src={shot.src}
      width={shot.width}
      height={shot.height}
      loading="lazy"
      decoding="async"
      alt={t(shot.caption)}
    />
  );

  return shot.wide ? <a href={shot.src}>{image}</a> : image;
}

/** Captures d'écran et démo d'un projet. Rien n'est affiché pour un projet sans capture. */
export default function ProjectGallery({ slug, label }) {
  const { t } = useLanguage();
  const gallery = shots[slug]?.gallery;

  if (!gallery) {
    return null;
  }

  return (
    <section aria-label={label} className={`shots ${gallery[0].phone ? 'shots-phone' : ''} mt-12`}>
      {gallery.map((shot) => (
        <figure key={shot.video ?? shot.src} className={shot.wide ? 'shot-wide' : undefined}>
          {shot.video ? (
            <video
              className="shot"
              src={shot.video}
              poster={shot.src}
              width={shot.width}
              height={shot.height}
              controls
              muted
              playsInline
              preload="none"
              aria-label={t(shot.caption)}
            />
          ) : (
            <Picture shot={shot} />
          )}
          <figcaption className="mt-4 text-sm text-muted" aria-hidden="true">
            {t(shot.caption)}
          </figcaption>
        </figure>
      ))}
    </section>
  );
}

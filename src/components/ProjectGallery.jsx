import { useEffect, useRef, useState } from 'react';
import { shots } from '../content/shots.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import Diagram from './Diagrams.jsx';

/** Une image ou un schéma ; un grand schéma s'ouvre en taille réelle au clic. */
function Picture({ shot }) {
  const { t } = useLanguage();

  if (shot.diagram) {
    return <Diagram name={shot.diagram} label={t(shot.caption)} className="shot" />;
  }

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

/** Vrai quand la rangée défile : elle doit alors être atteignable au clavier. */
function useScrollable(ref) {
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !('ResizeObserver' in window)) {
      return undefined;
    }
    const observer = new ResizeObserver(() => setScrollable(node.scrollWidth > node.clientWidth));
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);

  return scrollable;
}

/** Captures d'écran et démo d'un projet. Rien n'est affiché pour un projet sans capture. */
export default function ProjectGallery({ slug, label }) {
  const { t } = useLanguage();
  const gallery = shots[slug]?.gallery;
  const ref = useRef(null);
  const scrollable = useScrollable(ref);

  if (!gallery) {
    return null;
  }

  return (
    <section
      ref={ref}
      aria-label={label}
      tabIndex={scrollable ? 0 : undefined}
      className={`shots ${gallery[0].phone ? 'shots-phone' : ''} mt-12`}
    >
      {gallery.map((shot) => (
        <figure key={shot.video ?? shot.src ?? shot.diagram} className={shot.wide ? 'shot-wide' : undefined}>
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

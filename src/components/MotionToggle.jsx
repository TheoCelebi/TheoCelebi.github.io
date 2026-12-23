import { useLayoutEffect, useState } from 'react';
import { ui } from '../content/site.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import { PauseIcon, PlayIcon } from './icons.jsx';

const STORAGE_KEY = 'motion-choice';

/** Arrête ou relance tout ce qui bouge en boucle sur le site. Le choix est gardé d'une visite à l'autre. */
export default function MotionToggle({ className = '' }) {
  const { t } = useLanguage();
  const [stopped, setStopped] = useState(false);

  // Le script de index.html a déjà appliqué le choix enregistré avant le premier affichage.
  useLayoutEffect(() => setStopped(document.documentElement.dataset.motion === 'off'), []);

  function toggle() {
    const next = !stopped;
    setStopped(next);
    if (next) {
      document.documentElement.dataset.motion = 'off';
    } else {
      delete document.documentElement.dataset.motion;
    }
    try {
      localStorage.setItem(STORAGE_KEY, next ? 'off' : 'on');
    } catch {
      // Stockage indisponible (navigation privée) : le choix vaut pour la visite en cours.
    }
  }

  return (
    <button type="button" className={`motion-toggle ${className}`} onClick={toggle}>
      {stopped ? <PlayIcon size={16} /> : <PauseIcon size={16} />}
      <span>{t(stopped ? ui.startMotion : ui.stopMotion)}</span>
    </button>
  );
}

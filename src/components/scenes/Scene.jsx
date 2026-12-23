import { useEffect, useRef } from 'react';
import ArmScene from './ArmScene.jsx';
import BlindReckScene from './BlindReckScene.jsx';
import CookbookScene from './CookbookScene.jsx';
import GroceriesScene from './GroceriesScene.jsx';
import HttpsScene from './HttpsScene.jsx';
import JobPilotScene from './JobPilotScene.jsx';
import PoolScene from './PoolScene.jsx';
import SourceScene from './SourceScene.jsx';
import TaskBoardScene from './TaskBoardScene.jsx';
import { CYAN, GREEN, LAVENDER, MINT, NAVY, ORANGE, PERIWINKLE, SALMON, YELLOW } from './parts.jsx';

/** Une scène par projet : la durée de sa boucle (aucune ne bat en même temps que sa voisine) et son fond. */
const SCENES = {
  'blind-reck': [BlindReckScene, '11s', YELLOW],
  source: [SourceScene, '10s', SALMON],
  'gestion-courses-cuisine': [GroceriesScene, '11.5s', GREEN],
  taskboard: [TaskBoardScene, '10.5s', PERIWINKLE],
  'carnet-de-cuisine': [CookbookScene, '9.5s', ORANGE],
  'bot-piscine': [PoolScene, '9s', CYAN],
  jobpilot: [JobPilotScene, '10s', LAVENDER],
  'serveur-https-c': [HttpsScene, '11s', NAVY],
  'bras-pick-and-place': [ArmScene, '9s', MINT],
};

/**
 * Façade animée d'un projet : une courte boucle qui montre ce qu'il fait.
 * Décorative : le titre et l'accroche de la carte disent déjà de quoi il s'agit.
 * Elle ne tourne que quand on la voit ; sans animation, on voit l'image finale de la boucle.
 */
export default function Scene({ slug, className = '' }) {
  const ref = useRef(null);
  const [Drawing, duration, background] = SCENES[slug] ?? [];

  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window)) {
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.dataset.play = 'on';
        } else if (node.dataset.play) {
          node.dataset.play = 'off';
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (!Drawing) {
    return null;
  }

  return (
    <svg
      ref={ref}
      viewBox="0 0 640 400"
      className={`scene ${className}`}
      style={{ '--d': duration, backgroundColor: background }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={`trame-${slug}`} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4.5" cy="4.5" r="2.1" fill="var(--ink)" />
        </pattern>
        <pattern id={`fond-${slug}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="3" fill="var(--paper)" />
          <circle cx="12" cy="12" r="3" fill="var(--paper)" />
        </pattern>
      </defs>
      <path d="M640 0V400H250Z" fill={`url(#fond-${slug})`} opacity={background === NAVY ? 0.08 : 0.3} />
      <Drawing />
    </svg>
  );
}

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

/** Une scène par projet, avec la durée de sa boucle : aucune ne bat en même temps que sa voisine. */
const SCENES = {
  'blind-reck': [BlindReckScene, '11s'],
  source: [SourceScene, '10s'],
  'gestion-courses-cuisine': [GroceriesScene, '11.5s'],
  taskboard: [TaskBoardScene, '10.5s'],
  'carnet-de-cuisine': [CookbookScene, '9.5s'],
  'bot-piscine': [PoolScene, '9s'],
  jobpilot: [JobPilotScene, '10s'],
  'serveur-https-c': [HttpsScene, '11s'],
  'bras-pick-and-place': [ArmScene, '9s'],
};

/**
 * Façade animée d'un projet : une courte boucle qui montre ce qu'il fait.
 * Décorative : le titre et l'accroche de la carte disent déjà de quoi il s'agit.
 * Elle ne tourne que quand on la voit ; sans animation, on voit l'image finale de la boucle.
 */
export default function Scene({ slug, className = '' }) {
  const ref = useRef(null);
  const [Drawing, duration] = SCENES[slug] ?? [];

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
      style={{ '--d': duration }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={`trame-${slug}`} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4.5" cy="4.5" r="2.1" fill="var(--ink)" />
        </pattern>
      </defs>
      <Drawing />
    </svg>
  );
}

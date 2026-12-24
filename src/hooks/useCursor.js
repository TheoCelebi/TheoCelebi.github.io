import { useEffect } from 'react';

// Couleur d'accent de chaque section, telle que définie dans styles/tokens.css.
const ACCENT_VARIABLES = {
  accueil: '--red',
  'a-propos': '--violet',
  projets: '--blue',
  competences: '--teal',
  parcours: '--green',
  contact: '--red',
};

// La pointe du triangle est le point actif du pointeur.
const HOTSPOT = '3 2';

/**
 * Dessine le pointeur : un triangle dont la pointe vise en haut à gauche.
 * Le contour, de la couleur opposée au remplissage, le garde lisible sur tous les fonds.
 */
function shard({ fill, stroke, tip }) {
  const outline = '3,2 27,12 12,27';
  const tipShape = tip ? `<polygon points="3,2 13,6.2 6.8,12.4" fill="${tip}"/>` : '';
  // Le contour est tracé en dernier pour recouvrir les bords de la pointe colorée.
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">' +
    `<polygon points="${outline}" fill="${fill}"/>` +
    tipShape +
    `<polygon points="${outline}" fill="none" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>` +
    '</svg>'
  );
}

// Une main gantée, comme dans les dessins animés : ouverte, puis refermée sur ce qu'elle tient.
const OPEN_HAND = 'M10 17V8M15 15V5M20 15V6M25 17V10M10 21L5 17M12 19H23V24H12Z';
const CLOSED_HAND = 'M10 17V14M15 16V12M20 16V12M25 17V14M10 22L8 19M12 19H23V24H12Z';

/** Le même tracé deux fois : large pour le contour, plus fin pour le gant. */
function hand({ shape, fill, stroke, cuff }) {
  const layer = (color, width) => `<path d="${shape}" fill="${color}" stroke="${color}" stroke-width="${width}"/>`;
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" stroke-linecap="round" stroke-linejoin="round">' +
    `<path d="M13 28H23" stroke="${stroke}" stroke-width="7"/>` +
    layer(stroke, 7.5) +
    `<path d="M13 28H23" stroke="${cuff}" stroke-width="3"/>` +
    layer(fill, 4) +
    '</svg>'
  );
}

function toCursor(svg, fallback, hotspot = HOTSPOT) {
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${hotspot}, ${fallback}`;
}

/**
 * Remplace le pointeur de la souris par un triangle aux couleurs du thème.
 * - pointeur normal : triangle couleur encre, pointe à la couleur d'accent de la section ;
 * - sur les liens et les boutons : triangle entièrement à la couleur d'accent.
 * - sur la mascotte : une main ouverte, qui se ferme quand elle la tient.
 * Les styles lisent ces pointeurs dans --cursor-default, --cursor-pointer, --cursor-grab et --cursor-grabbing.
 * Sans souris (écran tactile), rien n'est modifié.
 */
export function useCursor(theme, section) {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    const root = document.documentElement;
    const styles = getComputedStyle(root);
    const read = (name) => styles.getPropertyValue(name).trim();

    const ink = read('--ink');
    const paper = read('--paper');
    const accent = read(ACCENT_VARIABLES[section] ?? '--red');

    root.style.setProperty('--cursor-default', toCursor(shard({ fill: ink, stroke: paper, tip: accent }), 'auto'));
    root.style.setProperty('--cursor-pointer', toCursor(shard({ fill: accent, stroke: ink }), 'pointer'));

    // Le gant reste clair dans les deux thèmes.
    const glove = theme === 'dark' ? { fill: ink, stroke: paper, cuff: accent } : { fill: paper, stroke: ink, cuff: accent };
    root.style.setProperty('--cursor-grab', toCursor(hand({ shape: OPEN_HAND, ...glove }), 'grab', '16 16'));
    root.style.setProperty('--cursor-grabbing', toCursor(hand({ shape: CLOSED_HAND, ...glove }), 'grabbing', '16 14'));
  }, [theme, section]);
}

/**
 * Dessine le serpent à chaque image : la tête glisse d'une case à l'autre et la traîne suit.
 * React affiche le reste (goutte, score, messages), qui change bien moins souvent.
 */
import { COLS, ROWS } from './engine.js';

export const UNIT = 20;
export const WIDTH = COLS * UNIT;
export const HEIGHT = ROWS * UNIT;

const SVG = 'http://www.w3.org/2000/svg';
const THICKNESS = 14.4;
const OUTLINE = 1.8;
const REACH = 2; // à deux cases de la goutte, il ouvre la bouche

// La pointe de la goutte traîne toujours derrière.
const TIP = { down: 0, left: 90, up: 180, right: -90 };
const LOOK = { up: [0, -1], right: [1, 0], down: [0, 1], left: [-1, 0] };

export const centre = (value) => (value + 0.5) * UNIT;

function between(from, to, progress) {
  return `${centre(from.x + (to.x - from.x) * progress).toFixed(2)},${centre(from.y + (to.y - from.y) * progress).toFixed(2)}`;
}

/** Ajoute ou retire des traits du côté de la queue : la tête reste dessinée par-dessus. */
function fit(group, count) {
  while (group.childElementCount < count) {
    group.prepend(document.createElementNS(SVG, 'polyline'));
  }
  while (group.childElementCount > count) {
    group.firstElementChild.remove();
  }
}

export function createPainter(svg) {
  const outline = svg.querySelector('.snake-outline');
  const trail = svg.querySelector('.snake-trail');
  const head = svg.querySelector('.snake-head');
  const shape = svg.querySelector('.snake-shape');
  let angle = TIP.right;

  /** `progress` va de 0 (case précédente) à 1 (case actuelle). */
  return function paint(game, progress) {
    const { cells, left } = game;
    const count = cells.length - 1;
    const previous = (index) => cells[index + 1] ?? left;
    fit(outline, count);
    fit(trail, count);

    for (let i = 0; i < count; i += 1) {
      const points = [
        between(previous(i), cells[i], progress),
        between(cells[i + 1], cells[i + 1], 0),
        between(previous(i + 1), cells[i + 1], progress),
      ].join(' ');
      // Il s'affine vers la queue, et la goutte avalée descend dans la traîne.
      const width = THICKNESS * Math.min(1, 0.55 + (count - 1 - i) * 0.15) * (game.gulps.includes(i) ? 1.25 : 1);
      const under = outline.children[count - 1 - i];
      const over = trail.children[count - 1 - i];
      under.setAttribute('points', points);
      under.setAttribute('stroke-width', width + OUTLINE * 2);
      over.setAttribute('points', points);
      over.setAttribute('stroke-width', width);
      over.style.stroke = game.trail[i];
    }

    const [x, y] = between(cells[1], cells[0], progress).split(',');
    head.setAttribute('transform', `translate(${x} ${y})`);
    // Le plus court chemin d'un virage à l'autre.
    angle += ((((TIP[game.heading] - angle) % 360) + 540) % 360) - 180;
    shape.style.transform = `rotate(${angle}deg)`;
    head.style.setProperty('--look-x', LOOK[game.heading][0]);
    head.style.setProperty('--look-y', LOOK[game.heading][1]);
    const near =
      game.drop !== null && Math.abs(game.drop.x - cells[0].x) + Math.abs(game.drop.y - cells[0].y) <= REACH;
    head.toggleAttribute('data-hungry', near);
  };
}

import { lab } from './lab.js';
import { projects } from './projects.js';

/**
 * Lien entre les compétences et les projets : une technologie est « utilisée » par un projet
 * quand elle figure dans sa pile (stack), ou dans les étiquettes (tags) d'un travail du Labo.
 */

/** Nom sans numéro de version : « Node.js 22 » donne « Node.js ». */
function techName(entry) {
  const name = typeof entry === 'object' ? entry.fr : entry;
  return name.replace(/ \d+(\.\d+)*$/, '').replace(/^Docker Compose$/, 'Docker');
}

const entries = (item) => item.stack ?? item.tags;

export function usesTech(item, tech) {
  return entries(item).some((entry) => techName(entry) === tech);
}

/** Nombre de projets et de travaux du Labo qui utilisent la technologie. */
export function countTech(tech) {
  return [...projects, ...lab].filter((item) => usesTech(item, tech)).length;
}

/** Libellé traduisible d'une technologie, ou null si aucun projet ne l'utilise. */
export function techLabel(tech) {
  const match = [...projects, ...lab].flatMap(entries).find((entry) => techName(entry) === tech);
  return match && typeof match === 'object' ? match : match ? tech : null;
}

/** Technologies proposées en filtre sur la page Projets. */
export const filterTechs = ['React', 'Node.js', 'Python', 'PostgreSQL', 'Docker', 'C'];

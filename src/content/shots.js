/**
 * Captures d'écran des projets, prises sur les vraies applications avec des données
 * de démonstration. Séparé de projects.js, qui est aussi lu à la compilation.
 *   cover   : image de la carte du projet
 *   gallery : images de la fiche ; phone = capture verticale de téléphone
 */
import reckCover from '../assets/projets/blind-reck-couverture.webp';
import reckLobby from '../assets/projets/blind-reck-salon.webp';
import reckVote from '../assets/projets/blind-reck-vote.webp';
import reckReveal from '../assets/projets/blind-reck-revelation.webp';
import cookCover from '../assets/projets/carnet-couverture.webp';
import cookNutrition from '../assets/projets/carnet-nutrition.webp';
import cookMode from '../assets/projets/carnet-cuisine.webp';
import cookShopping from '../assets/projets/carnet-courses.webp';
import groceries from '../assets/projets/gestion-courses-liste.webp';
import newsEdition from '../assets/projets/source-edition.webp';
import newsEvent from '../assets/projets/source-evenement.webp';

const PHONE = { phone: true, width: 560, height: 1212 };

export const shots = {
  'blind-reck': {
    cover: { src: reckCover, width: 960, height: 600 },
    gallery: [
      { ...PHONE, src: reckLobby, caption: { fr: 'Le salon : chacun rejoint avec un code.', en: 'The lobby: everyone joins with a code.' } },
      { ...PHONE, src: reckVote, caption: { fr: 'Le vote : qui a ajouté ce son ?', en: 'The vote: who added this track?' } },
      { ...PHONE, src: reckReveal, caption: { fr: 'La révélation et les scores.', en: 'The reveal and the scores.' } },
    ],
  },
  source: {
    cover: { src: newsEvent, width: 1280, height: 720 },
    gallery: [
      { src: newsEvent, width: 1280, height: 720, caption: { fr: 'Un événement : chaque phrase renvoie à ses articles.', en: 'An event: every sentence links to its articles.' } },
      { src: newsEdition, width: 1280, height: 690, caption: { fr: "L'édition d'une journée, avec ses filtres et sa frise.", en: "A day's edition, with its filters and timeline." } },
    ],
  },
  'gestion-courses-cuisine': {
    cover: { src: groceries, width: 1280, height: 800 },
    gallery: [
      { src: groceries, width: 1280, height: 800, caption: { fr: 'Une liste : les ingrédients des recettes sont additionnés.', en: 'A list: ingredients from the recipes are added up.' } },
    ],
  },
  'carnet-de-cuisine': {
    cover: { src: cookCover, width: 960, height: 600 },
    gallery: [
      { ...PHONE, src: cookNutrition, caption: { fr: 'Les valeurs nutritionnelles par portion.', en: 'Nutrition facts per serving.' } },
      { ...PHONE, src: cookMode, caption: { fr: 'Le mode cuisine, étape par étape.', en: 'Cooking mode, step by step.' } },
      { ...PHONE, src: cookShopping, caption: { fr: 'La liste de courses tirée de la recette.', en: 'The shopping list built from the recipe.' } },
    ],
  },
};

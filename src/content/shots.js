/**
 * Captures d'écran des projets, prises sur les vraies applications avec des données
 * de démonstration. Séparé de projects.js, qui est aussi lu à la compilation.
 *   cover   : image de la carte du projet
 *   gallery : images de la fiche ; phone = capture verticale de téléphone, wide = grande image,
 *             cliquable pour l'ouvrir en taille réelle
 *             avec diagram, un schéma de components/Diagrams.jsx remplace l'image
 *             avec video, l'élément est une courte démo muette et src sert d'image d'attente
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
import offers from '../assets/projets/jobpilot-offres.webp';
import httpsTerminal from '../assets/projets/serveur-https-terminal.webp';
import taskCover from '../assets/projets/taskboard-couverture.webp';
import taskPage from '../assets/projets/taskboard-page.webp';
import taskPods from '../assets/projets/taskboard-pods.webp';
import taskSchema from '../assets/projets/taskboard-architecture.webp';
import reckDemo from '../assets/projets/blind-reck-demo.mp4';
import cookDemo from '../assets/projets/carnet-demo.mp4';

const PHONE = { phone: true, width: 560, height: 1212 };

export const shots = {
  'blind-reck': {
    cover: { src: reckCover, width: 960, height: 600 },
    gallery: [
      { ...PHONE, src: reckLobby, video: reckDemo, caption: { fr: 'Démo : une manche complète, en 17 secondes.', en: 'Demo: a full round in 17 seconds.' } },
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
  taskboard: {
    cover: { src: taskCover, width: 1260, height: 788 },
    gallery: [
      { src: taskPage, width: 1260, height: 676, caption: { fr: "La page affiche le nom de l'instance qui a répondu.", en: 'The page shows which instance answered.' } },
      { src: taskPods, width: 1232, height: 572, caption: { fr: 'La base et les deux instances web, prêtes. Seul le service web a un port externe.', en: 'The database and both web instances, ready. Only the web service has an external port.' } },
      { src: taskSchema, width: 1440, height: 1522, wide: true, caption: { fr: "L'architecture : du navigateur jusqu'au volume de la base.", en: 'The architecture, from the browser down to the database volume (labels in French).' } },
    ],
  },
  'carnet-de-cuisine': {
    cover: { src: cookCover, width: 960, height: 600 },
    gallery: [
      { ...PHONE, src: cookNutrition, video: cookDemo, caption: { fr: 'Démo : de la recette à la liste de courses.', en: 'Demo: from the recipe to the shopping list.' } },
      { ...PHONE, src: cookNutrition, caption: { fr: 'Les valeurs nutritionnelles par portion.', en: 'Nutrition facts per serving.' } },
      { ...PHONE, src: cookMode, caption: { fr: 'Le mode cuisine, étape par étape.', en: 'Cooking mode, step by step.' } },
      { ...PHONE, src: cookShopping, caption: { fr: 'La liste de courses tirée de la recette.', en: 'The shopping list built from the recipe.' } },
    ],
  },
  'bot-piscine': {
    cover: { diagram: 'booking' },
    gallery: [
      { diagram: 'booking', caption: { fr: "Qui déclenche le bot, et ce qu'il fait autour de l'heure d'ouverture.", en: 'What triggers the bot, and what it does around opening time.' } },
    ],
  },
  jobpilot: {
    cover: { src: offers, width: 1280, height: 800 },
    gallery: [
      { src: offers, width: 1280, height: 800, caption: { fr: "L'interface web, avec des offres fictives : note, temps de trajet et compétences détectées.", en: 'The web interface, with made-up offers: score, commute time and detected skills (interface in French).' } },
    ],
  },
  'serveur-https-c': {
    cover: { src: httpsTerminal, width: 1280, height: 800 },
    gallery: [
      { src: httpsTerminal, width: 1280, height: 800, caption: { fr: 'Le serveur répond en TLS 1.3 à de vraies requêtes. Sorties abrégées.', en: 'The server answers real requests over TLS 1.3. Output shortened.' } },
    ],
  },
  'bras-pick-and-place': {
    cover: { diagram: 'pick' },
    gallery: [
      { diagram: 'pick', caption: { fr: "Schéma de principe : le capteur voit l'objet, le programme calcule quand fermer la pince.", en: 'How it works: the sensor sees the object, the program computes when to close the gripper.' } },
    ],
  },
};

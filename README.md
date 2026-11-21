# Portfolio — Théo Celebi

Portfolio personnel de Théo Celebi, développeur fullstack.

**Site en ligne : <https://theocelebi.github.io>**

## Présentation

Un site bilingue français / anglais, en plusieurs pages :

| Page | Adresse |
|---|---|
| Accueil | `#/` |
| À propos | `#/a-propos` |
| Projets, avec un bloc « Labo » pour les travaux de cours plus courts | `#/projets` |
| Fiche d'un projet (contexte, démarche, choix techniques, rôle exact) | `#/projets/<identifiant>` |
| Compétences | `#/competences` |
| Parcours : emplois, projets et formation sur une frise | `#/parcours` |
| Contact | `#/contact` |

Sur une fiche, on passe d'un projet à l'autre par les onglets en haut, par les liens
« précédent / suivant » en bas, ou avec les flèches ← et → du clavier.

La direction artistique est celle d'une planche de manga : cases à bordure épaisse, ombres
décalées, titres en capitales, trames et lignes de vitesse. Le thème clair est une planche
imprimée (papier blanc, encre noire) ; le thème sombre est la même planche en négatif.
Seules les couleurs changent d'un thème à l'autre. Chaque page a sa couleur d'accent.

Sur l'accueil, cliquer sur l'onomatopée la fait claquer : un son synthétisé avec la Web Audio
API et une petite animation.

## Stack

| Rôle | Outil |
|---|---|
| Interface | React 19 |
| Outil de build | Vite 8 |
| Mise en page | Tailwind CSS 4 |
| Thèmes et effets | CSS pur (variables, `@property`, animations) |
| Polices | Anton, Space Grotesk, JetBrains Mono, auto-hébergées |
| Déploiement | GitHub Actions et GitHub Pages |

Le projet n'a aucune dépendance de routage ni d'animation : la navigation repose sur le
fragment d'URL (`#/projets/blind-reck`), ce qui fonctionne tel quel sur GitHub Pages, et les
animations sur CSS, la Web Animations API et `IntersectionObserver`. Les anciennes adresses
de la version d'une seule page (`#projets`, `#contact`…) sont redirigées vers la bonne page.

## Lancer le projet en local

Prérequis : Node.js 22 ou plus récent.

```bash
git clone https://github.com/TheoCelebi/TheoCelebi.github.io.git
cd TheoCelebi.github.io
npm install
npm run dev
```

Le site est alors disponible sur <http://localhost:5173>.

| Commande | Effet |
|---|---|
| `npm run dev` | Serveur de développement avec rechargement à chaud |
| `npm run build` | Version de production dans `dist/` |
| `npm run preview` | Sert la version de production en local |

## Organisation du code

```
├── index.html               Page d'entrée, thème et langue appliqués avant l'affichage
├── public/                  Favicon et robots.txt
├── src/
│   ├── App.jsx              Routage par fragment d'URL et choix de la page
│   ├── assets/              Images
│   ├── components/          Un composant par section, plus les éléments partagés
│   ├── content/             Tous les textes, en français et en anglais
│   ├── context/             Thème clair/sombre et langue
│   ├── hooks/               Routage, pointeur de souris et son de l'onomatopée
│   ├── pages/               Accueil, pages de section et page 404
│   └── styles/              Jetons de design, thèmes, composants et effets
└── .github/workflows/       Déploiement automatique
```

## Modifier le contenu

Tous les textes sont dans `src/content/`. Un texte bilingue s'écrit `{ fr: '…', en: '…' }`.

- `projects.js` : les projets et leurs fiches (la date `start` les place dans la frise du parcours) ;
- `lab.js` : le bloc « Labo » ;
- `skills.js` : les compétences ;
- `journey.js` : la formation et les expériences ;
- `site.js` : l'accueil, la section À propos, le contact et les libellés de l'interface ;
- `navigation.js` : la liste des pages et les libellés de navigation.

Pour proposer le CV en téléchargement, déposer le PDF dans `public/` puis renseigner
`cvUrl` dans `src/content/site.js`. Les boutons de téléchargement apparaissent alors
dans l'accueil et dans la section Parcours.

## Accessibilité et performances

- Navigation complète au clavier, lien d'évitement et focus visible.
- Contrastes conformes au niveau AA dans les deux thèmes.
- Animations désactivées pour les visiteurs qui ont réglé `prefers-reduced-motion`.
- Images en WebP avec plusieurs tailles, polices auto-hébergées.

Scores Lighthouse mesurés sur la version de production, en local :

| Profil | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|
| Mobile | 97 | 100 | 100 | 100 |
| Ordinateur | 100 | 100 | 100 | 100 |

## Déploiement

Chaque push sur `main` lance le workflow `.github/workflows/deploy.yml` : il compile le
site puis le publie sur GitHub Pages.

## Contact

- E-mail : <theo.celebi@gmail.com>
- LinkedIn : <https://www.linkedin.com/in/theo-celebi/>
- GitHub : <https://github.com/TheoCelebi>

# Portfolio — Théo Celebi

Portfolio personnel de Théo Celebi, développeur fullstack.

**Site en ligne : <https://theocelebi.github.io>**

## Présentation

Un site bilingue français / anglais, en plusieurs pages :

| Page | Adresse |
|---|---|
| Accueil | `/` |
| À propos | `/a-propos/` |
| Projets, avec un bloc « Labo » pour les travaux de cours plus courts | `/projets/` |
| Fiche d'un projet (contexte, démarche, choix techniques, rôle exact) | `/projets/<identifiant>/` |
| Compétences | `/competences/` |
| Parcours : emplois, projets et formation sur une frise | `/parcours/` |
| Contact | `/contact/` |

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

Le projet n'a aucune dépendance de routage ni d'animation : la navigation repose sur
l'API History et les animations sur CSS, la Web Animations API et `IntersectionObserver`.

À la compilation, `scripts/routes.js` écrit une page HTML par adresse, avec son titre, sa
description et ses balises de partage, ainsi que la page 404 et `sitemap.xml`. GitHub Pages
répond donc directement à chaque adresse. Les anciennes adresses (`#projets`,
`#/projets/blind-reck`…) sont redirigées vers la bonne page.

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
├── public/                  CV, favicon, robots.txt et image d'aperçu des partages
├── scripts/routes.js        Une page HTML par adresse, 404 et plan du site
├── src/
│   ├── App.jsx              Choix de la page selon l'adresse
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
- `shots.js` : les captures d'écran et les courtes démos des projets ;
- `navigation.js` : la liste des pages et les libellés de navigation.

Le CV proposé en téléchargement est `public/cv-theo-celebi.pdf`. Pour le mettre à jour,
remplacer ce fichier. Avec `cvUrl: null` dans `src/content/site.js`, les boutons de
téléchargement disparaissent de l'accueil et de la section Parcours.

## Accessibilité et performances

- Navigation complète au clavier, lien d'évitement et focus visible.
- Contrastes conformes au niveau AA dans les deux thèmes.
- Animations désactivées pour les visiteurs qui ont réglé `prefers-reduced-motion`.
- Images en WebP avec plusieurs tailles, polices auto-hébergées.

Scores Lighthouse mesurés sur la version de production, en local :

| Profil | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|
| Mobile | 95 | 100 | 100 | 100 |
| Ordinateur | 100 | 100 | 100 | 100 |

## Déploiement

Chaque push sur `main` lance le workflow `.github/workflows/deploy.yml` : il compile le
site puis le publie sur GitHub Pages.

## Contact

- E-mail : <theo.celebi@gmail.com>
- LinkedIn : <https://www.linkedin.com/in/theo-celebi/>
- GitHub : <https://github.com/TheoCelebi>

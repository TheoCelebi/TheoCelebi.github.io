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
| Parcours : emplois, formation et projets sur une frise chronologique | `/parcours/` |
| Contact | `/contact/` |

Chaque page existe en anglais à la même adresse, précédée de `/en` : `/en/projets/`,
`/en/contact/`…

La page Projets se filtre par technologie, et le filtre fait partie de l'adresse :
`/projets/?techno=PostgreSQL`. Les compétences qui ont servi dans un projet mènent à cette
liste filtrée.

Sur une fiche, on passe d'un projet à l'autre par les onglets en haut, par les liens
« précédent / suivant » en bas, ou avec les flèches ← et → du clavier.

La direction artistique est celle d'une planche de manga : cases à bordure épaisse, ombres
décalées, titres en capitales, trames et lignes de vitesse. Le thème clair est une planche
imprimée (papier blanc, encre noire) ; le thème sombre est la même planche en négatif.
Seules les couleurs changent d'un thème à l'autre. Chaque page a sa couleur d'accent.

Sur l'accueil, cliquer sur l'onomatopée la fait claquer : un son synthétisé avec la Web Audio
API et une petite animation.

Pâté, la mascotte, est une goutte d'encre qui suit le visiteur, raconte des blagues et propose des
pages à voir. Il propose aussi une partie de snake, dont il est la tête : flèches ou ZQSD au
clavier, doigt ou flèches à l'écran sur téléphone.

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

À la compilation, `scripts/prerender.js` écrit une page HTML complète par adresse et par
langue : le contenu est lisible avant l'exécution du JavaScript, et React reprend ensuite la
page déjà affichée. Le script ajoute à chaque page son titre, sa description, le lien vers sa
version dans l'autre langue et son image de partage, puis il écrit la page 404 et
`sitemap.xml`. Les anciennes adresses (`#projets`, `#/projets/blind-reck`…) sont redirigées
vers la bonne page.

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
├── index.html               Page d'entrée, thème appliqué avant l'affichage
├── public/                  CV, icônes, robots.txt et image d'aperçu du site
│   └── partage/             Une image d'aperçu par projet
├── scripts/prerender.js     Une page HTML par adresse et par langue, 404 et plan du site
├── src/
│   ├── App.jsx              Choix de la page selon l'adresse
│   ├── entry-server.jsx     Rendu des pages en HTML pendant la compilation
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

- `projects.js` : les projets et leurs fiches (`start` les place sur la frise du parcours, `school` les rattache à la formation) ;
- `lab.js` : le bloc « Labo » ;
- `skills.js` : les compétences, rangées en couches de l'écran à la machine ;
- `techs.js` : le lien entre une compétence et les technologies des projets ;
- `journey.js` : la formation, les expériences et les lignes de la frise ;
- `site.js` : l'accueil, la section À propos, le contact et les libellés de l'interface ;
- `shots.js` : les captures d'écran et les courtes démos des projets ;
- `navigation.js` : la liste des pages et les libellés de navigation ;
- `mascot.js` : les répliques, les blagues et les propositions de Pâté, la mascotte ;
- `snake.js` : les textes du snake.

La façade animée d'une carte est un dessin SVG de `src/components/scenes/` : un fichier par
projet, déclaré dans `Scene.jsx`, et ses images clés dans `src/styles/scenes.css`. Sans
animation, on voit le dessin de base, qui est aussi la dernière image de la boucle.
Chaque façade a son fond (dans `Scene.jsx`) et puise dans les encres communes `--c-…`
de `tokens.css`. Elle ne s'inverse pas en thème sombre.

Dans une fiche, un projet sans capture d'écran peut être illustré par un schéma, dessiné dans
`src/components/Diagrams.jsx`. Son image de partage est `public/partage/<identifiant>.jpg`
(1200 × 630) ; sans ce fichier, l'image d'aperçu du site est utilisée.

Le CV proposé en téléchargement est `public/cv-theo-celebi.pdf`. Pour le mettre à jour,
remplacer ce fichier. Avec `cvUrl: null` dans `src/content/site.js`, les boutons de
téléchargement disparaissent de l'accueil et de la section Parcours.

## Accessibilité et performances

- Navigation complète au clavier, lien d'évitement et focus visible.
- Contrastes conformes au niveau AA dans les deux thèmes.
- Animations désactivées pour les visiteurs qui ont réglé `prefers-reduced-motion`, et bouton
  pour les arrêter au-dessus des projets.
- Les façades animées ne tournent que lorsqu'elles sont à l'écran.
- La mascotte est chargée après la page, se laisse prendre et porter à la souris comme au doigt,
  s'écarte des liens et du focus, se tait après trois bulles fermées et se masque pour de bon.
  Ce qu'elle retient reste dans le navigateur du visiteur.
- Le snake n'est chargé que si on y joue. Il se met en pause quand on quitte l'onglet et avance case
  par case, sans effet, pour les visiteurs qui ont arrêté les animations.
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

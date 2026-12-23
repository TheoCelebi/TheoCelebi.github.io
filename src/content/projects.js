/**
 * Les projets mis en avant.
 * « start » (date de début, AAAA-MM-JJ) sert à les placer dans la frise du parcours.
 * Pour les projets d'équipe, la contribution personnelle est toujours séparée
 * du travail commun et du travail des autres membres.
 * « brief » résume la fiche en trois phrases : le besoin, ce que j'ai fait, le résultat.
 * Une section contient soit « items » (liste), soit « problems » (problème, cause, solution).
 */

export const projects = [
  {
    slug: 'blind-reck',
    start: '2026-06-10',
    featured: true,
    title: 'Blind Reck',
    kind: { fr: 'Projet personnel en binôme', en: 'Personal project, built as a pair' },
    period: { fr: 'Juin – octobre 2026', en: 'June – October 2026' },
    tagline: {
      fr: 'Party game musical multijoueur : devine qui a ajouté ce son.',
      en: 'Multiplayer music party game: guess who added that track.',
    },
    summary: {
      fr: "Chaque joueur importe en secret des morceaux depuis ses plateformes de streaming. Un extrait de 30 secondes passe à l'aveugle, et tout le monde vote pour deviner qui l'a ajouté. Jusqu'à 12 joueurs, chacun sur son téléphone, synchronisés en temps réel.",
      en: 'Each player secretly imports tracks from their streaming platforms. A 30-second clip plays blind, and everyone votes to guess who added it. Up to 12 players, each on their own phone, synchronised in real time.',
    },
    // Lecture en trente secondes, en haut de la fiche.
    brief: {
      need: {
        fr: "Un jeu de soirée musical, jusqu'à 12 joueurs, chacun sur son téléphone.",
        en: 'A music party game for up to 12 players, each on their own phone.',
      },
      done: {
        fr: "Co-développement avec Thomas. Ma plus grosse part : l'import de musique par lien depuis Deezer, Apple Music et YouTube.",
        en: 'Co-development with Thomas. My largest part: importing music by link from Deezer, Apple Music and YouTube.',
      },
      result: {
        fr: 'Un jeu complet en temps réel, vérifié par des bots qui jouent de vraies parties.',
        en: 'A complete real-time game, checked by bots that play real games.',
      },
    },
    role: { fr: 'Co-développeur', en: 'Co-developer' },
    team: {
      fr: 'Idée originale de Thessa Chevalier. Créé à deux avec Thomas Pigeard.',
      en: 'Original idea by Thessa Chevalier. Built as a pair with Thomas Pigeard.',
    },
    // Quand il est présent, ce champ remplace « team » sur la fiche, avec un lien par personne.
    people: [
      {
        name: 'Thessa Chevalier',
        role: { fr: 'Idée originale', en: 'Original idea' },
        linkedin: 'https://www.linkedin.com/in/thessachevalier/',
      },
      {
        name: 'Thomas Pigeard',
        role: { fr: 'Co-développeur', en: 'Co-developer' },
        linkedin: 'https://www.linkedin.com/in/thomaspigeard/',
      },
    ],
    stack: [
      'React 18',
      'Vite',
      'Framer Motion',
      'Node.js 22',
      'Express',
      'Socket.IO',
      'Firebase Auth',
      'Firestore',
      'Deezer',
      'Spotify',
      'Apple Music',
      'YouTube Data API',
      'Railway',
      'JavaScript',
    ],
    facts: [
      { value: '12', label: { fr: 'joueurs maximum', en: 'players at most' } },
      { value: '~105', label: { fr: 'commits', en: 'commits' } },
      { value: '~14 000', label: { fr: 'lignes de JavaScript', en: 'lines of JavaScript' } },
      { value: '10', label: { fr: 'suites de tests de bout en bout', en: 'end-to-end test suites' } },
    ],
    sections: [
      {
        title: { fr: 'Ma contribution', en: 'My contribution' },
        items: [
          {
            fr: "Import par lien de partage (Deezer, Apple Music, YouTube) : le joueur colle un lien, le serveur reconnaît la plateforme et importe playlist, album, titre ou profil, avec pagination, dédoublonnage et messages d'erreur clairs. Une route unique sert les trois plateformes : c'est ma plus grosse contribution côté serveur.",
            en: 'Import by share link (Deezer, Apple Music, YouTube): the player pastes a link, the server recognises the platform and imports a playlist, album, track or profile, with pagination, de-duplication and clear error messages. A single route serves all three platforms: this is my largest server-side contribution.',
          },
          {
            fr: 'Résolution exacte des extraits Deezer par identifiant plutôt que par recherche texte : on joue toujours le bon morceau, jamais une reprise.',
            en: 'Exact resolution of Deezer clips by identifier rather than text search: the right track always plays, never a cover.',
          },
          {
            fr: "Contrôle du volume pour le téléphone qui diffuse la musique, bouton Quitter avec confirmation et bouton pour retirer toutes ses musiques d'un coup.",
            en: 'Volume control for the phone that plays the music, a Leave button with confirmation, and a button to remove all of your tracks at once.',
          },
          {
            fr: 'Interface : pseudo aux couleurs de la carte de joueur, lobby restylé, logos des plateformes, podium qui se replace au-dessus de la carte des gains.',
            en: "Interface: nickname in the player card's colours, restyled lobby, platform logos, and a podium that repositions itself above the rewards card.",
          },
        ],
      },
      {
        title: { fr: 'Un problème, une solution', en: 'One problem, one solution' },
        problems: [
          {
            problem: {
              fr: "Les playlists Spotify n'étaient plus importées, sans aucun message d'erreur : seuls les titres likés arrivaient.",
              en: 'Spotify playlists were no longer imported, with no error message: only liked tracks came through.',
            },
            cause: {
              fr: "Spotify a changé son API en février 2026 : l'ancienne adresse répondait « introuvable », et le code passait à la suite en silence.",
              en: 'Spotify changed its API in February 2026: the old address answered "not found", and the code silently moved on.',
            },
            solution: {
              fr: "J'ai basculé l'import sur la nouvelle adresse, avec une lecture défensive qui accepte l'ancien et le nouveau format.",
              en: 'I moved the import to the new address, with a defensive read that accepts both the old and the new format.',
            },
          },
        ],
      },
      {
        title: { fr: 'Le jeu', en: 'The game' },
        items: [
          {
            fr: 'Points dégressifs selon la rapidité du vote, bonus de bluff quand on trompe les autres, piège si on ne reconnaît pas son propre son.',
            en: "Points decrease with voting time, a bluff bonus rewards fooling the others, and there is a trap for players who don't recognise their own track.",
          },
          {
            fr: 'Interface entièrement en français, pensée pour le mobile : tout tient sur un écran, sans défilement.',
            en: 'Interface entirely in French and designed for mobile: everything fits on one screen, with no scrolling.',
          },
        ],
      },
      {
        title: { fr: 'Architecture du projet', en: 'Project architecture' },
        note: { fr: 'Travail commun du binôme.', en: 'Joint work of the pair.' },
        items: [
          {
            fr: "Serveur autoritaire : tout l'état de la partie vit côté serveur, chronos compris. Un client ne peut ni tricher ni bloquer la partie, et un joueur déconnecté peut revenir en pleine manche.",
            en: 'Authoritative server: the whole game state lives on the server, timers included. A client can neither cheat nor block the game, and a disconnected player can come back mid-round.',
          },
          {
            fr: "Sessions sécurisées : un jeton de reconnexion secret, distinct de l'identifiant public du joueur, empêche de prendre la place d'un autre.",
            en: "Secure sessions: a secret reconnection token, separate from the player's public identifier, prevents anyone from taking another player's seat.",
          },
          {
            fr: 'Économie de jeu (XP, niveaux, monnaie) calculée côté serveur, avec des écritures Firestore en transaction pour éviter tout double crédit.',
            en: 'Game economy (XP, levels, currency) computed on the server, with transactional Firestore writes to avoid any double credit.',
          },
          {
            fr: 'Extraits audio : les liens Deezer signés expirent en 15 minutes environ et sont re-signés juste à temps.',
            en: 'Audio clips: signed Deezer links expire after about 15 minutes and are re-signed just in time.',
          },
          {
            fr: 'Qualité : des bots Socket.IO jouent de vraies parties contre le serveur, la plupart hors ligne grâce à de faux services Deezer, iTunes et YouTube.',
            en: 'Quality: Socket.IO bots play real games against the server, most of them offline thanks to fake Deezer, iTunes and YouTube services.',
          },
        ],
      },
      {
        title: { fr: 'Méthode', en: 'Method' },
        items: [
          {
            fr: 'Travail en binôme sur Git et GitHub : branches, pull requests, merges.',
            en: 'Pair work on Git and GitHub: branches, pull requests, merges.',
          },
          {
            fr: 'Développement assisté par IA, avec relecture et vérification par les tests de bout en bout avant chaque push.',
            en: 'AI-assisted development, with code review and end-to-end test checks before every push.',
          },
        ],
      },
    ],
    links: [],
    repoNote: { fr: 'Dépôt privé', en: 'Private repository' },
  },

  {
    slug: 'source',
    start: '2026-11-16',
    title: 'Sourcé',
    kind: { fr: 'Projet personnel', en: 'Personal project' },
    period: { fr: 'Novembre 2026', en: 'November 2026' },
    tagline: {
      fr: "Les faits du jour, chacun avec ses sources : chaque phrase renvoie aux articles qui l'appuient.",
      en: "Today's news, each fact with its sources: every sentence links to the articles that back it up.",
    },
    summary: {
      fr: "Une application web qui présente chaque jour les événements les plus couverts par la presse. Chaque phrase du résumé renvoie aux articles qui l'appuient, et chaque événement indique s'il a été recoupé par au moins deux sources indépendantes.",
      en: 'A web app that presents the most widely covered events of the day. Every sentence of the summary links to the articles that support it, and each event shows whether it has been confirmed by at least two independent sources.',
    },
    // Lecture en trente secondes, en haut de la fiche.
    brief: {
      need: {
        fr: "Suivre l'actualité en sachant toujours d'où vient l'information.",
        en: 'Following the news while always knowing where the information comes from.',
      },
      done: {
        fr: "Toute l'application : collecte des articles, regroupement par événement, résumés contrôlés et interface.",
        en: 'The whole app: article collection, grouping by event, checked summaries and interface.',
      },
      result: {
        fr: 'Une première version qui tourne en local, avec environ 85 tests. La mise en ligne reste à faire.',
        en: 'A first version running locally, with about 85 tests. Putting it online is still to do.',
      },
    },
    role: { fr: 'Conception et développement, seul', en: 'Design and development, solo' },
    stack: [
      'TypeScript',
      'React',
      'Vite',
      'Tailwind CSS',
      'PWA',
      'Node.js 22',
      'Express',
      'zod',
      'PostgreSQL 17',
      'pgvector',
      'Drizzle ORM',
      'node-cron',
      'transformers.js',
      'Claude Haiku',
      'Docker Compose',
      'Vitest',
      'GitHub Actions',
    ],
    facts: [
      { value: '~8 300', label: { fr: 'lignes de code', en: 'lines of code' } },
      { value: '~85', label: { fr: "tests unitaires et d'intégration", en: 'unit and integration tests' } },
      { value: '14', label: { fr: 'sources de presse au catalogue', en: 'news sources in the catalogue' } },
      { value: '17', label: { fr: 'commits', en: 'commits' } },
    ],
    sections: [
      {
        title: { fr: 'Le principe', en: 'The idea' },
        items: [
          {
            fr: "Collecter les articles de plusieurs médias, les regrouper par événement, puis rédiger pour chaque événement un résumé dont chaque phrase est sourcée.",
            en: 'Collect articles from several outlets, group them by event, then write a summary for each event in which every sentence is sourced.',
          },
          {
            fr: "Un événement est « confirmé » quand il a deux origines indépendantes : le groupe de presse et la dépêche d'agence commune sont pris en compte, et une source institutionnelle ne compte pas comme confirmation.",
            en: 'An event is "confirmed" when it has two independent origins: media groups and shared news-agency wires are taken into account, and an institutional source does not count as confirmation.',
          },
        ],
      },
      {
        title: { fr: 'Fonctionnement', en: 'How it works' },
        items: [
          {
            fr: 'Monorepo TypeScript en workspaces npm : une API, une interface web, un worker planifié et des paquets partagés (base de données, types).',
            en: 'TypeScript monorepo with npm workspaces: an API, a web interface, a scheduled worker and shared packages (database, types).',
          },
          {
            fr: 'Collecte RSS chaque heure, avec des requêtes conditionnelles et au plus une requête par flux et par heure.',
            en: 'Hourly RSS collection, with conditional requests and at most one request per feed per hour.',
          },
          {
            fr: 'Regroupement des articles en événements : embeddings multilingues calculés en local avec transformers.js, stockés dans PostgreSQL avec pgvector, puis regroupement agglomératif.',
            en: 'Grouping articles into events: multilingual embeddings computed locally with transformers.js, stored in PostgreSQL with pgvector, then agglomerative clustering.',
          },
          {
            fr: "Résumés rédigés par un modèle de langage léger, puis contrôlés automatiquement : chaque nombre doit figurer dans un article cité, une citation doit être reprise mot pour mot, et une phrase sans source est supprimée. S'il reste moins de deux phrases sourcées, l'événement affiche « Informations insuffisantes ».",
            en: 'Summaries are written by a lightweight language model, then checked automatically: every number must appear in a cited article, a quote must be reproduced word for word, and an unsourced sentence is removed. If fewer than two sourced sentences remain, the event shows "Not enough information".',
          },
          {
            fr: 'API REST Express validée par zod, et interface React installable (PWA) : frise de la journée avec zoom, tirer pour actualiser, pages Méthodologie et Sources.',
            en: 'Express REST API validated with zod, and an installable React interface (PWA): a zoomable timeline of the day, pull to refresh, Methodology and Sources pages.',
          },
        ],
      },
      {
        title: { fr: 'Respect des sources', en: 'Respecting the sources' },
        items: [
          {
            fr: "Contrôle quotidien de chaque source : robots.txt, robots d'indexation bloqués et réserves de fouille de textes et de données (directive européenne 2019/790).",
            en: 'Daily check of every source: robots.txt, blocked crawlers and text-and-data-mining reservations (EU directive 2019/790).',
          },
          {
            fr: "Chaque source reçoit un niveau d'usage calculé : ouverte, liens seulement (titre et lien, jamais envoyés au modèle) ou exclue. Les tribunes, éditoriaux et contenus sponsorisés sont écartés dès la collecte.",
            en: 'Each source gets a computed usage level: open, links only (title and link, never sent to the model) or excluded. Op-eds, editorials and sponsored content are filtered out at collection time.',
          },
          {
            fr: "Droit d'auteur : seuls le titre de l'article, un résumé reformulé et le lien sont affichés, jamais le contenu de l'article.",
            en: "Copyright: only the article's title, a rephrased summary and the link are shown, never the article's content.",
          },
        ],
      },
      {
        title: { fr: 'Qualité et état', en: 'Quality and status' },
        items: [
          {
            fr: "Environ 85 tests Vitest, unitaires et d'intégration sur PostgreSQL, lancés par une intégration continue GitHub Actions.",
            en: 'About 85 Vitest tests, unit and integration tests against PostgreSQL, run by GitHub Actions continuous integration.',
          },
          {
            fr: "Première version fonctionnelle en local. Le déploiement en ligne reste à faire.",
            en: 'First working version running locally. Online deployment is still to do.',
          },
          {
            fr: 'Conçu et développé seul, avec un assistant IA de programmation.',
            en: 'Designed and built on my own, with an AI coding assistant.',
          },
        ],
      },
    ],
    links: [
      {
        label: { fr: 'Code sur GitHub', en: 'Code on GitHub' },
        href: 'https://github.com/TheoCelebi/sourcee',
      },
    ],
  },

  {
    slug: 'gestion-courses-cuisine',
    start: '2025-11-17',
    school: true,
    title: { fr: 'Gestion de courses & cuisine', en: 'Groceries & recipes manager' },
    kind: { fr: 'Projet pédagogique · équipe de 3', en: 'School project · team of 3' },
    period: { fr: 'Novembre – décembre 2025', en: 'November – December 2025' },
    tagline: {
      fr: 'Une appli web fullstack pour gérer ses listes de courses, ses recettes et ses ingrédients.',
      en: 'A fullstack web app to manage shopping lists, recipes and ingredients.',
    },
    summary: {
      fr: "Une API REST en Node.js et Express, une base PostgreSQL et une interface React, le tout conteneurisé : l'application se lance avec une seule commande Docker.",
      en: 'A REST API in Node.js and Express, a PostgreSQL database and a React interface, all containerised: the app starts with a single Docker command.',
    },
    // Lecture en trente secondes, en haut de la fiche.
    brief: {
      need: {
        fr: "Construire à trois une appli web complète, de la base de données à l'interface.",
        en: 'Building a complete web app as a team of three, from the database to the interface.',
      },
      done: {
        fr: 'Le serveur, la base de données, la connexion sécurisée et les listes de courses.',
        en: 'The server, the database, secure login and the shopping lists.',
      },
      result: {
        fr: 'Une appli qui se lance avec une seule commande, et un dépôt Git partagé où chacun a sa partie.',
        en: 'An app that starts with a single command, and a shared Git repository where everyone owns a part.',
      },
    },
    role: {
      fr: 'Architecture, authentification et listes de courses',
      en: 'Architecture, authentication and shopping lists',
    },
    team: {
      fr: 'Avec Mathis (recettes) et Yassine (ingrédients et catégories).',
      en: 'With Mathis (recipes) and Yassine (ingredients and categories).',
    },
    stack: [
      'React',
      'Vite',
      'React Router',
      'Axios',
      'Node.js',
      'Express',
      'Sequelize',
      'PostgreSQL',
      'JWT',
      'bcrypt',
      'Docker Compose',
      'JavaScript',
    ],
    facts: [
      { value: '3', label: { fr: "personnes dans l'équipe", en: 'people on the team' } },
      { value: '20 / 35', label: { fr: 'commits à mon nom', en: 'commits under my name' } },
      { value: '1', label: { fr: 'commande Docker pour tout lancer', en: 'Docker command to start it all' } },
    ],
    sections: [
      {
        title: { fr: 'Ma part', en: 'My part' },
        items: [
          {
            fr: 'Mise en place du serveur Node.js et Express et de la base PostgreSQL avec Sequelize.',
            en: 'Setting up the Node.js and Express server and the PostgreSQL database with Sequelize.',
          },
          {
            fr: "Inscription et connexion : mots de passe hachés avec bcrypt, jetons JWT et middlewares de contrôle d'accès.",
            en: 'Sign-up and login: passwords hashed with bcrypt, JWT tokens and access-control middleware.',
          },
          {
            fr: 'Gestion des listes de courses : ajouter, supprimer et cocher les articles.',
            en: 'Shopping lists: adding, removing and ticking off items.',
          },
          {
            fr: 'Structure du front React avec Vite.',
            en: 'Structure of the React front end with Vite.',
          },
        ],
      },
      {
        title: { fr: "Le reste de l'équipe", en: 'The rest of the team' },
        items: [
          {
            fr: 'Mathis : fiches recettes, visibilité privée ou publique, liaison entre recettes et utilisateurs.',
            en: 'Mathis: recipe pages, private or public visibility, linking recipes to users.',
          },
          {
            fr: 'Yassine : gestion des ingrédients et classement par catégories.',
            en: 'Yassine: ingredient management and sorting by category.',
          },
        ],
      },
    ],
    links: [
      {
        label: { fr: 'Code sur GitHub', en: 'Code on GitHub' },
        href: 'https://github.com/MathisBernarde/node-react-site-project',
      },
    ],
  },

  {
    slug: 'taskboard',
    start: '2026-12-14',
    school: true,
    title: 'TaskBoard',
    kind: { fr: 'Projet pédagogique · équipe de 3', en: 'School project · team of 3' },
    period: { fr: 'Décembre 2026', en: 'December 2026' },
    tagline: {
      fr: 'Une appli de gestion de tâches déployée sur Kubernetes : elle se répare seule et ne perd pas ses données.',
      en: 'A task manager deployed on Kubernetes: it repairs itself and keeps its data.',
    },
    summary: {
      fr: "Le sujet : conteneuriser une application web avec Docker et la déployer sur un cluster Kubernetes local (minikube), de façon reproductible, configurable et sécurisée. Deux instances web tournent devant une base PostgreSQL, joignable seulement depuis l'intérieur du cluster.",
      en: 'The brief: containerise a web app with Docker and deploy it to a local Kubernetes cluster (minikube) in a reproducible, configurable and secure way. Two web instances run in front of a PostgreSQL database that can only be reached from inside the cluster.',
    },
    // Lecture en trente secondes, en haut de la fiche.
    brief: {
      need: {
        fr: 'Déployer une appli web sur Kubernetes, de façon reproductible, configurable et sécurisée.',
        en: 'Deploying a web app on Kubernetes in a reproducible, configurable and secure way.',
      },
      done: {
        fr: "La base de données, la configuration et l'isolation réseau.",
        en: 'The database, the configuration and the network isolation.',
      },
      result: {
        fr: '9 tests de recette réussis sur 9. La base supprimée revient en 6 secondes, sans perte de données.',
        en: '9 out of 9 acceptance tests passed. Once deleted, the database is back in 6 seconds with no data lost.',
      },
    },
    role: { fr: 'Base de données, configuration et isolation réseau', en: 'Database, configuration and network isolation' },
    team: {
      fr: 'Avec Mathis (application et image Docker) et Valentin (déploiement web et exposition).',
      en: 'With Mathis (application and Docker image) and Valentin (web deployment and exposure).',
    },
    stack: ['Kubernetes', 'Docker', 'PostgreSQL 16', 'minikube', 'Calico', 'Node.js 22', 'Express', 'Docker Compose', 'Trivy', 'JavaScript'],
    facts: [
      { value: '9 / 9', label: { fr: 'tests de recette réussis', en: 'acceptance tests passed' } },
      { value: '16 s', label: { fr: 'pour tout déployer', en: 'to deploy everything' } },
      { value: '6 s', label: { fr: 'pour recréer la base, données intactes', en: 'to recreate the database, data intact' } },
      { value: '3', label: { fr: "personnes dans l'équipe", en: 'people on the team' } },
    ],
    sections: [
      {
        title: { fr: 'Ma part', en: 'My part' },
        items: [
          {
            fr: "La base PostgreSQL dans un StatefulSet avec un volume persistant : si son conteneur est supprimé, Kubernetes le recrée et il retrouve ses données.",
            en: 'The PostgreSQL database in a StatefulSet with a persistent volume: if its container is deleted, Kubernetes recreates it and it finds its data again.',
          },
          {
            fr: "La configuration séparée du code : une ConfigMap partagée par l'appli et la base pour les valeurs ordinaires, un Secret pour le mot de passe, qui n'apparaît jamais dans le dépôt.",
            en: 'Configuration kept out of the code: a ConfigMap shared by the app and the database for ordinary values, and a Secret for the password, which never appears in the repository.',
          },
          {
            fr: "L'isolation réseau : aucun port de la base n'est ouvert vers l'extérieur, et une NetworkPolicy n'autorise que les Pods web à la joindre.",
            en: 'Network isolation: no database port is open to the outside, and a NetworkPolicy only lets the web Pods reach it.',
          },
          {
            fr: "Une sonde qui ne déclare la base prête que lorsqu'elle accepte vraiment les connexions.",
            en: 'A probe that only reports the database as ready once it really accepts connections.',
          },
          {
            fr: 'Les tests de déploiement complet, de persistance et d’isolation de la base.',
            en: 'The full deployment, persistence and database isolation tests.',
          },
        ],
      },
      {
        title: { fr: 'Un problème, une solution', en: 'One problem, one solution' },
        problems: [
          {
            problem: { fr: 'PostgreSQL refusait de démarrer sur un volume neuf.', en: 'PostgreSQL refused to start on a brand-new volume.' },
            cause: {
              fr: "Le volume contient déjà un dossier système, « lost+found », et PostgreSQL n'initialise qu'un dossier vide.",
              en: 'The volume already contains a system folder, "lost+found", and PostgreSQL only initialises an empty folder.',
            },
            solution: {
              fr: 'Ranger les données dans un sous-dossier du volume, avec la variable PGDATA.',
              en: 'Store the data in a subfolder of the volume, using the PGDATA variable.',
            },
          },
          {
            problem: {
              fr: "Une règle réseau peut être acceptée par Kubernetes et ne rien bloquer du tout.",
              en: 'A network rule can be accepted by Kubernetes and still block nothing at all.',
            },
            cause: {
              fr: "Le réseau par défaut de minikube n'applique pas les NetworkPolicy, sans le signaler.",
              en: 'The default minikube network does not enforce NetworkPolicies, and does not say so.',
            },
            solution: {
              fr: 'Recréer le cluster avec Calico, puis le prouver avec deux Pods jetables : l’intrus reste sans réponse, le Pod autorisé se connecte.',
              en: 'Recreate the cluster with Calico, then prove it with two throwaway Pods: the intruder gets no response, the authorised Pod connects.',
            },
          },
        ],
      },
      {
        title: { fr: "Le reste de l'équipe", en: 'The rest of the team' },
        items: [
          {
            fr: "Mathis : l'API et son image Docker, réduite à l'essentiel (51 vulnérabilités détectées par Trivy avant, 0 après), et l'arrêt progressif qui évite de perdre des requêtes.",
            en: 'Mathis: the API and its Docker image, cut down to the essentials (51 vulnerabilities found by Trivy before, 0 after), and the graceful shutdown that avoids losing requests.',
          },
          {
            fr: "Valentin : les deux instances web, leurs sondes et leurs limites de ressources, l'accès externe et l'Ingress.",
            en: 'Valentin: the two web instances, their probes and resource limits, external access and the Ingress.',
          },
        ],
      },
      {
        title: { fr: 'Résultats mesurés', en: 'Measured results' },
        note: { fr: "Tests de l'équipe, décembre 2026.", en: "The team's tests, December 2026." },
        items: [
          {
            fr: "Persistance : la base est supprimée puis recréée en 6 secondes, et toutes les tâches sont toujours là.",
            en: 'Persistence: the database is deleted, then recreated in 6 seconds, with every task still there.',
          },
          {
            fr: 'Auto-réparation : une instance web est supprimée, et les 60 requêtes envoyées pendant ce temps réussissent.',
            en: 'Self-healing: a web instance is deleted, and all 60 requests sent in the meantime succeed.',
          },
          {
            fr: 'Mise à jour puis retour à la version précédente : 600 requêtes réussies sur 600.',
            en: 'Update, then rollback to the previous version: 600 successful requests out of 600.',
          },
        ],
      },
      {
        title: { fr: 'Limites assumées', en: 'Known limits' },
        items: [
          {
            fr: "La base n'a qu'une instance : pendant son arrêt, l'appli reste en vie mais ne traite plus les tâches.",
            en: 'The database has a single instance: while it is down, the app stays alive but cannot process tasks.',
          },
          {
            fr: 'Le projet tourne sur un cluster local, pas chez un hébergeur.',
            en: 'The project runs on a local cluster, not with a hosting provider.',
          },
        ],
      },
    ],
    links: [
      { label: { fr: 'Code sur GitHub', en: 'Code on GitHub' }, href: 'https://github.com/TheoCelebi/taskboard' },
    ],
  },

  {
    slug: 'carnet-de-cuisine',
    start: '2026-10-21',
    title: { fr: 'Mon carnet de cuisine', en: 'My cooking notebook' },
    kind: { fr: 'Projet personnel', en: 'Personal project' },
    period: { fr: 'Octobre – novembre 2026', en: 'October – November 2026' },
    tagline: {
      fr: 'Une vidéo de recette TikTok, Instagram ou YouTube devient une fiche complète, avec valeurs nutritionnelles et liste de courses.',
      en: 'A TikTok, Instagram or YouTube recipe video becomes a full recipe card, with nutrition facts and a shopping list.',
    },
    summary: {
      fr: "Une application iPhone personnelle, pensée pour un étudiant sportif : on partage une vidéo, l'appli la transcrit et en tire la recette, ses valeurs nutritionnelles, la liste de courses et le scan des produits en magasin.",
      en: 'A personal iPhone app designed for a student who trains: share a video and the app transcribes it, then produces the recipe, its nutrition facts, the shopping list and in-store product scanning.',
    },
    // Lecture en trente secondes, en haut de la fiche.
    brief: {
      need: {
        fr: "Les recettes vues sur les réseaux se perdent dans les favoris, sans liste d'ingrédients claire ni valeurs nutritionnelles.",
        en: 'Recipes found on social media get lost in bookmarks, with no clear ingredient list and no nutrition facts.',
      },
      done: {
        fr: "La conception du produit, les priorités et les tests de chaque version. L'IA a écrit l'essentiel du code.",
        en: 'Product design, priorities and testing of every version. The AI wrote most of the code.',
      },
      result: {
        fr: "Une appli que j'utilise au quotidien : 37 versions en deux semaines environ, hors ligne d'abord.",
        en: 'An app I use every day: 37 versions in about two weeks, offline first.',
      },
    },
    role: { fr: "Conception produit et pilotage d'IA", en: 'Product design and AI direction' },
    stack: [
      'Python',
      'FastAPI',
      'SQLite',
      'yt-dlp',
      'ffmpeg',
      'faster-whisper',
      'Claude',
      'PWA',
      'Service worker',
      'Open Food Facts',
      'Tailscale',
      'JavaScript',
    ],
    facts: [
      { value: '37', label: { fr: 'versions publiées', en: 'published versions' } },
      { value: '~4 000', label: { fr: 'lignes de code', en: 'lines of code' } },
      { value: '0 €', label: { fr: "d'hébergement et d'API", en: 'in hosting and API costs' } },
    ],
    sections: [
      {
        title: { fr: 'Mon rôle', en: 'My role' },
        items: [
          {
            fr: "J'ai défini le produit, les besoins et les priorités, testé chaque version sur mon iPhone et fait les choix de design. L'IA a écrit l'essentiel du code.",
            en: 'I defined the product, the needs and the priorities, tested every version on my iPhone and made the design choices. The AI wrote most of the code.',
          },
          {
            fr: "C'est un projet de conception produit et de pilotage d'IA, pas du code écrit entièrement à la main.",
            en: 'This is a product design and AI direction project, not code written entirely by hand.',
          },
        ],
      },
      {
        title: { fr: 'Fonctionnalités', en: 'Features' },
        items: [
          {
            fr: 'Import par la feuille de partage iOS : la vidéo est téléchargée, la voix transcrite, des images extraites, puis la recette rédigée (titre, ingrédients, étapes, temps, portions).',
            en: 'Import through the iOS share sheet: the video is downloaded, the voice transcribed, frames extracted, then the recipe written (title, ingredients, steps, time, servings).',
          },
          {
            fr: "File d'attente : plusieurs liens à la suite, traités un par un, même ajoutés hors ligne.",
            en: 'Queue: several links in a row, processed one by one, even when added offline.',
          },
          {
            fr: 'Nutrition par portion, pour 100 g et pour la recette entière, avec des repères sportifs comme les protéines pour 100 kcal.',
            en: 'Nutrition per serving, per 100 g and for the whole recipe, with training-oriented indicators such as protein per 100 kcal.',
          },
          {
            fr: "Scanner de code-barres : en magasin, l'étiquette réelle du produit remplace l'estimation.",
            en: "Barcode scanner: in the shop, the product's actual label replaces the estimate.",
          },
          {
            fr: 'Liste de courses regroupée entre recettes, avec prix estimés, utilisable entièrement hors ligne.',
            en: 'Shopping list merged across recipes, with estimated prices, fully usable offline.',
          },
          {
            fr: "Mode cuisine plein écran, étape par étape, et lien avec l'app Santé par un Raccourci iOS.",
            en: 'Full-screen, step-by-step cooking mode, and a link to the Health app through an iOS Shortcut.',
          },
        ],
      },
      {
        title: { fr: 'Choix techniques', en: 'Technical choices' },
        items: [
          {
            fr: 'Backend Python avec FastAPI et SQLite ; transcription locale et gratuite avec faster-whisper.',
            en: 'Python back end with FastAPI and SQLite; free, local transcription with faster-whisper.',
          },
          {
            fr: "Le modèle d'IA dépend de la tâche : le plus précis pour l'extraction et la nutrition, des modèles plus légers pour le rangement, les prix et les questions.",
            en: 'The AI model depends on the task: the most accurate one for extraction and nutrition, lighter models for sorting, prices and questions.',
          },
          {
            fr: "L'IA estime les ingrédients, mais les totaux, les portions et les pourcentages sont calculés par le code de façon déterministe, puis mis en cache.",
            en: 'The AI estimates the ingredients, but totals, servings and percentages are computed deterministically by the code, then cached.',
          },
          {
            fr: "Application web installable, sans framework, avec service worker et copie locale des données pour l'usage hors ligne.",
            en: 'Installable web app with no framework, using a service worker and a local copy of the data for offline use.',
          },
          {
            fr: "Le serveur tourne sur mon Mac ; l'appli n'est joignable en HTTPS que par mes appareils, via un réseau privé Tailscale.",
            en: 'The server runs on my Mac; the app is reachable over HTTPS only from my own devices, through a private Tailscale network.',
          },
        ],
      },
      {
        title: { fr: 'Limites assumées', en: 'Known limits' },
        items: [
          {
            fr: 'Les valeurs nutritionnelles sont des estimations, avec un indice de fiabilité affiché.',
            en: 'Nutrition values are estimates, shown with a reliability indicator.',
          },
          {
            fr: "L'appli dépend du Mac allumé.",
            en: 'The app depends on the Mac being switched on.',
          },
        ],
      },
    ],
    links: [
      {
        label: { fr: 'Code sur GitHub', en: 'Code on GitHub' },
        href: 'https://github.com/TheoCelebi/projet_recette_insta_tiktok',
      },
    ],
  },

  {
    slug: 'bot-piscine',
    start: '2026-10-19',
    title: { fr: 'Bot de réservation piscine', en: 'Pool booking bot' },
    kind: { fr: 'Projet personnel', en: 'Personal project' },
    period: { fr: 'Depuis octobre 2026 · en production', en: 'Since October 2026 · in production' },
    tagline: {
      fr: "Un bot qui réserve mes séances d'aquasport à la seconde où les places ouvrent.",
      en: 'A bot that books my aqua fitness sessions the second the slots open.',
    },
    summary: {
      fr: "Les places ouvrent 48 heures avant chaque séance, à heure fixe, et partent en quelques heures. Le bot appelle directement l'API de la plateforme de réservation, tourne sur GitHub Actions et me prévient par notification.",
      en: "Slots open 48 hours before each session, at a fixed time, and are gone within hours. The bot calls the booking platform's API directly, runs on GitHub Actions and notifies me.",
    },
    // Lecture en trente secondes, en haut de la fiche.
    brief: {
      need: {
        fr: 'Les places ouvrent à heure fixe, 48 heures avant la séance, et partent en quelques heures.',
        en: 'Slots open at a fixed time, 48 hours before the session, and are gone within hours.',
      },
      done: {
        fr: "J'ai retrouvé l'API de la plateforme, puis écrit un bot qui réserve à la seconde et me prévient.",
        en: "I worked out the platform's API, then wrote a bot that books to the second and notifies me.",
      },
      result: {
        fr: 'En production depuis octobre 2026 : plus de 640 exécutions réussies, sans serveur à entretenir.',
        en: 'In production since October 2026: more than 640 successful runs, with no server to maintain.',
      },
    },
    role: { fr: 'Conception et développement, seul', en: 'Design and development, solo' },
    stack: ['Python', 'requests', 'PyYAML', 'GitHub Actions', 'cron-job.org', 'ntfy', 'gitleaks', 'Dependabot'],
    facts: [
      {
        value: { fr: '0,01 s', en: '0.01 s' },
        label: { fr: "après l'ouverture, mesuré en test", en: 'after opening, measured in a test' },
      },
      { value: '640+', label: { fr: 'exécutions automatiques réussies', en: 'successful automated runs' } },
      { value: '~1 300', label: { fr: 'lignes de Python, 8 modules', en: 'lines of Python, 8 modules' } },
    ],
    sections: [
      {
        title: { fr: 'Démarche', en: 'Approach' },
        items: [
          {
            fr: "Rétro-ingénierie de l'API : plutôt que d'automatiser des clics dans un navigateur, j'ai analysé le JavaScript public de l'application et ses requêtes réseau pour retrouver l'API REST. Le bot fait directement les mêmes appels HTTP.",
            en: "Reverse engineering the API: rather than automating clicks in a browser, I analysed the app's public JavaScript and its network requests to work out the REST API. The bot makes the same HTTP calls directly.",
          },
          {
            fr: 'Moteur de règles en YAML plutôt que des dates fixes, car le planning change souvent : activité, salle, jours, heure exacte ou plage horaire.',
            en: 'A YAML rule engine rather than fixed dates, because the schedule changes often: activity, room, days, exact time or time range.',
          },
          {
            fr: "Réservation à la seconde : le bot calcule l'heure d'ouverture, se connecte cinq minutes avant, puis réessaie jusqu'à obtenir la place.",
            en: 'Booking to the second: the bot computes the opening time, logs in five minutes before, then retries until it gets the slot.',
          },
          {
            fr: "Mémoire persistante : si une réservation disparaît de mon compte, le bot en déduit que je l'ai annulée et ne la reprend jamais.",
            en: 'Persistent memory: if a booking disappears from my account, the bot infers that I cancelled it and never books it again.',
          },
          {
            fr: 'Séances complètes surveillées pour récupérer une place libérée par un désistement.',
            en: 'Full sessions are watched so a slot freed by a cancellation can be picked up.',
          },
          {
            fr: 'Menu de gestion dans le terminal pour voir, ajouter et supprimer des règles.',
            en: 'A terminal menu to view, add and delete rules.',
          },
        ],
      },
      {
        title: { fr: 'Infrastructure', en: 'Infrastructure' },
        items: [
          {
            fr: "GitHub Actions : le bot démarre, réserve, puis s'arrête. Aucun serveur à maintenir.",
            en: 'GitHub Actions: the bot starts, books, then stops. No server to maintain.',
          },
          {
            fr: 'Notifications push avec ntfy, différées au matin quand la réservation a lieu la nuit.',
            en: 'Push notifications with ntfy, deferred to the morning when the booking happens at night.',
          },
        ],
      },
      {
        title: { fr: 'Un problème, une solution', en: 'One problem, one solution' },
        problems: [
          {
            problem: { fr: 'Des séances étaient ratées alors que le bot fonctionnait.', en: 'Sessions were missed even though the bot worked.' },
            cause: {
              fr: "Les journaux l'ont montré : les tâches planifiées de GitHub partaient avec des heures de retard.",
              en: "The logs showed it: GitHub's scheduled jobs were starting hours late.",
            },
            solution: {
              fr: "Un service externe déclenche le bot à l'heure par l'API GitHub. Le planificateur de GitHub reste en secours.",
              en: "An external service triggers the bot on time through the GitHub API. GitHub's scheduler stays as a fallback.",
            },
          },
          {
            problem: {
              fr: "Les 4 et 5 décembre 2026, le bot a planté juste avant l'ouverture, sans rien réserver.",
              en: 'On 4 and 5 December 2026, the bot crashed just before opening time, without booking anything.',
            },
            cause: {
              fr: "La plateforme saturait à l'heure pile : la connexion, faite une minute avant, expirait.",
              en: 'The platform was overloaded on the hour: the login, made one minute before, timed out.',
            },
            solution: {
              fr: "Connexion 5 minutes avant, avec 5 essais, puis nouvelles tentatives de réservation. Avant chacune, le bot vérifie mon compte pour ne jamais réserver deux fois.",
              en: 'Login 5 minutes before, with 5 attempts, then repeated booking attempts. Before each one, the bot checks my account so it never books twice.',
            },
          },
        ],
      },
      {
        title: { fr: "Sécurité d'un dépôt public", en: 'Securing a public repository' },
        items: [
          {
            fr: 'Identifiants jamais dans le code : fichier .env local ignoré par git, GitHub Secrets en production.',
            en: 'Credentials never in the code: a local .env file ignored by git, GitHub Secrets in production.',
          },
          {
            fr: 'Scan de secrets gitleaks à chaque push, blocage des push contenant un secret, Dependabot.',
            en: 'gitleaks secret scan on every push, push protection against leaked secrets, Dependabot.',
          },
          {
            fr: 'Permissions minimales pour GitHub Actions et actions figées sur un SHA de commit.',
            en: 'Minimal permissions for GitHub Actions, and actions pinned to a commit SHA.',
          },
          {
            fr: 'Les journaux étant publics, le bot masque le détail des séances, et mes règles sont stockées en secret.',
            en: 'Because the logs are public, the bot hides session details, and my rules are stored as a secret.',
          },
        ],
      },
      {
        title: { fr: 'Tests et méthode', en: 'Tests and method' },
        items: [
          {
            fr: 'Tests sans réseau avec une fausse API : réservation, annulation détectée, désistement récupéré, mémoire relue après redémarrage.',
            en: 'Offline tests with a fake API: booking, detected cancellation, recovered slot, memory reloaded after a restart.',
          },
          {
            fr: 'Vérifications en lecture seule sur mon compte, et confirmation explicite avant toute réservation réelle.',
            en: 'Read-only checks on my account, and explicit confirmation before any real booking.',
          },
          {
            fr: 'Conçu et développé seul, avec un assistant IA de programmation.',
            en: 'Designed and built on my own, with an AI coding assistant.',
          },
        ],
      },
    ],
    links: [
      {
        label: { fr: 'Code sur GitHub', en: 'Code on GitHub' },
        href: 'https://github.com/TheoCelebi/projet_piscine_auto',
      },
    ],
  },

  {
    slug: 'jobpilot',
    start: '2026-11-19',
    wip: true,
    title: 'JobPilot',
    kind: { fr: 'Projet personnel', en: 'Personal project' },
    period: { fr: 'Depuis novembre 2026', en: 'Since November 2026' },
    tagline: {
      fr: "Un assistant personnel de recherche d'emploi : un serveur auto-hébergé, une interface web et une app iPhone.",
      en: 'A personal job-search assistant: a self-hosted server, a web interface and an iPhone app.',
    },
    summary: {
      fr: "Un serveur Python auto-hébergé collecte des offres auprès de plusieurs sources, les filtre selon le temps de trajet et leur attribue une note. Une interface web et une app iPhone en SwiftUI permettent de les trier, d'adapter son CV à une offre et de préparer une lettre de motivation.",
      en: "A self-hosted Python server collects job offers from several sources, filters them by commute time and scores them. A web interface and a SwiftUI iPhone app are used to sort them, tailor a résumé to an offer and draft a cover letter.",
    },
    // Lecture en trente secondes, en haut de la fiche.
    brief: {
      need: {
        fr: 'Réunir les offres de plusieurs sources, sans doublon, et voir tout de suite les plus pertinentes.',
        en: 'Bringing offers from several sources together, without duplicates, and seeing the most relevant ones first.',
      },
      done: {
        fr: "Le serveur, l'interface web et l'app iPhone.",
        en: 'The server, the web interface and the iPhone app.',
      },
      result: {
        fr: "Le serveur tourne chaque jour sur mon Mac et lance trois recherches. L'app iPhone reste à installer sur mon téléphone.",
        en: 'The server runs every day on my Mac and launches three searches. The iPhone app still has to be installed on my phone.',
      },
    },
    role: { fr: 'Conception et développement, seul', en: 'Design and development, solo' },
    stack: [
      'Python 3.12',
      'FastAPI',
      'SQLAlchemy',
      'Alembic',
      'SQLite',
      'APScheduler',
      'Jinja2',
      'pytest',
      'Swift',
      'SwiftUI',
      'XCTest',
      'Docker Compose',
      'Tailscale',
      'ntfy',
    ],
    facts: [
      { value: '~22 700', label: { fr: 'lignes de Python, hors tests', en: 'lines of Python, tests excluded' } },
      { value: '~12 600', label: { fr: 'lignes de Swift, hors tests', en: 'lines of Swift, tests excluded' } },
      { value: '316 + 66', label: { fr: 'tests pytest et XCTest', en: 'pytest and XCTest tests' } },
    ],
    sections: [
      {
        title: { fr: 'Fonctionnement', en: 'How it works' },
        items: [
          {
            fr: "Serveur FastAPI avec SQLite (migrations Alembic) et un worker APScheduler qui lance les recherches à 8 h, 13 h et 19 h, le tout en Docker Compose.",
            en: 'FastAPI server with SQLite (Alembic migrations) and an APScheduler worker that runs searches at 8 am, 1 pm and 7 pm, all in Docker Compose.',
          },
          {
            fr: "Offres collectées auprès de plusieurs sources, dont une API publique de l'État, avec dédoublonnage.",
            en: 'Offers collected from several sources, including a French government API, with de-duplication.',
          },
          {
            fr: "Temps de trajet calculé avec les API officielles d'Île-de-France Mobilités et de la SNCF, avec une estimation par la distance si elles ne répondent pas.",
            en: 'Commute time computed with the official Île-de-France Mobilités and SNCF APIs, with a distance-based estimate when they do not respond.',
          },
          {
            fr: "Note de 0 à 100 pour chaque offre : compétences, intitulé, contrat, trajet et fraîcheur, complétée par un modèle de langage sur un petit nombre d'offres.",
            en: 'A 0 to 100 score for each offer: skills, job title, contract, commute and freshness, complemented by a language model on a small number of offers.',
          },
          {
            fr: "CV adapté à une offre et lettre de motivation, générés en PDF à partir de gabarits Jinja2, avec un contrôle qui interdit d'inventer une compétence absente du profil.",
            en: 'A résumé tailored to an offer and a cover letter, generated as PDFs from Jinja2 templates, with a check that forbids inventing a skill missing from the profile.',
          },
          {
            fr: "Interface web servie par le même serveur, sans outil de build : tableau de bord, offres et profil.",
            en: 'Web interface served by the same server, with no build tool: dashboard, offers and profile.',
          },
          {
            fr: 'App iPhone (iOS 17, SwiftUI, architecture MVVM) : offres, recherches, sources, profil et réglages.',
            en: 'iPhone app (iOS 17, SwiftUI, MVVM architecture): offers, searches, sources, profile and settings.',
          },
        ],
      },
      {
        title: { fr: 'Sécurité', en: 'Security' },
        items: [
          {
            fr: "Accès à distance uniquement par un réseau privé Tailscale, sans aucun port ouvert, et jeton d'accès pour l'API.",
            en: 'Remote access only through a private Tailscale network, with no open port, and an access token for the API.',
          },
          {
            fr: 'Secrets chiffrés en AES-256-GCM, avec la clé maître rangée dans le trousseau macOS.',
            en: 'Secrets encrypted with AES-256-GCM, with the master key stored in the macOS keychain.',
          },
          {
            fr: 'Données personnelles (CV, profil) exclues du dépôt Git.',
            en: 'Personal data (résumés, profile) kept out of the Git repository.',
          },
        ],
      },
      {
        title: { fr: 'Où en est le projet', en: 'Where the project stands' },
        items: [
          {
            fr: "Le serveur et l'interface web sont en service sur mon Mac. Il reste des finitions, et l'app iPhone à installer sur mon téléphone.",
            en: 'The server and the web interface are in use on my Mac. Finishing touches remain, and the iPhone app still has to be installed on my phone.',
          },
          {
            fr: "L'accès à l'API de France Travail m'a été refusé, car elle n'est pas ouverte à un usage individuel. Le connecteur est écrit et testé, mais désactivé : d'autres sources prennent le relais.",
            en: "My access to France Travail's API was refused, as it is not open to individual use. The connector is written and tested but disabled: other sources take over.",
          },
          {
            fr: 'Conçu et développé seul, avec un assistant IA de programmation.',
            en: 'Designed and built on my own, with an AI coding assistant.',
          },
        ],
      },
    ],
    links: [],
    repoNote: { fr: 'Dépôt privé', en: 'Private repository' },
  },

  {
    slug: 'serveur-https-c',
    start: '2025-10-30',
    school: true,
    title: { fr: 'Serveur HTTPS en C', en: 'HTTPS server in C' },
    kind: { fr: 'Projet pédagogique · réalisé seul', en: 'School project · built solo' },
    period: { fr: 'Octobre – novembre 2025', en: 'October – November 2025' },
    tagline: {
      fr: 'Un serveur web HTTP et HTTPS écrit en C, à partir des sockets.',
      en: 'An HTTP and HTTPS web server written in C, starting from sockets.',
    },
    summary: {
      fr: 'Projet du cours de programmation système et réseau : écouter sur un port, lire et valider les requêtes HTTP, servir des fichiers et chiffrer la connexion avec TLS, sans bibliothèque web.',
      en: 'Project for the systems and network programming course: listening on a port, reading and validating HTTP requests, serving files and encrypting the connection with TLS, without any web library.',
    },
    // Lecture en trente secondes, en haut de la fiche.
    brief: {
      need: {
        fr: 'Comprendre ce que font HTTP et TLS sous un framework web, en partant des sockets.',
        en: 'Understanding what HTTP and TLS do underneath a web framework, starting from sockets.',
      },
      done: {
        fr: 'Tout le serveur : réseau, lecture des requêtes, fichiers, chiffrement et journal.',
        en: 'The whole server: networking, request parsing, files, encryption and logging.',
      },
      result: {
        fr: 'Environ 640 lignes de C, et un serveur qui répond en TLS 1.3.',
        en: 'About 640 lines of C, and a server that answers over TLS 1.3.',
      },
    },
    role: { fr: 'Réalisé seul', en: 'Built solo' },
    stack: ['C', { fr: 'Sockets POSIX', en: 'POSIX sockets' }, 'OpenSSL', 'Makefile', 'Linux'],
    facts: [
      { value: '~640', label: { fr: 'lignes de C', en: 'lines of C' } },
      { value: 'TLS', label: { fr: 'chiffrement avec OpenSSL', en: 'encryption with OpenSSL' } },
      { value: '1', label: { fr: 'processus par client', en: 'process per client' } },
    ],
    sections: [
      {
        title: { fr: 'Ce que fait le serveur', en: 'What the server does' },
        items: [
          {
            fr: 'Programmation système sous Linux : sockets, processus, signaux et gestion de la mémoire.',
            en: 'Systems programming on Linux: sockets, processes, signals and memory management.',
          },
          {
            fr: 'Sockets TCP et un processus par client, créé avec fork.',
            en: 'TCP sockets and one process per client, created with fork.',
          },
          {
            fr: "Validation stricte des requêtes HTTP/1.0 : méthodes GET, HEAD et POST, réponses d'erreur 400, 404, 405 et 505.",
            en: 'Strict validation of HTTP/1.0 requests: GET, HEAD and POST methods, with 400, 404, 405 and 505 error responses.',
          },
          {
            fr: "Service de fichiers statiques, avec plusieurs sites configurables : emplacement, dossier racine et page d'index.",
            en: 'Static file serving, with several configurable sites: location, root folder and index page.',
          },
          {
            fr: "Mode sécurisé : connexion chiffrée en TLS avec OpenSSL, à partir d'un certificat et d'une clé privée.",
            en: 'Secure mode: TLS-encrypted connection with OpenSSL, using a certificate and a private key.',
          },
          {
            fr: 'Fichier de configuration, options en ligne de commande (port, fichier journal, mode debug, TLS) et journalisation.',
            en: 'Configuration file, command-line options (port, log file, debug mode, TLS) and logging.',
          },
          {
            fr: "Compilation par Makefile et script d'installation.",
            en: 'Build through a Makefile, plus an install script.',
          },
        ],
      },
    ],
    links: [],
    repoNote: { fr: 'Dépôt privé', en: 'Private repository' },
  },

  {
    slug: 'bras-pick-and-place',
    start: '2026-10-13',
    school: true,
    wip: true,
    title: { fr: 'Bras pick and place', en: 'Pick-and-place arm' },
    kind: { fr: 'Projet pédagogique · équipe de 3', en: 'School project · team of 3' },
    period: { fr: 'Depuis octobre 2026', en: 'Since October 2026' },
    tagline: {
      fr: 'Un bras manipulateur qui saisit des objets sur un convoyeur et les dépose dans une caisse.',
      en: 'A robotic arm that picks objects off a conveyor and drops them into a crate.',
    },
    summary: {
      fr: "Projet de robotique sur deux semestres : étude et simulation d'abord, prototype réel ensuite. La synchronisation entre la pince et le passage de l'objet se fait par programmation, pas par un mécanisme câblé.",
      en: 'A two-semester robotics project: study and simulation first, a real prototype next. The gripper is synchronised with the passing object in software, not through a wired mechanism.',
    },
    // Lecture en trente secondes, en haut de la fiche.
    brief: {
      need: {
        fr: 'Saisir au bon moment un objet qui avance sur un convoyeur, puis le déposer dans une caisse.',
        en: 'Grabbing an object at the right moment as it moves along a conveyor, then dropping it into a crate.',
      },
      done: {
        fr: 'Je suis responsable du logiciel : synchronisation de la pince, commande à distance et supervision.',
        en: 'I am in charge of the software: gripper synchronisation, remote control and supervision.',
      },
      result: {
        fr: 'Cahier des charges rédigé, étude et simulation en cours. Le prototype réel est prévu au second semestre.',
        en: 'Specification written, study and simulation in progress. The real prototype is planned for the second semester.',
      },
    },
    role: {
      fr: 'Logiciel, communication et intégration',
      en: 'Software, communication and integration',
    },
    team: {
      fr: 'Alexandre : mécanique et cinématique. Benjamin : capteurs et électronique.',
      en: 'Alexandre: mechanics and kinematics. Benjamin: sensors and electronics.',
    },
    stack: ['Python', 'Raspberry Pi', { fr: 'ROS 2 (prévu)', en: 'ROS 2 (planned)' }, 'Git'],
    facts: [
      { value: '3', label: { fr: "personnes dans l'équipe", en: 'people on the team' } },
      { value: '2', label: { fr: 'semestres', en: 'semesters' } },
      { value: 'S1', label: { fr: 'étude et simulation, en cours', en: 'study and simulation, in progress' } },
    ],
    sections: [
      {
        title: { fr: 'Le scénario', en: 'The scenario' },
        items: [
          {
            fr: 'Un objet avance sur le convoyeur, et un capteur détecte son arrivée dans la zone de prise.',
            en: 'An object moves along the conveyor, and a sensor detects it entering the pick-up zone.',
          },
          {
            fr: "Le programme calcule l'instant de fermeture de la pince et commande le bras.",
            en: 'The program computes when to close the gripper and drives the arm.',
          },
          {
            fr: "La pince saisit l'objet, le bras pivote vers la caisse, dépose l'objet et revient en position d'attente.",
            en: 'The gripper grabs the object, the arm swings to the crate, drops it and returns to its waiting position.',
          },
        ],
      },
      {
        title: { fr: 'Mon périmètre', en: 'My scope' },
        note: {
          fr: "Ce dont je suis responsable dans l'équipe.",
          en: 'What I am responsible for within the team.',
        },
        items: [
          {
            fr: "Architecture du code et dépôt Git de l'équipe.",
            en: "Code architecture and the team's Git repository.",
          },
          {
            fr: "Synchronisation : calcul de l'instant de prise à partir de la détection de l'objet et de la vitesse du convoyeur.",
            en: "Synchronisation: computing the grab time from the object's detection and the conveyor speed.",
          },
          {
            fr: "Commande à distance en Bluetooth et autorisation de l'opérateur par badge RFID.",
            en: 'Bluetooth remote control and operator authorisation by RFID badge.',
          },
          {
            fr: "Supervision : machine à états du cycle, journal et compteur d'objets.",
            en: 'Supervision: state machine for the cycle, log and object counter.',
          },
        ],
        code: 't_prise = t0 + d / v − t_pince',
      },
      {
        title: { fr: 'Où en est le projet', en: 'Where the project stands' },
        items: [
          {
            fr: 'Cahier des charges rédigé en octobre 2026.',
            en: 'Specification written in October 2026.',
          },
          {
            fr: 'Semestre 1 : étude et simulation, en cours.',
            en: 'Semester 1: study and simulation, in progress.',
          },
          {
            fr: 'Semestre 2 : prototype réel avec ROS 2. Cette partie est prévue, pas encore réalisée.',
            en: 'Semester 2: real prototype with ROS 2. This part is planned, not built yet.',
          },
        ],
      },
    ],
    links: [],
  },
];

export function findProject(slug) {
  return projects.find((project) => project.slug === slug);
}

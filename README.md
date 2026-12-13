# maxoudriver.github.io

Portfolio de Maxime Pocard — Vite · React 19 · TypeScript · Tailwind CSS v4 · Firebase Realtime Database.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

## Contenu en temps réel (Firebase)

Tous les textes du site sont pilotés par la **Realtime Database** du projet `portfolio-4145c`.
Une modification dans la [console Firebase](https://console.firebase.google.com/project/portfolio-4145c/database)
est visible **immédiatement** sur le site, sans redéploiement.

Ordre de priorité, nœud par nœud :

1. la donnée Firebase si le nœud existe et est valide ;
2. sinon le contenu embarqué dans [`src/content/content.json`](src/content/content.json) (issu du CV 2026).

La dernière version reçue est mise en cache dans le navigateur (`localStorage`) pour éviter tout flash au rechargement.
Le pied de page indique l'état de la connexion (« Contenu synchronisé en temps réel »).

### Nœuds lus

| Nœud          | Contenu                                                                  |
| ------------- | ------------------------------------------------------------------------ |
| `profile`     | nom, rôle, accroche, localisation, disponibilité, email, liens, CV, photo |
| `sections`    | titres des sections et texte de contact                                  |
| `bio`         | paragraphes « À propos » + chiffres clés                                 |
| `experiences` | expériences (rôle, entreprise, période, réalisations, stack)            |
| `stack`       | groupes de compétences                                                   |
| `projects`    | projets (titre, descriptions, contexte, image, captures, stack, liens)  |
| `education`   | diplômes                                                                 |
| `languages`   | langues                                                                  |
| `interests`   | centres d'intérêt                                                        |

Le format exact de chaque nœud est celui de `src/content/content.json` (types dans `src/content/types.ts`).
Les anciens nœuds `header`, `about` et `skills` (site Vue de 2019) ne sont plus lus ; ils peuvent être supprimés.
L'ancien format de `projects` (`screens: [{src}]`, `technologies: [{src}]`) reste compris.

Astuces :
- `profile.availability` vide → le badge « Ouvert à… » disparaît.
- `profile.linkedin` vide → le lien LinkedIn est masqué.
- `projects[].full_description` accepte un peu de HTML (`<br>`, `<b>`, `<a>`, `<ul>`…), filtré par une liste blanche.
- `projects[].link` / `projects[].repo` ajoutent des boutons « Voir le projet » / « Code source ».

### Envoyer le contenu par défaut dans Firebase

Pour pousser `content.json` dans la base (fusion à la racine : les nœuds listés sont remplacés,
les autres ne sont pas touchés) :

```bash
npx firebase-tools login
npx firebase-tools database:update / src/content/content.json --project portfolio-4145c
```

> ⚠️ Ne pas utiliser « Importer JSON » à la racine dans la console : cela **remplace toute la base**.

### Images

Chaque projet a une vignette : une icône sur un dégradé, choisie par le champ `icon`
(`compass`, `flag`, `lock`, `tractor`, `gauge`, `monitor`, `car`, `search`, `target`, `tent`,
`landmark`, `code`, `smartphone`, `globe`, `gamepad`, `database`, `chart`, `message`, `wrench`,
`house`, `thermometer`, `cart`, `wallet`, `layers` —
liste dans `src/components/ProjectIcon.tsx`). Sans icône, c'est l'initiale du projet.

Pour ajouter une vraie image (logo, capture, photo de profil) : la déposer dans `public/images/`,
puis saisir `/images/mon-image.png` dans la base (`projects[].image`, `projects[].screens[]`, `profile.avatar`).
Elle est servie par GitHub Pages avec le site.

Les anciennes URL Firebase Storage (inaccessible sur le plan gratuit, erreur 402) sont ignorées.

## Déploiement

Chaque push sur `master` déclenche `.github/workflows/deploy.yml`, qui construit le site et le publie sur GitHub Pages.
Prérequis (une seule fois) : **Settings → Pages → Build and deployment → Source : GitHub Actions**.

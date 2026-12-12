# Les révisions de Léandre — conventions

Site statique servi par GitHub Pages (branche `main`, racine) : https://cirotix.github.io/leandre-college/
Public : Léandre, au collège, surtout sur iPad (Safari, ajouté à l'écran d'accueil). Aucune étape de build.

## Arborescence

```
index.html                 accueil : recherche + filtre par matière (lib/home.js), alimenté par modules.json
modules.json               catalogue : matières + modules (seule chose à toucher pour l'accueil)
lib/revision.js            LE moteur : écrans Cartes / Quiz / Contrôle, progression, choix des éléments, synthèse vocale
lib/revision.css           styles communs (cahier Seyès, fiches bristol, mode sombre = ardoise)
lib/module.html            gabarit de page : chaque <matiere>/<module>/index.html en est une COPIE EXACTE
lib/home.js                logique de l'accueil
lib/planisphere.js         fond de carte vierge des croquis (généré par tools/carte/planisphere.py, chargé à la demande)
lib/lesson.js              Revision.lesson(données) : module « leçon » piloté par les données (modules de la fabrique)
<matiere>/<module>/module.js   le module : données + règles, rien d'autre
tools/check.py             vérifications de cohérence à lancer avant chaque commit
tools/test_module.py       test d'un module dans Chromium : python3 tools/test_module.py <matiere>/<module>/ [--shots DOSSIER]
tools/film/                fabrication des films animés des modules (make_film.py + sources/ des scènes ; gabarit.html = film généré d'un storyboard)
tools/fabrique/            chaîne autonome photos → module (API Claude) + interface Streamlit, voir tools/fabrique/README.md
sw.js                      service worker : hors connexion (réseau d'abord, modules préchargés via modules.json) + notifications
lib/push.js                bloc « Notifications » de l'accueil (abonnement) ; adresse du worker dans push.json
worker/                    Worker Cloudflare « leandre-push » : notifications (KV, Web Push) + correction par l'IA (src/ia.js)
worker/test/ia.test.mjs    test de la correction IA sans réseau : node worker/test/ia.test.mjs
outils/comparer-ia.html    page cachée : 10 réponses tests corrigées par Haiku et Sonnet, pour choisir le modèle
.github/workflows/deploy-worker.yml   déploie worker/ à chaque push qui le modifie
```

Identifiants en minuscules, sans accent, avec des tirets : `maths/fractions/`, `francais/accords-participe/`.

## Ajouter un module

Deux voies : la **fabrique** (`streamlit run tools/fabrique/app.py`, sur la machine de Damien : photos → module
`Revision.lesson`, relu, testé, chiffré, publié après validation), ou à la main comme ci-dessous (modules sur mesure :
schémas SVG, exercices de calcul, listes à saisir).

1. `mkdir <matiere>/<module> && cp lib/module.html <matiere>/<module>/index.html`
2. Écrire `<matiere>/<module>/module.js` (contrat ci-dessous), en s'inspirant de `maths/triangles/` (cours + exercices
   générés) ou `anglais/verbes-irreguliers/` (liste d'éléments à choisir, saisie de texte, voix).
3. Ajouter l'entrée dans `modules.json` : `matiere`, `chemin`, `titre`, `resume`, `ajoute` (AAAA-MM-JJ),
   `chapitre` et `motsCles` (liste, pour la recherche) facultatifs. « Nouveau ! » s'affiche 14 jours, tant que le
   module n'a pas été ouvert sur l'appareil.
   Nouvelle matière : l'ajouter dans `matieres` (`id`, `nom`, `couleur` parmi hl-1, hl-2, hl-3).
   SVT = matière `sciences` (dossier `sciences/`) ; physique-chimie = matière `physique-chimie` (dossier `physique-chimie/`).
   Un module publié avant une séparation de matières garde son dossier : la matière le déclare dans `anciensDossiers`
   (ex. `sciences/air-qui-nous-entoure/`, rangé en physique-chimie).
4. `python3 tools/check.py` puis `python3 tools/test_module.py <chemin> --shots /tmp/shots` (regarder les captures), commit, push.

Vidéo (facultative, sur demande de Damien) : un film animé de ~5 min, sans voix off, fabriqué avec `tools/film/` :
- source = une page HTML de scènes, `tools/film/sources/<matiere>-<module>.html` ; partir de
  `sciences-systeme-nerveux.html` (moteur d'animation, style cahier, dessins du neurone et du cerveau réutilisables) ;
- `python3 tools/film/make_film.py <source> --preview DOSSIER [--at 12,40]` : planche d'images pour relire la mise en page ;
- `python3 tools/film/make_film.py <source> --out <matiere>/<module>/` : écrit `film.mp4` (H.264/AAC, faststart) et
  `film.jpg`, et affiche les chapitres à recopier dans `video: {src: "film.mp4", poster: "film.jpg", length, title, text, chapters}`.
Une vidéo fournie par Damien peut aussi être déposée telle quelle (H.264/AAC, < 100 Mo, remuxée avec
`ffmpeg -i in.mp4 -c copy -movflags +faststart video.mp4`). Sans `video`, rien ne change. Les vidéos ne passent pas par
le cache hors connexion (sw.js). Le Chromium des tests ne lit pas le H.264 : pour tester la lecture, copie WebM temporaire.

Ne pas modifier le moteur pour un besoin propre à un module : soit c'est générique et ça va dans `lib/`
(en vérifiant que tous les modules marchent encore), soit ça reste dans le `module.js`.

## Parcours (moteur, rien à faire dans les modules)

- Accueil d'un module : étapes Vidéo (si `video`) → Cartes → Quiz → Contrôle, chacune « ✓ Fait » pendant 7 jours,
  la première non faite marquée « À faire maintenant » ; les notions maîtrisées sont en bas, repliées.
- Cartes = répétition espacée (boîtes de Leitner, état par carte dans `S.cb`, identifiant = notion + empreinte du recto :
  modifier le recto d'une carte la fait repartir comme nouvelle, sauf si elle garde son ancien recto dans `idFront`). « Je savais » : boîte +1, revient dans 1, 3, 7, 14
  puis 30 jours (intervalles raccourcis à ~40 % du délai restant quand `countdown` approche, et toujours une révision
  avant le contrôle). « À revoir » : boîte 1, la carte revient 3 cartes plus loin dans la séance, puis le lendemain.
  Acquise = boîte 4 ou 5. « Cartes du jour » = cartes échues (mélangées entre notions) + 10 nouvelles par jour
  (davantage si le contrôle approche, pour tout avoir vu à J-2), 20 cartes max (40 à moins de 15 jours du contrôle).
  En plus : « Mes cartes difficiles » (ratées et pas remontées), « M'entraîner quand même » (une réussite n'avance pas
  la carte), « Parcourir toutes les cartes » (lecture libre par notion, sans noter). Glisser : en séance, droite =
  je savais, gauche = à revoir ; en parcours, gauche = suivante, droite = précédente. Une notion avec des cartes
  difficiles est tirée plus souvent au quiz et au contrôle ; la maîtrise, elle, ne bouge qu'au contrôle.
  Pour tester sur plusieurs jours : `window.__revisionNow = "2026-10-20T18:00"` avant d'appeler les fonctions.
- Rédaction (si `redaction`) : dernière étape. Sujets comme à l'évaluation (document + consigne), réponse tapée ou
  photo de la copie, puis correction critère par critère : par l'IA si l'appareil est débloqué (mot de passe tapé une
  fois, jeton gardé dans `localStorage["revisions-ia-jeton"]`), sinon autocorrection (cases à cocher + réponse modèle).
  Meilleure note par sujet dans `S.rd`.
- Croquis (si `croquis`) : avant la Rédaction. Une copie à compléter comme en devoir sur le planisphère vierge
  (`lib/planisphere.js`) avec les points imprimés du fond du professeur : l'élève écrit le titre, tape le nom des villes
  sur les points, colorie, entoure les mégalopoles et trace les flux au doigt, pose les barres vertes (1, 2 ou 4 cm),
  puis rédige la légende (une ligne par figuré utilisé). Outils : Nom, couleurs, Entourer, Flux, barres, Gomme, Annuler ;
  zoom automatique quand plusieurs points sont sous le doigt. Copie gardée dans `S.cqd`. « Rendre ma copie » : note
  sur 20 (barème `bareme`), corrigé sur la carte, liste des erreurs ; la légende est corrigée par l'IA (worker
  `/ia/evaluer`, appareil débloqué) ou par l'élève. Meilleure note dans `S.cq.best`. Dans une leçon (`Revision.lesson`),
  le quiz et le contrôle en tirent aussi « Sur la carte, quelle lettre montre… ? ».
- Quiz et contrôle : glisser à gauche = question suivante une fois la réponse donnée ; en fin de série, les boutons
  passent avant la liste des erreurs (repliée) et « Revoir les cartes » relance les cartes des notions ratées.
- Chaque module écrit un résumé dans `localStorage["revisions-index"]` (`{chemin: {seen, done, n, noun, fem, cd, k, kd}}`, k = cartes du jour calculées le jour kd),
  lu par l'accueil du site (progression, « Nouveau ! », compte à rebours).

## Contrat de `module.js`

Le fichier est enveloppé dans `(() => { "use strict"; … })();` et appelle `Revision.start({...})`, avec `key` en premier :

```js
Revision.start({
  key: "leandre-<matiere>-<module>-v1",    // clé localStorage, unique (exceptions historiques : verbes-leandre-v1, triangles-leandre-v1)
  title, subtitle?, eyebrow?, hand?,        // en-tête du module (hand = note manuscrite rouge)
  countdown?: {date: "AAAA-MM-JJ", label: "mardi 13 octobre"},
  video?: {src: "video.mp4", poster?, length?: "6 min", title?, text?, chapters?: [[secondes, "titre"]]} ou une liste de ces objets,  // tuile « Vidéo(s) »
  croquis?: {text?, badge?, consigne: html, titre: {attendu, motsCles}, couleurs: [{id, nom, c}],
             villes: [{id, nom, variantes?, lon, lat, couleur? | couleurs?: [ids ou null], facultative?, aide?, ou?}],
             points?: [[lon, lat]], megalopoles: [{id, nom, villes, lon, lat}], flux: [{a, b, bords?}], cm?,
             continents: [{id, nom, taille, boites, centre?}], legende: {<couleur>|cercle|fleche|b1|b2|b4: "sens attendu"},
             bareme?},   // étape « Croquis » (détail en tête de la section croquis de lib/revision.js)
  redaction?: {text?, items: [{id, unit, titre, doc?: html, consigne: html, photo?: false, modele: "texte",
               criteres: [{t: "ce que la réponse doit contenir", pts}]}]},   // étape « Rédaction »
  groups: {"1": {name, plural?, cls: "l1"|"l2"|"l3", filter?}},   // couleur + chips « Je révise »
  units: [{id, name, group, tag?, sub?}],   // ce dont on suit la maîtrise (verbe, notion…)
  allLabel?: n => "Tout le chapitre",
  mastery: {max, noun, feminine?, help},
  modes?: {cards: [badge, texte], quiz: [...], control: [...]},
  selection?: {default: [ids], button, filters: [{id, label, test}], chip: u => html, counter: sel => html},
  overview?: (selectedUnits, R) => html,    // bloc libre sur l'accueil du module
  cards: (pool, R) => [{unit, front: html, back: html, extra?: html, idFront?: html}],   // idFront : ancien recto, pour changer l'affichage sans perdre la progression
  quiz: {count, make: (pool, R, i) => ({unit, key, prompt: html, fig?, opts: [{t, ok}], wide?, feedback: ok => html, tip?, review: html})},
  control: {lead: html, note?: html, options?: [{id, label, choices: [[k, t]], default}], size?: pool => n,
            build: (pool, R) => [item]}
});
```

Variante données seules (fabrique) : `Revision.lesson({key, titre, sousTitre, surtitre, note, controle?: {date, label}, video?,
parties, notions, parCoeur, cours, vocabulaire, vraiFaux, chiffres, etapes, classements, redaction, croquis?})` (croquis : `notion` au lieu de `unit`), schéma `LECON` dans
`tools/fabrique/schemas.py` ; `lib/lesson.js` en tire cartes (par cœur d'abord), quiz, contrôle (textes à trous inclus) et rédaction.

Un `item` de contrôle : `{unit, kind: "choice", opts}` ou `{unit, kind: "fields", fields: [{label, lang?, inputmode?, unit?, check: (v, toutes, k) => ({ok, fix})}]}` (toutes = les valeurs de tous les champs de l'item, k = son rang),
plus `prompt?`, `given?: {label, value}`, `fig?`, `correction: all => html`, `tip?`, `review: html` (ligne « À revoir »),
`redo: () => item` (même exercice, nouveaux nombres, pour « Refaire mes erreurs »).

`R` (et `Revision`) fournit : `esc, shuffle, pick, randInt, round2, fmt, fold, parseNum, numEqual, numField(ans, unit),
numChoices(ans, pièges, unit), speakBtn(texte, lang), weighted(pool), mastery(u), selected(), option(id)`.
`prompt`, `feedback`, `correction`, `front`, `back` sont du HTML : échapper les textes avec `esc`.
La note du contrôle = moyenne des items (un item à champs vaut la part de champs justes) × 20.

## Contenu

- Questions de cours fidèles au cahier de Léandre (photos fournies par Damien) ; signaler les erreurs de recopie
  repérées dans le cahier plutôt que de les reproduire.
- Exercices générés avec des nombres tirés au hasard, correction rédigée « comme au tableau ».
- Tout en français, ton encourageant. Aucune dépendance externe hors Google Fonts.
- Ne jamais renommer ni déplacer un module publié (favoris, écran d'accueil) ni changer sa `key` (progression perdue).

## Correction par l'IA (worker, src/ia.js)

- Routes : `GET /ia/etat`, `POST /ia/login {password}` → jeton signé (HMAC, 400 jours), `POST /ia/evaluer {token, sujet,
  reponse | image, model?}` → `{criteres: [{ok, commentaire, pts}], points, total, bilan, conseil, transcription, restant}`.
- Secrets posés par Damien, jamais dans le dépôt : `wrangler secret put ANTHROPIC_API_KEY` et `wrangler secret put IA_PASSWORD`.
  Changer `IA_PASSWORD` invalide tous les jetons. Sans ces secrets, le site propose seulement l'autocorrection.
- `wrangler.toml` : `IA_MODEL` (par défaut), `IA_MODELS` (autorisés, pour la comparaison), `IA_DAILY` (corrections par jour
  et par appareil ; une erreur de l'API ne compte pas). Sortie JSON contrainte (`output_config.format`), consigne au modèle
  d'ignorer toute instruction écrite dans la copie.
- Grille : 3 à 5 critères vérifiables chacun (« dit que… », « s'appuie sur le document »), une réponse modèle de niveau
  collège ; le worker calcule les points à partir des critères, pas le modèle.

## Notifications

- Seules les nouveautés sont annoncées : le worker relit `modules.json` toutes les heures (cron `17 * * * *`, UTC)
  et envoie « Nouveau en <matière> ! » pour chaque `chemin` jamais vu. Rien d'autre à faire qu'ajouter le module.
- Rappels de révision : prévus mais désactivés (`REMINDERS` dans `worker/wrangler.toml`), seulement sur demande de Damien.
- Les clés VAPID sont générées par le worker au premier appel et gardées dans le KV : ne jamais les mettre dans le dépôt.
- Sur iPad, l'abonnement n'est possible que depuis l'appli ajoutée à l'écran d'accueil (iPadOS 16.4+), en HTTPS.
- Tests de la crypto : chiffrement RFC 8291 et JWT VAPID vérifiés par une implémentation Python indépendante.

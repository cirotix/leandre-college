/* Module : SVT 4e · Chapitre 2 « Sexualité et reproduction ».
   Sources : classeur de Léandre, photos du 12/12/2026 :
   - Activité 5 « La puberté » (Pb1, Pb2, doc 1 changements comportementaux, doc 2 les hormones — définition marquée
     « ♡ par cœur » —, doc 3 production d'hormones 10-15 ans, message à Alya), fiche « La puberté » (définition + tableau
     des caractères sexuels), fiche « La puberté chez les filles / chez les garçons » ;
   - Activité 6 « L'appareil sexuel masculin » (schéma légendé, doc 1 tube séminifère et spermatozoïde, doc 2 caractéristiques
     du sperme — phrases surlignées —, doc 3 conséquences d'opérations, doc 4 la température) ;
   - Activité 7 « Le fonctionnement de l'appareil reproducteur féminin » (schéma légendé + document d'aide, fiche questions 1 à 6,
     schéma du cycle utérin, prise de notes ovaire / utérus / règles) ;
   - Activité 8 « De la fécondation à la naissance » (S.O.S Sage-femme, lettre de Léandre et correction de la classe) ;
   - fiche « Contrôle sur le chapitre 2 » et site de révision du professeur (sites.google.com/view/revisionsdescoursdesvt,
     page « Reproduction et sexualité » : ses 7 exercices — action hormonale, appareils de profil, cycle utérin, calendrier
     des cycles, testicule, caractères sexuels — ont donné les exercices de schémas, d'ordre et de classement ;
     la fiche mémo PDF et les exercices LearningApps n'étaient pas lisibles depuis ici).
   Données + règles ; le moteur est dans lib/revision.js. */
(() => {
"use strict";
const {esc, shuffle, pick, fold} = Revision;

/* ---------- notions ---------- */
const UNITS = [
  {id: "pub", group: "1", name: "La puberté",                         sub: "Définition, âges, caractères sexuels primaires et secondaires"},
  {id: "hor", group: "1", name: "L'origine de la puberté",            sub: "Hormones, testostérone, œstrogènes, organe-cible"},
  {id: "hom", group: "2", name: "L'appareil reproducteur masculin",   sub: "Testicules, trajet des spermatozoïdes, prostate"},
  {id: "spz", group: "2", name: "Spermatozoïdes et sperme",           sub: "Production, flagelle, chiffres, température"},
  {id: "fem", group: "2", name: "L'appareil reproducteur féminin",    sub: "Ovaires, trompes, utérus, endomètre, vagin"},
  {id: "cyc", group: "2", name: "Le cycle menstruel",                 sub: "28 jours, ovulation, règles"},
  {id: "fec", group: "3", name: "La fécondation",                     sub: "Dans la trompe, période favorable, calcul de la date"},
  {id: "gro", group: "3", name: "De l'embryon à la naissance",        sub: "Embryon, fœtus, placenta, accouchement"}
].map(u => Object.assign(u, {tag: u.name}));
const UBY = Object.fromEntries(UNITS.map(u => [u.id, u]));

/* ---------- le « par cœur » : phrases à savoir telles quelles ----------
   keys = mots-clés qu'on fait écrire au contrôle (présents tels quels dans text) ; o = 3 pièges de même tournure. */
const PAR_COEUR = [
  {id: "pc-puberte", n: "pub", source: "Fiche « La puberté » · définition",
   q: "Qu'est-ce que la puberté ?",
   text: "La puberté est une période de transition entre l'enfance et l'âge adulte durant laquelle le corps se modifie pour permettre la reproduction. Ces changements durent plusieurs années et influent sur l'ensemble de la personnalité.",
   keys: [["transition"], ["enfance"], ["adulte"], ["reproduction"], ["personnalité", "personnalite"]],
   o: ["La puberté est une période de transition entre l'âge adulte et la vieillesse durant laquelle le corps se modifie pour permettre la croissance. Ces changements durent quelques semaines et n'influent pas sur la personnalité.",
       "La puberté est une maladie de l'enfance durant laquelle le corps se modifie pour permettre la croissance. Ces changements durent plusieurs années et influent seulement sur la taille.",
       "La puberté est une période de transition entre l'enfance et l'âge adulte durant laquelle seul le cerveau se modifie pour permettre la reproduction. Ces changements durent une seule année et n'influent pas sur la personnalité."]},
  {id: "pc-hormone", n: "hor", source: "Activité 5 · doc 2 (♡ par cœur)",
   q: "Qu'est-ce qu'une hormone ?",
   text: "Une hormone est une substance chimique fabriquée par un organe, libérée et véhiculée dans le sang et qui agit sur le fonctionnement d'un organe-cible.",
   keys: [["substance chimique", "substance"], ["organe"], ["sang"], ["organe-cible", "organe cible"]],
   o: ["Une hormone est une cellule nerveuse fabriquée par le cerveau, libérée et véhiculée dans les nerfs et qui agit sur le fonctionnement d'un muscle.",
       "Une hormone est une substance chimique fabriquée par un organe, libérée et véhiculée dans l'air et qui agit sur le fonctionnement de tous les organes.",
       "Une hormone est un organe fabriqué par le sang, libéré et véhiculé dans les os et qui agit sur le fonctionnement d'un organe-cible."]},
  {id: "pc-origine", n: "hor", source: "Activité 5 · Pb 2 et doc 3",
   q: "Quelle est l'origine de la puberté ?",
   text: "La puberté est déclenchée par des hormones : la testostérone chez le garçon et les œstrogènes chez la fille.",
   keys: [["hormones", "hormone"], ["testostérone", "testosterone"], ["œstrogènes", "oestrogenes", "estrogenes", "oestrogene"]],
   o: ["La puberté est déclenchée par des hormones : les œstrogènes chez le garçon et la testostérone chez la fille.",
       "La puberté est déclenchée par des neurones : la testostérone chez le garçon et les œstrogènes chez la fille.",
       "La puberté est déclenchée par la nourriture : les protéines chez le garçon et les sucres chez la fille."]},
  {id: "pc-production", n: "spz", source: "Activité 6 · doc 1 (surligné)",
   q: "Où et en quelle quantité sont produits les spermatozoïdes ?",
   text: "Chaque jour, plusieurs millions de spermatozoïdes sont produits dans les tubes séminifères contenus dans les testicules.",
   keys: [["millions"], ["tubes séminifères", "tube seminifere", "tubes seminiferes"], ["testicules", "testicule"]],
   o: ["Chaque mois, un seul spermatozoïde est produit dans les tubes séminifères contenus dans la prostate.",
       "Chaque jour, plusieurs millions de spermatozoïdes sont produits dans la vessie, puis stockés dans les testicules.",
       "Chaque jour, plusieurs millions de spermatozoïdes sont produits dans le canal déférent contenu dans le pénis."]},
  {id: "pc-mobile", n: "spz", source: "Activité 6 · doc 1 (surligné)",
   q: "Comment un spermatozoïde se déplace-t-il ?",
   text: "Le spermatozoïde est une cellule mobile grâce aux mouvements de son flagelle.",
   keys: [["cellule"], ["mobile"], ["flagelle"]],
   o: ["Le spermatozoïde est une cellule immobile, transportée par le sang.",
       "Le spermatozoïde est une cellule mobile grâce aux mouvements de sa tête.",
       "Le spermatozoïde est un organe mobile grâce aux contractions de la prostate."]},
  {id: "pc-sperme", n: "spz", source: "Activité 6 · doc 2 (surligné)",
   q: "Qu'est-ce que le sperme ?",
   text: "Le sperme est un mélange de spermatozoïdes (gamète mâle) et de liquide séminal.",
   keys: [["spermatozoïdes", "spermatozoide"], ["gamète", "gamete"], ["liquide séminal", "liquide seminal"]],
   o: ["Le sperme est un mélange d'ovules (gamète femelle) et de liquide séminal.",
       "Le sperme est un mélange de spermatozoïdes (gamète mâle) et d'urine.",
       "Le sperme est uniquement fait de spermatozoïdes (gamète mâle), sans aucun liquide."]},
  {id: "pc-ovaire", n: "fem", source: "Activité 7 · fiche, question 4",
   q: "Quel est le rôle de l'ovaire ?",
   text: "Le rôle de l'ovaire est de fabriquer, de stocker et de libérer un ovule à chaque cycle.",
   keys: [["fabriquer"], ["stocker"], ["libérer", "liberer"], ["ovule"]],
   o: ["Le rôle de l'ovaire est d'accueillir un embryon et de permettre son développement.",
       "Le rôle de l'ovaire est de fabriquer, de stocker et de libérer des spermatozoïdes chaque jour.",
       "Le rôle de l'ovaire est de fabriquer, de stocker et de libérer un ovule tous les ans."]},
  {id: "pc-uterus", n: "fem", source: "Activité 7 · fiche, question 5",
   q: "Quel est le rôle de l'utérus ?",
   text: "Le rôle de l'utérus est d'accueillir un embryon et de permettre son développement.",
   keys: [["accueillir"], ["embryon"], ["développement", "developpement"]],
   o: ["Le rôle de l'utérus est de fabriquer, de stocker et de libérer un ovule à chaque cycle.",
       "Le rôle de l'utérus est de fabriquer les spermatozoïdes et de permettre leur développement.",
       "Le rôle de l'utérus est d'accueillir l'ovule et de permettre la fécondation."]},
  {id: "pc-cycle", n: "cyc", source: "Activité 7 · fiche, questions 1 et 6",
   q: "Combien de temps dure un cycle, et quand a lieu l'ovulation ?",
   text: "Un cycle menstruel dure en moyenne 28 jours ; l'ovulation a lieu vers le 14e jour du cycle.",
   keys: [["cycle menstruel", "cycle"], ["ovulation"]],
   o: ["Un cycle menstruel dure en moyenne 14 jours ; l'ovulation a lieu vers le 28e jour du cycle.",
       "Un cycle menstruel dure en moyenne 28 jours ; l'ovulation a lieu le 1er jour du cycle.",
       "Un cycle menstruel dure en moyenne 9 mois ; l'ovulation a lieu vers le 14e mois du cycle."]},
  {id: "pc-regles", n: "cyc", source: "Activité 7 · prise de notes",
   q: "Que se passe-t-il s'il n'y a pas de fécondation ?",
   text: "S'il n'y a pas de fécondation, l'endomètre est évacué : ce sont les règles (les menstruations).",
   keys: [["fécondation", "fecondation"], ["endomètre", "endometre"], ["règles", "regles", "menstruations"]],
   o: ["S'il n'y a pas de fécondation, l'ovaire est évacué : ce sont les règles (les menstruations).",
       "S'il n'y a pas de fécondation, l'endomètre continue de s'épaissir pendant 9 mois.",
       "S'il y a fécondation, l'endomètre est évacué : ce sont les règles (les menstruations)."]},
  {id: "pc-periode", n: "fec", source: "Activité 7 · fiche, question 1",
   q: "Quand l'appareil reproducteur féminin est-il favorable à la reproduction ?",
   text: "La période favorable à la reproduction est autour du 14e jour du cycle, qui correspond à l'ovulation, jusqu'à 24 à 48 h après l'ovulation.",
   keys: [["ovulation"]],
   o: ["La période favorable à la reproduction est le 1er jour du cycle, qui correspond aux règles, jusqu'à 24 à 48 h après les règles.",
       "La période favorable à la reproduction est autour du 28e jour du cycle, qui correspond à l'ovulation, jusqu'à 24 à 48 jours après l'ovulation.",
       "La période favorable à la reproduction dure tout le cycle, du 1er au 28e jour, sans lien avec l'ovulation."]},
  {id: "pc-fecondation", n: "fec", source: "Activité 8 · correction",
   q: "Où se déroule la fécondation ?",
   text: "La fécondation se déroule dans la trompe, quand un spermatozoïde rencontre l'ovule.",
   keys: [["trompe"], ["spermatozoïde", "spermatozoide"], ["ovule"]],
   o: ["La fécondation se déroule dans l'utérus, quand un spermatozoïde rencontre l'ovaire.",
       "La fécondation se déroule dans l'ovaire, quand un spermatozoïde rencontre l'ovule.",
       "La fécondation se déroule dans le vagin, quand un ovule rencontre l'embryon."]},
  {id: "pc-embryon", n: "gro", source: "Activité 8 · correction",
   q: "Où se développe l'embryon ?",
   text: "L'embryon se fixe dans l'endomètre de l'utérus, où il se développe.",
   keys: [["endomètre", "endometre"], ["utérus", "uterus"]],
   o: ["L'embryon se fixe dans la trompe, où il se développe.",
       "L'embryon se fixe dans l'ovaire, où il se développe.",
       "L'embryon se fixe dans le col de l'utérus, puis il sort tout de suite."]},
  {id: "pc-devenir", n: "gro", source: "Activité 8 · correction",
   q: "Quel est le devenir de la cellule-œuf jusqu'à la naissance ?",
   text: "La cellule-œuf (1 cellule) devient un embryon, puis un fœtus à partir du 3e mois, puis un bébé qui naît au 9e mois.",
   keys: [["cellule-œuf", "cellule oeuf", "cellule-oeuf"], ["embryon"], ["fœtus", "foetus"], ["bébé", "bebe"]],
   o: ["La cellule-œuf (1 cellule) devient un fœtus, puis un embryon à partir du 3e mois, puis un bébé qui naît au 9e mois.",
       "La cellule-œuf (1 cellule) devient un embryon, puis un fœtus à partir du 6e mois, puis un bébé qui naît au 12e mois.",
       "La cellule-œuf (des millions de cellules) devient directement un bébé, qui naît au 3e mois."]},
  {id: "pc-placenta", n: "gro", source: "Activité 8 · correction",
   q: "Qu'est-ce que le placenta ?",
   text: "Le placenta est l'organe qui réalise les échanges entre la mère et le bébé.",
   keys: [["organe"], ["échanges", "echanges", "echange"], ["mère", "mere"]],
   o: ["Le placenta est l'organe qui fabrique les ovules de la mère.",
       "Le placenta est la cellule qui forme le bébé après la fécondation.",
       "Le placenta est l'organe qui réalise les échanges entre le père et le bébé."]},
  {id: "pc-accouchement", n: "gro", source: "Activité 8 · correction",
   q: "Quelles sont les étapes de l'accouchement ?",
   text: "L'accouchement se fait en trois étapes : la dilatation du col de l'utérus, la sortie du bébé (contractions de l'utérus), puis la sortie du placenta.",
   keys: [["dilatation"], ["col"], ["contractions", "contraction"], ["placenta"]],
   o: ["L'accouchement se fait en trois étapes : la sortie du placenta, la dilatation du col de l'utérus, puis la sortie du bébé.",
       "L'accouchement se fait en trois étapes : la dilatation de l'ovaire, la sortie du bébé (contractions de la vessie), puis la sortie du placenta.",
       "L'accouchement se fait en une seule étape : la sortie du bébé, le placenta reste dans l'utérus."]}
];
const PCBY = n => PAR_COEUR.filter(p => p.n === n);

/* ---------- le reste du cours : carte + QCM (bonne réponse en premier dans o) ---------- */
const COURS = [
  /* la puberté */
  {n: "pub", card: "Entre quels âges la puberté a-t-elle lieu chez les filles ?", q: "Chez les filles, la puberté a lieu en moyenne…",
   a: "En moyenne entre 10 et 16 ans.", o: ["entre 10 et 16 ans", "entre 4 et 8 ans", "entre 18 et 25 ans", "entre 16 et 20 ans"]},
  {n: "pub", card: "Entre quels âges la puberté a-t-elle lieu chez les garçons ?", q: "Chez les garçons, la puberté a lieu en moyenne…",
   a: "En moyenne entre 12 et 18 ans : un peu plus tard que chez les filles.", o: ["entre 12 et 18 ans", "entre 4 et 8 ans", "entre 20 et 25 ans", "entre 8 et 10 ans"]},
  {n: "pub", card: "Que sont les caractères sexuels primaires ?", q: "Les caractères sexuels primaires, ce sont…",
   a: "Les organes reproducteurs, présents dès la naissance : vulve, vagin, utérus, ovaires chez la fille ; pénis et testicules chez le garçon.",
   o: ["les organes reproducteurs, présents dès la naissance", "les changements du corps qui apparaissent à la puberté", "les hormones fabriquées à la puberté", "les nouvelles émotions de l'adolescence"]},
  {n: "pub", card: "Que sont les caractères sexuels secondaires ?", q: "Les caractères sexuels secondaires, ce sont…",
   a: "Les transformations du corps liées à la puberté : poils, seins, mue de la voix, pomme d'Adam…",
   o: ["les transformations du corps liées à la puberté", "les organes reproducteurs présents dès la naissance", "les cellules reproductrices", "les hormones de la puberté"]},
  {n: "pub", card: "Quels changements de la puberté concernent les filles ET les garçons ?", q: "Lequel de ces changements concerne les filles ET les garçons ?",
   a: "Mue de la voix, croissance accélérée (8 à 10 cm par an), poils au pubis et aux aisselles, acné, développement des muscles, nouvelles émotions.",
   o: ["l'apparition des poils pubiens", "le développement des seins", "l'apparition de la pomme d'Adam", "l'élargissement du bassin"]},
  {n: "pub", card: "Quels caractères sexuels secondaires sont propres aux filles ?", q: "Lequel de ces changements est propre aux filles ?",
   a: "Le développement des seins et des aréoles, l'élargissement du bassin et des hanches, le développement des grandes lèvres.",
   o: ["le développement des seins", "la mue de la voix", "l'apparition des poils pubiens", "la croissance accélérée"]},
  {n: "pub", card: "Quels caractères sexuels secondaires sont propres aux garçons ?", q: "Lequel de ces changements est propre aux garçons ?",
   a: "Les poils sur le torse et le visage, la pomme d'Adam, la coloration des bourses, le développement du pénis et des testicules, les érections.",
   o: ["l'apparition de la pomme d'Adam", "l'acné", "les poils aux aisselles", "les nouvelles émotions"]},
  {n: "pub", card: "Quel signe montre que les organes reproducteurs d'une fille commencent à fonctionner ?", q: "Chez la fille, le signe que les organes reproducteurs fonctionnent, c'est…",
   a: "Les premières règles (les menstruations), vers 13 ans en moyenne (normal entre 10 et 15 ans).", o: ["les premières règles", "la mue de la voix", "le pic de croissance", "l'acné"]},
  {n: "pub", card: "Quel signe montre que les organes reproducteurs d'un garçon commencent à fonctionner ?", q: "Chez le garçon, le signe que les organes reproducteurs fonctionnent, c'est…",
   a: "Les premières éjaculations, souvent pendant le sommeil (éjaculations nocturnes).", o: ["les premières éjaculations", "la mue de la voix", "les poils sur le visage", "le pic de croissance"]},
  {n: "pub", card: "À la puberté, la poitrine d'un garçon gonfle un peu. Est-ce grave ?", q: "Quand la poitrine d'un garçon gonfle un peu à la puberté…",
   a: "Non, c'est normal : c'est une réaction du corps aux hormones. Ça disparaît en général en moins d'un an.",
   o: ["c'est normal, et ça disparaît en général en moins d'un an", "c'est le signe que des seins vont pousser", "c'est une maladie grave", "c'est dû au manque de sport"]},
  {n: "pub", card: "Que faire si les changements de la puberté inquiètent ?", q: "Si les changements de la puberté t'inquiètent, le mieux est…",
   a: "En parler (parents, médecin, infirmière scolaire…) : c'est normal d'avoir des questions pendant cette transition.",
   o: ["d'en parler à un adulte de confiance", "de ne rien dire à personne", "d'arrêter de manger", "d'attendre d'avoir 18 ans"]},

  /* les hormones */
  {n: "hor", card: "Quel organe fabrique les œstrogènes ?", q: "Les œstrogènes sont fabriqués par…",
   a: "Les ovaires.", o: ["les ovaires", "les testicules", "le cœur", "les seins"]},
  {n: "hor", card: "Quel organe fabrique la testostérone ?", q: "La testostérone est fabriquée par…",
   a: "Les testicules.", o: ["les testicules", "les ovaires", "la vessie", "les poumons"]},
  {n: "hor", card: "Comment une hormone voyage-t-elle jusqu'à son organe-cible ?", q: "Une hormone voyage jusqu'à son organe-cible…",
   a: "Par le sang : elle transmet un message entre deux organes.", o: ["par le sang", "par les nerfs", "par l'air que l'on respire", "par la peau"]},
  {n: "hor", card: "Qu'est-ce qu'un organe-cible ?", q: "Un organe-cible, c'est…",
   a: "L'organe sur lequel agit une hormone. Ex. : le sein pour les œstrogènes (multiplication des cellules → croissance des seins).",
   o: ["l'organe sur lequel agit une hormone", "l'organe qui fabrique l'hormone", "le vaisseau qui transporte l'hormone", "un organe malade"]},
  {n: "hor", card: "Peut-on voir une hormone au microscope ?", q: "Les hormones sont…",
   a: "Non : elles sont si petites qu'on ne les voit ni à l'œil nu, ni même au microscope.",
   o: ["invisibles, même au microscope", "visibles à l'œil nu", "visibles au microscope", "de la taille d'une cellule"]},
  {n: "hor", card: "D'après le doc 3, comment évolue la testostérone entre 10 et 16 ans ?", q: "Chez le garçon, entre 10 et 16 ans, la quantité de testostérone…",
   a: "Elle augmente très fortement (surtout à partir de 12 ans). En même temps : poils pubiens, pic de croissance, mue de la voix.",
   o: ["augmente très fortement", "reste toujours la même", "diminue", "disparaît"]},
  {n: "hor", card: "D'après le doc 3, comment évoluent les œstrogènes chez la fille ?", q: "Chez la fille, la quantité d'œstrogènes…",
   a: "Leur quantité augmente à partir de 9 ans environ, jusqu'à un maximum vers 13 ans. En même temps : développement des seins, poils pubiens, pic de croissance.",
   o: ["augmente à partir de 9 ans environ, jusqu'à un maximum vers 13 ans", "diminue à partir de 9 ans", "reste nulle jusqu'à 16 ans", "augmente seulement après 18 ans"]},
  {n: "hor", card: "Pourquoi l'humeur change-t-elle à la puberté ?", q: "À la puberté, les changements dans la tête (humeur, émotions)…",
   a: "Ces changements sont aussi liés aux hormones : l'humeur devient changeante, de nouvelles émotions et de nouveaux désirs apparaissent. C'est normal.",
   o: ["sont aussi liés aux hormones, et c'est normal", "n'arrivent qu'aux filles", "sont le signe d'une maladie", "n'ont rien à voir avec la puberté"]},

  /* l'appareil masculin */
  {n: "hom", card: "Quel est le trajet des spermatozoïdes dans l'appareil reproducteur masculin ?", q: "Quel est le bon trajet des spermatozoïdes ?",
   a: "Testicule → épididyme → canal déférent → urètre → sortie par le pénis.\nLes vésicules séminales et la prostate ajoutent le liquide séminal.",
   o: ["testicule → épididyme → canal déférent → urètre", "vessie → uretère → testicule → pénis", "canal déférent → testicule → épididyme → vessie", "prostate → testicule → uretère → urètre"]},
  {n: "hom", card: "À quoi servent les vésicules séminales et la prostate ?", q: "Les vésicules séminales et la prostate…",
   a: "Elles produisent le liquide séminal (doc 3 : sans elles, le volume de sperme est très réduit).",
   o: ["produisent le liquide séminal", "produisent les spermatozoïdes", "stockent l'urine", "fabriquent les ovules"]},
  {n: "hom", card: "Que se passe-t-il si on retire les testicules ?", q: "Après le retrait des testicules…",
   a: "Stérilité : plus aucun spermatozoïde n'est produit.", o: ["plus aucun spermatozoïde n'est produit", "les spermatozoïdes sont peu mobiles", "le sperme n'a plus de liquide séminal", "rien ne change"]},
  {n: "hom", card: "Que se passe-t-il si l'épididyme est lésé ?", q: "Si l'épididyme est lésé…",
   a: "Les spermatozoïdes sont peu mobiles.", o: ["les spermatozoïdes sont peu mobiles", "plus aucun spermatozoïde n'est produit", "le sperme est produit sans liquide", "il n'y a plus d'urine"]},
  {n: "hom", card: "Que se passe-t-il si on sectionne les canaux déférents ?", q: "Si on sectionne les canaux déférents…",
   a: "Stérilité : le sperme est produit, mais sans spermatozoïdes.", o: ["le sperme est produit sans spermatozoïdes", "plus aucun liquide séminal n'est produit", "les spermatozoïdes sont plus rapides", "le testicule ne produit plus d'hormones"]},
  {n: "hom", card: "Quel conduit fait sortir à la fois l'urine et le sperme chez l'homme ?", q: "Chez l'homme, l'urine et le sperme sortent par…",
   a: "L'urètre, qui traverse le pénis (mais jamais en même temps).", o: ["l'urètre", "l'uretère", "le canal déférent", "l'épididyme"]},
  {n: "hom", card: "Quelle est la différence entre l'urètre et l'uretère ?", q: "L'uretère, c'est…",
   a: "L'uretère relie un rein à la vessie (appareil urinaire). L'urètre part de la vessie et conduit vers l'extérieur.",
   o: ["le conduit qui relie un rein à la vessie", "le conduit qui fait sortir l'urine par le pénis", "le conduit qui part du testicule", "une glande qui produit le liquide séminal"]},
  {n: "hom", card: "Un garçon trouve du liquide blanchâtre dans son caleçon au réveil. Qu'est-ce que c'est ?", q: "Une éjaculation pendant le sommeil (éjaculation nocturne), c'est…",
   a: "Une éjaculation nocturne : c'est normal. À la puberté, le corps commence à produire des spermatozoïdes.",
   o: ["normal : le corps commence à produire des spermatozoïdes", "le signe d'une maladie", "de l'urine", "impossible avant 18 ans"]},

  /* spermatozoïdes et sperme */
  {n: "spz", card: "Quelles sont les trois parties d'un spermatozoïde ?", q: "Un spermatozoïde est formé…",
   a: "La tête, la pièce intermédiaire et le flagelle.", o: ["d'une tête, d'une pièce intermédiaire et d'un flagelle", "d'un noyau, d'un axone et de dendrites", "d'une tête, de deux bras et d'une queue", "d'un pavillon et d'une trompe"]},
  {n: "spz", card: "Qu'est-ce qu'un gamète ?", q: "Un gamète, c'est…",
   a: "Une cellule reproductrice : le spermatozoïde (gamète mâle) ou l'ovule (gamète femelle).",
   o: ["une cellule reproductrice", "une hormone", "un organe reproducteur", "un liquide"]},
  {n: "spz", card: "Que contient le sperme, en pourcentage ?", q: "Le sperme contient…",
   a: "90 % de liquide séminal et 10 % de spermatozoïdes.", o: ["90 % de liquide séminal et 10 % de spermatozoïdes", "10 % de liquide séminal et 90 % de spermatozoïdes", "50 % de liquide séminal et 50 % d'urine", "100 % de spermatozoïdes"]},
  {n: "spz", card: "Quel est le rôle du liquide séminal ?", q: "Le liquide séminal…",
   a: "Il protège et nourrit les spermatozoïdes.", o: ["protège et nourrit les spermatozoïdes", "fabrique les spermatozoïdes", "transporte les hormones", "détruit les spermatozoïdes"]},
  {n: "spz", card: "Jusqu'à quand un homme produit-il des spermatozoïdes ?", q: "La production de spermatozoïdes…",
   a: "En continu, de la puberté jusqu'à la mort.", o: ["se fait en continu, de la puberté jusqu'à la mort", "s'arrête vers 50 ans", "a lieu une fois par mois", "commence dès la naissance"]},
  {n: "spz", card: "Pourquoi les testicules sont-ils hors du corps ?", q: "Les testicules fonctionnent le mieux à…",
   a: "Pour rester au frais : ils fonctionnent le mieux à 34 °C, alors que le corps est à 37 °C.", o: ["34 °C", "37 °C", "40 °C", "20 °C"]},
  {n: "spz", card: "Qu'est-ce qui peut faire baisser le nombre de spermatozoïdes ?", q: "Le nombre de spermatozoïdes peut baisser à cause…",
   a: "Une température trop élevée : sous-vêtements trop chauds, ordinateur ou téléphone portable contre soi (doc 4).",
   o: ["d'une température trop élevée des testicules", "du froid", "d'un excès de sommeil", "de la mue de la voix"]},

  /* l'appareil féminin */
  {n: "fem", card: "Comment s'appellent les cellules reproductrices de la femme ?", q: "Les cellules reproductrices de la femme sont…",
   a: "Les ovules.", o: ["les ovules", "les spermatozoïdes", "les œstrogènes", "les embryons"]},
  {n: "fem", card: "Dans quels organes sont produits les ovules ?", q: "Les ovules sont produits dans…",
   a: "Dans les ovaires.", o: ["les ovaires", "l'utérus", "les trompes", "le vagin"]},
  {n: "fem", card: "Qu'est-ce que l'endomètre ?", q: "L'endomètre, c'est…",
   a: "La couche de l'utérus riche en vaisseaux sanguins, qui tapisse sa cavité.", o: ["la couche de l'utérus riche en vaisseaux sanguins", "l'entrée de l'utérus", "la partie frangée de la trompe", "l'organe qui produit les ovules"]},
  {n: "fem", card: "À quoi sert le pavillon de la trompe ?", q: "Le pavillon, avec ses franges…",
   a: "Il aspire l'ovule libéré par l'ovaire pour le faire entrer dans la trompe.", o: ["aspire l'ovule pour le faire entrer dans la trompe", "fabrique les ovules", "accueille l'embryon", "produit les règles"]},
  {n: "fem", card: "Qu'est-ce que l'utérus ?", q: "L'utérus est…",
   a: "Un muscle creux en forme de pyramide inversée, relié à deux trompes.", o: ["un muscle creux en forme de pyramide inversée", "une glande qui fabrique les ovules", "un os du bassin", "un conduit qui relie le rein à la vessie"]},
  {n: "fem", card: "Comment s'appelle l'entrée de l'utérus ?", q: "L'entrée de l'utérus s'appelle…",
   a: "Le col de l'utérus. Il s'ouvre (se dilate) au moment de l'accouchement.", o: ["le col de l'utérus", "le pavillon", "la vulve", "l'endomètre"]},
  {n: "fem", card: "Qu'est-ce que la vulve ?", q: "La vulve, c'est…",
   a: "L'appareil reproducteur externe : les grandes lèvres (couvertes de poils), les petites lèvres (à l'entrée du vagin) et le clitoris.",
   o: ["l'appareil reproducteur externe de la femme", "l'entrée de l'utérus", "la couche interne de l'utérus", "l'organe qui produit les ovules"]},

  /* le cycle */
  {n: "cyc", card: "Quel est le 1er jour du cycle (J1) ?", q: "Le premier jour du cycle (J1), c'est…",
   a: "Le 1er jour des règles.", o: ["le premier jour des règles", "le jour de l'ovulation", "le dernier jour des règles", "le jour de l'anniversaire"]},
  {n: "cyc", card: "Qu'est-ce que l'ovulation ?", q: "L'ovulation, c'est…",
   a: "La libération d'un ovule par l'ovaire, vers le 14e jour du cycle. L'ovule attend ensuite dans la trompe.",
   o: ["la libération d'un ovule par l'ovaire", "l'évacuation de l'endomètre", "la rencontre d'un ovule et d'un spermatozoïde", "la fixation de l'embryon dans l'utérus"]},
  {n: "cyc", card: "Que se passe-t-il dans l'ovaire de J1 à J14 ?", q: "De J1 à J14, dans l'ovaire…",
   a: "Un follicule grandit pour préparer la sortie de l'ovule (l'ovulation, à J14).", o: ["un follicule grandit pour préparer la sortie de l'ovule", "l'embryon se développe", "l'endomètre est évacué", "rien ne se passe"]},
  {n: "cyc", card: "Que devient l'endomètre au cours du cycle ?", q: "Au cours du cycle, l'endomètre…",
   a: "Il s'épaissit pour pouvoir accueillir un embryon et permettre son développement.", o: ["s'épaissit pour pouvoir accueillir un embryon", "s'amincit jusqu'à disparaître", "fabrique un ovule", "reste toujours pareil"]},
  {n: "cyc", card: "Combien de temps durent les règles ?", q: "Les règles durent environ…",
   a: "Environ 5 jours (environ 60 mL de sang).", o: ["5 jours", "14 jours", "1 heure", "28 jours"]},
  {n: "cyc", card: "Entre quels âges l'appareil reproducteur féminin fonctionne-t-il ?", q: "L'appareil reproducteur féminin fonctionne environ…",
   a: "D'environ 10 ans à environ 50 ans : à 50 ans environ, c'est la ménopause.", o: ["de 10 ans à 50 ans environ", "de la naissance à la mort", "de 18 ans à 30 ans", "de 5 ans à 15 ans"]},

  /* fécondation */
  {n: "fec", card: "Que se passe-t-il lors de la fécondation ?", q: "La fécondation, c'est…",
   a: "Un spermatozoïde rencontre l'ovule et s'unit à lui : cela forme une cellule-œuf.", o: ["la rencontre d'un spermatozoïde et d'un ovule", "la sortie de l'ovule de l'ovaire", "la fixation de l'embryon dans l'endomètre", "la sortie du bébé"]},
  {n: "fec", card: "Comment les spermatozoïdes arrivent-ils jusqu'à la trompe ?", q: "Pour arriver jusqu'à la trompe, les spermatozoïdes…",
   a: "Ils remontent depuis le fond du vagin en passant par le col de l'utérus, puis par l'utérus.",
   o: ["remontent du vagin par le col de l'utérus puis l'utérus", "passent par la vessie", "sont transportés par le sang", "traversent l'ovaire"]},
  {n: "fec", card: "Comment trouver le jour de l'ovulation sur un calendrier ?", q: "Les dernières règles ont commencé le 24 novembre. L'ovulation (J14) aura lieu vers le…",
   a: "Le 1er jour des règles est J1, puis on compte jusqu'à J14.\nEx. : 24/11 = J1 → 07/12 = J14 = ovulation.", o: ["7 décembre", "24 décembre", "14 décembre", "30 novembre"]},
  {n: "fec", card: "Qu'est-ce que la cellule-œuf ?", q: "La cellule-œuf, c'est…",
   a: "La toute première cellule du futur bébé (1 seule cellule), formée par la fécondation.", o: ["la première cellule formée par la fécondation", "un ovule non fécondé", "l'organe qui nourrit le bébé", "un spermatozoïde"]},

  /* grossesse et naissance */
  {n: "gro", card: "À partir de quand parle-t-on de fœtus ?", q: "On parle de fœtus à partir…",
   a: "À partir du 3e mois de grossesse.", o: ["du 3e mois", "du 1er jour", "du 9e mois", "de la naissance"]},
  {n: "gro", card: "Que se passe-t-il pendant le développement du fœtus ?", q: "Pendant le développement du fœtus…",
   a: "Les différentes structures apparaissent et grandissent : poumons, cerveau, intestin…",
   o: ["les organes (poumons, cerveau, intestin…) se forment", "il ne grandit plus", "il redevient une cellule-œuf", "il quitte l'utérus"]},
  {n: "gro", card: "Combien de temps dure une grossesse ?", q: "Une grossesse dure environ…",
   a: "9 mois.", o: ["9 mois", "3 mois", "28 jours", "12 mois"]},
  {n: "gro", card: "Pendant l'accouchement, qu'est-ce qui fait sortir le bébé ?", q: "Pendant l'accouchement, le bébé sort grâce…",
   a: "Les contractions de l'utérus (un muscle), après la dilatation du col.", o: ["aux contractions de l'utérus", "aux contractions de la vessie", "au placenta qui le pousse", "aux ovaires"]}
].map((c, i) => Object.assign(c, {id: "c" + i}));

/* ---------- schémas ---------- */
const mark = (num, [mx, my], [tx, ty]) =>
  ((mx !== tx || my !== ty) ? `<line x1="${mx}" y1="${my}" x2="${tx}" y2="${ty}" stroke="var(--red)" stroke-width="1.4"/>` : "") +
  `<circle cx="${mx}" cy="${my}" r="10" fill="var(--red-soft)" stroke="var(--red)" stroke-width="1.6"/>` +
  `<text x="${mx}" y="${my + 4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--red)">${num}</text>`;

/* appareil reproducteur féminin, vue de face (simplifié) */
const FEM_PARTS = [
  {num: 1, name: "la trompe",           ok: ["trompe", "trompes", "trompe de fallope"],          m: [[100, 14], [99, 45]]},
  {num: 2, name: "le pavillon",         ok: ["pavillon"],                                       m: [[22, 64], [55, 84]]},
  {num: 3, name: "l'ovaire",            ok: ["ovaire", "ovaires"],                              m: [[32, 140], [74, 106]]},
  {num: 4, name: "l'endomètre",         ok: ["endometre"],                                      m: [[190, 16], [190, 53]]},
  {num: 5, name: "la cavité de l'utérus", ok: ["cavite de l uterus", "cavite uterine", "cavite"], m: [[190, 82], [190, 82]]},
  {num: 6, name: "l'utérus",            ok: ["uterus", "paroi de l uterus", "muscle de l uterus"], m: [[300, 160], [223, 100]]},
  {num: 7, name: "le col de l'utérus",  ok: ["col de l uterus", "col"],                         m: [[252, 140], [201, 148]]},
  {num: 8, name: "le vagin",            ok: ["vagin"],                                          m: [[248, 200], [207, 200]]}
];
function femFig(show){
  const ink = "var(--ink)";
  let s = "";
  // trompes et pavillons
  s += `<path d="M137 56 Q95 33 68 55 Q55 68 58 80" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round" opacity=".18"/>`;
  s += `<path d="M137 56 Q95 33 68 55 Q55 68 58 80" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>`;
  s += `<path d="M243 56 Q285 33 312 55 Q325 68 322 80" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round" opacity=".18"/>`;
  s += `<path d="M243 56 Q285 33 312 55 Q325 68 322 80" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>`;
  for (const [x, y, dx] of [[58, 80, -1], [322, 80, 1]])
    for (let k = -2; k <= 2; k++) s += `<line x1="${x}" y1="${y}" x2="${x + dx * (6 + Math.abs(k) * 2) + k * 3}" y2="${y + 11 - Math.abs(k)}" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>`;
  // ovaires
  s += `<ellipse cx="84" cy="108" rx="18" ry="12" fill="var(--hl-2)" stroke="${ink}" stroke-width="2"/>`;
  s += `<ellipse cx="296" cy="108" rx="18" ry="12" fill="var(--hl-2)" stroke="${ink}" stroke-width="2"/>`;
  s += `<line x1="102" y1="104" x2="142" y2="78" stroke="${ink}" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="278" y1="104" x2="238" y2="78" stroke="${ink}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
  // utérus (paroi), endomètre, cavité, col, vagin
  s += `<path d="M175 160 L171 212 L209 212 L205 160 Z" fill="var(--pen-soft)" stroke="${ink}" stroke-width="2.2"/>`;
  s += `<path d="M130 62 Q130 42 150 42 L230 42 Q250 42 250 62 L215 130 L207 162 L173 162 L165 130 Z" fill="var(--pen-soft)" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>`;
  s += `<path d="M146 50 L234 50 L194 132 L186 132 Z" fill="var(--red-soft)" stroke="${ink}" stroke-width="1.2"/>`;
  s += `<path d="M159 58 L221 58 L191 118 L189 118 Z" fill="var(--paper, #fff)" stroke="${ink}" stroke-width="1"/>`;
  s += `<line x1="190" y1="132" x2="190" y2="162" stroke="${ink}" stroke-width="2"/>`;
  s += `<line x1="190" y1="162" x2="190" y2="212" stroke="${ink}" stroke-width="1" stroke-dasharray="3 3"/>`;
  for (const p of FEM_PARTS) if (!show || show.includes(p.num)) s += mark(p.num, ...p.m);
  return `<div class="fig"><svg viewBox="0 0 380 222" role="img" aria-label="Schéma de l'appareil reproducteur féminin, vue de face, avec des numéros">${s}</svg></div>`;
}

/* spermatozoïde */
const SPZ_PARTS = [
  {num: 1, name: "la tête",               ok: ["tete"],                                            m: [[58, 16], [58, 46]]},
  {num: 2, name: "la pièce intermédiaire", ok: ["piece intermediaire", "piece"],                   m: [[110, 16], [110, 58]]},
  {num: 3, name: "le flagelle",           ok: ["flagelle"],                                        m: [[250, 16], [250, 54]]}
];
function spzFig(){
  const ink = "var(--ink)";
  let s = `<ellipse cx="58" cy="62" rx="26" ry="16" fill="var(--pen-soft)" stroke="${ink}" stroke-width="2.2"/>`;
  s += `<ellipse cx="54" cy="62" rx="13" ry="9" fill="var(--pen)" opacity=".55"/>`;
  s += `<rect x="84" y="57" width="50" height="10" rx="4" fill="var(--hl-2)" stroke="${ink}" stroke-width="1.8"/>`;
  s += `<path d="M134 62 C154 48 174 76 194 62 S234 48 254 62 S294 76 314 62 S344 52 362 60" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>`;
  for (const p of SPZ_PARTS) s += mark(p.num, ...p.m);
  return `<div class="fig"><svg viewBox="0 0 380 92" role="img" aria-label="Schéma d'un spermatozoïde avec des numéros">${s}</svg></div>`;
}

/* schéma fonctionnel de l'action hormonale (doc 2) */
const HORM = [
  {t: "Un organe", ex: ["(l'ovaire)"], ok: ["organe", "ovaire", "ovaires"], name: "un organe (ex : l'ovaire)"},
  {t: "Une hormone", ex: ["(les", "œstrogènes)"], ok: ["hormone", "hormones", "oestrogene", "oestrogenes", "estrogene", "estrogenes"], name: "une hormone (ex : les œstrogènes)"},
  {t: "Le sang", ex: ["(vaisseau", "sanguin)"], ok: ["sang", "vaisseau sanguin", "vaisseau"], name: "le sang (vaisseau sanguin)"},
  {t: "L'organe-cible", ex: ["(le sein)"], ok: ["organe-cible", "organe cible", "sein", "seins"], name: "l'organe-cible (ex : le sein)"},
  {t: "Conséquence", ex: ["croissance", "des seins"], ok: ["croissance des seins", "croissance", "multiplication des cellules", "consequence"], name: "la conséquence : multiplication des cellules, croissance des seins"}
];
function hormFig(hide){
  const ink = "var(--ink)", W = 86, gap = 10;
  let s = "";
  HORM.forEach((b, i) => {
    const x = 2 + i * (W + gap);
    s += `<rect x="${x}" y="12" width="${W}" height="62" rx="8" fill="${i === hide ? "var(--red-soft)" : "var(--pen-soft)"}" stroke="${i === hide ? "var(--red)" : ink}" stroke-width="1.6"/>`;
    if (hide === "all") s += `<text x="${x + W / 2}" y="52" text-anchor="middle" font-size="22" font-weight="700" fill="var(--red)">${i + 1}</text>`;
    else if (i === hide) s += `<text x="${x + W / 2}" y="52" text-anchor="middle" font-size="26" font-weight="700" fill="var(--red)">?</text>`;
    else s += `<text x="${x + W / 2}" y="33" text-anchor="middle" font-size="10.5" font-weight="700" fill="${ink}">${esc(b.t)}</text>` +
      b.ex.map((l, k) => `<text x="${x + W / 2}" y="${51 + k * 13}" text-anchor="middle" font-size="10.5" fill="${ink}">${esc(l)}</text>`).join("");
    if (i < HORM.length - 1) s += `<path d="M${x + W + 2} 43 L${x + W + gap - 2} 43 M${x + W + gap - 6} 39 L${x + W + gap - 2} 43 L${x + W + gap - 6} 47" fill="none" stroke="${ink}" stroke-width="1.6"/>`;
  });
  return `<div class="fig"><svg viewBox="0 0 474 86" role="img" aria-label="Schéma fonctionnel de l'action d'une hormone">${s}</svg></div>`;
}

/* ---------- les étapes dans l'ordre ---------- */
const CHAINS = [
  {n: "hor", name: "L'action d'une hormone", steps: ["un organe (l'ovaire) fabrique une hormone", "l'hormone est libérée dans le sang", "le sang transporte l'hormone", "l'hormone agit sur l'organe-cible (le sein)", "les cellules du sein se multiplient : les seins grandissent"]},
  {n: "hom", name: "Le trajet des spermatozoïdes", steps: ["les spermatozoïdes sont produits dans les tubes séminifères du testicule", "ils passent dans l'épididyme", "ils remontent par le canal déférent", "les vésicules séminales et la prostate ajoutent le liquide séminal", "le sperme passe dans l'urètre", "le sperme sort par le pénis"]},
  {n: "cyc", name: "Le cycle utérin", steps: ["J1 : destruction et élimination de la couche superficielle de l'utérus (les règles)", "fin des règles : épaississement minimal de l'endomètre", "épaississement progressif de l'endomètre, ovulation vers J14", "épaississement maximal de l'endomètre", "pas de fécondation : de nouvelles règles, c'est un nouveau J1"]},
  {n: "fec", name: "De l'ovulation à la fécondation", steps: ["l'ovaire libère un ovule (ovulation)", "le pavillon aspire l'ovule dans la trompe", "les spermatozoïdes remontent du vagin par le col et l'utérus", "un spermatozoïde rencontre l'ovule dans la trompe : la fécondation", "une cellule-œuf est formée", "l'embryon se fixe dans l'endomètre de l'utérus"]},
  {n: "gro", name: "De la cellule-œuf à la naissance", steps: ["la cellule-œuf (1 cellule)", "l'embryon", "le fœtus, à partir du 3e mois", "le bébé, au 9e mois", "la naissance"]},
  {n: "gro", name: "L'accouchement", steps: ["la dilatation du col de l'utérus", "la sortie du bébé (contractions de l'utérus)", "la sortie du placenta"]}
];

/* ---------- classements ---------- */
const CLASSES = [
  {q: "Ce changement de la puberté apparaît…", cats: {F: "Chez les filles", G: "Chez les garçons", D: "Chez les filles et les garçons"}, n: "pub", items: [
    ["le développement des seins", "F"], ["l'élargissement du bassin et des hanches", "F"], ["le développement des grandes lèvres", "F"],
    ["les premières règles", "F"], ["l'apparition de la pomme d'Adam", "G"], ["les poils sur le torse et le visage", "G"],
    ["l'augmentation du volume des testicules", "G"], ["les premières éjaculations", "G"], ["l'élargissement des épaules", "G"],
    ["les poils pubiens et aux aisselles", "D"], ["l'acné", "D"], ["la croissance accélérée", "D"], ["la voix qui devient plus grave", "D"],
    ["de nouvelles émotions, une humeur changeante", "D"], ["le développement des muscles", "D"]]},
  {q: "Cet organe appartient…", cats: {M: "À l'appareil reproducteur masculin", W: "À l'appareil reproducteur féminin", U: "À l'appareil urinaire"}, n: "hom", items: [
    ["le testicule", "M"], ["l'épididyme", "M"], ["le canal déférent", "M"], ["la prostate", "M"], ["la vésicule séminale", "M"], ["le pénis", "M"],
    ["l'ovaire", "W"], ["la trompe", "W"], ["l'utérus", "W"], ["l'endomètre", "W"], ["le vagin", "W"], ["le col de l'utérus", "W"],
    ["la vessie", "U"], ["l'uretère", "U"]]}
];

/* ---------- vocabulaire : définition → mot ---------- */
const VOC = [
  {def: "Période de transition entre l'enfance et l'âge adulte, pendant laquelle le corps se modifie pour permettre la reproduction.", word: "la puberté", ok: ["puberte"], n: "pub"},
  {def: "Transformations du corps liées à la puberté (poils, seins, mue de la voix…).", word: "les caractères sexuels secondaires", ok: ["caracteres sexuels secondaires", "caractere sexuel secondaire"], n: "pub", not: ["les caractères sexuels primaires"]},
  {def: "Organes reproducteurs présents dès la naissance.", word: "les caractères sexuels primaires", ok: ["caracteres sexuels primaires", "caractere sexuel primaire"], n: "pub", not: ["les caractères sexuels secondaires"]},
  {def: "Écoulement de sang qui marque l'élimination de l'endomètre, environ 5 jours par cycle.", word: "les règles", ok: ["regles", "menstruations", "menstruation"], n: "cyc"},
  {def: "Substance chimique fabriquée par un organe, véhiculée dans le sang, qui agit sur un organe-cible.", word: "une hormone", ok: ["hormone"], n: "hor", not: ["la testostérone", "les œstrogènes"]},
  {def: "Organe sur lequel agit une hormone.", word: "l'organe-cible", ok: ["organe-cible", "organe cible"], n: "hor"},
  {def: "Hormone qui déclenche la puberté chez le garçon.", word: "la testostérone", ok: ["testosterone"], n: "hor", not: ["une hormone"]},
  {def: "Hormones qui déclenchent la puberté chez la fille, fabriquées par les ovaires.", word: "les œstrogènes", ok: ["oestrogenes", "oestrogene", "estrogenes", "estrogene"], n: "hor", not: ["une hormone"]},
  {def: "Cellule reproductrice (mâle ou femelle).", word: "un gamète", ok: ["gamete", "cellule reproductrice"], n: "spz", not: ["un spermatozoïde", "un ovule"]},
  {def: "Gamète mâle, cellule mobile grâce à son flagelle.", word: "un spermatozoïde", ok: ["spermatozoide"], n: "spz", not: ["un gamète"]},
  {def: "Partie du spermatozoïde qui lui permet de se déplacer.", word: "le flagelle", ok: ["flagelle"], n: "spz"},
  {def: "Mélange de spermatozoïdes et de liquide séminal.", word: "le sperme", ok: ["sperme"], n: "spz"},
  {def: "Liquide qui protège et nourrit les spermatozoïdes (90 % du sperme).", word: "le liquide séminal", ok: ["liquide seminal"], n: "spz"},
  {def: "Petits tubes du testicule où sont produits les spermatozoïdes.", word: "les tubes séminifères", ok: ["tubes seminiferes", "tube seminifere"], n: "spz"},
  {def: "Organe qui produit les spermatozoïdes et la testostérone.", word: "le testicule", ok: ["testicule", "testicules"], n: "hom"},
  {def: "Conduit qui part du testicule et dans lequel les spermatozoïdes deviennent mobiles.", word: "l'épididyme", ok: ["epididyme"], n: "hom"},
  {def: "Conduit qui transporte les spermatozoïdes de l'épididyme vers l'urètre.", word: "le canal déférent", ok: ["canal deferent", "canaux deferents"], n: "hom"},
  {def: "Conduit qui traverse le pénis et fait sortir l'urine ou le sperme.", word: "l'urètre", ok: ["uretre"], n: "hom", not: ["l'uretère"]},
  {def: "Conduit qui relie un rein à la vessie.", word: "l'uretère", ok: ["uretere"], n: "hom", not: ["l'urètre"]},
  {def: "Peau qui entoure et protège les testicules (le scrotum).", word: "les bourses", ok: ["bourses", "bourse", "scrotum"], n: "hom"},
  {def: "Gamète femelle.", word: "un ovule", ok: ["ovule"], n: "fem", not: ["un gamète"]},
  {def: "Organe qui fabrique, stocke et libère un ovule à chaque cycle.", word: "l'ovaire", ok: ["ovaire", "ovaires"], n: "fem"},
  {def: "Conduit où l'ovule rencontre les spermatozoïdes.", word: "la trompe", ok: ["trompe", "trompes"], n: "fem"},
  {def: "Partie frangée de la trompe qui aspire l'ovule.", word: "le pavillon", ok: ["pavillon"], n: "fem"},
  {def: "Muscle creux en forme de pyramide inversée qui accueille l'embryon.", word: "l'utérus", ok: ["uterus"], n: "fem"},
  {def: "Couche de l'utérus riche en vaisseaux sanguins, où se fixe l'embryon.", word: "l'endomètre", ok: ["endometre"], n: "fem"},
  {def: "Entrée de l'utérus, qui se dilate pendant l'accouchement.", word: "le col de l'utérus", ok: ["col de l uterus", "col"], n: "fem"},
  {def: "Libération d'un ovule par l'ovaire, vers le 14e jour du cycle.", word: "l'ovulation", ok: ["ovulation"], n: "cyc"},
  {def: "Arrêt du fonctionnement des ovaires, vers 50 ans.", word: "la ménopause", ok: ["menopause"], n: "cyc"},
  {def: "Rencontre d'un spermatozoïde et d'un ovule.", word: "la fécondation", ok: ["fecondation"], n: "fec"},
  {def: "Première cellule du futur bébé, formée par la fécondation.", word: "la cellule-œuf", ok: ["cellule-oeuf", "cellule oeuf", "cellule-œuf", "oeuf"], n: "fec"},
  {def: "Le futur bébé, du début de la grossesse jusqu'au 3e mois.", word: "l'embryon", ok: ["embryon"], n: "gro", not: ["le fœtus"]},
  {def: "Le futur bébé, à partir du 3e mois de grossesse.", word: "le fœtus", ok: ["foetus", "fœtus", "fetus"], n: "gro", not: ["l'embryon"]},
  {def: "Organe qui réalise les échanges entre la mère et le bébé.", word: "le placenta", ok: ["placenta"], n: "gro"},
  {def: "Naissance du bébé, en trois étapes : dilatation du col, sortie du bébé, sortie du placenta.", word: "l'accouchement", ok: ["accouchement"], n: "gro"}
];
const norm = s => fold(s).replace(/œ/g, "oe").replace(/[’'-]/g, " ").replace(/[^a-z0-9 ]+/g, " ").replace(/\b(l|le|la|les|un|une|des|d|de|du)\b/g, " ").replace(/\s+/g, " ").trim();
const stem = s => s.split(" ").map(w => w.replace(/(aux|es|e|s|x)$/, "")).join(" ");
const wordOk = (list, ans) => { const a = norm(ans); return !!a && list.some(k => { const kk = norm(k); return a === kk || stem(a) === stem(kk); }); };

/* ---------- chiffres ---------- */
const NUM = [
  {q: "Combien de jours dure en moyenne un cycle menstruel ?", ans: 28, tol: 1, unit: " jours", n: "cyc", traps: [14, 5, 60], why: "Environ 28 jours."},
  {q: "Vers quel jour du cycle a lieu l'ovulation ?", ans: 14, tol: 0, unit: "e jour", n: "cyc", traps: [1, 5, 28], why: "Vers le 14e jour du cycle (J14)."},
  {q: "Combien de jours durent environ les règles ?", ans: 5, tol: 1, unit: " jours", n: "cyc", traps: [14, 28, 1], why: "Environ 5 jours."},
  {q: "Vers quel âge a lieu la ménopause ?", ans: 50, tol: 5, unit: " ans", n: "cyc", traps: [10, 30, 90], why: "Vers 50 ans : les ovaires cessent de fonctionner."},
  {q: "À quel âge, en moyenne, commence la puberté chez les filles ?", ans: 10, tol: 1, unit: " ans", n: "pub", traps: [5, 16, 18], why: "Vers 10 ans (puberté entre 10 et 16 ans)."},
  {q: "À quel âge, en moyenne, commence la puberté chez les garçons ?", ans: 12, tol: 1, unit: " ans", n: "pub", traps: [6, 18, 20], why: "Vers 12 ans (puberté entre 12 et 18 ans)."},
  {q: "De combien de centimètres par an peut-on grandir pendant le pic de croissance (au maximum) ?", ans: 10, tol: 2, unit: " cm", n: "pub", traps: [1, 30, 50], why: "Environ 8 à 10 cm par an."},
  {q: "Combien de millions de spermatozoïdes y a-t-il dans 1 mL de sperme ?", ans: 100, tol: 10, unit: " millions", n: "spz", traps: [1, 10, 1000], why: "100 000 000, soit 100 millions de spermatozoïdes par mL."},
  {q: "Quel pourcentage du sperme est formé de liquide séminal ?", ans: 90, tol: 2, unit: " %", n: "spz", traps: [10, 50, 100], why: "90 % de liquide séminal et 10 % de spermatozoïdes."},
  {q: "Quelle est la taille d'un spermatozoïde, en micromètres ?", ans: 55, tol: 3, unit: " µm", n: "spz", traps: [5, 550, 5500], why: "55 micromètres, soit 0,0055 cm."},
  {q: "À quelle vitesse se déplace un spermatozoïde, en millimètres par minute ?", ans: 3, tol: 0, unit: " mm/min", n: "spz", traps: [30, 300, 0.3], why: "3 millimètres par minute."},
  {q: "À quelle température les testicules fonctionnent-ils le mieux (en °C) ?", ans: 34, tol: 0, unit: " °C", n: "spz", traps: [37, 40, 20], why: "34 °C, alors que les autres organes sont à 37 °C."},
  {q: "Combien de mL de sperme une éjaculation libère-t-elle, au maximum ?", ans: 6, tol: 1, unit: " mL", n: "spz", traps: [60, 0.1, 500], why: "Entre 2 et 6 mL de sperme."},
  {q: "À partir de quel mois de grossesse parle-t-on de fœtus ?", ans: 3, tol: 0, unit: "e mois", n: "gro", traps: [1, 6, 9], why: "À partir du 3e mois."},
  {q: "Au bout de combien de mois naît le bébé ?", ans: 9, tol: 0, unit: " mois", n: "gro", traps: [3, 6, 12], why: "Au 9e mois."}
];
const WORDNUM = {un: 1, deux: 2, trois: 3, cinq: 5, neuf: 9, dix: 10, douze: 12, quatorze: 14, cent: 100};

/* ---------- vrai ou faux ---------- */
const VF = [
  ["La puberté commence en moyenne plus tôt chez les filles que chez les garçons.", true, "pub", "Oui : vers 10 ans chez les filles, vers 12 ans chez les garçons."],
  ["Les caractères sexuels primaires apparaissent à la puberté.", false, "pub", "Non : ils sont présents dès la naissance. Ce sont les caractères secondaires qui apparaissent à la puberté."],
  ["La mue de la voix ne concerne que les garçons.", false, "pub", "Non : chez les filles aussi, la voix devient un peu plus grave."],
  ["Les premières règles sont le signe que les organes reproducteurs de la fille commencent à fonctionner.", true, "pub", "Oui, comme les premières éjaculations chez le garçon."],
  ["Les hormones sont transportées par le sang.", true, "hor", "Oui : une hormone est libérée et véhiculée dans le sang."],
  ["On peut voir les hormones au microscope.", false, "hor", "Non : elles sont trop petites, même pour le microscope."],
  ["Les œstrogènes sont fabriqués par les ovaires.", true, "hor", "Oui, et la testostérone par les testicules."],
  ["La testostérone est l'hormone de la puberté chez la fille.", false, "hor", "Non : chez la fille, ce sont les œstrogènes. La testostérone, c'est chez le garçon."],
  ["Les spermatozoïdes sont produits dans la prostate.", false, "spz", "Non : dans les tubes séminifères des testicules. La prostate produit une partie du liquide séminal."],
  ["Un homme produit des spermatozoïdes de la puberté jusqu'à sa mort.", true, "spz", "Oui : la production est continue."],
  ["Le spermatozoïde se déplace grâce à son flagelle.", true, "spz", "Oui : c'est une cellule mobile grâce aux mouvements de son flagelle."],
  ["Les testicules fonctionnent mieux à 37 °C.", false, "spz", "Non : à 34 °C, c'est pour ça qu'ils sont hors du corps."],
  ["Le sperme est surtout composé de liquide séminal.", true, "spz", "Oui : 90 % de liquide séminal, 10 % de spermatozoïdes."],
  ["Si on coupe les canaux déférents, le sperme ne contient plus de spermatozoïdes.", true, "hom", "Oui : le sperme est produit sans spermatozoïdes (stérilité)."],
  ["L'urètre relie le rein à la vessie.", false, "hom", "Non : c'est l'uretère. L'urètre conduit l'urine (ou le sperme) vers l'extérieur."],
  ["Les ovules sont produits dans les ovaires.", true, "fem", "Oui : l'ovaire fabrique, stocke et libère un ovule à chaque cycle."],
  ["L'endomètre est la couche de l'utérus riche en vaisseaux sanguins.", true, "fem", "Oui : c'est là que l'embryon se fixe."],
  ["L'ovaire est directement attaché à la trompe.", false, "fem", "Non : il n'est pas connecté directement à l'utérus ; c'est le pavillon de la trompe qui aspire l'ovule."],
  ["L'ovulation a lieu vers le 14e jour du cycle.", true, "cyc", "Oui, pour un cycle de 28 jours."],
  ["Le 1er jour du cycle, c'est le jour de l'ovulation.", false, "cyc", "Non : J1, c'est le 1er jour des règles."],
  ["Au cours du cycle, l'endomètre s'épaissit.", true, "cyc", "Oui, pour pouvoir accueillir un embryon."],
  ["Les règles ont lieu quand il y a eu une fécondation.", false, "cyc", "Non : s'il n'y a pas de fécondation, l'endomètre est évacué : ce sont les règles."],
  ["La fécondation a lieu dans l'utérus.", false, "fec", "Non : dans la trompe. L'embryon, lui, se développe dans l'utérus."],
  ["La fécondation forme une cellule-œuf.", true, "fec", "Oui : une seule cellule, qui va devenir un embryon."],
  ["La probabilité de grossesse est la plus grande autour de l'ovulation.", true, "fec", "Oui : vers le 14e jour, jusqu'à 24 à 48 h après."],
  ["On parle de fœtus dès la fécondation.", false, "gro", "Non : d'abord la cellule-œuf, puis l'embryon ; fœtus à partir du 3e mois."],
  ["Le placenta réalise les échanges entre la mère et le bébé.", true, "gro", "Oui."],
  ["Pendant l'accouchement, le placenta sort avant le bébé.", false, "gro", "Non : dilatation du col, sortie du bébé, puis sortie du placenta."]
];

/* ---------- calendrier : date de l'ovulation (méthode de la correction : J1 = 1er jour des règles, ovulation = J14) ---------- */
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const dayMs = 864e5;
const D = (m, d) => new Date(Date.UTC(2027, m, d));
const addDays = (dt, k) => new Date(dt.getTime() + k * dayMs);
const showDate = dt => `${dt.getUTCDate() === 1 ? "1er" : dt.getUTCDate()} ${MOIS[dt.getUTCMonth()]}`;
function parseDate(v){
  const s = fold(v).replace(/1er/g, "1").replace(/[^a-z0-9/ .-]/g, " ");
  let m = s.match(/(\d{1,2})\s*[/.-]\s*(\d{1,2})/);
  if (m) return {d: +m[1], m: +m[2] - 1};
  m = s.match(/(\d{1,2})\s*([a-z]+)/);
  if (m) {
    const k = MOIS.findIndex(x => fold(x) === m[2] || (m[2].length >= 3 && fold(x).startsWith(m[2])));
    if (k >= 0) return {d: +m[1], m: k};
  }
  return null;
}

/* ---------- fabrication des questions ---------- */
const tagOf = n => `<span class="tag ${({1: "l1", 2: "l2", 3: "l3"})[UBY[n].group]}">${esc(UBY[n].name)}</span>`;
const rev = (n, q, a) => `${tagOf(n)}<span class="q">${esc(q)}</span><span>Réponse : <b>${esc(a)}</b></span>`;
const box = html => `<div class="steps"><p class="concl">${html}</p></div>`;
const nl = s => esc(s).replace(/\n/g, "<br>");
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const pcLabel = p => `<span class="label">À savoir par cœur · ${esc(p.source)}</span>`;

const G = {
  pc(n){
    const pool = PCBY(n);
    if (!pool.length) return null;
    const p = pick(pool);
    return {n, prompt: `${pcLabel(p)}<br>${esc(p.q)}`, wide: true,
      opts: shuffle([{t: p.text, ok: true}, ...p.o.map(t => ({t, ok: false}))]),
      explain: `À savoir par cœur : <b>${esc(p.text)}</b>`, review: rev(n, p.q, p.text), redo: () => G.pc(n)};
  },
  trou(n){
    const pool = PCBY(n);
    if (!pool.length) return null;
    const p = pick(pool);
    const k = Math.min(p.keys.length, p.keys.length >= 3 ? (Math.random() < .5 ? 2 : 3) : p.keys.length);
    const chosen = shuffle(p.keys.map((ks, i) => ({ks, i, at: p.text.indexOf(ks[0])})).filter(x => x.at >= 0)).slice(0, k).sort((a, b) => a.at - b.at);
    let html = "", from = 0;
    chosen.forEach((c, j) => { html += esc(p.text.slice(from, c.at)) + `<b class="red">(${j + 1}) ……</b>`; from = c.at + c.ks[0].length; });
    html += esc(p.text.slice(from));
    return {n, prompt: `${pcLabel(p)}<br>Complète la phrase à savoir :<br><span style="line-height:1.7">${html}</span>`, wide: true,
      fields: chosen.map((c, j) => ({label: `Mot ${j + 1}`, lang: "fr", check: v => { const ok = wordOk(c.ks, v); return {ok, fix: ok ? "✓" : `→ ${c.ks[0]}`}; }})),
      explain: `<b>${esc(p.text)}</b>`, review: rev(n, `Phrase à savoir : ${p.q}`, p.text), redo: () => G.trou(n)};
  },
  cours(n){
    const pool = COURS.filter(x => x.n === n), c = pick(pool);
    return {n, prompt: esc(c.q), wide: true, opts: shuffle(c.o.map((t, i) => ({t: cap(t), ok: i === 0}))), explain: nl(c.a), tip: c.tip,
      review: rev(n, c.q, cap(c.o[0])), redo: () => G.cours(n)};
  },
  schema(n, typed){
    let parts, fig, title;
    if (n === "fem") { parts = FEM_PARTS; fig = femFig(); title = "l'appareil reproducteur féminin"; }
    else if (n === "spz") { parts = SPZ_PARTS; fig = spzFig(); title = "le spermatozoïde"; }
    else return null;
    const p = pick(parts), all = parts.map(x => `${x.num} ${x.name}`).join(" · ");
    const base = {n, prompt: `Sur le schéma, que désigne le numéro <b>${p.num}</b> ?`, fig,
      explain: `Le numéro ${p.num}, c'est <b>${esc(p.name)}</b>.<br>${esc(all)}`,
      review: rev(n, `Schéma (${title}) : numéro ${p.num}`, p.name), redo: () => G.schema(n, typed)};
    if (typed) return Object.assign(base, {field: {label: "Le nom", lang: "fr", check: v => { const ok = wordOk(p.ok, v); return {ok, fix: ok ? "✓" : `→ ${p.name}`}; }}});
    const others = shuffle(parts.filter(x => x !== p)).slice(0, 3).map(x => ({t: cap(x.name), ok: false}));
    return Object.assign(base, {opts: shuffle([{t: cap(p.name), ok: true}, ...others])});
  },
  hormone(n, typed){
    if (n !== "hor") return null;
    const i = Math.floor(Math.random() * HORM.length), b = HORM[i];
    const base = {n, prompt: "Schéma fonctionnel de l'action d'une hormone : que faut-il écrire dans la case <b>?</b>", fig: hormFig(i), wide: true,
      explain: HORM.map((x, k) => k === i ? `<b>${esc(cap(x.name))}</b>` : esc(cap(x.name))).join(" → "),
      review: rev(n, "Schéma de l'action hormonale : case manquante", cap(b.name)), redo: () => G.hormone(n, typed)};
    if (typed) return Object.assign(base, {field: {label: "Ta réponse", lang: "fr", check: v => { const a = norm(String(v).replace(/\(.*?\)/g, " ")); const ok = wordOk(b.ok, v) || (!!a && b.ok.some(k => norm(k).length >= 4 && (" " + a + " ").includes(" " + norm(k) + " "))); return {ok, fix: ok ? "✓" : `→ ${b.name}`}; }}});
    return Object.assign(base, {opts: shuffle(HORM.map((x, k) => ({t: cap(x.name), ok: k === i})))});
  },
  suite(n){
    const pool = CHAINS.filter(c => c.n === n);
    if (!pool.length) return null;
    const ch = pick(pool), st = ch.steps, i = Math.floor(Math.random() * (st.length - 1)), next = st[i + 1];
    const others = shuffle(st.filter((_, k) => k !== i && k !== i + 1)).slice(0, 3);
    if (others.length < 1) return null;
    return {n, prompt: `${esc(ch.name)} : juste après « <b>${esc(st[i])}</b> », que se passe-t-il ?`, wide: true,
      opts: shuffle([{t: cap(next), ok: true}, ...others.map(t => ({t: cap(t), ok: false}))]),
      explain: st.map((s, k) => k === i + 1 ? `<b>${esc(cap(s))}</b>` : esc(cap(s))).join(" → "),
      review: rev(n, `${ch.name} : après « ${st[i]} »`, cap(next)), redo: () => G.suite(n)};
  },
  classe(n){
    const pool = CLASSES.filter(c => c.n === n || (n === "fem" && c.n === "hom"));
    if (!pool.length) return null;
    const c = pick(pool), [name, cat] = pick(c.items);
    return {n, prompt: `<b>${esc(cap(name))}</b> : ${esc(c.q.charAt(0).toLowerCase() + c.q.slice(1))}`, wide: true,
      opts: Object.entries(c.cats).map(([k, t]) => ({t, ok: k === cat})),
      explain: `${esc(cap(name))} : <b>${esc(c.cats[cat].toLowerCase())}</b>.`, review: rev(n, `${cap(name)} : ${c.q}`, c.cats[cat]), redo: () => G.classe(n)};
  },
  vraiFaux(n){
    const pool = VF.filter(v => v[2] === n);
    if (!pool.length) return null;
    const [s, truth, , why] = pick(pool);
    return {n, prompt: `Vrai ou faux ?<br><b>${esc(s)}</b>`, opts: [{t: "Vrai", ok: truth}, {t: "Faux", ok: !truth}], explain: esc(why),
      review: rev(n, s, truth ? "Vrai" : "Faux"), redo: () => G.vraiFaux(n)};
  },
  vocab(n, typed){
    const pool = VOC.filter(v => v.n === n);
    if (!pool.length) return null;
    const v = pick(pool), base = {n, prompt: `Quel est le mot ?<br><b>${esc(v.def)}</b>`, explain: `C'est <b>${esc(v.word)}</b>.`,
      review: rev(n, v.def, v.word), redo: () => G.vocab(n, typed)};
    if (typed) return Object.assign(base, {explain: "", field: {label: "Le mot", lang: "fr", check: val => { const ok = wordOk(v.ok, val); return {ok, fix: ok ? "✓" : `→ ${v.word}`}; }}});
    const others = shuffle(VOC.filter(x => x !== v && !(v.not || []).includes(x.word) && !(x.not || []).includes(v.word))).slice(0, 3).map(x => ({t: x.word, ok: false}));
    return Object.assign(base, {opts: shuffle([{t: v.word, ok: true}, ...others])});
  },
  chiffre(n, typed){
    const pool = NUM.filter(x => x.n === n);
    if (!pool.length) return null;
    const x = pick(pool), u = x.unit, show = v => Revision.fmt(v) + u;
    const base = {n, prompt: esc(x.q), explain: esc(x.why), review: rev(n, x.q, show(x.ans)), redo: () => G.chiffre(n, typed)};
    if (typed) return Object.assign(base, {field: {label: "Ta réponse", inputmode: "decimal", unit: u, check: val => {
      const raw = fold(String(val)).trim();
      const word = WORDNUM[raw.split(/\s+/)[0]];
      const v = word !== undefined && /^[a-z]+(\s+[a-z]+)?$/.test(raw) ? word
        : Revision.parseNum(raw.replace(/\s/g, "").replace(/[^0-9.,]+$/, ""));
      const ok = !isNaN(v) && Math.abs(v - x.ans) <= x.tol;
      return {ok, fix: ok ? "✓" : isNaN(v) ? `Écris un nombre. → ${show(x.ans)}` : `→ ${show(x.ans)}`};
    }}});
    return Object.assign(base, {opts: shuffle([{t: show(x.ans), ok: true}, ...x.traps.map(t => ({t: show(t), ok: false}))])});
  },
  calendrier(n, typed){
    if (n !== "fec" && n !== "cyc") return null;
    const j1 = D(Math.floor(Math.random() * 12), 1 + Math.floor(Math.random() * 28));
    const name = pick(["Ambre", "Léa", "Inès", "Chloé", "Sarah", "Emma"]);
    const kind = n === "cyc" && Math.random() < .5 ? "next" : "ovu";
    const ans = addDays(j1, kind === "ovu" ? 13 : 28);
    const q = kind === "ovu" ? "Quel jour aura lieu l'ovulation (J14) ?" : "Quel jour commenceront ses prochaines règles ?";
    const explain = kind === "ovu"
      ? `Le 1er jour des règles est J1 : ${esc(showDate(j1))} = J1. On compte jusqu'à J14 (13 jours plus tard) : <b>${esc(showDate(ans))}</b> = J14 = ovulation. C'est autour de ce jour que la probabilité de grossesse est la plus grande.`
      : `${esc(showDate(j1))} = J1. Le cycle dure 28 jours (J1 à J28), donc le nouveau J1 est 28 jours plus tard : <b>${esc(showDate(ans))}</b>.`;
    const base = {n, prompt: `Les dernières règles de ${name} ont commencé le <b>${esc(showDate(j1))}</b>. Ses cycles durent 28 jours.<br>${q}`, wide: true,
      explain, review: rev(n, `Règles le ${showDate(j1)} (cycle de 28 jours) : ${q}`, showDate(ans)), redo: () => G.calendrier(n, typed)};
    if (typed) return Object.assign(base, {field: {label: "La date (ex : 7 décembre ou 07/12)", lang: "fr", check: v => {
      const d = parseDate(v), ok = !!d && d.d === ans.getUTCDate() && d.m === ans.getUTCMonth();
      return {ok, fix: ok ? "✓" : `→ ${showDate(ans)}`};
    }}});
    const traps = kind === "ovu" ? [6, 20, 27] : [13, 14, 30];
    return Object.assign(base, {opts: shuffle([{t: showDate(ans), ok: true}, ...traps.map(k => ({t: showDate(addDays(j1, k)), ok: false}))])});
  }
};
const KINDS_QUIZ = ["cours", "cours", "schema", "hormone", "suite", "classe", "vraiFaux", "vocab", "chiffre", "calendrier"];
function make(kinds, n, typed){
  for (const k of shuffle(kinds)) { const e = G[k](n, typed); if (e) return e; }
  return G.cours(n);
}

/* ---------- rédaction ---------- */
const REDAC = [
  {id: "sos-sage-femme", unit: "fec", titre: "S.O.S Sage-femme",
   doc: `<p>Léo et Ambre Brion souhaitent faire un enfant rapidement. Ils se rapprochent de vous, les sages-femmes, pour avoir un maximum d'informations.</p>
     <p><b>Informations personnelles</b> : date des dernières règles d'Ambre Brion : <b>24 novembre</b>. Durée de ses cycles en moyenne : 28 à 29 jours.</p>`,
   consigne: `<p>Rédige une lettre au couple pour les aider à savoir : <b>quand la probabilité de grossesse est la plus grande</b> ; <b>où se déroule la fécondation</b> ; <b>où se développe l'embryon</b> ; <b>quel est le devenir de la cellule-œuf</b> jusqu'à la naissance.</p>`,
   modele: "Bonjour Madame et Monsieur Brion,\nJe vous écris pour répondre à vos questions. Le 24 novembre est le premier jour du cycle (J1). L'ovulation, c'est-à-dire la libération d'un ovule par l'ovaire, a lieu vers le 14e jour du cycle, donc vers le 7 décembre : c'est autour de cette date, jusqu'à 24 à 48 h après, que la probabilité de grossesse est la plus grande. La fécondation se déroule dans la trompe, quand un spermatozoïde rencontre l'ovule : cela forme une cellule-œuf. L'embryon se fixe ensuite dans l'endomètre de l'utérus, où il se développe. La cellule-œuf (1 cellule) devient un embryon, puis un fœtus à partir du 3e mois : ses organes (poumons, cerveau, intestin…) se forment. Au 9e mois, c'est un bébé qui naît. Pendant toute la grossesse, le placenta réalise les échanges entre la mère et le bébé.\nJe vous souhaite bonne chance. Cordialement, la sage-femme.",
   criteres: [
     {t: "Donne la date la plus favorable : vers le 7 décembre (J14, ovulation)", pts: 2},
     {t: "Dit que la fécondation se déroule dans la trompe (rencontre d'un spermatozoïde et de l'ovule)", pts: 2},
     {t: "Dit que l'embryon se fixe et se développe dans l'utérus (l'endomètre)", pts: 2},
     {t: "Décrit le devenir de la cellule-œuf : embryon, fœtus (3e mois), bébé, naissance (9e mois)", pts: 2},
     {t: "Écrit une vraie lettre, construite et cohérente (formule d'appel, explications, formule de fin)", pts: 2}]},
  {id: "alya", unit: "hor", titre: "Le message à Alya",
   doc: `<p>Alya, 13 ans, écrit sur Snapchat : « Les changements physiques, ça me perturbe déjà, mais ce qui se passe dans ma tête c'est encore plus compliqué… Je me sens parfois trop grande, parfois trop petite, je sais plus trop qui je suis. »</p>
     <p>Document 2 : une hormone est fabriquée par un organe (ex : l'ovaire), libérée dans le sang, et agit sur un organe-cible (ex : le sein → croissance des seins).</p>
     <p>Document 3 : chez la fille, la quantité d'œstrogènes dans le sang augmente à partir de 9 ans environ, jusqu'à un maximum vers 13 ans. Pendant cette période : développement des seins, apparition des poils pubiens, pic de croissance.</p>`,
   consigne: `<p>Écris-lui un <b>message</b> pour lui expliquer <b>ce qui cause tous ces changements</b>, aussi bien dans son corps que dans son esprit. Appuie-toi sur les documents.</p>`,
   modele: "Salut Alya ! Ne t'inquiète pas, ce que tu vis est normal : c'est la puberté, une période de transition entre l'enfance et l'âge adulte durant laquelle le corps se modifie pour permettre la reproduction. Tous ces changements sont causés par des hormones. Chez les filles, ce sont les œstrogènes, fabriqués par les ovaires. D'après le document 3, leur quantité dans le sang augmente à partir de 9 ans environ jusqu'à 13 ans, et c'est justement à ce moment-là que les seins se développent, que les poils pubiens apparaissent et que l'on grandit très vite. Une hormone est une substance chimique fabriquée par un organe, libérée et véhiculée dans le sang et qui agit sur le fonctionnement d'un organe-cible, par exemple le sein. Ces changements durent plusieurs années et influent aussi sur la personnalité : c'est pour ça que ton humeur change et que tu ressens des émotions nouvelles. N'hésite pas à en parler à un adulte de confiance !",
   criteres: [
     {t: "Dit que c'est la puberté, et que c'est normal", pts: 1},
     {t: "Explique que les changements sont causés par des hormones : les œstrogènes, fabriqués par les ovaires", pts: 1},
     {t: "Explique qu'une hormone est transportée par le sang et agit sur un organe-cible (ex : le sein)", pts: 1},
     {t: "S'appuie sur le document 3 : les œstrogènes augmentent au moment où les seins, les poils et la taille changent", pts: 1},
     {t: "Explique que la puberté change aussi l'humeur et les émotions (la personnalité)", pts: 1}]},
  {id: "trajet-temperature", unit: "spz", titre: "Le trajet des spermatozoïdes et la température",
   doc: `<p>Document 1 : chaque jour, plusieurs millions de spermatozoïdes sont produits dans les tubes séminifères contenus dans les testicules.</p>
     <p>Document 3 : retrait des testicules → stérilité ; lésion de l'épididyme → spermatozoïdes peu mobiles ; retrait de la prostate et des vésicules séminales → très peu de liquide séminal ; section du canal déférent → sperme sans spermatozoïdes.</p>
     <p>Document 4 : « La température de fonctionnement optimal des testicules est de 34 °C alors que la température des autres organes du corps humain est de 37 °C. Un tiers des cas d'infertilité observés chez l'homme est la conséquence d'une hyperthermie (température excessive). On observe une baisse du nombre de spermatozoïdes qui pourrait être causée par le port de sous-vêtements trop chauds et par les appareils électroniques, comme les ordinateurs et les téléphones portables. »</p>`,
   consigne: `<p>1. Décris le <b>trajet des spermatozoïdes</b>, de leur production jusqu'à leur sortie du corps.<br>2. À l'aide du document 4, explique pourquoi un homme qui garde son <b>ordinateur portable sur les cuisses</b> pendant des heures risque d'avoir moins de spermatozoïdes.</p>`,
   modele: "1. Les spermatozoïdes sont produits dans les tubes séminifères des testicules. Ils passent ensuite dans l'épididyme, puis remontent par le canal déférent. Les vésicules séminales et la prostate ajoutent le liquide séminal : cela forme le sperme. Le sperme passe dans l'urètre et sort par le pénis.\n2. D'après le document 4, les testicules fonctionnent le mieux à 34 °C, alors que le reste du corps est à 37 °C. Un ordinateur portable chauffe : posé sur les cuisses, il augmente la température des testicules. Une température trop élevée fait baisser le nombre de spermatozoïdes produits et peut rendre l'homme moins fertile.",
   criteres: [
     {t: "Les spermatozoïdes sont produits dans les testicules (tubes séminifères)", pts: 1},
     {t: "Donne le trajet dans l'ordre : épididyme, canal déférent, urètre, pénis", pts: 1},
     {t: "Dit que les vésicules séminales et la prostate ajoutent le liquide séminal", pts: 1},
     {t: "Cite le document 4 : les testicules fonctionnent le mieux à 34 °C, moins que les 37 °C du corps", pts: 1},
     {t: "En déduit que l'ordinateur chauffe les testicules, ce qui fait baisser le nombre de spermatozoïdes", pts: 1}]},
  {id: "graphique-testosterone", unit: "hor", titre: "Le graphique de la testostérone",
   doc: `<p>Document 3 : quantité de testostérone dans le sang d'un garçon selon son âge (unité arbitraire).</p>
     <p>8 ans : 20 · 10 ans : 20 · 11 ans : 40 · 12 ans : 100 · 13 ans : 250 · 14 ans : 450 · 15 ans : 580 · 16 ans : 600.</p>
     <p>Apparition des poils pubiens : de 10 à 14 ans environ. Pic de croissance : de 11 ans et demi à 16 ans. Mue de la voix : de 12 à 16 ans.</p>`,
   consigne: `<p><b>Décris</b> l'évolution de la quantité de testostérone entre 8 et 16 ans, puis <b>mets-la en relation</b> avec les changements du corps. Que peux-tu en <b>conclure</b> ?</p>`,
   photo: true,
   modele: "La quantité de testostérone reste faible et stable (environ 20) jusqu'à 10 ans. À partir de 11-12 ans, elle augmente fortement : elle passe de 100 à 12 ans à 600 à 16 ans. Au même moment apparaissent les poils pubiens (10-14 ans), le pic de croissance (11 ans et demi-16 ans) et la mue de la voix (12-16 ans). J'en conclus que la testostérone, une hormone fabriquée par les testicules et transportée par le sang, est à l'origine des transformations du corps du garçon pendant la puberté.",
   criteres: [
     {t: "Dit que la testostérone reste faible jusqu'à 10 ans environ", pts: 1},
     {t: "Dit qu'elle augmente fortement ensuite, avec des valeurs du document (ex : 100 à 12 ans, 600 à 16 ans)", pts: 1},
     {t: "Relie cette augmentation à l'apparition des poils, du pic de croissance et de la mue de la voix", pts: 1},
     {t: "Conclut que la testostérone (une hormone) déclenche les changements de la puberté chez le garçon", pts: 1}]}
];

/* ---------- passage au moteur ---------- */
const asQuiz = e => ({unit: UBY[e.n], key: e.review, prompt: e.prompt, fig: e.fig, wide: e.wide, opts: e.opts, tip: e.tip,
  feedback: () => box(e.explain), review: e.review});
const asControl = e => Object.assign({unit: UBY[e.n], prompt: e.prompt, fig: e.fig, wide: e.wide, tip: e.tip, review: e.review,
  correction: () => e.explain ? `<p class="label" style="margin-top:4px">Correction</p>${box(e.explain)}` : "", redo: () => asControl(e.redo())},
  e.fields ? {kind: "fields", fields: e.fields} : e.field ? {kind: "fields", fields: [e.field]} : {kind: "choice", opts: e.opts});

const card = (n, front, back, tip, label) => ({unit: UBY[n],
  front: `<div class="fbody">${label ? `<span class="label">${esc(label)}</span>` : ""}<span class="card-q">${front}</span><span class="hint">Touche la carte pour voir la réponse</span></div>`,
  back: `<div class="fbody left"><span class="card-a">${back}</span>${tip ? `<span class="tip">${esc(tip)}</span>` : ""}</div>`});

Revision.start({
  key: "leandre-sciences-sexualite-reproduction-v1",
  title: "Sexualité et reproduction",
  subtitle: "Puberté, appareils reproducteurs, de la fécondation à la naissance",
  eyebrow: "SVT · Chapitre 2",
  hand: "De la puberté à la naissance",
  groups: {
    "1": {name: "La puberté", cls: "l1", filter: "Puberté"},
    "2": {name: "Les appareils reproducteurs", cls: "l2", filter: "Appareils reproducteurs"},
    "3": {name: "De la fécondation à la naissance", cls: "l3", filter: "Fécondation et naissance"}
  },
  redaction: {items: REDAC, text: "4 sujets comme à l'évaluation : la lettre de la sage-femme, le message à Alya, le trajet des spermatozoïdes, le graphique."},
  units: UNITS,
  allLabel: () => "Tout le chapitre",
  mastery: {max: 5, noun: "notions", feminine: true, help: "Une pastille se remplit à chaque bonne réponse au contrôle et se vide à chaque erreur. Cinq pastilles : notion maîtrisée."},
  modes: {
    cards: ["la leçon", `Les ${PAR_COEUR.length} phrases à savoir par cœur, puis le reste du cours et les schémas.`],
    quiz: ["10 questions", "Phrases par cœur, schémas, étapes dans l'ordre, calendrier du cycle."],
    control: ["noté sur 20", "Tu complètes les phrases à savoir, tu écris les mots et tu légendes les schémas, comme à l'évaluation."]
  },
  cards: pool => {
    const ids = pool.map(u => u.id), out = [];
    for (const p of PAR_COEUR) if (ids.includes(p.n)) out.push(card(p.n, esc(p.q), `<b>${esc(p.text)}</b>`, "", `À savoir par cœur · ${p.source}`));
    for (const c of COURS) if (ids.includes(c.n)) out.push(card(c.n, esc(c.card), nl(c.a), c.tip));
    if (ids.includes("hor")) out.push(card("hor", `Complète les 5 cases du schéma de l'action d'une hormone${hormFig("all")}`,
      HORM.map((x, k) => `${k + 1} · ${esc(cap(x.name))}`).join("<br>")));
    if (ids.includes("fem")) out.push(card("fem", `Légende le schéma de l'appareil reproducteur féminin${femFig()}`,
      FEM_PARTS.map(p => `${p.num} · ${esc(p.name)}`).join("<br>"), "Titre à mettre : « Schéma de l'appareil reproducteur féminin »."));
    if (ids.includes("spz")) out.push(card("spz", `Légende le schéma du spermatozoïde${spzFig()}`,
      SPZ_PARTS.map(p => `${p.num} · ${esc(p.name)}`).join("<br>"), "Il mesure 55 micromètres (0,0055 cm)."));
    return out;
  },
  quiz: {count: 10, make: (pool, R, i) => {
    const n = R.weighted(pool).id, f = i % 5 < 2 ? G.pc(n) : null;   // environ 4 questions sur 10 sur les phrases par cœur
    return asQuiz(f || make(KINDS_QUIZ, n, false));
  }},
  control: {
    lead: "14 questions : des phrases à savoir à compléter, des mots à écrire, des schémas à légender, une date à calculer, des étapes à remettre dans l'ordre. Chaque question compte autant.",
    note: "Les accents, les majuscules et les articles ne comptent pas pour les mots. Pour une date, écris par exemple « 7 décembre » ou « 07/12 ».",
    size: () => 14,
    build: (pool, R) => {
      const plan = ["trou", "trou", "trou", "pc", "pc", "vocab", "vocab", "vocab", "schema", "calendrier", "hormone", "suite", "classe", "chiffre"];
      const ids = pool.map(u => u.id), items = [];
      for (const k of plan) {
        let e = null;
        for (let t = 0; t < 14 && !e; t++) {
          e = G[k](pick(ids), true);
          if (e && items.some(x => x.review === e.review)) e = null;
        }
        if (!e) for (let t = 0; t < 10 && !e; t++) { e = make(["vraiFaux", "cours", "vocab", "chiffre"], pick(ids), true); if (items.some(x => x.review === e.review)) e = null; }
        items.push(e || G.cours(pick(ids)));
      }
      return shuffle(items).map(asControl);
    }
  }
});
})();

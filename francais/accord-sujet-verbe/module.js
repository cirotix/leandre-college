/* Module : Français · Grammaire « L'accord du verbe avec le sujet » — avec une vraie dictée.
   Sources : trois photos du cahier de Léandre (6 décembre 2026), leçon écrite en rouge :
   - A. Le sujet est un groupe nominal (expansion du nom, adverbe, déterminant indéfini, nom collectif) ;
   - B. Le sujet est un pronom (pronom indéfini, plusieurs personnes, pronom relatif qui) ;
   - C. Le sujet est un verbe à l'infinitif ou une proposition subordonnée ;
   - Bilan (la règle générale et le sujet inversé).
   Toutes les règles en rouge sont dans PAR_COEUR, reprises mot pour mot (orthographe corrigée :
   « peut être inversé, c'est-à-dire placé », « Dans cette forêt poussent », « m'étonne »).
   Les exemples du cahier sont tous dans les phrases de la dictée. Contrôle : mercredi 9 décembre.
   Données + règles ; le moteur est dans lib/revision.js. */
(() => {
"use strict";
const {esc, shuffle, pick, fold} = Revision;

/* ---------- notions ---------- */
const UNITS = [
  {id: "nom", group: "1", name: "Le nom noyau", sub: "L'appartement des voisins est décoré avec goût."},
  {id: "adv", group: "1", name: "Beaucoup de, peu de…", sub: "Peu, beaucoup, plusieurs, trop → pluriel"},
  {id: "det", group: "1", name: "Chaque, aucun, nul…", sub: "Déterminant indéfini → singulier"},
  {id: "coll", group: "1", name: "Les noms collectifs", sub: "Un groupe de, une foule de → singulier ou pluriel"},
  {id: "ind", group: "2", name: "On, rien, personne…", sub: "Pronom indéfini → singulier"},
  {id: "pers", group: "2", name: "Plusieurs personnes", sub: "Paul et moi = nous ; Paul et toi = vous"},
  {id: "qui", group: "2", name: "Le pronom relatif qui", sub: "Toi qui aimes lire…"},
  {id: "inf", group: "3", name: "Infinitif ou proposition", sub: "Manger sainement est conseillé."},
  {id: "inv", group: "3", name: "La règle et le sujet inversé", sub: "Dans cette forêt poussent des arbres…"}
].map(u => Object.assign(u, {tag: u.name}));
const UBY = Object.fromEntries(UNITS.map(u => [u.id, u]));

/* ---------- le « par cœur » : la leçon en rouge du cahier ----------
   trous : mots à écrire au contrôle (accents, articles, pluriel tolérés) ;
   pieges : [morceau de la phrase, remplacement] → une fausse version de même tournure pour le QCM */
const SA = "A · Le sujet est un groupe nominal", SB = "B · Le sujet est un pronom", SC = "C · Infinitif ou proposition", SBIL = "Bilan";
const PAR_COEUR = [
  {id: "pc-nom", n: "nom", source: SA, q: "Quand le GN sujet contient une expansion du nom, avec quel mot s'accorde le verbe ?",
   text: "Quand le GN sujet inclut une expansion du nom, le verbe s'accorde toujours avec le nom noyau.", trous: ["noyau"],
   pieges: [["avec le nom noyau", "avec l'expansion du nom"], ["avec le nom noyau", "avec le nom le plus proche"], ["toujours", "rarement"]]},
  {id: "pc-adv", n: "adv", source: SA, q: "Quand le GN sujet commence par peu, beaucoup, plusieurs ou trop, comment s'accorde le verbe ?",
   text: "Quand le GN sujet commence par un adverbe (peu, beaucoup, plusieurs, trop), le verbe s'accorde à la 3e personne du pluriel.", trous: ["adverbe", "pluriel"],
   pieges: [["du pluriel", "du singulier"], ["à la 3e personne", "à la 1re personne"], ["(peu, beaucoup, plusieurs, trop)", "(chaque, aucun, tel, nul)"]]},
  {id: "pc-det", n: "det", source: SA, q: "Quand le GN sujet commence par chaque, aucun, tel ou nul, comment s'accorde le verbe ?",
   text: "Quand le GN sujet commence par un déterminant indéfini (chaque, aucun(e), tel(le), nul(le)), le verbe s'accorde à la 3e personne du singulier.", trous: ["indéfini", "singulier"],
   pieges: [["du singulier", "du pluriel"], ["(chaque, aucun(e), tel(le), nul(le))", "(peu, beaucoup, plusieurs, trop)"], ["un déterminant indéfini", "un déterminant possessif"]]},
  {id: "pc-coll", n: "coll", source: SA, q: "Quand le GN sujet est un nom collectif (un groupe de, une foule de…), comment s'accorde le verbe ?",
   text: "Quand le GN sujet est un nom collectif (comme un groupe de, une foule de, un ensemble de…), le verbe s'accorde au singulier ou au pluriel.", trous: ["collectif"],
   pieges: [["au singulier ou au pluriel", "seulement au pluriel"], ["au singulier ou au pluriel", "seulement au singulier"], ["un nom collectif", "un nom propre"]]},
  {id: "pc-ind", n: "ind", source: SB, q: "Quand le sujet est on, rien, nul, personne ou chacun, comment s'accorde le verbe ?",
   text: "Quand le sujet est un pronom indéfini (on, rien, nul, personne, chacun), le verbe s'accorde à la 3e personne du singulier.", trous: ["indéfini", "singulier"],
   pieges: [["du singulier", "du pluriel"], ["un pronom indéfini", "un pronom personnel"], ["(on, rien, nul, personne, chacun)", "(je, tu, nous, vous, ils)"]]},
  {id: "pc-pers", n: "pers", source: SB, q: "Quand le sujet se compose de plusieurs personnes, quelle personne l'emporte ?",
   text: "Quand le sujet se compose de plusieurs personnes, la 1re personne l'emporte sur les autres et la 2e personne l'emporte sur la 3e.", trous: ["emporte"],
   pieges: [["la 1re personne l'emporte sur les autres et la 2e personne l'emporte sur la 3e", "la 3e personne l'emporte sur les autres et la 2e personne l'emporte sur la 1re"],
            ["la 2e personne l'emporte sur la 3e", "la 3e personne l'emporte sur la 2e"], ["la 1re personne l'emporte sur les autres", "la dernière personne nommée l'emporte"]]},
  {id: "pc-qui", n: "qui", source: SB, q: "Quand le sujet est le pronom relatif qui, avec quoi s'accorde le verbe ?",
   text: "Quand le sujet est le pronom relatif qui, le verbe de la proposition subordonnée relative s'accorde avec l'antécédent du pronom.", trous: ["antécédent"],
   pieges: [["avec l'antécédent du pronom", "à la 3e personne du singulier"], ["le pronom relatif qui", "le pronom indéfini on"], ["avec l'antécédent du pronom", "avec le sujet de la principale"]]},
  {id: "pc-inf", n: "inf", source: SC, q: "Quand le sujet est un verbe à l'infinitif ou une proposition subordonnée, comment s'accorde le verbe ?",
   text: "Quand le sujet est un verbe à l'infinitif ou une proposition subordonnée, le verbe s'accorde à la 3e personne du singulier.", trous: ["infinitif", "singulier"],
   pieges: [["du singulier", "du pluriel"], ["un verbe à l'infinitif", "un nom collectif"], ["à la 3e personne du singulier", "avec le dernier nom de la proposition"]]},
  {id: "pc-bil", n: "inv", source: SBIL, q: "Quelle est la règle d'accord du verbe ?",
   text: "Le verbe s'accorde toujours avec son sujet en personne et en nombre.", trous: ["personne", "nombre"],
   pieges: [["avec son sujet", "avec son complément"], ["en personne et en nombre", "en genre et en nombre"], ["toujours", "parfois"]]},
  {id: "pc-inv", n: "inv", source: SBIL, q: "Qu'est-ce qu'un sujet inversé ?",
   text: "Le sujet peut être inversé, c'est-à-dire placé après le verbe.", trous: ["inversé", "après"],
   pieges: [["placé après le verbe", "placé avant le verbe"], ["inversé", "supprimé"], ["placé après le verbe", "remplacé par un pronom"]]}
];
const PBY = n => PAR_COEUR.filter(p => p.n === n);

/* ---------- la règle courte, pour « pourquoi ? » ---------- */
const RULE = {
  nom: "Le verbe s'accorde avec le nom noyau du GN sujet.",
  adv: "Le sujet commence par un adverbe (peu, beaucoup…) : 3e personne du pluriel.",
  det: "Le sujet commence par chaque, aucun, tel ou nul : 3e personne du singulier.",
  coll: "Le sujet est un nom collectif : singulier ou pluriel.",
  ind: "Le sujet est un pronom indéfini : 3e personne du singulier.",
  pers: "Plusieurs personnes : la 1re l'emporte sur les autres, la 2e sur la 3e.",
  qui: "Après qui, le verbe s'accorde avec l'antécédent.",
  inf: "Le sujet est un infinitif ou une proposition : 3e personne du singulier.",
  inv: "Le sujet est inversé, placé après le verbe : on accorde quand même avec lui."
};

/* ---------- les phrases de la dictée ----------
   [notion, phrase, infinitif, fausses formes, explication]
   Le verbe à accorder est entre accolades ; {joue|jouent} = les deux sont justes (nom collectif).
   Sujets choisis pour s'entendre sans ambiguïté (pas de « il / ils » devant un verbe qui sonne pareil). */
const S = [
  ["nom", "L'appartement des voisins {est} décoré avec goût.", "être", ["sont", "es"], "Le nom noyau est « appartement » (singulier) : « des voisins » est l'expansion du nom."],
  ["nom", "Les fleurs du jardin {sentent} bon.", "sentir", ["sent", "sente"], "Le nom noyau est « fleurs » (pluriel), pas « jardin »."],
  ["nom", "Le chien de mes cousins {aboie} toute la nuit.", "aboyer", ["aboient", "aboit"], "Le nom noyau est « chien » (singulier), pas « cousins »."],
  ["nom", "Les élèves de cette classe {préparent} une exposition.", "préparer", ["prépare", "préparet"], "Le nom noyau est « élèves » (pluriel), pas « classe »."],
  ["nom", "La lumière des phares {éclaire} la route.", "éclairer", ["éclairent", "éclaires"], "Le nom noyau est « lumière » (singulier), pas « phares »."],
  ["nom", "Le bruit des vagues {berce} les vacanciers.", "bercer", ["bercent", "berces"], "Le nom noyau est « bruit » (singulier), pas « vagues »."],
  ["nom", "Les livres de la bibliothèque {étaient} rangés par auteur.", "être", ["était", "étais"], "Le nom noyau est « livres » (pluriel), pas « bibliothèque »."],
  ["nom", "Le panier de pommes {était} posé sur la table.", "être", ["étaient", "étais"], "Le nom noyau est « panier » (singulier), pas « pommes »."],
  ["nom", "Les joueurs de l'équipe {ont} gagné le match.", "avoir", ["a", "on"], "Le nom noyau est « joueurs » (pluriel), pas « équipe »."],

  ["adv", "Beaucoup de voisins {ont} entendu le bruit.", "avoir", ["a", "on"], "« Beaucoup de » → 3e personne du pluriel."],
  ["adv", "Peu de gens {connaissent} ce chemin.", "connaître", ["connaît", "connait"], "« Peu de » → 3e personne du pluriel."],
  ["adv", "Trop d'élèves {oublient} leurs affaires.", "oublier", ["oublie", "oublis"], "« Trop de » → 3e personne du pluriel."],
  ["adv", "Plusieurs passants {regardaient} la vitrine.", "regarder", ["regardait", "regardais"], "« Plusieurs » → 3e personne du pluriel."],
  ["adv", "Beaucoup de touristes {visitent} ce château chaque été.", "visiter", ["visite", "visites"], "« Beaucoup de » → 3e personne du pluriel."],
  ["adv", "Peu d'enfants {aiment} les épinards.", "aimer", ["aime", "aimes"], "« Peu de » → 3e personne du pluriel."],
  ["adv", "Trop de voitures {passent} dans cette rue.", "passer", ["passe", "passes"], "« Trop de » → 3e personne du pluriel."],
  ["adv", "Plusieurs oiseaux {chantaient} dans l'arbre.", "chanter", ["chantait", "chantais"], "« Plusieurs » → 3e personne du pluriel."],

  ["det", "Aucun argument ne {justifie} cet acte.", "justifier", ["justifient", "justifies"], "« Aucun » → 3e personne du singulier."],
  ["det", "Chaque élève {doit} rendre son devoir.", "devoir", ["doivent", "dois"], "« Chaque » → 3e personne du singulier."],
  ["det", "Chaque joueur {reçoit} un maillot.", "recevoir", ["reçoivent", "reçois"], "« Chaque » → 3e personne du singulier."],
  ["det", "Aucune voiture ne {passait} sur la route.", "passer", ["passaient", "passais"], "« Aucune » → 3e personne du singulier."],
  ["det", "Nulle trace de pas n'{était} visible.", "être", ["étaient", "étais"], "« Nulle » → 3e personne du singulier."],
  ["det", "Chaque enfant {range} sa chambre le soir.", "ranger", ["rangent", "ranges"], "« Chaque » → 3e personne du singulier."],
  ["det", "Aucun bruit ne {venait} de la maison.", "venir", ["venaient", "venais"], "« Aucun » → 3e personne du singulier."],
  ["det", "Chaque saison {apporte} ses couleurs.", "apporter", ["apportent", "apportes"], "« Chaque » → 3e personne du singulier."],

  ["coll", "Un groupe d'élèves {joue|jouent} dans la cour.", "jouer", ["jouons", "jouez"], "« Un groupe de » est un nom collectif : singulier ou pluriel."],
  ["coll", "Une foule de supporters {attendait|attendaient} les joueurs.", "attendre", ["attendions", "attendiez"], "« Une foule de » est un nom collectif : singulier ou pluriel."],
  ["coll", "Un ensemble de documents {montre|montrent} son innocence.", "montrer", ["montrons", "montrez"], "« Un ensemble de » est un nom collectif : singulier ou pluriel."],
  ["coll", "Une bande d'amis {chante|chantent} sous la fenêtre.", "chanter", ["chantons", "chantez"], "« Une bande de » est un nom collectif : singulier ou pluriel."],
  ["coll", "Une troupe de comédiens {présente|présentent} un spectacle.", "présenter", ["présentons", "présentez"], "« Une troupe de » est un nom collectif : singulier ou pluriel."],
  ["coll", "Un troupeau de moutons {traverse|traversent} la route.", "traverser", ["traversons", "traversez"], "« Un troupeau de » est un nom collectif : singulier ou pluriel."],
  ["coll", "Une nuée d'oiseaux {survole|survolent} le lac.", "survoler", ["survolons", "survolez"], "« Une nuée de » est un nom collectif : singulier ou pluriel."],

  ["ind", "Nul n'{est} censé ignorer la loi.", "être", ["sont", "es"], "« Nul » est un pronom indéfini → 3e personne du singulier."],
  ["ind", "Rien ne vous {excuse}.", "excuser", ["excusez", "excuses"], "« Rien » est le sujet (pronom indéfini) → 3e personne du singulier. « vous » est complément, pas sujet !"],
  ["ind", "Personne ne {sait} la réponse.", "savoir", ["savent", "sais"], "« Personne » est un pronom indéfini → 3e personne du singulier."],
  ["ind", "Chacun {fait} ses devoirs.", "faire", ["font", "fais"], "« Chacun » est un pronom indéfini → 3e personne du singulier."],
  ["ind", "On {entend} la mer depuis la chambre.", "entendre", ["entendent", "entends"], "« On » est un pronom indéfini → 3e personne du singulier."],
  ["ind", "Rien ne {change} dans ce village.", "changer", ["changent", "changes"], "« Rien » est un pronom indéfini → 3e personne du singulier."],
  ["ind", "Personne n'{avait} vu le voleur.", "avoir", ["avaient", "avais"], "« Personne » est un pronom indéfini → 3e personne du singulier."],
  ["ind", "Chacun de nous {doit} participer.", "devoir", ["devons", "doivent"], "Le sujet est « chacun » (pronom indéfini), pas « nous » → 3e personne du singulier."],
  ["ind", "Chacune des filles {a} reçu un prix.", "avoir", ["ont", "à"], "Le sujet est « chacune » (pronom indéfini), pas « filles » → 3e personne du singulier."],

  ["pers", "Paul et moi {partons} en Angleterre.", "partir", ["partent", "part"], "Paul et moi = nous : la 1re personne l'emporte."],
  ["pers", "Paul et toi {avez} visité ce musée.", "avoir", ["ont", "as"], "Paul et toi = vous : la 2e personne l'emporte sur la 3e."],
  ["pers", "Ma sœur et moi {jouons} au tennis.", "jouer", ["jouent", "joue"], "Ma sœur et moi = nous : la 1re personne l'emporte."],
  ["pers", "Toi et moi {irons} au cinéma.", "aller", ["iront", "irez"], "Toi et moi = nous : la 1re personne l'emporte sur les autres."],
  ["pers", "Ton frère et toi {êtes} invités.", "être", ["sont", "es"], "Ton frère et toi = vous : la 2e personne l'emporte sur la 3e."],
  ["pers", "Lucas, Emma et moi {préparons} un exposé.", "préparer", ["préparent", "prépare"], "Lucas, Emma et moi = nous : la 1re personne l'emporte."],
  ["pers", "Toi et ta cousine {viendrez} demain.", "venir", ["viendront", "viendras"], "Toi et ta cousine = vous : la 2e personne l'emporte sur la 3e."],
  ["pers", "Mes parents et moi {habitons} à Paris.", "habiter", ["habitent", "habite"], "Mes parents et moi = nous : la 1re personne l'emporte."],
  ["pers", "Lui et toi {aviez} raison.", "avoir", ["avaient", "avait"], "Lui et toi = vous : la 2e personne l'emporte sur la 3e."],

  ["qui", "Toi qui {aimes} lire, connais-tu ce livre ?", "aimer", ["aime", "aiment"], "L'antécédent de « qui » est « toi » → 2e personne du singulier."],
  ["qui", "C'est moi qui {ai} gagné.", "avoir", ["a", "as"], "L'antécédent de « qui » est « moi » → 1re personne : j'ai gagné."],
  ["qui", "C'est toi qui {as} raison.", "avoir", ["a", "ai"], "L'antécédent de « qui » est « toi » → 2e personne : tu as raison."],
  ["qui", "Les enfants qui {jouent} dans le parc sont mes voisins.", "jouer", ["joue", "joues"], "L'antécédent de « qui » est « enfants » → 3e personne du pluriel."],
  ["qui", "Nous qui {aimons} la nature, nous protégeons la forêt.", "aimer", ["aiment", "aime"], "L'antécédent de « qui » est « nous » → 1re personne du pluriel."],
  ["qui", "C'est nous qui {avons} préparé le gâteau.", "avoir", ["ont", "a"], "L'antécédent de « qui » est « nous » → 1re personne du pluriel."],
  ["qui", "Vous qui {connaissez} la route, guidez-nous.", "connaître", ["connaissent", "connaît"], "L'antécédent de « qui » est « vous » → 2e personne du pluriel."],
  ["qui", "Le chat qui {dort} sur le canapé s'appelle Félix.", "dormir", ["dorment", "dors"], "L'antécédent de « qui » est « chat » → 3e personne du singulier."],
  ["qui", "Ce sont mes amis qui {ont} organisé la fête.", "avoir", ["a", "avons"], "L'antécédent de « qui » est « amis » → 3e personne du pluriel."],

  ["inf", "Manger sainement {est} conseillé.", "être", ["sont", "es"], "Le sujet est un verbe à l'infinitif (« manger sainement ») → 3e personne du singulier."],
  ["inf", "Qu'il soit en retard m'{étonne} beaucoup.", "étonner", ["étonnent", "étonnes"], "Le sujet est une proposition (« qu'il soit en retard ») → 3e personne du singulier."],
  ["inf", "Lire des romans {développe} l'imagination.", "développer", ["développent", "développes"], "Le sujet est un infinitif (« lire des romans ») → 3e personne du singulier, même si « romans » est au pluriel."],
  ["inf", "Faire du sport tous les jours {rend} plus fort.", "rendre", ["rendent", "rends"], "Le sujet est un infinitif (« faire du sport ») → 3e personne du singulier."],
  ["inf", "Que vous partiez si tôt me {surprend}.", "surprendre", ["surprenez", "surprennent"], "Le sujet est la proposition « que vous partiez si tôt » → 3e personne du singulier (pas « vous » !)."],
  ["inf", "Voyager avec des amis {était} son rêve.", "être", ["étaient", "étais"], "Le sujet est un infinitif (« voyager avec des amis ») → 3e personne du singulier."],
  ["inf", "Ranger ses affaires {prend} du temps.", "prendre", ["prennent", "prends"], "Le sujet est un infinitif (« ranger ses affaires ») → 3e personne du singulier."],
  ["inf", "Que les élèves travaillent bien {fait} plaisir aux professeurs.", "faire", ["font", "fais"], "Le sujet est une proposition (« que les élèves travaillent bien ») → 3e personne du singulier."],
  ["inf", "Écouter les autres {demande} de la patience.", "demander", ["demandent", "demandes"], "Le sujet est un infinitif (« écouter les autres ») → 3e personne du singulier."],

  ["inv", "Dans cette forêt {poussent} des arbres venus du monde entier.", "pousser", ["pousse", "pousses"], "Sujet inversé : qui est-ce qui pousse ? « des arbres » (pluriel), placé après le verbe."],
  ["inv", "Sur la colline se {dressaient} trois moulins.", "se dresser", ["dressait", "dressais"], "Sujet inversé : qui est-ce qui se dressait ? « trois moulins » (pluriel)."],
  ["inv", "Au fond du jardin {coule} une petite rivière.", "couler", ["coulent", "coules"], "Sujet inversé : qui est-ce qui coule ? « une petite rivière » (singulier)."],
  ["inv", "Que {font} tes parents ce week-end ?", "faire", ["fait", "fais"], "Sujet inversé : « tes parents » (pluriel), placé après le verbe."],
  ["inv", "Où {sont} passés mes ciseaux ?", "être", ["est", "es"], "Sujet inversé : « mes ciseaux » (pluriel), placé après le verbe."],
  ["inv", "Dans le ciel {brillaient} mille étoiles.", "briller", ["brillait", "brillais"], "Sujet inversé : qui est-ce qui brillait ? « mille étoiles » (pluriel)."],
  ["inv", "Sur la place se {trouvent} deux fontaines.", "se trouver", ["trouve", "trouves"], "Sujet inversé : qui est-ce qui se trouve sur la place ? « deux fontaines » (pluriel)."],
  ["inv", "À l'entrée du parc {attendaient} les parents des élèves.", "attendre", ["attendait", "attendais"], "Sujet inversé : qui est-ce qui attendait ? « les parents » (pluriel)."]
].map(([n, s, inf, faux, why], i) => {
  const m = s.match(/\{([^}]+)\}/), forms = m[1].split("|");
  return {i, n, s, inf, faux, why, forms,
    plain: s.replace(/\{([^}|]+)(\|[^}]+)?\}/g, "$1"),                                     // la phrase lue
    shown: s.replace(/\{([^}]+)\}/g, (_, f) => f.split("|").join(" (ou ") + (f.includes("|") ? ")" : "")),   // la phrase corrigée
    blank: s.replace(/\{[^}]+\}/, "___")};
});
const SBY = n => S.filter(x => x.n === n);

/* ---------- comparer la dictée à la phrase ---------- */
const lowq = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, " ").trim();
const fd = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/œ/g, "oe").replace(/æ/g, "ae");
const words = s => lowq(s).replace(/[«»"“”.,;:!?…()]/g, " ").replace(/'/g, "' ").split(/\s+/).map(w => w.replace(/^-+|-+$/g, "")).filter(Boolean);
/* les mots attendus : {forms (minuscules), verb} */
function target(x){
  const out = [];
  x.s.split(/(\{[^}]+\})/).forEach(part => {
    if (!part) return;
    if (part[0] === "{") out.push({forms: part.slice(1, -1).split("|").map(lowq), verb: true});
    else words(part).forEach(w => out.push({forms: [w], verb: false}));
  });
  return out;
}
/* alignement mot à mot (plus longue sous-suite commune, accents ignorés), puis verdict sur le verbe */
function analyse(x, typed){
  const T = target(x), U = words(typed), n = T.length, m = U.length;
  const eq = (i, j) => T[i].forms.some(f => fd(f) === fd(U[j]));
  const L = Array.from({length: n + 1}, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = eq(i, j) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const pairs = [];
  for (let i = 0, j = 0; i < n && j < m;) { if (eq(i, j)) { pairs.push([i, j]); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  pairs.push([n, m]);
  const res = {verbOk: true, verb: [], other: [], perfect: true};
  let pi = 0, pj = 0;
  for (const [i, j] of pairs) {
    const tg = T.slice(pi, i), ug = U.slice(pj, j).join(" ").replace(/' /g, "'");
    if (tg.length || ug) {
      res.perfect = false;
      const v = tg.find(t => t.verb);
      if (v) { res.verbOk = false; res.verb.push({good: v.forms, wrote: ug}); }
      else res.other.push({good: tg.map(t => t.forms[0]).join(" ").replace(/' /g, "'"), wrote: ug});
    }
    if (i < n) {   // mot aligné : l'orthographe exacte (accents) compte
      const t = T[i], u = U[j];
      if (!t.forms.includes(u)) {
        res.perfect = false;
        const accentOnly = u === fd(u);   // l'élève a seulement oublié un accent
        if (t.verb) { if (accentOnly) res.verb.push({good: t.forms, wrote: u, accent: true}); else { res.verbOk = false; res.verb.push({good: t.forms, wrote: u}); } }
        else res.other.push({good: t.forms[0], wrote: u, accent: accentOnly});
      }
    }
    pi = i + 1; pj = j + 1;
  }
  return res;
}

/* ---------- outils ---------- */
const clean = s => fold(lowq(s)).replace(/-/g, " ").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const noArt = s => s.replace(/^(l|le|la|les|un|une|des|d|de|du) /, "").replace(/s$/, "");
const trouOk = (t, v) => { const a = clean(String(v).replace(/'/g, "' ")), g = clean(t); return !!a && noArt(a) === noArt(g); };
const strip = h => String(h).replace(/<[^>]+>/g, "").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const tagOf = n => `<span class="tag ${UBY[n].group === "1" ? "l1" : UBY[n].group === "2" ? "l2" : "l3"}">${esc(UBY[n].name)}</span>`;
const rev = (n, q, a) => `${tagOf(n)}<span class="q">${esc(q)}</span><span>Réponse : <b>${esc(a)}</b></span>`;
const box = html => `<div class="steps"><p class="concl">${html}</p></div>`;
const wordRe = w => new RegExp(`(^|[^\\p{L}\\d])(${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})(?=[^\\p{L}\\d]|$)`, "gu");
const pcLabel = p => `<span class="label">À savoir par cœur · ${esc(p.source)}</span>`;
const pcOf = n => PBY(n).find(p => p.id !== "pc-bil") || PBY(n)[0];
const hiVerb = x => esc(x.s.replace(/\{([^}]+)\}/, "\u0001$1\u0002")).replace(/\u0001([^\u0002]+)\u0002/, (_, f) => f.split("|").map(v => `<b>${v}</b>`).join(" (ou ") + (f.includes("|") ? ")" : ""));
const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;

/* ---------- générateurs : {n, prompt, opts | fields, explain, review, redo} ---------- */
const G = {
  parcoeur(n){
    const p = pick(PBY(n)), tr = [...new Set(p.pieges.map(([a, b]) => p.text.replace(a, b)))].filter(t => t !== p.text);
    return {n, prompt: `${pcLabel(p)}<br>${esc(p.q)}`, wide: true,
      opts: shuffle([{t: p.text, ok: true}, ...tr.map(t => ({t, ok: false}))]),
      explain: "La bonne réponse est la phrase du cours, mot pour mot : c'est elle qu'il faut savoir redire.",
      review: rev(n, p.q, p.text), redo: () => G.parcoeur(n)};
  },
  trous(n, p0){
    const p = p0 || pick(PBY(n)), tr = p.trous;
    let html = esc(p.text), all = esc(p.text);
    tr.forEach((t, i) => {
      const w = esc(t);
      html = html.replace(wordRe(w), `$1<b class="blank">…(${i + 1})…</b>`);
      all = all.replace(wordRe(w), `$1<b>${w}</b>`);
    });
    return {n, prompt: `${pcLabel(p)}<br>Complète la phrase du cours :<br><span class="q">${html}</span>`, wide: true,
      fields: tr.map((t, i) => ({label: tr.length > 1 ? `Mot ${i + 1}` : "Le mot", lang: "fr", check: v => { const ok = trouOk(t, v); return {ok, fix: ok ? "✓" : `→ ${t}`}; }})),
      explain: all, review: rev(n, p.q, p.text), redo: () => G.trous(n)};
  },
  /* choisir la bonne forme dans la phrase */
  forme(n){
    const x = pick(SBY(n));
    const base = {n, prompt: `Complète :<br><span class="q">« ${esc(x.blank)} »</span> <i>(${esc(x.inf)})</i>`,
      explain: `${hiVerb(x)}<br>${esc(x.why)}`, review: rev(n, x.blank + " (" + x.inf + ")", x.forms.join(" ou ")), redo: () => G.forme(n)};
    if (x.forms.length > 1) return Object.assign(base, {prompt: base.prompt + "<br>Quelle orthographe est possible ?", wide: true,
      opts: shuffle([{t: `${x.forms[0]} ou ${x.forms[1]} : les deux sont justes`, ok: true}, {t: `${x.forms[0]} seulement`, ok: false},
        {t: `${x.forms[1]} seulement`, ok: false}, {t: `${x.faux[0]} seulement`, ok: false}])});
    return Object.assign(base, {opts: shuffle([{t: x.forms[0], ok: true}, ...x.faux.slice(0, 3).map(t => ({t, ok: false}))])});
  },
  /* pourquoi cet accord ? */
  regle(n){
    const x = pick(SBY(n)), others = shuffle(Object.keys(RULE).filter(k => k !== n && !(n === "inv" && k === "nom"))).slice(0, 3);
    return {n, prompt: `Pourquoi écrit-on <b>« ${esc(x.forms.join(" » ou « "))} »</b> ?<br><span class="q">« ${esc(x.shown)} »</span>`, wide: true,
      opts: shuffle([{t: RULE[n], ok: true}, ...others.map(k => ({t: RULE[k], ok: false}))]),
      explain: `${esc(x.why)}<br><i>${esc(pcOf(n).text)}</i>`, review: rev(n, "Pourquoi « " + x.forms[0] + " » dans : " + x.plain, RULE[n]), redo: () => G.regle(n)};
  },
  vf(n){
    const pool = VF.filter(v => v[2] === n);
    if (!pool.length) return null;
    const [s, truth, , why] = pick(pool);
    return {n, prompt: `Vrai ou faux ?<br><b>${esc(s)}</b>`, opts: [{t: "Vrai", ok: truth}, {t: "Faux", ok: !truth}], explain: esc(why),
      review: rev(n, s, truth ? "Vrai" : "Faux"), redo: () => G.vf(n)};
  },
  /* LA DICTÉE : écouter la phrase et l'écrire en entier ; on note l'accord du verbe */
  dictee(n, avoid){
    const pool = SBY(n).filter(x => x.i !== avoid), x = pick(pool.length ? pool : SBY(n));
    const st = {};
    const say = x.plain;
    const prompt = `<span class="label">Dictée</span><br>Écoute la phrase, puis écris-la <b>en entier</b>. Tu peux la réécouter autant de fois que tu veux.<br>` +
      (canSpeak ? Revision.speakBtn(say, "fr-FR") : "") +
      (canSpeak ? "" : `<details><summary>Pas de son ? Affiche la phrase</summary><p class="q">${esc(say)}</p></details>`);
    return {n, prompt, dictee: x, wide: true,
      fields: [{label: "Ta phrase", lang: "fr", check: v => {
        const r = st.r = analyse(x, v);
        return {ok: r.verbOk, fix: r.perfect ? "✓ Parfait, sans aucune faute !" : r.verbOk ? "✓ Verbe bien accordé" : `→ ${x.shown}`};
      }}],
      correction: () => {
        const r = st.r;
        if (!r) return "";
        const lines = [];
        r.verb.forEach(v => {
          if (v.accent) lines.push(`Ton verbe est bien accordé, mais attention à l'accent : <b>${esc(v.good[0])}</b>.`);
          else lines.push(v.wrote ? `Tu as écrit <s>${esc(v.wrote)}</s> : il fallait <b>${esc(v.good.join(" » ou « "))}</b>.` : `Il manque le verbe <b>${esc(v.good[0])}</b>.`);
        });
        const oth = r.other.slice(0, 3).map(o => o.accent ? `<b>${esc(o.good)}</b> (accent)` : o.wrote ? `<s>${esc(o.wrote)}</s> → <b>${esc(o.good)}</b>` : `il manque <b>${esc(o.good)}</b>`);
        if (oth.length) lines.push(`Autres fautes (elles ne comptent pas ici, mais regarde-les) : ${oth.join(" ; ")}.`);
        return `<p class="label" style="margin-top:4px">Correction</p>${box(`${hiVerb(x)}<br>${lines.map(l => l + "<br>").join("")}${esc(x.why)}`)}`;
      },
      review: rev(n, "Dictée : " + x.plain, x.forms.join(" ou ")), redo: () => G.dictee(n, x.i)};
  }
};

/* ---------- vrai / faux ---------- */
const VF = [
  ["Dans « Les fleurs du jardin sentent bon », le verbe s'accorde avec « jardin ».", false, "nom", "Non : avec le nom noyau « fleurs ». « du jardin » est l'expansion du nom."],
  ["Le verbe s'accorde avec le nom le plus proche de lui.", false, "nom", "Non : il s'accorde avec le nom noyau du GN sujet, même s'il est loin du verbe."],
  ["Après « beaucoup de », le verbe se met à la 3e personne du pluriel.", true, "adv", "Oui : Beaucoup de voisins ont entendu le bruit."],
  ["On écrit : « Peu de gens connaît ce chemin. »", false, "adv", "Non : « peu de » → pluriel : Peu de gens connaissent ce chemin."],
  ["Après « chaque », le verbe se met au singulier.", true, "det", "Oui : Chaque élève doit rendre son devoir."],
  ["On écrit : « Aucun argument ne justifient cet acte. »", false, "det", "Non : « aucun » → singulier : Aucun argument ne justifie cet acte."],
  ["« Un groupe d'élèves jouent dans la cour » est juste.", true, "coll", "Oui : avec un nom collectif, le singulier (joue) et le pluriel (jouent) sont justes."],
  ["Avec un nom collectif, seul le pluriel est juste.", false, "coll", "Non : le verbe s'accorde au singulier ou au pluriel."],
  ["« On » est un pronom indéfini : le verbe est à la 3e personne du singulier.", true, "ind", "Oui : on entend, on était."],
  ["Dans « Rien ne vous excuse », le sujet est « vous ».", false, "ind", "Non : le sujet est « rien » ; « vous » est un complément. D'où « excuse »."],
  ["« Paul et moi » se remplace par « nous ».", true, "pers", "Oui : la 1re personne l'emporte : Paul et moi partons."],
  ["« Paul et toi » se remplace par « ils ».", false, "pers", "Non : par « vous » (la 2e personne l'emporte sur la 3e) : Paul et toi avez visité ce musée."],
  ["On écrit : « C'est moi qui a gagné. »", false, "qui", "Non : l'antécédent de qui est « moi » → C'est moi qui ai gagné."],
  ["Après « qui », le verbe s'accorde avec l'antécédent du pronom.", true, "qui", "Oui : Toi qui aimes lire…"],
  ["Quand le sujet est un verbe à l'infinitif, le verbe se met au pluriel.", false, "inf", "Non : à la 3e personne du singulier : Manger sainement est conseillé."],
  ["Un sujet inversé est placé après le verbe.", true, "inv", "Oui : Dans cette forêt poussent des arbres venus du monde entier."],
  ["Le verbe s'accorde avec son sujet en genre et en nombre.", false, "inv", "Non : en personne et en nombre. (En genre, c'est l'adjectif ou le participe.)"]
];

/* ---------- rédaction ---------- */
const REDAC = [
  {id: "jules", unit: "inv", titre: "Corrige la dictée de Jules",
   doc: `<p>Jules a écrit :<br><i>« Beaucoup de spectateurs attendait devant le théâtre. Chaque enfant tenaient un billet. C'est moi qui a ouvert la porte. Dans la salle brillait des lustres immenses. »</i></p>`,
   consigne: `<p>Trouve les <b>quatre verbes mal accordés</b>, corrige-les et explique chaque fois <b>la règle</b> avec les mots du cours.</p>`,
   modele: "1. « attendait » → « attendaient » : le GN sujet commence par l'adverbe « beaucoup de », le verbe s'accorde à la 3e personne du pluriel. 2. « tenaient » → « tenait » : le GN sujet commence par le déterminant indéfini « chaque », le verbe s'accorde à la 3e personne du singulier. 3. « a » → « ai » : le sujet est le pronom relatif qui, le verbe s'accorde avec l'antécédent « moi » (1re personne). 4. « brillait » → « brillaient » : le sujet « des lustres immenses » est inversé, placé après le verbe ; il est au pluriel.",
   criteres: [
     {t: "Corrige « attendait » en « attendaient » et explique que « beaucoup de » impose la 3e personne du pluriel", pts: 1},
     {t: "Corrige « tenaient » en « tenait » et explique que « chaque » impose la 3e personne du singulier", pts: 1},
     {t: "Corrige « a » en « ai » et explique que le verbe après « qui » s'accorde avec l'antécédent « moi »", pts: 1},
     {t: "Corrige « brillait » en « brillaient » et explique que le sujet « des lustres » est inversé (placé après le verbe)", pts: 1}]},
  {id: "justifie", unit: "pers", titre: "Justifie les accords",
   doc: `<p><i>« Ma sœur et moi partons en colonie. Un groupe d'enfants nous attend à la gare. Personne ne connaît encore les moniteurs. »</i></p>`,
   consigne: `<p>Pour chacun des trois verbes <b>partons</b>, <b>attend</b> et <b>connaît</b>, donne son <b>sujet</b> et explique son accord avec <b>la règle du cours</b>.</p>`,
   modele: "« partons » : le sujet est « ma sœur et moi » ; quand le sujet se compose de plusieurs personnes, la 1re personne l'emporte sur les autres, donc nous partons. « attend » : le sujet est « un groupe d'enfants », un nom collectif ; le verbe peut s'accorder au singulier ou au pluriel (attend ou attendent). « connaît » : le sujet est « personne », un pronom indéfini ; le verbe s'accorde à la 3e personne du singulier.",
   criteres: [
     {t: "Donne le bon sujet de chaque verbe : ma sœur et moi, un groupe d'enfants, personne", pts: 1},
     {t: "Explique « partons » : plusieurs personnes, la 1re personne l'emporte (= nous)", pts: 1},
     {t: "Explique « attend » : nom collectif, singulier ou pluriel possibles", pts: 1},
     {t: "Explique « connaît » : pronom indéfini, 3e personne du singulier", pts: 1}]}
];

/* ---------- les règles en un coup d'œil (accueil du module) ---------- */
function overview(){
  const ex = {nom: "L'appartement des voisins <b>est</b> décoré.", adv: "Beaucoup de voisins <b>ont</b> entendu.", det: "Aucun argument ne <b>justifie</b> cet acte.",
    coll: "Un groupe d'élèves <b>joue</b> / <b>jouent</b>.", ind: "Nul n'<b>est</b> censé ignorer la loi.", pers: "Paul et moi <b>partons</b>. Paul et toi <b>avez</b> visité.",
    qui: "Toi qui <b>aimes</b> lire…", inf: "Manger sainement <b>est</b> conseillé.", inv: "Dans cette forêt <b>poussent</b> des arbres."};
  return `<div class="sec-h"><p class="label">Les règles en un coup d'œil</p></div><div class="steps">${UNITS.map(u =>
    `<p>${tagOf(u.id)} ${esc(RULE[u.id])}<br><i>${ex[u.id]}</i></p>`).join("")}</div>`;
}

/* ---------- passage au moteur ---------- */
const asQuiz = e => ({unit: UBY[e.n], key: strip(e.review), prompt: e.prompt, wide: e.wide, opts: e.opts,
  feedback: () => box(e.explain), review: e.review});
const asControl = e => Object.assign({unit: UBY[e.n], prompt: e.prompt, wide: e.wide, review: e.review,
  correction: e.correction || (() => e.explain ? `<p class="label" style="margin-top:4px">Correction</p>${box(e.explain)}` : ""), redo: () => asControl(e.redo())},
  e.fields ? {kind: "fields", fields: e.fields} : {kind: "choice", opts: e.opts});

const card = (n, front, back, label) => ({unit: UBY[n],
  front: `<div class="fbody">${label ? `<span class="label">${esc(label)}</span>` : ""}<span class="card-q">${front}</span><span class="hint">Touche la carte pour voir la réponse</span></div>`,
  back: `<div class="fbody left"><span class="card-a">${back}</span></div>`});
const COURS_CARDS = [
  ["nom", "Comment trouver le nom noyau d'un GN sujet ?", "On enlève l'expansion du nom : L'appartement <s>des voisins</s> est décoré. Il reste le nom noyau : « appartement »."],
  ["adv", "Cite les quatre mots du cours qui mettent le verbe au pluriel.", "peu, beaucoup, plusieurs, trop<br><i>Peu de gens connaissent ce chemin.</i>"],
  ["det", "Cite les quatre déterminants qui mettent le verbe au singulier.", "chaque, aucun(e), tel(le), nul(le)<br><i>Chaque élève doit rendre son devoir.</i>"],
  ["coll", "Donne trois noms collectifs du cours.", "un groupe de, une foule de, un ensemble de…<br><i>Un groupe d'élèves joue (ou jouent) dans la cour.</i>"],
  ["ind", "Cite les cinq pronoms indéfinis du cours.", "on, rien, nul, personne, chacun<br><i>Rien ne vous excuse.</i>"],
  ["pers", "Par quel pronom remplacer « Paul et moi » ? Et « Paul et toi » ?", "Paul et moi = <b>nous</b> (Paul et moi partons).<br>Paul et toi = <b>vous</b> (Paul et toi avez visité ce musée)."],
  ["qui", "« C'est moi qui … gagné » : a ou ai ?", "<b>ai</b> : l'antécédent de qui est « moi » → C'est moi qui ai gagné."],
  ["inv", "Comment trouver un sujet inversé ?", "On pose la question « Qui est-ce qui ? » devant le verbe : qui est-ce qui pousse ? → des arbres. Donc : poussent."]
];
/* deux phrases d'exemple par notion, toujours les mêmes (le recto sert d'identifiant à la carte) */
const EX_CARDS = UNITS.flatMap(u => SBY(u.id).slice(0, 2));

Revision.start({
  key: "leandre-francais-accord-sujet-verbe-v1",
  title: "L'accord du verbe avec le sujet",
  subtitle: "Les règles et la dictée",
  eyebrow: "Français · Grammaire",
  hand: "Le verbe s'accorde toujours avec son sujet !",
  countdown: {date: "2026-12-09", label: "mercredi 9 décembre"},
  groups: {
    "1": {name: "A. Le sujet est un groupe nominal", cls: "l1", filter: "Groupe nominal"},
    "2": {name: "B. Le sujet est un pronom", cls: "l2", filter: "Pronom"},
    "3": {name: "C. Infinitif, proposition et bilan", cls: "l3", filter: "Infinitif et bilan"}
  },
  redaction: {items: REDAC, text: "2 sujets : corriger la dictée de Jules et justifier des accords avec les règles du cours."},
  units: UNITS,
  allLabel: () => "Toute la leçon",
  mastery: {max: 5, noun: "règles", feminine: true, help: "Une pastille se remplit à chaque bonne réponse au contrôle et se vide à chaque erreur. Cinq pastilles : règle maîtrisée."},
  modes: {
    cards: ["la leçon", "Les règles en rouge du cahier à savoir par cœur, puis des exemples."],
    quiz: ["10 questions", "Choisir la bonne forme du verbe, trouver la règle qui s'applique, réciter la leçon."],
    control: ["dictée sur 20", "La tablette te dicte des phrases : tu les écris en entier. Puis quelques phrases du cours à compléter."]
  },
  overview,
  cards: pool => {
    const ids = pool.map(u => u.id);
    const out = PAR_COEUR.filter(p => ids.includes(p.n)).map(p => card(p.n, esc(p.q), esc(p.text), `À savoir par cœur · ${p.source}`));
    out.push(...COURS_CARDS.filter(c => ids.includes(c[0])).map(([n, f, b]) => card(n, esc(f), b)));
    out.push(...EX_CARDS.filter(x => ids.includes(x.n)).map(x => card(x.n, `Complète : « ${esc(x.blank)} » <i>(${esc(x.inf)})</i>`, `${hiVerb(x)}<br>${esc(x.why)}`, "Exemple")));
    return out;
  },
  quiz: {count: 10, make: (pool, R, i) => {
    const n = R.weighted(pool).id;
    if (i % 5 < 2) return asQuiz(G.parcoeur(n));   // 4 questions sur 10 sur le « par cœur »
    const k = pick(["forme", "forme", "regle", "vf"]);
    return asQuiz(G[k](n) || G.forme(n));
  }},
  control: {
    lead: "12 questions : 9 phrases en dictée (la tablette les lit, tu les écris en entier), puis 3 phrases du cours à compléter.",
    note: "Dans la dictée, c'est l'accord du verbe qui compte : un verbe mal accordé = faux. Les autres fautes sont montrées mais ne comptent pas. Monte le son ! Sur la tablette, laisse le doigt appuyé sur une lettre pour trouver ses accents.",
    size: () => 12,
    build: (pool, R) => {
      const ids = pool.map(u => u.id), items = [];
      const add = e => { if (!e || items.some(x => strip(x.review) === strip(e.review))) return false; items.push(e); return true; };
      const pcs = shuffle(PAR_COEUR.filter(p => ids.includes(p.n)));
      for (const p of pcs) { if (items.length >= 3) break; add(G.trous(p.n, p)); }
      const nT = items.length, dict = [];
      for (const n of shuffle(ids)) { if (dict.length >= 9) break; const e = G.dictee(n); if (add(e)) dict.push(e); }
      let guard = 0;
      while (items.length < nT + 9 && guard++ < 200) add(G.dictee(R.weighted(pool).id));
      while (items.length < 12) add(G.dictee(pick(ids))) || items.push(G.dictee(pick(ids)));
      return [...items.slice(nT), ...items.slice(0, nT)].map(asControl);   // la dictée d'abord, puis le cours
    }
  }
});
})();

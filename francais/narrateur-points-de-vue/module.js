/* Module : Français · « Le narrateur et les points de vue » (le récit, la 1re et la 3e personne, points de vue omniscient,
   interne et externe).
   Sources : cahier de Léandre, 3 photos (décembre 2026) —
   - page « Bilan » écrite en rouge : toute la page est à savoir, reprise mot pour mot dans parCoeur (10 phrases) ;
   - page « Suites des exercices » (exercices I, II et III avec les corrections du professeur) : les textes des exercices
     ne sont pas photographiés, les extraits du module sont donc écrits pour l'occasion, sur le modèle de l'exercice III
     (nommer le point de vue et justifier).
   Corrigé par rapport au cahier : « peut rester » (cahier : « peu »), « connaît tout de la situation » (mot oublié),
   « en sait plus que les personnages » (verbe oublié), « regard » (cahier : « regaas »), « de façon objective »
   (cahier : « de façons objectives »), « sans que le lecteur ait » (le « ne » explétif est retiré), abréviations écrites en entier.
   Module « leçon » piloté par les données : lib/lesson.js construit cartes, quiz, contrôle et rédaction. */
(() => {
"use strict";

const OMNI = "le point de vue omniscient", INT = "le point de vue interne", EXT = "le point de vue externe";

Revision.lesson({
  key: "leandre-francais-narrateur-points-de-vue-v1",
  titre: "Le narrateur et les points de vue",
  sousTitre: "Qui raconte ? Que sait-il ? Omniscient, interne, externe",
  surtitre: "Français · Le récit",
  note: "Qui raconte, et que sait-il ?",

  parties: [
    {id: "1", nom: "Le récit et le narrateur", filtre: "Le narrateur"},
    {id: "2", nom: "Les trois points de vue", filtre: "Points de vue"}
  ],
  notions: [
    {id: "recit",     partie: "1", nom: "Le récit et le narrateur", detail: "Un texte qui rapporte une histoire, raconté par le narrateur"},
    {id: "personne",  partie: "1", nom: "1re ou 3e personne", detail: "Narrateur personnage (je, nous) ou extérieur (il, lui, eux)"},
    {id: "pdv",       partie: "2", nom: "Qu'est-ce qu'un point de vue ?", detail: "Trois manières de raconter, selon la position du narrateur"},
    {id: "omni",      partie: "2", nom: "Le point de vue omniscient", detail: "Le narrateur sait tout : passé, avenir, plusieurs lieux, toutes les pensées"},
    {id: "interne",   partie: "2", nom: "Le point de vue interne", detail: "Le narrateur en sait autant qu'un personnage : son regard"},
    {id: "externe",   partie: "2", nom: "Le point de vue externe", detail: "Le narrateur en dit moins : un témoin, comme une caméra"},
    {id: "reconnaitre", partie: "2", nom: "Reconnaître le point de vue", detail: "Les indices dans un extrait et la justification"}
  ],

  /* ---------- le « par cœur » : le bilan écrit en rouge, mot pour mot ---------- */
  parCoeur: [
    {id: "pc-recit", notion: "recit", source: "Bilan",
     question: "Qu'appelle-t-on un récit, et qui le raconte ?",
     phrase: "On appelle récit un texte rapportant une histoire. C'est le narrateur qui a la charge de la raconter.",
     motsCles: ["récit", "histoire", "narrateur"],
     pieges: ["On appelle récit un texte rapportant une histoire. C'est l'auteur qui a la charge de la raconter.",
              "On appelle récit un texte décrivant un paysage. C'est le narrateur qui a la charge de le décrire.",
              "On appelle récit un texte rapportant une histoire. C'est le lecteur qui a la charge de la raconter."]},
    {id: "pc-je", notion: "personne", source: "Bilan",
     question: "Quand le narrateur est un personnage de l'histoire, à quelle personne est le récit ?",
     phrase: "Le narrateur peut être l'un des personnages (principaux ou secondaires) de l'histoire : le récit sera alors effectué à la première personne (je ou nous).",
     motsCles: ["personnages", "première", "nous"],
     pieges: ["Le narrateur peut être l'un des personnages (principaux ou secondaires) de l'histoire : le récit sera alors effectué à la troisième personne (il ou elle).",
              "Le narrateur peut être l'un des personnages (principaux seulement) de l'histoire : le récit sera alors effectué à la deuxième personne (tu ou vous).",
              "Le narrateur ne peut jamais être l'un des personnages (principaux ou secondaires) de l'histoire : le récit sera toujours effectué à la troisième personne."]},
    {id: "pc-il", notion: "personne", source: "Bilan",
     question: "Quand le narrateur reste extérieur à l'histoire, à quelle personne est le récit ?",
     phrase: "Le narrateur peut rester extérieur à l'histoire : le récit sera alors effectué à la troisième personne (il, lui, eux…).",
     motsCles: ["extérieur", "troisième"],
     pieges: ["Le narrateur peut rester extérieur à l'histoire : le récit sera alors effectué à la première personne (je, moi, nous…).",
              "Le narrateur peut rester extérieur à l'histoire : le récit sera alors effectué à la deuxième personne (tu, toi, vous…).",
              "Le narrateur peut rester au cœur de l'histoire : le récit sera alors effectué à la troisième personne (il, lui, eux…)."]},
    {id: "pc-pdv", notion: "pdv", source: "Bilan",
     question: "Dans un récit à la troisième personne, de combien de manières le narrateur peut-il raconter, et comment les appelle-t-on ?",
     phrase: "Dans un récit à la troisième personne, le narrateur peut raconter de trois manières différentes, appelées points de vue, selon la position qu'il prend par rapport à l'histoire.",
     motsCles: ["points de vue", "position"],
     pieges: ["Dans un récit à la troisième personne, le narrateur peut raconter de deux manières différentes, appelées points de vue, selon la position qu'il prend par rapport à l'histoire.",
              "Dans un récit à la troisième personne, le narrateur peut raconter de trois manières différentes, appelées types de phrases, selon la position qu'il prend par rapport à l'histoire.",
              "Dans un récit à la troisième personne, le narrateur peut raconter de trois manières différentes, appelées points de vue, selon l'époque à laquelle se passe l'histoire."]},
    {id: "pc-omni1", notion: "omni", source: "Bilan · point de vue omniscient",
     question: "Point de vue omniscient : que connaît le narrateur, et que peut-il raconter ?",
     phrase: "Point de vue omniscient : le narrateur connaît tout de la situation des personnages (le passé, l'avenir…). Il est capable de raconter ce qui se passe dans plusieurs endroits à la fois.",
     motsCles: ["passé", "avenir", "plusieurs endroits"],
     pieges: ["Point de vue omniscient : le narrateur ne connaît que le présent des personnages (pas le passé, pas l'avenir). Il raconte ce qui se passe dans un seul endroit à la fois.",
              "Point de vue omniscient : le narrateur connaît tout de la situation d'un seul personnage (ses gestes, ses paroles…). Il ne raconte que ce qui se passe devant lui.",
              "Point de vue omniscient : le narrateur connaît le passé des personnages mais jamais leur avenir. Il est capable de raconter ce qui se passe dans un seul endroit."]},
    {id: "pc-omni2", notion: "omni", source: "Bilan · point de vue omniscient",
     question: "Point de vue omniscient : le narrateur en sait-il plus ou moins que les personnages ?",
     phrase: "Le narrateur en sait plus que les personnages eux-mêmes. Il connaît même leurs pensées les plus intimes.",
     motsCles: ["plus", "pensées", "intimes"],
     pieges: ["Le narrateur en sait moins que les personnages eux-mêmes. Il ne connaît jamais leurs pensées les plus intimes.",
              "Le narrateur en sait autant que les personnages eux-mêmes. Il connaît seulement leurs gestes les plus visibles.",
              "Le narrateur en sait plus que les personnages eux-mêmes. Il ignore pourtant leurs pensées les plus intimes."]},
    {id: "pc-int1", notion: "interne", source: "Bilan · point de vue interne",
     question: "Point de vue interne : combien en sait le narrateur, et à travers quoi perçoit-on la scène ?",
     phrase: "Point de vue interne : le narrateur en sait autant qu'un personnage. La scène et les événements sont perçus à travers le regard du personnage.",
     motsCles: ["autant", "regard"],
     pieges: ["Point de vue interne : le narrateur en sait plus que tous les personnages. La scène et les événements sont perçus à travers le regard d'un témoin.",
              "Point de vue interne : le narrateur en sait moins qu'un personnage. La scène et les événements sont perçus à travers le regard d'une caméra.",
              "Point de vue interne : le narrateur en sait autant que tous les personnages. La scène et les événements sont perçus à travers le regard du lecteur."]},
    {id: "pc-int2", notion: "interne", source: "Bilan · point de vue interne",
     question: "Point de vue interne : que dit le narrateur, et seulement quoi ?",
     phrase: "Le narrateur ne dit que ce que le personnage sait, voit ou pense.",
     motsCles: ["sait", "voit", "pense"],
     pieges: ["Le narrateur dit tout ce que les personnages savent, voient ou pensent.",
              "Le narrateur ne dit que ce que le personnage fait, dit ou porte.",
              "Le narrateur ne dit jamais ce que le personnage sait, voit ou pense."]},
    {id: "pc-ext1", notion: "externe", source: "Bilan · point de vue externe",
     question: "Point de vue externe : combien en dit le narrateur, et que sait le lecteur des personnages ?",
     phrase: "Point de vue externe : le narrateur en dit moins que n'en sait le personnage. Les personnages agissent sans que le lecteur ait jamais connaissance de leurs pensées, de leurs sentiments.",
     motsCles: ["moins", "pensées", "sentiments"],
     pieges: ["Point de vue externe : le narrateur en dit plus que n'en sait le personnage. Les personnages agissent et le lecteur a toujours connaissance de leurs pensées, de leurs sentiments.",
              "Point de vue externe : le narrateur en dit autant que n'en sait le personnage. Les personnages agissent et le lecteur connaît les pensées d'un seul d'entre eux.",
              "Point de vue externe : le narrateur en dit moins que n'en sait le personnage. Les personnages agissent et le lecteur connaît leurs pensées, mais pas leurs sentiments."]},
    {id: "pc-ext2", notion: "externe", source: "Bilan · point de vue externe",
     question: "Point de vue externe : où se tient le narrateur, et comment raconte-t-il ?",
     phrase: "Le narrateur se tient à l'extérieur de l'histoire. Il raconte les faits de façon objective, comme un témoin, sans entrer dans les pensées des personnages.",
     motsCles: ["extérieur", "objective", "témoin"],
     pieges: ["Le narrateur se tient à l'intérieur de l'histoire. Il raconte les faits de façon subjective, comme un personnage, en entrant dans ses pensées.",
              "Le narrateur se tient au-dessus de l'histoire. Il raconte les faits de façon objective, comme un dieu, en entrant dans toutes les pensées des personnages.",
              "Le narrateur se tient à l'extérieur de l'histoire. Il raconte les faits de façon subjective, comme un juge, en donnant son avis sur les personnages."]}
  ],

  /* ---------- questions de cours ---------- */
  cours: [
    {notion: "recit", question: "Quelle est la différence entre l'auteur et le narrateur ?",
     reponse: "L'**auteur** est la personne réelle qui a écrit le livre.\nLe **narrateur** est la voix qui raconte l'histoire dans le texte.",
     astuce: "Un auteur adulte peut faire raconter l'histoire par un narrateur enfant.",
     qcm: {question: "Qui raconte l'histoire, à l'intérieur du texte ?", bonne: "le narrateur", pieges: ["l'auteur", "le lecteur", "l'éditeur"]}},
    {notion: "personne", question: "Quels pronoms montrent que le narrateur est un personnage de l'histoire ?",
     reponse: "Les pronoms de la **1re personne** : je, nous (et me, moi, mon…).",
     astuce: "", qcm: {question: "« Je courus jusqu'à la gare. » Le narrateur est…", bonne: "un personnage de l'histoire", pieges: ["extérieur à l'histoire", "forcément l'auteur", "un simple témoin muet"]}},
    {notion: "personne", question: "Quels pronoms montrent que le narrateur est extérieur à l'histoire ?",
     reponse: "Les pronoms de la **3e personne** : il, elle, lui, eux, ils, elles…",
     astuce: "", qcm: {question: "« Il courut jusqu'à la gare. » Le récit est…", bonne: "à la troisième personne", pieges: ["à la première personne", "à la deuxième personne", "sans narrateur"]}},
    {notion: "personne", question: "Un narrateur qui dit « je » est-il forcément le héros de l'histoire ?",
     reponse: "**Non** : il peut être un personnage **principal ou secondaire**, par exemple un ami du héros qui raconte ses aventures.",
     astuce: "", qcm: {question: "Un narrateur qui dit « je » peut être…", bonne: "un personnage principal ou secondaire", pieges: ["seulement le personnage principal", "seulement l'auteur du livre", "un personnage absent de l'histoire"]}},
    {notion: "omni", question: "À quoi compare-t-on souvent le narrateur omniscient ?",
     reponse: "À **un dieu** qui voit tout d'en haut : il est partout à la fois, connaît le passé, l'avenir et ce que chacun pense.",
     astuce: "", qcm: {question: "Le narrateur omniscient est souvent comparé à…", bonne: "un dieu qui voit tout", pieges: ["une caméra de surveillance", "un personnage perdu", "un spectateur au fond de la salle"]}},
    {notion: "interne", question: "Qu'est-ce qu'un verbe de perception, et pourquoi est-ce un indice ?",
     reponse: "Un verbe qui dit ce que perçoivent les sens : **voir, apercevoir, distinguer, entendre, sentir**. Quand on suit les perceptions d'un seul personnage, c'est souvent un point de vue **interne**.",
     astuce: "", qcm: {question: "Lequel est un verbe de perception ?", bonne: "apercevoir", pieges: ["courir", "décider", "posséder"]}},
    {notion: "pdv", question: "Quels sont les trois points de vue ?",
     reponse: "Le point de vue **omniscient**, le point de vue **interne** et le point de vue **externe**.",
     astuce: "", qcm: {question: "Quels sont les trois points de vue du narrateur ?", bonne: "omniscient, interne, externe", pieges: ["déclaratif, injonctif, interrogatif", "actif, passif, impersonnel", "principal, secondaire, extérieur"]}},
    {notion: "pdv", question: "Quelle question se poser pour trouver le point de vue ?",
     reponse: "**Que sait le narrateur ?**\nTout, et même les pensées de tous → omniscient.\nAutant qu'un personnage → interne.\nMoins que le personnage : seulement ce qu'on voit → externe.",
     astuce: "Plus, autant, moins : omniscient, interne, externe.",
     qcm: {question: "Pour trouver le point de vue, on se demande surtout…", bonne: "ce que sait le narrateur", pieges: ["à quelle époque se passe l'histoire", "combien il y a de personnages", "si le texte est long ou court"]}},
    {notion: "omni", question: "D'où vient le mot « omniscient » ?",
     reponse: "**Qui sait tout** (du latin omnis, « tout », et scire, « savoir »). Le narrateur omniscient est comme un dieu qui voit tout.",
     astuce: "Omni = tout, comme dans omnivore (qui mange de tout).",
     qcm: {question: "« Omniscient » veut dire…", bonne: "qui sait tout", pieges: ["qui ne sait rien", "qui voit par les yeux d'un personnage", "qui raconte au présent"]}},
    {notion: "omni", question: "Quels indices montrent un point de vue omniscient ?",
     reponse: "On connaît les **pensées de plusieurs personnages** ; le narrateur raconte le **passé** ou annonce l'**avenir** ; il raconte **plusieurs endroits** en même temps.",
     astuce: "",
     qcm: {question: "« Aucun des deux ne se doutait que cette journée changerait leur vie. » Quel point de vue ?", bonne: "omniscient", pieges: ["interne", "externe", "on ne peut pas savoir"]}},
    {notion: "interne", question: "Quels indices montrent un point de vue interne ?",
     reponse: "On suit **un seul personnage** : ses **perceptions** (il voyait, il entendait, il distinguait…), ses **pensées** et ses **sentiments**. On ne sait rien de plus que lui.",
     astuce: "Les questions que se pose le personnage (« Était-ce un homme ? ») sont un bon indice.",
     qcm: {question: "Dans un point de vue interne, on connaît les pensées…", bonne: "d'un seul personnage", pieges: ["de tous les personnages", "d'aucun personnage", "seulement du lecteur"]}},
    {notion: "interne", question: "Un récit à la première personne (je) est-il en point de vue interne ?",
     reponse: "Le plus souvent, **oui** : le narrateur est un personnage, il ne dit que ce qu'il sait, voit ou pense.",
     astuce: "C'était la réponse de l'exercice III, 5 : « le narrateur n'emploie que le pronom je ».",
     qcm: {question: "Un récit écrit avec « je », où le narrateur ne dit que ce qu'il voit et pense, est le plus souvent…", bonne: "en point de vue interne", pieges: ["en point de vue omniscient", "en point de vue externe", "à la troisième personne"]}},
    {notion: "externe", question: "Quels indices montrent un point de vue externe ?",
     reponse: "On ne connaît que ce qui se **voit** et s'**entend** : les **gestes**, les **paroles**, l'**apparence**. Jamais les pensées ni les sentiments. Souvent, on ne connaît même pas le nom du personnage (« un homme »).",
     astuce: "Le narrateur filme la scène comme une caméra.",
     qcm: {question: "Dans un point de vue externe, le narrateur décrit…", bonne: "les gestes et les paroles, sans les pensées", pieges: ["les pensées de tous les personnages", "les pensées d'un seul personnage", "le passé et l'avenir des personnages"]}},
    {notion: "externe", question: "Pourquoi un auteur choisit-il le point de vue externe ?",
     reponse: "Pour créer du **mystère** : le lecteur ne sait pas ce que pensent les personnages ni pourquoi ils agissent. Il doit deviner.",
     astuce: "",
     qcm: {question: "Le point de vue externe sert souvent à créer…", bonne: "du mystère", pieges: ["une liste de pensées", "un retour dans le passé", "un dialogue intérieur"]}},
    {notion: "reconnaitre", question: "Comment justifier le point de vue d'un extrait ?",
     reponse: "On **nomme** le point de vue, puis on **cite un indice du texte** : « C'est un point de vue interne, car on voit la scène à travers les yeux de Tom : « il distinguait à peine une forme ». »",
     astuce: "Toujours : point de vue + car + indice du texte.",
     qcm: {question: "Quelle justification est la meilleure ?", bonne: "Interne, car on connaît les pensées de Tom seulement : « Était-ce un homme ? »", pieges: ["Interne, car le texte est intéressant.", "Interne, car il y a un personnage.", "Interne, car c'est écrit au passé simple."]}},
    {notion: "reconnaitre", question: "Savoir ce qui se passera le lendemain, est-ce forcément omniscient ?",
     reponse: "**Non.** Si c'est le personnage lui-même qui pense ou prévoit ce qu'il fera demain, on reste dans **sa** tête : c'est un point de vue **interne**. C'est omniscient quand le narrateur révèle un avenir que les personnages **ignorent**.",
     astuce: "Exercice III, 2 : le professeur a corrigé « omniscient » en « interne ».",
     qcm: {question: "« Demain, se disait Paul, j'irai voir la mer. » Quel point de vue ?", bonne: "interne", pieges: ["omniscient", "externe", "aucun point de vue"]}}
  ],

  vocabulaire: [
    {notion: "recit", mot: "récit", definition: "Texte rapportant une histoire.", variantes: ["recit", "un récit"]},
    {notion: "recit", mot: "narrateur", definition: "Celui qui a la charge de raconter l'histoire.", variantes: ["narratrice"]},
    {notion: "pdv", mot: "point de vue", definition: "Manière de raconter, selon la position que prend le narrateur par rapport à l'histoire.", variantes: ["points de vue", "focalisation"]},
    {notion: "omni", mot: "omniscient", definition: "Se dit du narrateur qui sait tout, même les pensées les plus intimes des personnages.", variantes: ["omnisciente"]},
    {notion: "externe", mot: "objectif", definition: "Qui raconte les faits sans donner son avis ni entrer dans les pensées, comme un témoin.", variantes: ["objective", "objectivement"]},
    {notion: "externe", mot: "témoin", definition: "Personne qui voit les faits de l'extérieur, sans entrer dans les pensées des personnages.", variantes: ["temoin"]}
  ],

  vraiFaux: [
    {notion: "recit", affirmation: "Le narrateur et l'auteur sont toujours la même personne.", vrai: false, explication: "Non : l'**auteur** écrit le livre, le **narrateur** est la voix qui raconte dans le texte."},
    {notion: "personne", affirmation: "Un narrateur qui dit « je » est l'un des personnages de l'histoire.", vrai: true, explication: "Le récit est alors à la **première personne** (je ou nous)."},
    {notion: "personne", affirmation: "Le narrateur d'un récit à la première personne est forcément le personnage principal.", vrai: false, explication: "Il peut être un personnage **principal ou secondaire**."},
    {notion: "personne", affirmation: "Un récit écrit avec « il » et « elle » a un narrateur extérieur à l'histoire.", vrai: true, explication: "Le narrateur reste **extérieur** : le récit est à la **troisième personne**."},
    {notion: "pdv", affirmation: "Il existe quatre points de vue.", vrai: false, explication: "Il y en a **trois** : omniscient, interne, externe."},
    {notion: "omni", affirmation: "Dans le point de vue omniscient, le narrateur peut raconter ce qui se passe dans plusieurs endroits à la fois.", vrai: true, explication: "Il connaît **tout** : le passé, l'avenir, plusieurs lieux, les pensées de tous."},
    {notion: "omni", affirmation: "Dans le point de vue omniscient, le narrateur ne connaît pas les pensées des personnages.", vrai: false, explication: "Il connaît **même leurs pensées les plus intimes**."},
    {notion: "interne", affirmation: "Dans le point de vue interne, le narrateur en sait autant qu'un personnage.", vrai: true, explication: "La scène est perçue **à travers le regard** de ce personnage."},
    {notion: "interne", affirmation: "Dans le point de vue interne, on connaît les pensées de tous les personnages.", vrai: false, explication: "Seulement celles du personnage **à travers qui** on voit la scène. Les pensées de tous, c'est l'omniscient."},
    {notion: "externe", affirmation: "Dans le point de vue externe, le narrateur raconte comme un témoin.", vrai: true, explication: "Il se tient **à l'extérieur** et raconte les faits **de façon objective**."},
    {notion: "externe", affirmation: "Dans le point de vue externe, le lecteur connaît les sentiments des personnages.", vrai: false, explication: "Jamais : il ne voit que leurs **gestes** et n'entend que leurs **paroles**."},
    {notion: "reconnaitre", affirmation: "« Il distinguait à peine une forme près de la fenêtre » est un indice de point de vue interne.", vrai: true, explication: "Le verbe de perception **distinguait** montre qu'on voit la scène par les yeux du personnage."}
  ],

  chiffres: [
    {notion: "pdv", question: "Combien y a-t-il de points de vue possibles pour un narrateur à la troisième personne ?", valeur: 3, unite: "", tolerance: 0, pieges: [2, 4, 5], explication: "**Trois** : omniscient, interne et externe."},
    {notion: "personne", question: "Un narrateur personnage de l'histoire raconte à la …e personne. Quel nombre ?", valeur: 1, unite: "", tolerance: 0, pieges: [2, 3, 4], explication: "À la **première** personne (je ou nous)."},
    {notion: "personne", question: "Un narrateur extérieur à l'histoire raconte à la …e personne. Quel nombre ?", valeur: 3, unite: "", tolerance: 0, pieges: [1, 2, 4], explication: "À la **troisième** personne (il, lui, eux…)."}
  ],

  etapes: [
    {notion: "reconnaitre", nom: "La méthode pour trouver le point de vue", liste: [
      "je repère la personne du récit : je ou il ?",
      "je cherche si l'on entre dans les pensées et les sentiments des personnages",
      "je regarde si l'on suit un seul personnage ou plusieurs, et si le narrateur connaît le passé ou l'avenir",
      "je nomme le point de vue",
      "je justifie avec un indice précis du texte"
    ]}
  ],

  classements: [
    {question: "Dans cet extrait, quel est le point de vue ?", categories: [OMNI, INT, EXT],
     items: [
       {notion: "omni", categorie: OMNI, nom: "« Pendant que Marc dormait paisiblement dans sa chambre, à l'autre bout de la ville, sa sœur préparait en secret une surprise. Aucun des deux ne se doutait que cette journée changerait leur vie. »",
        pourquoi: "Le narrateur raconte **deux endroits à la fois** et annonce l'**avenir**, que les personnages ignorent."},
       {notion: "omni", categorie: OMNI, nom: "« Le vieux pêcheur pensait à sa femme disparue, tandis que le jeune mousse, lui, rêvait déjà de quitter le port. Trois ans plus tard, il serait capitaine. »",
        pourquoi: "On connaît les **pensées de deux personnages** et le narrateur révèle l'**avenir** (trois ans plus tard)."},
       {notion: "omni", categorie: OMNI, nom: "« Julie souriait, mais au fond d'elle, elle avait peur. Son professeur, lui, était ravi. Ni l'un ni l'autre ne savait que le directeur venait de décider la fermeture de l'école. »",
        pourquoi: "Le narrateur en sait **plus que les personnages** : il connaît leurs sentiments à tous les deux et un fait qu'ils ignorent."},
       {notion: "omni", categorie: OMNI, nom: "« Enfant, le comte avait été abandonné par son père ; voilà pourquoi il haïssait ce jeune homme qui lui rappelait sa propre jeunesse. Le jeune homme, lui, ignorait tout de cette haine. »",
        pourquoi: "Le narrateur connaît le **passé** du comte, ses **pensées intimes** et ce que l'autre personnage ignore."},
       {notion: "interne", categorie: INT, nom: "« Tom poussa la porte. La pièce était sombre ; il distinguait à peine une forme immobile près de la fenêtre. Son cœur battait fort. Était-ce un homme ou une simple statue ? »",
        pourquoi: "On voit la scène **par les yeux de Tom** (il distinguait), on connaît **ses** sentiments et **ses** questions, et rien de plus."},
       {notion: "interne", categorie: INT, nom: "« Léa leva les yeux vers le tableau. Elle ne comprenait rien à ces chiffres et se sentait ridicule. Pourquoi le professeur la regardait-il ainsi ? »",
        pourquoi: "On connaît **les pensées de Léa seule** ; ce que pense le professeur reste inconnu."},
       {notion: "interne", categorie: INT, nom: "« Du haut de la falaise, le garçon apercevait la mer grise et un petit bateau qui luttait contre les vagues. Il avait froid et se demandait si son père se trouvait à bord. »",
        pourquoi: "La scène est perçue **à travers le regard du garçon** (il apercevait) ; on connaît sa sensation et sa question."},
       {notion: "interne", categorie: INT, nom: "« Je descendis l'escalier sans bruit. En bas, une lumière tremblait sous la porte de la cuisine. Qui pouvait bien être debout à cette heure ? »",
        pourquoi: "Le narrateur est un personnage (**je**) : il ne dit que ce qu'il **voit** et **pense**."},
       {notion: "externe", categorie: EXT, nom: "« Un homme entra dans le café. Il portait un long manteau gris. Il s'assit près de la fenêtre, commanda un café et regarda sa montre à trois reprises. »",
        pourquoi: "On ne voit que ses **gestes** et son **apparence** ; on ne sait ni son nom ni ce qu'il pense : le narrateur est un **témoin**."},
       {notion: "externe", categorie: EXT, nom: "« La voiture s'arrêta devant la maison. Deux hommes en descendirent. L'un d'eux sonna, attendit, puis frappa trois coups à la porte. »",
        pourquoi: "Seulement des **actions** vues de l'extérieur, aucune pensée : le narrateur filme comme une caméra."},
       {notion: "externe", categorie: EXT, nom: "« La jeune femme posa sa valise sur le quai. Elle sortit une lettre de son sac, la relut, puis la déchira en petits morceaux. »",
        pourquoi: "On ignore **pourquoi** elle déchire la lettre : le narrateur en dit **moins** que n'en sait le personnage."},
       {notion: "externe", categorie: EXT, nom: "« Le cavalier traversa la place au galop. Les passants s'écartèrent. Il sauta de cheval devant l'auberge et disparut à l'intérieur. »",
        pourquoi: "Rien que des faits **objectifs**, comme vus par un témoin : aucun sentiment, aucune pensée."}
     ]},
    {question: "Cet indice montre plutôt…", categories: [OMNI, INT, EXT],
     items: [
       {notion: "omni", categorie: OMNI, nom: "Le narrateur annonce ce qui arrivera aux personnages des années plus tard.", pourquoi: "Connaître l'**avenir** : c'est savoir tout, donc omniscient."},
       {notion: "omni", categorie: OMNI, nom: "On connaît les pensées de plusieurs personnages.", pourquoi: "Le narrateur connaît les pensées **de tous** : omniscient."},
       {notion: "omni", categorie: OMNI, nom: "Le récit raconte ce qui se passe dans deux villes au même moment.", pourquoi: "Raconter **plusieurs endroits à la fois** : omniscient."},
       {notion: "interne", categorie: INT, nom: "Des verbes de perception d'un seul personnage : il voyait, il entendait, il sentait.", pourquoi: "On perçoit la scène **à travers son regard** : interne."},
       {notion: "interne", categorie: INT, nom: "On connaît les pensées d'un seul personnage, et pas celles des autres.", pourquoi: "Le narrateur en sait **autant qu'un personnage** : interne."},
       {notion: "interne", categorie: INT, nom: "Un personnage se pose une question sans connaître la réponse : « Qui était cet homme ? »", pourquoi: "Le narrateur n'en sait **pas plus** que lui : interne."},
       {notion: "externe", categorie: EXT, nom: "On ne connaît que les gestes, les paroles et l'apparence des personnages.", pourquoi: "Aucune pensée : le narrateur est un **témoin**, externe."},
       {notion: "externe", categorie: EXT, nom: "Le personnage est appelé « un homme » : on ne connaît même pas son nom.", pourquoi: "Le narrateur en dit **moins** que n'en sait le personnage : externe."},
       {notion: "externe", categorie: EXT, nom: "Le narrateur décrit la scène comme une caméra, sans dire ce que pensent les personnages.", pourquoi: "Il raconte **de façon objective**, de l'extérieur : externe."}
     ]},
    {question: "Dans cette phrase, le narrateur est…", categories: ["un personnage de l'histoire (1re personne)", "extérieur à l'histoire (3e personne)"],
     items: [
       {notion: "personne", categorie: "un personnage de l'histoire (1re personne)", nom: "« Je courus jusqu'à la gare, mais le train était déjà parti. »", pourquoi: "Le pronom **je** : le narrateur est un personnage."},
       {notion: "personne", categorie: "un personnage de l'histoire (1re personne)", nom: "« Nous avons marché toute la nuit dans la forêt. »", pourquoi: "Le pronom **nous** : le narrateur fait partie de l'histoire."},
       {notion: "personne", categorie: "un personnage de l'histoire (1re personne)", nom: "« Ce jour-là, mon frère m'a sauvé la vie. »", pourquoi: "**mon**, **m'** : le narrateur est un personnage (ici secondaire ou principal)."},
       {notion: "personne", categorie: "extérieur à l'histoire (3e personne)", nom: "« Il courut jusqu'à la gare, mais le train était déjà parti. »", pourquoi: "Le pronom **il** : le narrateur reste extérieur."},
       {notion: "personne", categorie: "extérieur à l'histoire (3e personne)", nom: "« Elles avaient marché toute la nuit dans la forêt. »", pourquoi: "Le pronom **elles** : récit à la troisième personne."},
       {notion: "personne", categorie: "extérieur à l'histoire (3e personne)", nom: "« Ce jour-là, son frère lui sauva la vie. »", pourquoi: "**son**, **lui** : troisième personne, narrateur extérieur."}
     ]}
  ],

  /* ---------- rédaction ---------- */
  redaction: [
    {id: "rd-justifier", notion: "reconnaitre", titre: "Trouver et justifier le point de vue", photo: true,
     document: "**Extrait**\n\nTom poussa la porte du grenier. La pièce était sombre ; il distinguait à peine une forme immobile près de la fenêtre. Une odeur de poussière lui piqua le nez. Son cœur battait de plus en plus fort. Était-ce un homme ou une simple statue ? Il recula d'un pas, sans quitter la forme des yeux.",
     consigne: "Quel est le **point de vue** du narrateur dans cet extrait ? **Justifie** ta réponse avec **au moins deux indices** tirés du texte, que tu recopies entre guillemets.",
     modele: "C'est un point de vue interne. Le narrateur en sait autant que Tom : la scène est perçue à travers le regard de Tom. On le voit avec le verbe de perception « il distinguait à peine une forme », et avec « une odeur de poussière lui piqua le nez ». On connaît aussi ses sentiments et ses pensées : « son cœur battait de plus en plus fort » et « Était-ce un homme ou une simple statue ? ». Le narrateur ne dit que ce que le personnage sait, voit ou pense : il ne sait pas plus que Tom ce qu'est la forme.",
     criteres: [
       {t: "Nomme le bon point de vue : interne", pts: 1},
       {t: "Explique que la scène est vue à travers le regard de Tom / que le narrateur en sait autant que lui", pts: 2},
       {t: "Cite au moins un indice de perception du texte entre guillemets (il distinguait, une odeur lui piqua le nez…)", pts: 1},
       {t: "Cite au moins un indice des pensées ou sentiments de Tom entre guillemets (son cœur battait, Était-ce un homme… ?)", pts: 1}
     ]},
    {id: "rd-omni", notion: "omni", titre: "Un narrateur qui sait tout", photo: true,
     document: "**Extrait**\n\nLe vieux pêcheur réparait ses filets en pensant à sa femme disparue. Sur le quai, le jeune mousse faisait semblant de travailler : il rêvait déjà de quitter ce port qu'il détestait. Au même moment, dans le bureau du capitaine, on décidait de vendre le bateau. Aucun des deux ne s'en doutait. Trois ans plus tard, le mousse serait lui-même capitaine.",
     consigne: "Quel est le **point de vue** de cet extrait ? **Justifie** avec **trois indices** du texte : les **pensées**, les **lieux**, le **temps**.",
     modele: "C'est un point de vue omniscient : le narrateur sait tout, il en sait plus que les personnages eux-mêmes. D'abord, il connaît les pensées de plusieurs personnages : le pêcheur pense « à sa femme disparue » et le mousse « rêvait déjà de quitter ce port ». Ensuite, il raconte ce qui se passe dans plusieurs endroits à la fois : sur le quai et « au même moment, dans le bureau du capitaine ». Enfin, il connaît l'avenir : « Trois ans plus tard, le mousse serait lui-même capitaine. » Il sait même ce que les personnages ignorent : « Aucun des deux ne s'en doutait. »",
     criteres: [
       {t: "Nomme le bon point de vue : omniscient", pts: 1},
       {t: "Relève les pensées de plusieurs personnages (le pêcheur et le mousse)", pts: 1},
       {t: "Relève que le narrateur raconte plusieurs endroits à la fois (le quai, le bureau du capitaine)", pts: 1},
       {t: "Relève que le narrateur connaît l'avenir (« Trois ans plus tard… »)", pts: 1},
       {t: "Dit que le narrateur en sait plus que les personnages (ils ne se doutent de rien)", pts: 1}
     ]},
    {id: "rd-reecrire", notion: "interne", titre: "Changer de point de vue", photo: true,
     document: "**Extrait (point de vue externe)**\n\nUn homme entra dans le café. Il portait un long manteau gris. Il s'assit près de la fenêtre, commanda un café et regarda sa montre à trois reprises. Puis il se leva brusquement et sortit.",
     consigne: "Cet extrait est en **point de vue externe**. **Réécris-le en point de vue interne**, à travers le regard de l'homme : garde la **troisième personne**, ajoute ce qu'il **voit**, ce qu'il **pense** et ce qu'il **ressent**. Écris 5 à 8 lignes.",
     modele: "Paul entra dans le café et chercha des yeux une place libre. Il aperçut une table près de la fenêtre et s'y assit, son long manteau gris encore sur le dos. Il commanda un café sans même regarder le serveur. Elle était en retard. Il regarda sa montre une fois, puis deux, puis trois. Son cœur se serrait. Et si elle ne venait pas ? Dehors, la pluie commençait à tomber. Il ne pouvait plus attendre : il se leva brusquement et sortit.",
     criteres: [
       {t: "Garde la troisième personne (il) et l'histoire de départ (le café, le manteau, la montre, la sortie)", pts: 1},
       {t: "Ajoute ce que voit ou entend l'homme (verbes de perception : il aperçut, il voyait…)", pts: 1},
       {t: "Ajoute ses pensées et ses sentiments (peur, impatience, questions qu'il se pose)", pts: 2},
       {t: "Ne donne les pensées d'aucun autre personnage (on reste dans la tête de l'homme seul)", pts: 1}
     ]}
  ]
});
})();

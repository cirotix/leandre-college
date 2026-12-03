/* Module : physique-chimie 4e · Chapitre 2 « L'air qui nous entoure » (4Ch2 · Composition et qualité de l'air)
   Source : cahier de Léandre, scan du 03/12/2026 (8 pages) :
   - Activité 1 : Découverte de la composition de l'air (expérience de Lavoisier, 1776, tableau des étapes, questions 1 à 5,
     modèle moléculaire de l'air, exercice du ballon 65 % / 35 %) ;
   - Activité 2 : L'effet de serre (manuel Hatier 2017, doc 1 « Un phénomène naturel… », doc 2 « … mais amplifié par
     les activités humaines », questions 1 à 6) ;
   - Activité 3 : Quand respirer devient dangereux (doc 1 « La pollution de l'air », doc 2 encadré « À savoir », questions 1 à 5).
   Pas de bilan dans le cahier : les 6 phrases « par cœur » ont été validées par Damien.
   Module « leçon » piloté par les données : lib/lesson.js construit cartes, quiz, contrôle et rédaction. */
(() => {
"use strict";

Revision.lesson({
  key: "leandre-sciences-air-qui-nous-entoure-v1",
  titre: "L'air qui nous entoure",
  sousTitre: "Composition de l'air, effet de serre et pollution",
  surtitre: "Physique-chimie · Chapitre 2",
  note: "Rien ne se perd, rien ne se crée, tout se transforme !",

  parties: [
    {id: "1", nom: "La composition de l'air (Lavoisier)", filtre: "Composition"},
    {id: "2", nom: "L'effet de serre", filtre: "Effet de serre"},
    {id: "3", nom: "La pollution de l'air", filtre: "Pollution"}
  ],
  notions: [
    {id: "lavoisier", partie: "1", nom: "L'expérience de Lavoisier", detail: "1776, mercure chauffé 12 jours, oxyde rouge, 1 L → 0,73 L"},
    {id: "gaz",       partie: "1", nom: "Diazote et dioxygène", detail: "Le dioxygène entretient la combustion et la respiration, pas le diazote"},
    {id: "compo",     partie: "1", nom: "La composition de l'air", detail: "80 % de diazote, 20 % de dioxygène, modèle moléculaire"},
    {id: "serre",     partie: "2", nom: "L'effet de serre naturel", detail: "15 °C au lieu de −18 °C, le trajet des rayons et de la chaleur"},
    {id: "ges",       partie: "2", nom: "Les gaz à effet de serre", detail: "Vapeur d'eau, dioxyde de carbone, méthane, halocarbures et leurs sources"},
    {id: "rechauf",   partie: "2", nom: "Le réchauffement climatique", detail: "Les activités humaines amplifient l'effet de serre"},
    {id: "polluants", partie: "3", nom: "Les polluants de l'air", detail: "Dioxyde d'azote, dioxyde de soufre, ozone, particules fines"},
    {id: "sante",     partie: "3", nom: "Pollution et santé", detail: "7 millions de morts par an, surveiller l'air, ne pas confondre avec l'effet de serre"}
  ],

  /* ---------- les 6 phrases à savoir (validées par Damien) ---------- */
  parCoeur: [
    {id: "pc-compo", notion: "compo", source: "Activité 1 · question 4",
     question: "Quelle est la composition de l'air ?",
     phrase: "L'air est composé d'environ 80 % de diazote et de 20 % de dioxygène.",
     motsCles: ["diazote", "dioxygène"],
     pieges: ["L'air est composé d'environ 80 % de dioxygène et de 20 % de diazote.",
              "L'air est composé d'environ 80 % de diazote et de 20 % de dioxyde de carbone.",
              "L'air est composé d'environ 50 % de diazote et de 50 % de dioxygène."]},
    {id: "pc-lavoisier", notion: "lavoisier", source: "Activité 1 · question 3",
     question: "Quelle est la célèbre phrase de Lavoisier ?",
     phrase: "Rien ne se perd, rien ne se crée, tout se transforme.",
     motsCles: ["perd", "crée", "transforme"],
     pieges: ["Rien ne se perd, rien ne se crée, tout se détruit.",
              "Tout se perd, rien ne se crée, rien ne se transforme.",
              "Rien ne se perd, tout se crée, rien ne se transforme."]},
    {id: "pc-gaz", notion: "gaz", source: "Activité 1 · expérience de Lavoisier",
     question: "Quel gaz de l'air entretient la combustion et la respiration ?",
     phrase: "Le dioxygène entretient la combustion et la respiration, le diazote ne les entretient pas.",
     motsCles: ["dioxygène", "combustion", "respiration"],
     pieges: ["Le diazote entretient la combustion et la respiration, le dioxygène ne les entretient pas.",
              "Le dioxygène entretient la combustion mais pas la respiration, le diazote entretient les deux.",
              "Le dioxyde de carbone entretient la combustion et la respiration, le dioxygène ne les entretient pas."]},
    {id: "pc-serre", notion: "serre", source: "Activité 2 · question 1",
     question: "Pourquoi l'effet de serre est-il indispensable à la vie sur Terre ?",
     phrase: "Grâce à l'effet de serre, la température moyenne de la Terre est de 15 °C ; sans lui, elle serait de −18 °C.",
     motsCles: ["effet de serre", "15"],
     pieges: ["Grâce à l'effet de serre, la température moyenne de la Terre est de −18 °C ; sans lui, elle serait de 15 °C.",
              "Grâce à l'effet de serre, la température moyenne de la Terre est de 15 °C ; sans lui, elle serait de 40 °C.",
              "Grâce à l'effet de serre, la température moyenne de la Terre est de 37 °C ; sans lui, elle serait de 0 °C."]},
    {id: "pc-rechauf", notion: "rechauf", source: "Activité 2 · questions 3 et 6",
     question: "Quelle est la conséquence des activités humaines sur l'effet de serre ?",
     phrase: "Les activités humaines amplifient l'effet de serre, ce qui provoque le réchauffement climatique.",
     motsCles: ["activités humaines", "amplifient", "réchauffement climatique"],
     pieges: ["Les activités humaines diminuent l'effet de serre, ce qui provoque le refroidissement climatique.",
              "Les activités humaines amplifient l'effet de serre, ce qui provoque la pollution de l'air.",
              "Les particules fines amplifient l'effet de serre, ce qui provoque le trou de la couche d'ozone."]},
    {id: "pc-confondre", notion: "sante", source: "Activité 3 · encadré « À savoir »",
     question: "Quelle différence y a-t-il entre les gaz à effet de serre et les polluants de l'air ?",
     phrase: "Il ne faut pas confondre les gaz à effet de serre (responsables du réchauffement climatique) avec les polluants de l'air (gaz toxiques et particules fines qui ont un effet direct sur la santé).",
     motsCles: ["réchauffement climatique", "particules fines", "santé"],
     pieges: ["Il ne faut pas confondre les gaz à effet de serre (gaz toxiques et particules fines qui ont un effet direct sur la santé) avec les polluants de l'air (responsables du réchauffement climatique).",
              "Il faut confondre les gaz à effet de serre (responsables du réchauffement climatique) avec les polluants de l'air (gaz toxiques et particules fines qui ont un effet direct sur la santé).",
              "Il ne faut pas confondre les gaz à effet de serre (responsables de la pollution des océans) avec les polluants de l'air (gaz rares et sans danger qui n'ont aucun effet sur la santé)."]}
  ],

  /* ---------- le reste du cours ---------- */
  cours: [
    /* Lavoisier */
    {notion: "lavoisier", question: "Qui a découvert la composition de l'air, et en quelle année ?", reponse: "**Antoine Laurent de Lavoisier**, en **1776**.", astuce: "",
     qcm: {question: "Qui a réalisé en 1776 l'expérience qui a révélé la composition de l'air ?", bonne: "Antoine Laurent de Lavoisier", pieges: ["Isaac Newton", "Louis Pasteur", "Marie Curie"]}},
    {notion: "lavoisier", question: "Qu'a fait chauffer Lavoisier pendant 12 jours ?", reponse: "Du **mercure** (métal liquide, formule **Hg**), dans une cornue reliée à une cloche contenant **1 L d'air**.", astuce: "",
     qcm: {question: "Qu'a fait bouillir Lavoisier pendant 12 jours dans sa cornue ?", bonne: "Du mercure", pieges: ["De l'eau salée", "Du fer", "De l'huile"]}},
    {notion: "lavoisier", question: "Pourquoi ne refait-on plus l'expérience de Lavoisier aujourd'hui ?", reponse: "Parce que le **mercure est très toxique**.", astuce: "",
     qcm: {question: "Pourquoi l'expérience de Lavoisier n'est-elle plus réalisée aujourd'hui ?", bonne: "Parce que le mercure est très toxique", pieges: ["Parce que le mercure coûte trop cher", "Parce qu'elle dure trop longtemps", "Parce qu'elle ne marche pas"]}},
    {notion: "lavoisier", question: "Qu'est-ce qui se forme sur le mercure pendant l'expérience ?", reponse: "Une **couche rouge d'oxyde de mercure**. En même temps, le **volume d'air diminue**.", astuce: "",
     qcm: {question: "Pendant le chauffage, qu'est-ce qui recouvre le mercure ?", bonne: "Une couche rouge d'oxyde de mercure", pieges: ["Une couche blanche de sel", "Une couche verte de rouille", "Une couche noire de charbon"]}},
    {notion: "lavoisier", question: "Pourquoi le volume d'air sous la cloche a-t-il diminué ?", reponse: "Parce que le **dioxygène** de l'air s'est **combiné au mercure** pour former l'oxyde de mercure : il a disparu de la cloche.", astuce: "",
     qcm: {question: "Pourquoi le volume d'air sous la cloche a-t-il diminué ?", bonne: "Le dioxygène s'est combiné au mercure", pieges: ["Le diazote s'est combiné au mercure", "L'air s'est échappé par un trou", "L'air s'est transformé en eau"]}},
    {notion: "lavoisier", question: "Comment s'est formée la couche rouge d'oxyde de mercure ?", reponse: "Le **mercure** s'est combiné avec le **dioxygène** de l'air.", astuce: "Mercure + dioxygène → oxyde de mercure.",
     qcm: {question: "La couche rouge d'oxyde de mercure s'est formée à partir…", bonne: "du mercure et du dioxygène", pieges: ["du mercure et du diazote", "du diazote et du dioxygène", "du mercure et de la vapeur d'eau"]}},
    {notion: "lavoisier", question: "Comment Lavoisier a-t-il validé son hypothèse ?", reponse: "Il a chauffé l'oxyde rouge : l'oxyde **disparaît**, du **mercure pur** se reforme et le volume de gaz **revient à 1 L**.", astuce: "",
     qcm: {question: "Quand Lavoisier chauffe l'oxyde rouge, que se passe-t-il ?", bonne: "L'oxyde disparaît, du mercure se reforme et le gaz revient à 1 L", pieges: ["L'oxyde devient noir et le gaz tombe à 0 L", "L'oxyde explose et le mercure disparaît", "Rien ne change : l'oxyde reste rouge"]}},
    /* les deux gaz */
    {notion: "gaz", question: "Quels sont les deux gaz de l'air mis en évidence par Lavoisier ?", reponse: "Le **diazote** et le **dioxygène**. Lavoisier les appelait « azote » et « oxygène ».", astuce: "",
     qcm: {question: "Quels sont les deux gaz de l'air mis en évidence par Lavoisier ?", bonne: "Le diazote et le dioxygène", pieges: ["Le dioxyde de carbone et le méthane", "Le dioxygène et la vapeur d'eau", "Le diazote et l'hydrogène"]}},
    {notion: "gaz", question: "Quelle erreur Lavoisier a-t-il faite en nommant ses deux gaz ?", reponse: "Il les a appelés « azote » et « oxygène » : on sait aujourd'hui que ce sont du **diazote** et du **dioxygène**, des molécules formées de **deux atomes**.", astuce: "« Di » = deux.",
     qcm: {question: "Aujourd'hui, comment appelle-t-on le gaz que Lavoisier nommait « oxygène » ?", bonne: "Le dioxygène", pieges: ["Le dioxyde de carbone", "L'ozone", "Le diazote"]}},
    {notion: "gaz", question: "Quel gaz reste dans la cloche au bout des 12 jours ?", reponse: "Le **diazote** (l'« azote » de Lavoisier).", astuce: "",
     qcm: {question: "Quel gaz reste dans la cloche au bout des 12 jours ?", bonne: "Le diazote", pieges: ["Le dioxygène", "Le dioxyde de carbone", "Le mercure"]}},
    {notion: "gaz", question: "Que veut dire le mot « azote » ?", reponse: "« **Privé de vie** » : « a » = privé de, « zote » = vivant.", astuce: "",
     qcm: {question: "Que veut dire le mot « azote » choisi par Lavoisier ?", bonne: "Privé de vie", pieges: ["Plein de vie", "Gaz lourd", "Air pur"]}},
    {notion: "gaz", question: "Comment Lavoisier montre-t-il que le gaz restant n'entretient pas la vie ?", reponse: "Une **souris** placée sous la cloche **meurt** et une **flamme s'éteint**.", astuce: "",
     qcm: {question: "Que se passe-t-il quand on approche une flamme du gaz restant (le diazote) ?", bonne: "Elle s'éteint", pieges: ["Elle devient plus vive", "Elle devient bleue", "Elle explose"]}},
    {notion: "gaz", question: "Comment peut-on identifier le dioxygène ?", reponse: "Il **ravive la flamme d'une bougie** et permet la respiration des animaux.", astuce: "",
     qcm: {question: "Comment peut-on identifier le gaz qui a disparu, le dioxygène ?", bonne: "Il ravive la flamme d'une bougie", pieges: ["Il éteint la flamme d'une bougie", "Il trouble l'eau de chaux", "Il sent l'œuf pourri"]}},
    /* composition */
    {notion: "compo", question: "Dans un échantillon de 10 molécules d'air, combien y a-t-il de molécules de diazote et de dioxygène ?", reponse: "**8** molécules de diazote et **2** de dioxygène (80 % et 20 %).", astuce: "Modèle moléculaire de l'air : 4 molécules sur 5 sont du diazote.",
     qcm: {question: "Dans un modèle de 10 molécules d'air, on dessine…", bonne: "8 molécules de diazote et 2 de dioxygène", pieges: ["2 molécules de diazote et 8 de dioxygène", "5 molécules de diazote et 5 de dioxygène", "10 molécules de dioxygène"]}},
    {notion: "compo", question: "Le diazote est-il le gaz le plus abondant de l'air ?", reponse: "**Oui** : environ **80 %** de l'air est du diazote.", astuce: "Plus précisément 78 %, avec 21 % de dioxygène et 1 % d'autres gaz.",
     qcm: {question: "Quel est le gaz le plus abondant dans l'air ?", bonne: "Le diazote", pieges: ["Le dioxygène", "Le dioxyde de carbone", "La vapeur d'eau"]}},
    /* effet de serre */
    {notion: "serre", question: "L'effet de serre est-il un phénomène naturel ?", reponse: "**Oui**, c'est un **phénomène naturel** qui se produit à la surface de la Terre ; il **permet la vie**.", astuce: "",
     qcm: {question: "L'effet de serre, c'est…", bonne: "un phénomène naturel qui permet la vie sur Terre", pieges: ["un phénomène inventé par les humains au XXe siècle", "un phénomène qui n'existe que dans les serres de jardin", "un phénomène qui refroidit la Terre"]}},
    {notion: "serre", question: "Que font les rayons du Soleil une fois arrivés sur Terre ?", reponse: "Une partie est **renvoyée vers l'espace** ; l'autre partie **traverse l'atmosphère et réchauffe la Terre**, qui renvoie alors de la **chaleur**.", astuce: "",
     qcm: {question: "Une fois arrivés sur Terre, les rayons du Soleil…", bonne: "réchauffent la surface, qui renvoie ensuite de la chaleur", pieges: ["sont tous retenus par les gaz à effet de serre", "sont tous renvoyés vers l'espace sans rien chauffer", "se transforment en dioxygène"]}},
    {notion: "serre", question: "Pourquoi compare-t-on les gaz à effet de serre au verre d'une serre ?", reponse: "Ils **laissent passer une partie des rayons du Soleil** mais **empêchent la chaleur de repartir vers l'espace**.", astuce: "",
     qcm: {question: "Que font les gaz à effet de serre, comme le verre d'une serre ?", bonne: "Ils retiennent une partie de la chaleur renvoyée par la Terre", pieges: ["Ils bloquent tous les rayons du Soleil", "Ils produisent eux-mêmes de la chaleur", "Ils renvoient toute la chaleur vers l'espace"]}},
    /* gaz à effet de serre */
    {notion: "ges", question: "Quels sont les gaz à effet de serre naturellement présents dans l'atmosphère ?", reponse: "La **vapeur d'eau**, le **dioxyde de carbone** et le **méthane**.", astuce: "",
     qcm: {question: "Lequel de ces gaz est un gaz à effet de serre ?", bonne: "Le méthane", pieges: ["Le diazote", "Le dioxygène", "Le dioxyde de soufre"]}},
    {notion: "ges", question: "Quels sont les principaux gaz à effet de serre rejetés par les activités humaines ?", reponse: "Le **dioxyde de carbone**, le **méthane** et les **halocarbures**.", astuce: "",
     qcm: {question: "Quels sont les principaux gaz à effet de serre rejetés par les activités humaines ?", bonne: "Dioxyde de carbone, méthane et halocarbures", pieges: ["Diazote, dioxygène et ozone", "Dioxyde d'azote, dioxyde de soufre et particules fines", "Dioxygène, vapeur d'eau et hydrogène"]}},
    {notion: "ges", question: "D'où vient le dioxyde de carbone rejeté par les humains ?", reponse: "Des **combustions** (transports, industrie, chauffage…).", astuce: "",
     qcm: {question: "Le dioxyde de carbone rejeté par les humains vient surtout…", bonne: "des combustions (transports, industrie)", pieges: ["de la décomposition des déchets", "des réfrigérateurs", "des éruptions volcaniques"]}},
    {notion: "ges", question: "Quand le méthane est-il libéré ?", reponse: "Lors de la **décomposition des déchets** et par les **activités agricoles**.", astuce: "",
     qcm: {question: "Le méthane est surtout libéré…", bonne: "lors de la décomposition des déchets et par l'agriculture", pieges: ["par les réfrigérateurs et les climatiseurs", "par les voitures et les avions", "par la respiration des plantes"]}},
    {notion: "ges", question: "Où utilise-t-on les halocarbures ?", reponse: "Dans l'**industrie du froid** : climatisation, réfrigérateurs…", astuce: "",
     qcm: {question: "Les halocarbures sont utilisés…", bonne: "dans l'industrie du froid (climatisation, réfrigérateurs)", pieges: ["dans les moteurs des voitures", "dans les engrais agricoles", "dans les centrales nucléaires"]}},
    {notion: "ges", question: "Cite des phénomènes naturels qui émettent des gaz à effet de serre.", reponse: "L'**évaporation de l'eau** (vapeur d'eau), les **éruptions volcaniques** et la **respiration des êtres vivants** (dioxyde de carbone).", astuce: "Cette question n'avait pas de réponse dans le cahier : vérifie avec ton professeur.",
     qcm: {question: "Lequel de ces phénomènes naturels émet des gaz à effet de serre ?", bonne: "Une éruption volcanique", pieges: ["Le vent", "Un arc-en-ciel", "La lumière de la Lune"]}},
    /* réchauffement */
    {notion: "rechauf", question: "Quelles activités humaines rejettent de plus en plus de gaz à effet de serre ?", reponse: "**Produire** de plus en plus d'énergie, **nourrir** une population croissante, **se déplacer** plus souvent et plus vite.", astuce: "",
     qcm: {question: "Pourquoi les humains rejettent-ils de plus en plus de gaz à effet de serre ?", bonne: "Ils produisent plus d'énergie, sont plus nombreux et se déplacent plus", pieges: ["Ils respirent plus fort qu'avant", "Ils plantent de plus en plus d'arbres", "Les volcans sont plus actifs à cause d'eux"]}},
    {notion: "rechauf", question: "Que se passe-t-il quand les gaz à effet de serre sont en excès ?", reponse: "Ils **s'accumulent** dans l'atmosphère, l'effet de serre est **amplifié** : la Terre se **réchauffe**.", astuce: "",
     qcm: {question: "Quel est l'impact de l'augmentation des gaz à effet de serre ?", bonne: "Le réchauffement climatique", pieges: ["Le refroidissement de la Terre", "La disparition du diazote", "L'augmentation du dioxygène dans l'air"]}},
    {notion: "rechauf", question: "Depuis quand observe-t-on le réchauffement climatique ?", reponse: "Depuis les **dernières décennies**.", astuce: "",
     qcm: {question: "Le réchauffement climatique s'observe…", bonne: "depuis les dernières décennies", pieges: ["depuis l'époque de Lavoisier seulement", "depuis la préhistoire", "il ne s'observe pas encore"]}},
    /* polluants */
    {notion: "polluants", question: "Cite les principaux polluants gazeux de l'air.", reponse: "Le **dioxyde d'azote**, le **dioxyde de soufre** et l'**ozone**.", astuce: "",
     qcm: {question: "Lequel de ces gaz est un polluant de l'air ?", bonne: "Le dioxyde de soufre", pieges: ["Le diazote", "Le dioxygène", "La vapeur d'eau"]}},
    {notion: "polluants", question: "Comment nomme-t-on les petits solides rejetés dans l'air que nous respirons ?", reponse: "Les **particules fines**.", astuce: "",
     qcm: {question: "Les petits solides rejetés dans l'air s'appellent…", bonne: "les particules fines", pieges: ["les gaz rares", "les molécules d'air", "les cristaux de glace"]}},
    {notion: "polluants", question: "D'où viennent les polluants de l'air ?", reponse: "Surtout des **activités humaines** : **transports**, **chauffage** et **industrie**.", astuce: "",
     qcm: {question: "D'où viennent surtout les polluants de l'air ?", bonne: "Des transports, du chauffage et de l'industrie", pieges: ["Des forêts et des océans", "Du diazote de l'air", "De la respiration des animaux"]}},
    {notion: "polluants", question: "La pollution modifie-t-elle la composition de l'air ?", reponse: "**Oui** : les polluants se mélangent à l'air et **réagissent** avec ses constituants pour former de **nouvelles substances** (comme l'ozone, gaz toxique).", astuce: "",
     qcm: {question: "Que font les gaz polluants une fois dans l'air ?", bonne: "Ils réagissent avec l'air et forment de nouvelles substances, comme l'ozone", pieges: ["Ils disparaissent aussitôt sans rien changer", "Ils se transforment en dioxygène pur", "Ils restent tous au-dessus des usines"]}},
    {notion: "polluants", question: "Pourquoi la pollution se retrouve-t-elle aussi à la campagne ou à la montagne ?", reponse: "Parce que **l'air en mouvement** (le vent) **transporte** les gaz polluants et les particules fines **loin** de là où ils sont émis.", astuce: "",
     qcm: {question: "Pourquoi trouve-t-on de la pollution loin des villes ?", bonne: "L'air en mouvement transporte les polluants", pieges: ["Les plantes fabriquent des polluants", "Les montagnes attirent les particules", "La pollution se forme seule dans l'air pur"]}},
    /* santé */
    {notion: "sante", question: "Pourquoi les particules fines sont-elles dangereuses ?", reponse: "Elles sont si petites qu'elles **pénètrent très profondément** dans l'organisme (**poumons, bronches**), créent une **inflammation** et peuvent même se retrouver **dans le sang**.", astuce: "",
     qcm: {question: "Pourquoi les particules fines sont-elles dangereuses ?", bonne: "Elles pénètrent profondément dans les poumons, et même dans le sang", pieges: ["Elles bouchent les oreilles", "Elles réchauffent la planète", "Elles détruisent le diazote de l'air"]}},
    {notion: "sante", question: "Quelles maladies la pollution de l'air peut-elle provoquer ?", reponse: "Des **cancers**, des **infections** et des **inflammations des voies respiratoires**.", astuce: "",
     qcm: {question: "Laquelle de ces maladies la pollution de l'air peut-elle provoquer ?", bonne: "Un cancer", pieges: ["Une fracture", "Une carie", "Le daltonisme"]}},
    {notion: "sante", question: "Pourquoi contrôle-t-on aujourd'hui fréquemment la qualité de l'air ?", reponse: "Parce que les polluants et les particules fines ont des **effets graves sur la santé** : selon l'OMS, plus de **7 millions de personnes** en meurent chaque année.", astuce: "",
     qcm: {question: "Pourquoi surveille-t-on rigoureusement la qualité de l'air ?", bonne: "Parce que la pollution a des effets graves sur la santé", pieges: ["Pour mesurer la quantité de diazote", "Pour prévoir la météo", "Pour savoir quand arroser les plantes"]}}
  ],

  vocabulaire: [
    {notion: "lavoisier", mot: "mercure", definition: "Métal liquide de formule Hg, chauffé par Lavoisier.", variantes: ["Hg"]},
    {notion: "lavoisier", mot: "oxyde de mercure", definition: "Substance rouge formée quand le mercure se combine au dioxygène.", variantes: ["oxyde"]},
    {notion: "gaz", mot: "dioxygène", definition: "Gaz de l'air qui ravive la flamme d'une bougie et permet la respiration.", variantes: ["oxygène", "O2"]},
    {notion: "gaz", mot: "diazote", definition: "Gaz le plus abondant de l'air, qui n'entretient ni la combustion ni la respiration.", variantes: ["N2"]},
    {notion: "serre", mot: "effet de serre", definition: "Phénomène naturel : certains gaz de l'atmosphère retiennent une partie de la chaleur renvoyée par la Terre.", variantes: []},
    {notion: "serre", mot: "atmosphère", definition: "Couche de gaz qui entoure la Terre.", variantes: []},
    {notion: "ges", mot: "anthropique", definition: "Qui est une conséquence de la présence ou de l'activité humaine.", variantes: []},
    {notion: "ges", mot: "halocarbures", definition: "Gaz à effet de serre utilisés dans l'industrie du froid (climatisation, réfrigérateurs).", variantes: ["halocarbure"]},
    {notion: "ges", mot: "méthane", definition: "Gaz à effet de serre libéré lors de la décomposition des déchets et par l'agriculture.", variantes: []},
    {notion: "ges", mot: "dioxyde de carbone", definition: "Gaz à effet de serre qui provient des combustions (transports, industrie).", variantes: ["CO2", "gaz carbonique"]},
    {notion: "rechauf", mot: "réchauffement climatique", definition: "Hausse de la température moyenne de la Terre, due à l'effet de serre amplifié par les activités humaines.", variantes: ["réchauffement de la planète"]},
    {notion: "polluants", mot: "particules fines", definition: "Toutes petites particules solides rejetées dans l'air, qui pénètrent profondément dans les poumons.", variantes: ["particule fine"]},
    {notion: "polluants", mot: "ozone", definition: "Gaz toxique qui se forme quand les polluants réagissent avec les autres constituants de l'air.", variantes: []},
    {notion: "sante", mot: "OMS", definition: "Organisation mondiale de la santé : elle estime à plus de 7 millions les morts par an dus à la pollution de l'air.", variantes: ["Organisation mondiale de la santé", "Organisme mondial de la santé"]}
  ],

  vraiFaux: [
    {notion: "lavoisier", affirmation: "Pendant l'expérience de Lavoisier, le volume d'air sous la cloche augmente.", vrai: false, explication: "Il **diminue** : de 1 L, il passe à **0,73 L**, car le dioxygène se combine au mercure."},
    {notion: "lavoisier", affirmation: "La couche rouge qui se forme sur le mercure est de l'oxyde de mercure.", vrai: true, explication: "Le mercure se combine au **dioxygène** de l'air : il se forme de l'**oxyde de mercure**, rouge."},
    {notion: "gaz", affirmation: "Une souris placée dans le diazote seul survit.", vrai: false, explication: "Elle **meurt** : le diazote n'entretient pas la respiration. C'est pour cela que Lavoisier l'appelle « azote », privé de vie."},
    {notion: "gaz", affirmation: "Le dioxygène ravive la flamme d'une bougie.", vrai: true, explication: "C'est le **test d'identification** du dioxygène : il entretient la combustion."},
    {notion: "compo", affirmation: "Le dioxygène est le gaz le plus abondant de l'air.", vrai: false, explication: "C'est le **diazote** : environ **80 %** de l'air, contre **20 %** de dioxygène."},
    {notion: "serre", affirmation: "Sans effet de serre, il ferait beaucoup plus froid sur Terre.", vrai: true, explication: "Sans effet de serre, la température moyenne serait de **−18 °C** au lieu de **15 °C** : la vie serait impossible."},
    {notion: "serre", affirmation: "L'effet de serre a été créé par les activités humaines.", vrai: false, explication: "L'effet de serre est un **phénomène naturel**. Les activités humaines l'**amplifient**."},
    {notion: "ges", affirmation: "La vapeur d'eau est un gaz à effet de serre.", vrai: true, explication: "Avec le **dioxyde de carbone** et le **méthane**, la vapeur d'eau est naturellement présente dans l'atmosphère et retient la chaleur."},
    {notion: "ges", affirmation: "Les halocarbures viennent surtout des transports.", vrai: false, explication: "Ils viennent de l'**industrie du froid** (climatisation, réfrigérateurs). Les transports rejettent surtout du **dioxyde de carbone**."},
    {notion: "rechauf", affirmation: "Les gaz à effet de serre rejetés en excès s'accumulent dans l'atmosphère.", vrai: true, explication: "Ils s'accumulent et diffusent dans l'atmosphère : l'effet de serre est **amplifié**, c'est l'origine du **réchauffement climatique**."},
    {notion: "polluants", affirmation: "Les particules fines sont des gaz.", vrai: false, explication: "Ce sont des **particules solides**, si petites qu'elles pénètrent dans les poumons."},
    {notion: "polluants", affirmation: "La pollution de l'air peut atteindre des endroits éloignés de toute activité humaine.", vrai: true, explication: "**L'air en mouvement transporte** les gaz polluants et les particules fines, jusqu'à la campagne ou la montagne."},
    {notion: "sante", affirmation: "Le dioxyde de carbone est le principal responsable des maladies dues à la pollution de l'air.", vrai: false, explication: "Le dioxyde de carbone est un **gaz à effet de serre** (réchauffement climatique). Les effets directs sur la santé viennent des **polluants** : gaz toxiques et particules fines."},
    {notion: "sante", affirmation: "Les gaz à effet de serre et les polluants de l'air, c'est la même chose.", vrai: false, explication: "Il ne faut pas confondre les gaz à effet de serre (responsables du réchauffement climatique) avec les polluants de l'air (gaz toxiques et particules fines qui ont un effet direct sur la santé)."}
  ],

  chiffres: [
    {notion: "lavoisier", question: "Pendant combien de jours Lavoisier a-t-il fait chauffer le mercure ?", valeur: 12, unite: "jours", tolerance: 0, pieges: [2, 7, 30], explication: "Pendant **12 jours**, jusqu'à ce que la situation n'évolue plus."},
    {notion: "lavoisier", question: "Quel volume d'air y avait-il sous la cloche au départ ?", valeur: 1, unite: "L", tolerance: 0, pieges: [0.73, 0.27, 10], explication: "**1 L** d'air au départ."},
    {notion: "lavoisier", question: "Quel volume de gaz reste sous la cloche à la fin des 12 jours ?", valeur: 0.73, unite: "L", tolerance: 0.005, pieges: [1, 0.27, 0.5], explication: "Il reste **0,73 L** : le reste du gaz (le dioxygène) s'est combiné au mercure."},
    {notion: "compo", question: "Quel pourcentage de l'air est du diazote (environ) ?", valeur: 80, unite: "%", tolerance: 2, pieges: [20, 50, 99], explication: "Environ **80 %** (78 % plus précisément)."},
    {notion: "compo", question: "Quel pourcentage de l'air est du dioxygène (environ) ?", valeur: 20, unite: "%", tolerance: 1, pieges: [80, 50, 1], explication: "Environ **20 %** (21 % plus précisément)."},
    {notion: "compo", question: "Dans un modèle de 10 molécules d'air, combien dessine-t-on de molécules de dioxygène ?", valeur: 2, unite: "", tolerance: 0, pieges: [8, 5, 1], explication: "20 % de 10 = **2** molécules de dioxygène (et 8 de diazote)."},
    {notion: "compo", question: "Dans un modèle de 10 molécules d'air, combien dessine-t-on de molécules de diazote ?", valeur: 8, unite: "", tolerance: 0, pieges: [2, 5, 10], explication: "80 % de 10 = **8** molécules de diazote (et 2 de dioxygène)."},
    {notion: "serre", question: "Quelle est la température moyenne à la surface de la Terre ?", valeur: 15, unite: "°C", tolerance: 0, pieges: [-18, 0, 37], explication: "**15 °C**, grâce à l'effet de serre."},
    {notion: "serre", question: "Sans effet de serre, quelle serait la température moyenne de la Terre ?", valeur: -18, unite: "°C", tolerance: 0, pieges: [15, 0, -50], explication: "**−18 °C** : la vie serait impossible."},
    {notion: "sante", question: "Selon l'OMS, combien de millions de personnes meurent chaque année à cause de la pollution de l'air (au moins) ?", valeur: 7, unite: "millions", tolerance: 0, pieges: [1, 70, 700], explication: "Plus de **7 millions** de personnes par an."},
    {notion: "polluants", question: "D'après le document, la taille des particules fines est inférieure à combien de micromètres ?", valeur: 50, unite: "micromètres", tolerance: 0, pieges: [5000, 500, 1], explication: "D'après le document de l'activité 3 : inférieure à **50 micromètres**."}
  ],

  etapes: [
    {notion: "lavoisier", nom: "L'expérience de Lavoisier", liste: [
      "chauffage du mercure en présence d'air",
      "formation d'une nouvelle substance",
      "mise en évidence d'un gaz qui n'entretient pas la vie",
      "hypothèse expliquant la formation de la couche d'oxyde",
      "validation de l'hypothèse",
      "test d'identification du gaz qui disparaît au cours de l'expérience"]},
    {notion: "serre", nom: "L'effet de serre naturel", liste: [
      "le Soleil envoie ses rayons vers la Terre",
      "une partie des rayons traverse l'atmosphère et réchauffe la Terre",
      "la surface de la Terre réchauffée renvoie de la chaleur",
      "une partie de la chaleur est retenue par les gaz à effet de serre",
      "le reste de la chaleur repart vers l'espace"]}
  ],

  classements: [
    {question: "Ce gaz, c'est…", categories: ["un constituant principal de l'air", "un gaz à effet de serre", "un polluant de l'air"],
     items: [
       {notion: "compo", nom: "Le diazote", categorie: "un constituant principal de l'air", pourquoi: "Environ 80 % de l'air."},
       {notion: "compo", nom: "Le dioxygène", categorie: "un constituant principal de l'air", pourquoi: "Environ 20 % de l'air."},
       {notion: "ges", nom: "Le dioxyde de carbone", categorie: "un gaz à effet de serre", pourquoi: "Il vient des combustions et retient la chaleur."},
       {notion: "ges", nom: "Le méthane", categorie: "un gaz à effet de serre", pourquoi: "Libéré par la décomposition des déchets et l'agriculture."},
       {notion: "ges", nom: "La vapeur d'eau", categorie: "un gaz à effet de serre", pourquoi: "Naturellement présente dans l'atmosphère, elle retient la chaleur."},
       {notion: "ges", nom: "Les halocarbures", categorie: "un gaz à effet de serre", pourquoi: "Utilisés dans l'industrie du froid."},
       {notion: "polluants", nom: "Le dioxyde d'azote", categorie: "un polluant de l'air", pas: ["un gaz à effet de serre"], pourquoi: "Rejeté par les transports et l'industrie, il est toxique."},
       {notion: "polluants", nom: "Le dioxyde de soufre", categorie: "un polluant de l'air", pourquoi: "Rejeté par l'industrie, il est toxique."},
       {notion: "polluants", nom: "L'ozone (dans l'air que l'on respire)", categorie: "un polluant de l'air", pas: ["un gaz à effet de serre"], pourquoi: "Il se forme quand les polluants réagissent avec l'air : c'est un gaz toxique."}
     ]},
    {question: "D'après le document, quel gaz à effet de serre vient surtout de…", categories: ["dioxyde de carbone", "méthane", "halocarbures"],
     items: [
       {notion: "ges", nom: "Les transports", categorie: "dioxyde de carbone", pourquoi: "Les moteurs font des combustions."},
       {notion: "ges", nom: "L'industrie (usines)", categorie: "dioxyde de carbone", pourquoi: "Combustions dans les usines."},
       {notion: "ges", nom: "La décomposition des déchets", categorie: "méthane", pourquoi: "Le méthane est libéré quand les déchets se décomposent."},
       {notion: "ges", nom: "Les activités agricoles", categorie: "méthane", pourquoi: "Le document relie le méthane aux activités agricoles."},
       {notion: "ges", nom: "La climatisation", categorie: "halocarbures", pourquoi: "Industrie du froid."},
       {notion: "ges", nom: "Les réfrigérateurs", categorie: "halocarbures", pourquoi: "Industrie du froid."}
     ]},
    {question: "Ce gaz, c'est le dioxygène ou le diazote ?", categories: ["le dioxygène", "le diazote"],
     items: [
       {notion: "gaz", nom: "Il ravive la flamme d'une bougie.", categorie: "le dioxygène", pourquoi: "Il entretient la combustion."},
       {notion: "gaz", nom: "Il permet la respiration des animaux.", categorie: "le dioxygène", pourquoi: "Il entretient la respiration."},
       {notion: "gaz", nom: "Il se combine au mercure pour former l'oxyde rouge.", categorie: "le dioxygène", pourquoi: "C'est lui qui disparaît de la cloche."},
       {notion: "gaz", nom: "Une flamme s'y éteint.", categorie: "le diazote", pourquoi: "Il n'entretient pas la combustion."},
       {notion: "gaz", nom: "Une souris y meurt.", categorie: "le diazote", pourquoi: "Il n'entretient pas la respiration : « privé de vie »."},
       {notion: "gaz", nom: "Il reste sous la cloche après 12 jours.", categorie: "le diazote", pourquoi: "Il ne réagit pas avec le mercure."},
       {notion: "compo", nom: "Il représente environ 80 % de l'air.", categorie: "le diazote", pourquoi: "Le dioxygène, lui, en représente 20 %."}
     ]}
  ],

  redaction: [
    {id: "rd-lavoisier", notion: "lavoisier", titre: "Ce qu'a découvert Lavoisier", photo: true,
     document: "**L'expérience de Lavoisier (1776)**\n\nPendant 12 jours, Lavoisier fait bouillir du mercure dans une cornue reliée à une cloche contenant 1 L d'air. Une couche rouge (oxyde de mercure) se forme sur le mercure et le volume d'air diminue : il n'en reste que 0,73 L.\n\nDans le gaz restant, une souris meurt et une flamme s'éteint.\n\nQuand il chauffe ensuite l'oxyde rouge, l'oxyde disparaît, du mercure pur se reforme et le volume de gaz revient à 1 L. Ce gaz ravive la flamme d'une bougie.",
     consigne: "**D'après le document**, explique ce que Lavoisier a découvert : nomme les **deux gaz** de l'air, dis comment on les **reconnaît**, explique **pourquoi le volume d'air diminue**, et termine par la **composition de l'air**.",
     modele: "Lavoisier a montré que l'air contient deux gaz : le diazote et le dioxygène. Le volume d'air diminue de 1 L à 0,73 L parce que le dioxygène s'est combiné au mercure pour former la couche rouge d'oxyde de mercure. Le gaz qui reste est le diazote : une souris y meurt et une flamme s'y éteint, il n'entretient pas la vie. Quand on chauffe l'oxyde, le dioxygène est libéré : il ravive la flamme d'une bougie. Le dioxygène entretient la combustion et la respiration, le diazote ne les entretient pas. L'air est composé d'environ 80 % de diazote et de 20 % de dioxygène.",
     criteres: [
       {t: "Nomme les deux gaz : le diazote et le dioxygène", pts: 1},
       {t: "Explique que le volume diminue parce que le dioxygène s'est combiné au mercure (oxyde rouge)", pts: 2},
       {t: "Dit que le diazote éteint la flamme / tue la souris, et que le dioxygène ravive la flamme, en s'appuyant sur le document", pts: 2},
       {t: "Donne la composition : environ 80 % de diazote et 20 % de dioxygène", pts: 1}
     ]},
    {id: "rd-serre", notion: "serre", titre: "Expliquer l'effet de serre", photo: true,
     document: "**Un phénomène naturel… (manuel Hatier)**\n\nL'effet de serre est un phénomène naturel qui se produit à la surface de la Terre. Des gaz comme la vapeur d'eau, le dioxyde de carbone ou encore le méthane, appelés « gaz à effet de serre », sont naturellement présents dans l'atmosphère et se comportent comme le verre d'une serre : ils laissent passer une partie des rayons du Soleil mais empêchent les déperditions de chaleur vers l'espace.\n\n**… mais amplifié par les activités humaines**\n\nProduire de plus en plus d'énergie, nourrir une population croissante, se déplacer plus souvent… Tout cela rejette de plus en plus de dioxyde de carbone (combustions), de méthane (déchets) et d'halocarbures (industrie du froid).",
     consigne: "**À l'aide du document**, explique comment fonctionne l'**effet de serre naturel** et pourquoi il est **indispensable à la vie**. Explique ensuite pourquoi on parle aujourd'hui de **réchauffement climatique**.",
     modele: "Les rayons du Soleil traversent l'atmosphère et réchauffent la surface de la Terre, qui renvoie de la chaleur. Les gaz à effet de serre, comme la vapeur d'eau, le dioxyde de carbone et le méthane, retiennent une partie de cette chaleur, comme le verre d'une serre. Grâce à l'effet de serre, la température moyenne de la Terre est de 15 °C ; sans lui, elle serait de −18 °C : la vie ne serait pas possible. Mais en produisant de l'énergie, en se déplaçant et en nourrissant une population qui augmente, les humains rejettent de plus en plus de dioxyde de carbone, de méthane et d'halocarbures. Les activités humaines amplifient l'effet de serre, ce qui provoque le réchauffement climatique.",
     criteres: [
       {t: "Explique que les rayons du Soleil réchauffent la Terre, qui renvoie de la chaleur", pts: 1},
       {t: "Dit que les gaz à effet de serre retiennent une partie de cette chaleur (comme le verre d'une serre) et en cite au moins deux", pts: 2},
       {t: "Dit que grâce à l'effet de serre la Terre est à 15 °C, sinon elle serait à −18 °C", pts: 1},
       {t: "Explique que les activités humaines rejettent des gaz à effet de serre en excès et amplifient l'effet de serre", pts: 1},
       {t: "Conclut que cela provoque le réchauffement climatique", pts: 1}
     ]},
    {id: "rd-confusion", notion: "sante", titre: "Corrige ton camarade", photo: true,
     document: "**Un élève affirme :**\n\n« La pollution de l'air et le réchauffement climatique, c'est pareil. Le dioxyde de carbone donne des cancers, et les particules fines réchauffent la planète. De toute façon, à la campagne, l'air n'est jamais pollué. »",
     consigne: "Cet élève se trompe trois fois. **Corrige-le** en utilisant ce que tu as appris : la différence entre **gaz à effet de serre** et **polluants de l'air**, les **effets des particules fines** sur la santé, et pourquoi la pollution arrive **aussi à la campagne**.",
     modele: "Il ne faut pas confondre les gaz à effet de serre (responsables du réchauffement climatique) avec les polluants de l'air (gaz toxiques et particules fines qui ont un effet direct sur la santé). Le dioxyde de carbone est un gaz à effet de serre : il amplifie l'effet de serre, mais ce n'est pas lui qui donne des maladies. Les particules fines, elles, sont des polluants : elles sont si petites qu'elles pénètrent profondément dans les poumons et même dans le sang, et peuvent provoquer des inflammations, des infections ou des cancers. Enfin, l'air en mouvement transporte les gaz polluants et les particules fines : la pollution peut donc aussi arriver à la campagne. C'est pour cela qu'on surveille la qualité de l'air : selon l'OMS, elle cause plus de 7 millions de morts par an.",
     criteres: [
       {t: "Dit qu'il ne faut pas confondre gaz à effet de serre (réchauffement climatique) et polluants de l'air (effet direct sur la santé)", pts: 2},
       {t: "Classe le dioxyde de carbone parmi les gaz à effet de serre et les particules fines parmi les polluants", pts: 1},
       {t: "Explique que les particules fines pénètrent profondément dans les poumons et provoquent des maladies", pts: 1},
       {t: "Explique que l'air en mouvement transporte la pollution jusqu'à la campagne", pts: 1}
     ]}
  ]
});
})();

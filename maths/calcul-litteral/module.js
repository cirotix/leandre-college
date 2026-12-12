/* Module : maths · calcul littéral (4e), chapitre N3, première partie (1/2).
   Source (photos du 12/12/2026) : polycopié collé dans le cahier « N3 : Calcul littéral (1/2) » :
   I) Expressions littérales : définition (encadré vert), aire du rectangle L × l, programme de calcul « vers le brevet »
      (choisir un nombre, ajouter 3, multiplier par 9, soustraire 5 : 1 → 31, 3 → 49, remonter depuis 85 → 7, (x + 3) × 9 − 5) ;
   II) Remplacer une lettre par une valeur (2x + 1 pour x = 7) ;
   III) Tester une égalité (2x + 1 = 5 + x pour x = 1) ;
   IV) Réduire des expressions sans parenthèse (A = 2x + 3x² − x + 8 − 6x² − 13).
   Par cœur : la définition encadrée, la phrase de la partie IV et les deux méthodes (II et III), mot pour mot.
   Corrigé par rapport au polycopié : 8 − 13 = −5, donc A = −3x² + x − 5 (le polycopié écrit − 7).
   Compléter avec la partie 2/2 : enrichir ce fichier, sans changer la clé ni le dossier.
   Données + règles ; le moteur est dans lib/revision.js. */
(() => {
"use strict";

const {esc, pick, shuffle, fold} = Revision;
const ri = Revision.randInt;

/* ---------- notions ---------- */
const NOT = {
  def:     {p:1, name:"Expression littérale", d:"Des lettres pour des nombres inconnus"},
  prog:    {p:1, name:"Programme de calcul", d:"Suivre les étapes"},
  remonter:{p:1, name:"Remonter le programme", d:"Retrouver le nombre de départ"},
  ecrire:  {p:1, name:"Écrire l'expression", d:"Le programme avec x, attention aux parenthèses"},
  subst:   {p:2, name:"Remplacer une lettre", d:"Calculer pour une valeur"},
  egal:    {p:2, name:"Tester une égalité", d:"Chaque membre séparément"},
  famille: {p:3, name:"Même famille", d:"Termes en x², en x, nombres"},
  reduire: {p:3, name:"Réduire", d:"Regrouper les termes de même famille"}
};
const MAXM = 5;

/* ---------- écriture des nombres et des polynômes ---------- */
const MINUS = "−";
const sn = x => x < 0 ? MINUS + (-x) : String(x);
const fac = x => x < 0 ? `(${MINUS}${-x})` : String(x);           // nombre dans un produit
const sgn = () => Math.random() < .5 ? -1 : 1;
const nz = (a, b) => { let v; do { v = ri(a, b); } while (!v); return v; };
const VAR = ["", "x", "x²"];
/* un terme a·x^d, avec son signe (first : pas de « + » devant) */
function termTxt(c, d, first){
  const abs = Math.abs(c), body = d === 0 ? String(abs) : (abs === 1 ? "" : abs) + VAR[d];
  if (first) return (c < 0 ? MINUS : "") + body;
  return (c < 0 ? ` ${MINUS} ` : " + ") + body;
}
const termsTxt = ts => ts.map(([c, d], i) => termTxt(c, d, i === 0)).join("") || "0";
/* polynôme [c0, c1, c2…] écrit dans l'ordre du cours : x², x, nombre */
const polyTxt = p => termsTxt(p.map((c, d) => [c, d]).filter(([c]) => Math.abs(c) > 1e-9).reverse());
const peq = (p, q) => { for (let i = 0; i < Math.max(p.length, q.length); i++) if (Math.abs((p[i] || 0) - (q[i] || 0)) > 1e-9) return false; return true; };

/* ---------- lecture d'une expression tapée : 2x+1, (x+3)*9-5, (x+3)×9−5, -3x²+x-5, 3x^2… ---------- */
const P = {
  add: (a, b) => Array.from({length: Math.max(a.length, b.length)}, (_, i) => (a[i] || 0) + (b[i] || 0)),
  neg: a => a.map(c => -c),
  mul: (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; })); return r; },
  deg: a => { for (let i = a.length - 1; i >= 0; i--) if (Math.abs(a[i]) > 1e-9) return i; return -1; }
};
function normExpr(v){
  return String(v).replace(/[−–—‒]/g, "-").replace(/[×·•∙]/g, "*").replace(/[÷:]/g, "/").replace(/²/g, "^2").replace(/X/g, "x")
    .replace(/,/g, ".").replace(/([0-9)])\s*x\s*(?=\d)/g, "$1*").replace(/x\s+x\s*(?=\d)/g, "x*")   // (x+3)x9, x x 3 : ce « x » est un signe ×
    .replace(/\s+/g, "");
}
function tokens(s){
  const out = []; let i = 0;
  while (i < s.length) {
    const m = s.slice(i).match(/^\d+(\.\d+)?/);
    if (m) { out.push({t: "n", v: parseFloat(m[0])}); i += m[0].length; continue; }
    const c = s[i];
    if ("x+-*/^()".includes(c)) { out.push({t: c}); i++; continue; }
    return null;
  }
  return out;
}
function parseExpr(v){
  const s = normExpr(v), ts = s && tokens(s);
  if (!ts || !ts.length) return null;
  let k = 0;
  const peek = () => ts[k] && ts[k].t;
  function atom(){
    const t = ts[k];
    if (!t) throw 0;
    if (t.t === "n") { k++; return [t.v]; }
    if (t.t === "x") { k++; return [0, 1]; }
    if (t.t === "(") { k++; const e = expr(); if (peek() !== ")") throw 0; k++; return e; }
    throw 0;
  }
  function power(){
    let a = atom();
    if (peek() === "^") { k++; const t = ts[k]; if (!t || t.t !== "n" || ![2, 3].includes(t.v)) throw 0; k++; let r = [1]; for (let i = 0; i < t.v; i++) r = P.mul(r, a); a = r; }
    return a;
  }
  function unary(){
    if (peek() === "-") { k++; return P.neg(unary()); }
    if (peek() === "+") { k++; return unary(); }
    return power();
  }
  function term(){
    let a = unary();
    for (;;) {
      const t = peek();
      if (t === "*") { k++; a = P.mul(a, unary()); }
      else if (t === "/") { k++; const b = unary(); if (P.deg(b) !== 0) throw 0; a = a.map(c => c / b[0]); }
      else if (t === "n" || t === "x" || t === "(") a = P.mul(a, power());     // 2x, 3(x+1), (x+3)(x+1)
      else return a;
    }
  }
  function expr(){
    let a = term();
    while (peek() === "+" || peek() === "-") { const op = ts[k++].t, b = term(); a = op === "+" ? P.add(a, b) : P.add(a, P.neg(b)); }
    return a;
  }
  try { const r = expr(); return k === ts.length ? r : null; } catch (e) { return null; }
}
/* forme réduite : pas de parenthèses, chaque famille au plus une fois */
function isReduced(v){
  const s = normExpr(v);
  if (/[()]/.test(s)) return false;
  const parts = s.replace(/([^*/^])([+-])/g, "$1|$2").split("|").filter(Boolean), seen = new Set();
  for (const part of parts) {
    const p = parseExpr(part);
    if (!p) return false;
    const nzs = p.map((c, d) => [c, d]).filter(([c]) => Math.abs(c) > 1e-9);
    if (nzs.length !== 1 || seen.has(nzs[0][1])) return false;
    seen.add(nzs[0][1]);
  }
  return true;
}
/* champ « expression réduite » */
function polyField(target, label){
  const want = polyTxt(target);
  return {label: label || "Ton expression réduite", lang: "fr", inputmode: "text", check: v => {
    const p = parseExpr(v);
    if (!p) return {ok: false, fix: `Écris une expression, par exemple −3x² + x − 5 (x² ou x^2). → ${want}`};
    if (!peq(p, target)) return {ok: false, fix: `→ ${want}`};
    if (!isReduced(v)) return {ok: false, fix: `C'est égal, mais pas encore réduit : regroupe les termes de même famille. → ${want}`};
    return {ok: true, fix: "✓"};
  }};
}
/* champ « expression du programme » : toute expression égale est acceptée */
function exprField(target, naive, want){
  return {label: "Ton expression (× ou * pour multiplier)", lang: "fr", inputmode: "text", check: v => {
    const p = parseExpr(v);
    if (!p || !/x/i.test(String(v))) return {ok: false, fix: `Écris une expression avec la lettre x. → ${want}`};
    if (peq(p, target)) return {ok: true, fix: "✓"};
    if (naive && peq(p, naive)) return {ok: false, fix: `Attention aux parenthèses ! → ${want}`};
    return {ok: false, fix: `→ ${want}`};
  }};
}

/* saisie d'un nombre relatif : −12, -12, +12, (−12) */
function parseRel(v){
  const s = String(v).trim().replace(/[−–—‒]/g, "-").replace(/\s+/g, "").replace(/^\((.*)\)$/, "$1").replace(/^\+/, "");
  if (!/^-?\d+([.,]\d+)?$/.test(s)) return NaN;
  return Revision.parseNum(s);
}
function relField(ans, label){
  return {label: label || "Ta réponse", inputmode: "text", check: v => {
    const x = parseRel(v);
    if (isNaN(x)) return {ok: false, fix: `Écris un nombre. → ${sn(ans)}`};
    if (Math.abs(x - ans) < 1e-9) return {ok: true, fix: "✓"};
    if (ans !== 0 && Math.abs(x + ans) < 1e-9) return {ok: false, fix: `Attention au signe ! → ${sn(ans)}`};
    return {ok: false, fix: `→ ${sn(ans)}`};
  }};
}
function relChoices(ans, traps){
  const seen = new Set([ans]), out = [{t: sn(ans), ok: true}];
  const add = v => { if (Number.isInteger(v) && !seen.has(v) && out.length < 4) { seen.add(v); out.push({t: sn(v), ok: false}); } };
  shuffle(traps).forEach(add);
  let d = 1;
  while (out.length < 4) { add(ans + d); add(ans - d); d++; }
  return shuffle(out);
}
const textChoices = (good, traps) => {
  const seen = new Set([good]), out = [{t: good, ok: true}];
  traps.forEach(t => { if (!seen.has(t) && out.length < 4) { seen.add(t); out.push({t, ok: false}); } });
  return out.length >= 3 ? shuffle(out) : null;
};

/* ---------- le « par cœur » : encadré et méthodes du polycopié, mot pour mot ---------- */
const PAR_COEUR = [
  {id:"pc-def", n:"def", source:"Polycopié · Définition (encadré)",
   card:"Qu'est-ce qu'une expression littérale ?",
   q:"Une expression littérale est…",
   text:"Une expression littérale est une expression contenant des lettres qui désignent des nombres inconnus.",
   o:["une expression contenant des lettres qui désignent des nombres inconnus",
      "une expression contenant des lettres qui désignent des opérations inconnues",
      "une expression contenant des nombres qui désignent des lettres inconnues",
      "une expression contenant seulement des nombres connus et des opérations"],
   trou:"Une expression littérale est une expression contenant des [[lettres|lettre]] qui désignent des [[nombres inconnus|nombre inconnu]]."},
  {id:"pc-remplacer", n:"subst", source:"Polycopié · II) Méthode",
   card:"Comment calcule-t-on 2x + 1 quand x vaut 7 ? (la méthode)",
   q:"Pour calculer une expression comme 2x + 1 quand x vaut 7…",
   text:"On remplace la lettre par la valeur proposée et on calcule.",
   o:["On remplace la lettre par la valeur proposée et on calcule.",
      "On remplace la valeur proposée par la lettre et on calcule.",
      "On ajoute la valeur proposée à la lettre et on calcule.",
      "On remplace la lettre par zéro et on calcule."],
   trou:"On [[remplace|remplacer]] la [[lettre]] par la valeur proposée et on [[calcule|calculer]]."},
  {id:"pc-tester", n:"egal", source:"Polycopié · III) Méthode",
   card:"Comment teste-t-on si l'égalité 2x + 1 = 5 + x est vraie pour x = 1 ? (les 2 étapes)",
   q:"Pour tester l'égalité 2x + 1 = 5 + x pour x = 1…",
   text:"1. On remplace x par 1 et on calcule chaque membre séparément. 2. On compare et on conclut.",
   o:["1. On remplace x par 1 et on calcule chaque membre séparément. 2. On compare et on conclut.",
      "1. On remplace x par 1 et on calcule les deux membres ensemble. 2. On compare et on conclut.",
      "1. On remplace x par 1 dans le membre de gauche seulement. 2. On compare et on conclut.",
      "1. On résout l'égalité pour trouver x. 2. On compare avec 1 et on conclut."],
   trou:"1. On remplace x par 1 et on calcule chaque [[membre|membres]] [[séparément|separement]]. 2. On [[compare|comparer]] et on [[conclut|conclure|conclu]]."},
  {id:"pc-reduire", n:"reduire", source:"Polycopié · IV) Réduire",
   card:"Que veut dire « réduire une expression » ?",
   q:"Réduire une expression revient à…",
   text:"Réduire une expression revient à regrouper les termes de « même famille ».",
   o:["regrouper les termes de « même famille »",
      "regrouper tous les termes en un seul nombre",
      "supprimer les termes de « même famille »",
      "multiplier les termes de « même famille »"],
   trou:"Réduire une expression revient à [[regrouper|grouper|rassembler]] les [[termes|terme]] de « même [[famille]] »."}
];
const PCBY = Object.fromEntries(PAR_COEUR.map(p => [p.id, p]));

/* ---------- questions de cours ---------- */
const COURS = [
  {id:"rect", n:"def", card:"Quelle formule utilise-t-on pour calculer l'aire d'un rectangle de longueur L et de largeur l ?",
   q:"L'aire d'un rectangle de longueur L et de largeur l se calcule avec la formule…",
   a:"L × l\nC'est une expression littérale : L et l sont des lettres qui désignent des nombres.",
   o:["L × l","L + l","2 × L + 2 × l","L × L"]},
  {id:"rectcalc", n:"def", card:"Avec la formule L × l, quelle est l'aire d'un rectangle de longueur 7 cm et de largeur 4 cm ?",
   q:"Avec L × l, l'aire d'un rectangle de longueur 7 cm et de largeur 4 cm est…",
   a:"7 × 4 = 28 cm².\nOn remplace L par 7 et l par 4.",
   o:["28 cm²","11 cm²","22 cm²","74 cm²"]},
  {id:"numer", n:"def", card:"3 × 5 + 2 est-il une expression littérale ?",
   q:"3 × 5 + 2 est…",
   a:"Non : il n'y a aucune lettre. C'est une expression numérique (elle vaut 17).",
   o:["une expression numérique : il n'y a aucune lettre","une expression littérale : il y a des opérations","une égalité","un programme de calcul"]},
  {id:"deuxx", n:"def", card:"Que veut dire 2x ?",
   q:"L'écriture 2x veut dire…",
   a:"2 × x : entre un nombre et une lettre, on n'écrit pas le signe ×.",
   o:["2 × x","2 + x","x × x","le nombre 2 suivi du chiffre x"]},
  {id:"xcarre", n:"def", card:"Que veut dire x² ?",
   q:"x² veut dire…",
   a:"x × x (« x au carré »).",
   o:["x × x","2 × x","x + x","x + 2"]},
  {id:"p1", n:"prog", card:"Programme : choisir un nombre, ajouter 3, multiplier par 9, soustraire 5. Qu'obtient-on avec 1 ?",
   q:"Programme : choisir un nombre, ajouter 3, multiplier par 9, soustraire 5. Avec 1 au départ, on obtient…",
   a:"31.\n1 + 3 = 4 ; 4 × 9 = 36 ; 36 − 5 = 31.",
   o:["31","23","40","36"]},
  {id:"p3", n:"prog", card:"Même programme (ajouter 3, multiplier par 9, soustraire 5). Qu'obtient-on avec 3 ?",
   q:"Même programme (ajouter 3, multiplier par 9, soustraire 5). Avec 3 au départ, on obtient…",
   a:"49.\n3 + 3 = 6 ; 6 × 9 = 54 ; 54 − 5 = 49.",
   o:["49","25","54","59"]},
  {id:"ligne", n:"prog", card:"Comment écrire en une seule ligne le calcul « 1, ajouter 3, multiplier par 9, soustraire 5 » ?",
   q:"En une seule ligne, le calcul « 1, ajouter 3, multiplier par 9, soustraire 5 » s'écrit…",
   a:"(1 + 3) × 9 − 5\nAttention aux parenthèses !",
   o:["(1 + 3) × 9 − 5","1 + 3 × 9 − 5","1 + 3 × (9 − 5)","(1 + 3 × 9) − 5"]},
  {id:"pourquoi", n:"prog", card:"Pourquoi faut-il des parenthèses dans (1 + 3) × 9 − 5 ?",
   q:"Dans (1 + 3) × 9 − 5, les parenthèses servent à…",
   a:"À multiplier TOUT le résultat 1 + 3 par 9.\nSans parenthèses, 1 + 3 × 9 − 5 commence par 3 × 9 et donne 23, pas 31.",
   o:["multiplier tout le résultat 1 + 3 par 9","multiplier seulement 3 par 9","faire la soustraction en premier","rien : on peut les enlever"]},
  {id:"r85", n:"remonter", card:"Programme : ajouter 3, multiplier par 9, soustraire 5. On obtient 85. Quel nombre a-t-on choisi au départ ?",
   q:"Programme : ajouter 3, multiplier par 9, soustraire 5. On obtient 85. Le nombre de départ est…",
   a:"7. On « remonte » le programme :\n85 + 5 = 90 ; 90 : 9 = 10 ; 10 − 3 = 7.",
   o:["7","10","13","765"]},
  {id:"rmeth", n:"remonter", card:"Comment retrouver le nombre de départ quand on connaît le résultat d'un programme ?",
   q:"Pour retrouver le nombre de départ à partir du résultat, on…",
   a:"On « remonte » le programme : on part de la fin et, à chaque étape, on fait l'opération contraire.",
   o:["« remonte » le programme : de la fin vers le début, avec les opérations contraires",
      "refait le programme dans le même ordre avec le résultat",
      "« remonte » le programme : de la fin vers le début, avec les mêmes opérations",
      "divise le résultat par le nombre d'étapes"]},
  {id:"rsous", n:"remonter", card:"Quand on remonte un programme, par quoi remplace-t-on « soustraire 5 » ?",
   q:"En remontant le programme, « soustraire 5 » devient…",
   a:"Ajouter 5 (exemple : 85 + 5 = 90).", o:["ajouter 5","soustraire 5","multiplier par 5","diviser par 5"]},
  {id:"rmul", n:"remonter", card:"Quand on remonte un programme, par quoi remplace-t-on « multiplier par 9 » ?",
   q:"En remontant le programme, « multiplier par 9 » devient…",
   a:"Diviser par 9 (exemple : 90 : 9 = 10).", o:["diviser par 9","multiplier par 9","soustraire 9","ajouter 9"]},
  {id:"eprog", n:"ecrire", card:"Soit x le nombre de départ. Quelle expression littérale correspond au programme : ajouter 3, multiplier par 9, soustraire 5 ?",
   q:"Soit x le nombre de départ. Le programme « ajouter 3, multiplier par 9, soustraire 5 » s'écrit…",
   a:"(x + 3) × 9 − 5\nx → x + 3 → (x + 3) × 9 → (x + 3) × 9 − 5.",
   o:["(x + 3) × 9 − 5","x + 3 × 9 − 5","(x + 3) × (9 − 5)","x × 9 + 3 − 5"]},
  {id:"eaj", n:"ecrire", card:"Le nombre de départ est x. Que devient-il après « ajouter 3 » ?",
   q:"Le nombre de départ est x. Après « ajouter 3 », on a…",
   a:"x + 3", o:["x + 3","3x","x × 3","3"]},
  {id:"emul", n:"ecrire", card:"On a x + 3. Que devient cette expression après « multiplier par 9 » ?",
   q:"On a x + 3. Après « multiplier par 9 », on a…",
   a:"(x + 3) × 9\nLes parenthèses sont indispensables : on multiplie tout x + 3.",
   o:["(x + 3) × 9","x + 3 × 9","x + 27","9x + 3"]},
  {id:"s7", n:"subst", card:"Que vaut 2x + 1 si x vaut 7 ?",
   q:"Si x vaut 7, 2x + 1 = …",
   a:"15.\n2x + 1 = 2 × 7 + 1 = 14 + 1 = 15.",
   o:["15","28","10","16"]},
  {id:"s27", n:"subst", card:"Pour x = 7, pourquoi 2x ne vaut-il pas 27 ?",
   q:"Pour x = 7, 2x vaut…",
   a:"Parce que 2x veut dire 2 × x : 2 × 7 = 14.",
   o:["14","27","9","72"]},
  {id:"s0", n:"subst", card:"Que vaut 2x + 1 si x vaut 0 ?",
   q:"Si x vaut 0, 2x + 1 = …",
   a:"1.\n2 × 0 + 1 = 0 + 1 = 1.", o:["1","3","21","0"]},
  {id:"sneg", n:"subst", card:"Que vaut x² si x vaut −3 ?",
   q:"Si x vaut −3, x² = …",
   a:"9.\nx² = (−3) × (−3) = 9 (même signe → positif).", o:["9","−9","−6","6"]},
  {id:"membres", n:"egal", card:"Dans l'égalité 2x + 1 = 5 + x, comment appelle-t-on 2x + 1 et 5 + x ?",
   q:"Dans l'égalité 2x + 1 = 5 + x, 2x + 1 et 5 + x sont…",
   a:"Les deux membres de l'égalité : 2x + 1 est le membre de gauche, 5 + x le membre de droite.",
   o:["les deux membres de l'égalité","les deux facteurs de l'égalité","les deux termes de l'égalité","les deux familles de l'égalité"]},
  {id:"e1", n:"egal", card:"L'égalité 2x + 1 = 5 + x est-elle vraie pour x = 1 ?",
   q:"L'égalité 2x + 1 = 5 + x, pour x = 1, est…",
   a:"Non.\nMembre de gauche : 2 × 1 + 1 = 3. Membre de droite : 5 + 1 = 6.\nLes deux membres ne sont pas égaux pour x = 1, donc l'égalité est fausse pour x = 1.",
   o:["fausse : 3 d'un côté, 6 de l'autre","vraie : les deux membres valent 6","vraie : les deux membres valent 3","fausse : 4 d'un côté, 6 de l'autre"]},
  {id:"e4", n:"egal", card:"L'égalité 2x + 1 = 5 + x est-elle vraie pour x = 4 ?",
   q:"L'égalité 2x + 1 = 5 + x, pour x = 4, est…",
   a:"Oui !\nMembre de gauche : 2 × 4 + 1 = 9. Membre de droite : 5 + 4 = 9.\nLes deux membres sont égaux pour x = 4, donc l'égalité est vraie pour x = 4.",
   o:["vraie : les deux membres valent 9","fausse : 9 d'un côté, 8 de l'autre","fausse : 25 d'un côté, 9 de l'autre","vraie : les deux membres valent 25"]},
  {id:"equand", n:"egal", card:"Quand dit-on qu'une égalité est vraie pour une valeur de x ?",
   q:"Une égalité est vraie pour une valeur de x quand…",
   a:"Quand, pour cette valeur, les deux membres sont égaux.",
   o:["les deux membres sont égaux pour cette valeur","le membre de gauche est plus grand","on trouve x dans les deux membres","le membre de droite vaut 0"]},
  {id:"econcl", n:"egal", card:"Les deux membres de 2x + 1 = 5 + x ne sont pas égaux pour x = 1. Comment rédiges-tu la conclusion ?",
   q:"Les deux membres ne sont pas égaux pour x = 1. On conclut…",
   a:"« Les deux membres ne sont pas égaux pour x = 1, donc l'égalité est fausse pour x = 1. »",
   o:["donc l'égalité est fausse pour x = 1","donc l'égalité est fausse pour toutes les valeurs de x","donc l'égalité est vraie pour x = 1","donc x n'existe pas"]},
  {id:"fam", n:"famille", card:"Dans A = 2x + 3x² − x + 8 − 6x² − 13, quelles sont les trois familles de termes ?",
   q:"Dans A = 2x + 3x² − x + 8 − 6x² − 13, les termes en x² sont…",
   a:"Les termes en x² : 3x² et −6x².\nLes termes en x : 2x et −x.\nLes nombres seuls : 8 et −13.",
   o:["3x² et −6x²","3x² et 2x","2x et −x","8 et −13"]},
  {id:"fx", n:"famille", card:"3x² et 3x sont-ils de la même famille ?",
   q:"3x² et 3x…",
   a:"Non : 3x² est un terme en x², 3x est un terme en x. On ne peut pas les regrouper.",
   o:["ne sont pas de la même famille","sont de la même famille : ils ont le même nombre devant","sont de la même famille : ils ont tous les deux un x","se regroupent en 6x³"]},
  {id:"fmoins", n:"famille", card:"Dans une expression, −x, c'est combien de x ?",
   q:"Le terme −x, c'est…",
   a:"−1 fois x : −x = −1 × x.\nC'est pour ça que 2x − x = (2 − 1)x = x.",
   o:["−1 × x","0 × x","−2 × x","1 × x"]},
  {id:"rA", n:"reduire", card:"Réduis A = 2x + 3x² − x + 8 − 6x² − 13.",
   q:"Réduire A = 2x + 3x² − x + 8 − 6x² − 13 donne…",
   a:"A = 3x² − 6x² + 2x − x + 8 − 13\nA = (3 − 6)x² + (2 − 1)x + (8 − 13)\nA = −3x² + x − 5",
   tip:"Attention : 8 − 13 = −5 (le polycopié écrit − 7 à la dernière ligne, c'est une erreur).",
   o:["−3x² + x − 5","−3x² + x − 7","3x² + x − 5","−3x² + 3x − 5"]},
  {id:"rx2", n:"reduire", card:"Combien font 3x² − 6x² ?",
   q:"3x² − 6x² = …",
   a:"(3 − 6)x² = −3x²", o:["−3x²","3x²","−3x⁴","−3"]},
  {id:"rx", n:"reduire", card:"Combien font 2x − x ?",
   q:"2x − x = …",
   a:"(2 − 1)x = x", o:["x","2","1","2x²"]},
  {id:"rpas", n:"reduire", card:"Peut-on réduire 3x + 5 ?",
   q:"L'expression 3x + 5…",
   a:"Non : 3x et 5 ne sont pas de la même famille. 3x + 5 est déjà réduite (ce n'est pas 8x !).",
   o:["est déjà réduite","se réduit en 8x","se réduit en 8","se réduit en 15x"]},
  {id:"rxx", n:"reduire", card:"Combien font x + x ? Et x × x ?",
   q:"x + x = …",
   a:"x + x = 2x (deux fois x).\nx × x = x² (x au carré).", o:["2x","x²","2","x2"]}
];

/* ---------- programmes de calcul ---------- */
const OPS = {
  "+": {word: a => `Ajouter ${a}.`, f: (v, a) => v + a, inv: "−", txt: "+"},
  "−": {word: a => `Soustraire ${a}.`, f: (v, a) => v - a, inv: "+", txt: "−"},
  "×": {word: a => `Multiplier par ${a}.`, f: (v, a) => v * a, inv: ":", txt: "×"}
};
function makeProg(){
  const n = pick([3, 3, 3, 4]), steps = [];
  const kinds = n === 3 ? pick([["+", "×", "−"], ["−", "×", "+"], ["×", "+", "×"], ["+", "×", "+"], ["×", "−", "×"], ["+", "×", "−"]])
                        : pick([["+", "×", "−", "×"], ["×", "+", "×", "−"], ["−", "×", "+", "×"]]);
  kinds.forEach(k => steps.push([k, k === "×" ? ri(2, 9) : ri(1, 12)]));
  return steps;
}
const progBox = steps => `<div style="display:inline-block;margin:10px auto 2px;padding:8px 16px;border:1.6px solid currentColor;border-radius:6px;text-align:left;line-height:1.6">• Choisir un nombre.<br>${steps.map(([k, a]) => "• " + OPS[k].word(a)).join("<br>")}</div>`;
const progWords = steps => ["choisir un nombre", ...steps.map(([k, a]) => OPS[k].word(a).replace(/\.$/, "").toLowerCase())].join(", ");
function runProg(steps, x){
  const line = [], vals = [x];
  let v = x;
  steps.forEach(([k, a]) => { const w = OPS[k].f(v, a); line.push(`${k === "×" ? fac(v) : sn(v)} ${OPS[k].txt} ${a} = ${sn(w)}`); v = w; vals.push(w); });
  return {res: v, line, vals};
}
/* l'expression littérale du programme, comme au polycopié : x → x + 3 → (x + 3) × 9 → (x + 3) × 9 − 5 */
function progExpr(steps){
  let s = "x", sum = false, poly = [0, 1], naive = [0, 1], nTxt = "x";
  const chain = ["x"];
  steps.forEach(([k, a]) => {
    if (k === "×") { s = s === "x" ? `${a}x` : (sum ? `(${s})` : s) + ` × ${a}`; poly = P.mul(poly, [a]); sum = false; }
    else { s = `${s} ${k} ${a}`; poly = P.add(poly, [k === "+" ? a : -a]); sum = true; }
    chain.push(s);
  });
  /* même chose sans parenthèses (l'erreur classique) */
  let ev = null;
  const naiveStr = s.replace(/[()]/g, "");
  naive = parseExpr(naiveStr.replace(/−/g, "-").replace(/×/g, "*"));
  ev = parseExpr(s.replace(/−/g, "-").replace(/×/g, "*"));
  return {s, poly: ev || poly, naive, naiveStr, chain, nTxt};
}

/* ---------- expressions à calculer pour une valeur ---------- */
function substCase(){
  let v = Math.random() < .25 ? -ri(1, 5) : ri(1, 9);
  const a = ri(2, 9), b = ri(1, 12), F = pick(["ax+b", "ax+b", "ax-b", "a(x+b)", "x2+b", "ax2", "b-ax"]);
  let expr, res, steps, dist = [];
  const V = fac(v);
  if (F === "ax+b") { expr = `${a}x + ${b}`; res = a * v + b; steps = `${a} × ${V} + ${b} = ${sn(a * v)} + ${b} = ${sn(res)}`; dist = [a + v + b, a * (v + b), v > 0 ? a * 10 + v + b : a * v - b]; }
  else if (F === "ax-b") { expr = `${a}x ${MINUS} ${b}`; res = a * v - b; steps = `${a} × ${V} ${MINUS} ${b} = ${sn(a * v)} ${MINUS} ${b} = ${sn(res)}`; dist = [a * (v - b), a + v - b, v > 0 ? a * 10 + v - b : a * v + b]; }
  else if (F === "b-ax") { expr = `${b} ${MINUS} ${a}x`; res = b - a * v; steps = `${b} ${MINUS} ${a} × ${V} = ${b} ${MINUS} ${fac(a * v)} = ${sn(res)}`; dist = [(b - a) * v, b + a * v, a * v - b]; }
  else if (F === "a(x+b)") { expr = `${a}(x + ${b})`; res = a * (v + b); steps = `${a} × (${V} + ${b}) = ${a} × ${fac(v + b)} = ${sn(res)}`; dist = [a * v + b, a + v + b, a * v + a]; }
  else if (F === "x2+b") { expr = `x² + ${b}`; res = v * v + b; steps = `${V}² + ${b} = ${V} × ${V} + ${b} = ${v * v} + ${b} = ${res}`; dist = [2 * v + b, -v * v + b, v * v]; }
  else { expr = `${a}x²`; if (a * v * v > 400) v = Math.sign(v) * ri(1, 4); res = a * v * v; steps = `${a} × ${fac(v)}² = ${a} × ${v * v} = ${res}`; dist = [a * 2 * v, (a * v) * (a * v), -res]; }
  return {expr, v, res, steps, dist};
}

/* ---------- égalités à tester ---------- */
function egalCase(){
  const v = Math.random() < .2 ? -ri(1, 4) : ri(0, 9), wantTrue = Math.random() < .5;
  const L = pick([
    () => { const a = ri(2, 6), b = ri(1, 9); return {s: `${a}x + ${b}`, f: x => a * x + b, st: x => `${a} × ${fac(x)} + ${b}`}; },
    () => { const a = ri(2, 6), b = ri(1, 9); return {s: `${a}x ${MINUS} ${b}`, f: x => a * x - b, st: x => `${a} × ${fac(x)} ${MINUS} ${b}`}; },
    () => { const b = ri(1, 9); return {s: `x² + ${b}`, f: x => x * x + b, st: x => `${fac(x)}² + ${b}`}; }
  ])();
  /* membre de droite c + x ou c + kx, avec c choisi pour que l'égalité soit vraie (ou fausse) */
  const k = pick([1, 1, 2, 3]), target = L.f(v) + (wantTrue ? 0 : pick([-3, -2, -1, 1, 2, 3]));
  const c = target - k * v, kx = k === 1 ? "x" : `${k}x`;
  const R = c === 0 ? {s: kx, f: x => k * x, st: x => k === 1 ? fac(x) : `${k} × ${fac(x)}`}
    : Math.random() < .5 ? {s: `${sn(c)} + ${kx}`, f: x => c + k * x, st: x => `${sn(c)} + ${k === 1 ? fac(x) : `${k} × ${fac(x)}`}`}
    : {s: `${kx} ${c < 0 ? MINUS : "+"} ${Math.abs(c)}`, f: x => k * x + c, st: x => `${k === 1 ? fac(x) : `${k} × ${fac(x)}`} ${c < 0 ? MINUS : "+"} ${Math.abs(c)}`};
  const g = L.f(v), d = R.f(v), ok = g === d;
  return {eq: `${L.s} = ${R.s}`, v, g, d, ok, L, R};
}
const egalSteps = e => `<p class="label" style="color:var(--red)">À savoir par cœur · ${esc(PCBY["pc-tester"].source)}</p>
  <p>1. On remplace x par ${sn(e.v)} et on calcule chaque membre séparément.</p>
  <p>• Membre de gauche : ${esc(e.L.s)} = ${esc(e.L.st(e.v))} = ${sn(e.g)}.</p>
  <p>• Membre de droite : ${esc(e.R.s)} = ${esc(e.R.st(e.v))} = ${sn(e.d)}.</p>
  <p class="concl">2. On compare et on conclut. ${e.ok ? `Les deux membres sont égaux pour x = ${sn(e.v)}, donc l'égalité est vraie pour x = ${sn(e.v)}.` : `Les deux membres ne sont pas égaux pour x = ${sn(e.v)}, donc l'égalité est fausse pour x = ${sn(e.v)}.`}</p>`;

/* ---------- expressions à réduire ---------- */
function reduceCase(level){
  /* level 1 : 2 ou 3 termes, une ou deux familles ; level 2 : comme au polycopié, 3 familles, 6 termes */
  for (;;) {
    const fams = level === 1 ? shuffle([0, 1, 2]).slice(0, pick([1, 2])) : [0, 1, 2];
    const terms = [];
    fams.forEach(d => { const k = level === 1 ? (fams.length === 1 ? pick([2, 3]) : pick([1, 2])) : 2; for (let i = 0; i < k; i++) terms.push([d === 0 ? sgn() * ri(1, 15) : sgn() * ri(1, 9), d]); });
    if (terms.length < 2 || !fams.some(d => d > 0)) continue;
    const res = [0, 0, 0];
    terms.forEach(([c, d]) => { res[d] += c; });
    if (fams.some(d => res[d] === 0)) continue;
    if (fams.every(d => terms.filter(t => t[1] === d).length < 2)) continue;   // il faut quelque chose à regrouper
    let order = shuffle(terms.slice());
    if (order[0][0] < 0 && Math.random() < .6) order = shuffle(terms.slice());
    return {terms: order, res, fams};
  }
}
function reduceSteps(r){
  const byF = [2, 1, 0].filter(d => r.fams.includes(d));
  const grouped = byF.flatMap(d => r.terms.filter(t => t[1] === d));
  const coefTxt = (c, d) => d === 0 ? sn(c) : String(Math.abs(c) === 1 ? (c < 0 ? MINUS + "1" : "1") : sn(c));
  const fact = byF.map(d => {
    const ts = r.terms.filter(t => t[1] === d);
    if (ts.length === 1) return termTxt(ts[0][0], d, true);
    const inner = ts.map(([c], i) => i === 0 ? coefTxt(c, d) : (c < 0 ? ` ${MINUS} ` : " + ") + (d === 0 ? Math.abs(c) : Math.abs(c))).join("");
    return `(${inner})${VAR[d]}`;
  });
  return {grouped: termsTxt(grouped), fact: fact.join(" + ").replace(/\+ −/g, `${MINUS} `), res: polyTxt(r.res)};
}
function reduceTraps(r){
  const t = [];
  const p = r.res.slice();
  /* erreur de signe sur un terme soustrait */
  r.fams.forEach(d => {
    const neg = r.terms.filter(x => x[1] === d && x[0] < 0);
    if (neg.length) { const q = p.slice(); q[d] = p[d] - 2 * neg[0][0]; if (q[d]) t.push(polyTxt(q)); }
    const q2 = p.slice(); q2[d] = -p[d]; t.push(polyTxt(q2));
  });
  /* tout mélanger : x² et x regroupés */
  if (r.fams.includes(2) && r.fams.includes(1)) { const q = [p[0], 0, p[1] + p[2]]; if (q[2]) t.push(polyTxt(q)); }
  /* tout additionner en un seul terme */
  const all = p.reduce((a, b) => a + b, 0);
  if (all) t.push(termTxt(all, Math.max(...r.fams), true));
  const q3 = p.slice(); const d0 = pick(r.fams); q3[d0] += pick([-2, -1, 1, 2]); if (q3[d0]) t.push(polyTxt(q3));
  return shuffle(t);
}

/* ---------- familles ---------- */
const famName = d => ["un nombre seul", "un terme en x", "un terme en x²"][d];

/* ---------- exercices (nouveaux nombres à chaque fois) ---------- */
const GEN = {
  defG(){
    const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), want = Math.random() < .6;
    const lit = [`${a}x + ${b}`, `${a} × y ${MINUS} ${b}`, `L × l`, `(x + ${a}) × ${b}`, `${a}n + ${b}`, `x² + ${a}`, `2 × a + 2 × b`];
    const num = [`${a} × ${b} + ${c}`, `(${a} + ${b}) × ${c}`, `${a * b} : ${b} + ${c}`, `${a}² + ${b}`, `${a} + ${b} ${MINUS} ${c}`, `(${a} + ${c}) × ${b} ${MINUS} 5`];
    if (want) {
      const good = pick(lit), opts = textChoices(good, shuffle(num).slice(0, 3));
      return {n:"def", kind:"choice", prompt:"Laquelle de ces écritures est une <b>expression littérale</b> ?", short:"Reconnaître une expression littérale",
        opts, answerText: good, steps:`<p class="concl">${esc(good)} contient une lettre qui désigne un nombre inconnu : c'est une expression littérale. Les autres ne contiennent que des nombres.</p>`};
    }
    const good = pick(num), opts = textChoices(good, shuffle(lit).slice(0, 3));
    return {n:"def", kind:"choice", prompt:"Laquelle de ces écritures n'est <b>pas</b> une expression littérale ?", short:"Reconnaître une expression sans lettre",
      opts, answerText: good, steps:`<p class="concl">${esc(good)} ne contient aucune lettre : ce n'est pas une expression littérale (c'est une expression numérique).</p>`};
  },
  progRun(){
    const st = makeProg(), x = Math.random() < .2 ? -ri(1, 5) : ri(1, 10), r = runProg(st, x);
    const naive = parseExpr(progExpr(st).naiveStr.replace(/x/g, `(${x})`).replace(/−/g, "-").replace(/×/g, "*"));
    return {n:"prog", kind:"num", ans:r.res, wide:true,
      prompt:`On considère le programme de calcul suivant :<div style="text-align:center">${progBox(st)}</div><p>Qu'obtient-on en choisissant <b>${sn(x)}</b> comme nombre de départ ?</p>`,
      short:`Programme (${progWords(st)}) avec ${sn(x)}`,
      dist:[naive ? Math.round(naive[0]) : r.res + 10, r.vals[r.vals.length - 2], r.res + st[st.length - 1][1] * 2],
      steps:`<p>• ${sn(x)}</p>${r.line.map(l => `<p>• ${l}</p>`).join("")}<p class="concl">On obtient ${sn(r.res)}.</p>`};
  },
  progBack(){
    let st, x, r;
    do { st = makeProg(); x = ri(1, 12); r = runProg(st, x); } while (r.res <= 0 || r.res > 999);
    const back = [], vals = r.vals;
    for (let i = st.length - 1; i >= 0; i--) {
      const [k, a] = st[i], inv = OPS[k].inv;
      back.push(`${sn(vals[i + 1])} ${inv === ":" ? ":" : inv} ${a} = ${sn(vals[i])}`);
    }
    return {n:"remonter", kind:"num", ans:x, wide:true,
      prompt:`On considère le programme de calcul suivant :<div style="text-align:center">${progBox(st)}</div><p>On obtient <b>${sn(r.res)}</b>. Quel nombre a-t-on choisi au départ ?</p>`,
      short:`Remonter le programme (${progWords(st)}) depuis ${sn(r.res)}`,
      dist:[runProg(st, r.res).res, vals[1], x + st[0][1], vals[vals.length - 2]],
      steps:`<p>On « remonte » le programme : on part de ${sn(r.res)} et on fait les opérations contraires, de la dernière étape à la première.</p><p>• ${sn(r.res)}</p>${back.map(l => `<p>• ${l}</p>`).join("")}<p class="concl">Le nombre de départ est ${sn(x)}. (Vérification : avec ${sn(x)}, on retrouve bien ${sn(r.res)}.)</p>`};
  },
  progWrite(){
    let st, e;
    do { st = makeProg(); e = progExpr(st); } while (!e.naive || peq(e.naive, e.poly));
    /* pièges : sans parenthèses, étapes dans le désordre, mauvais nombre */
    const traps = [e.naiveStr];
    const sw = st.slice(); [sw[0], sw[1]] = [sw[1], sw[0]]; const es = progExpr(sw); if (!peq(es.poly, e.poly)) traps.push(es.s);
    const ch = st.map(([k, a], i) => i === st.length - 1 ? [k === "+" ? "−" : k === "−" ? "+" : "×", k === "×" ? a + 1 : a] : [k, a]);
    traps.push(progExpr(ch).s);
    const sw2 = st.slice(); [sw2[1], sw2[2]] = [sw2[2], sw2[1]]; const es2 = progExpr(sw2); if (!peq(es2.poly, e.poly)) traps.push(es2.s);
    const opts = textChoices(e.s, traps);
    if (!opts || opts.length < 4) return GEN.progWrite();
    return {n:"ecrire", kind:"expr", wide:true, opts, target:e.poly, naive:e.naive, answerText:e.s,
      prompt:`On considère le programme de calcul suivant :<div style="text-align:center">${progBox(st)}</div><p>Soit <b>x</b> le nombre de départ. Écris une expression littérale correspondant à ce programme.</p>`,
      short:`Expression du programme (${progWords(st)})`,
      steps:`${e.chain.map(c => `<p>• ${esc(c)}</p>`).join("")}<p class="concl">L'expression est ${esc(e.s)}.</p>${st.some(([k]) => k === "×") && e.s.includes("(") ? `<p>Attention aux parenthèses : sans elles, ${esc(e.naiveStr)} ne fait pas le même calcul.</p>` : ""}`};
  },
  subst(){
    const c = substCase();
    return {n:"subst", kind:"num", ans:c.res,
      prompt:`Que vaut <b>${esc(c.expr)}</b> si x vaut <b>${sn(c.v)}</b> ?`, short:`${c.expr} pour x = ${sn(c.v)}`, dist:c.dist,
      steps:`<p class="label" style="color:var(--red)">À savoir par cœur · ${esc(PCBY["pc-remplacer"].source)}</p><p>On remplace la lettre par la valeur proposée et on calcule.</p><p class="concl">${esc(c.expr)} = ${esc(c.steps)}</p>`};
  },
  subst2(){ // deux lettres, comme L × l
    const forms = [
      () => { const L = ri(3, 15), l = ri(2, L - 1); return {e:"L × l", vals:`L = ${L} et l = ${l}`, res:L * l, st:`${L} × ${l} = ${L * l}`, dist:[L + l, 2 * (L + l), L * L]}; },
      () => { const L = ri(3, 15), l = ri(2, L - 1); return {e:"2 × L + 2 × l", vals:`L = ${L} et l = ${l}`, res:2 * L + 2 * l, st:`2 × ${L} + 2 × ${l} = ${2 * L} + ${2 * l} = ${2 * L + 2 * l}`, dist:[L * l, L + l, 2 * (L * l)]}; },
      () => { const a = ri(2, 6), b = ri(2, 6), x = ri(1, 8), y = ri(1, 8); return {e:`${a}x + ${b}y`, vals:`x = ${x} et y = ${y}`, res:a * x + b * y, st:`${a} × ${x} + ${b} × ${y} = ${a * x} + ${b * y} = ${a * x + b * y}`, dist:[a * y + b * x, (a + b) * (x + y), a + x + b + y]}; }
    ];
    const f = pick(forms)();
    return {n:"subst", kind:"num", ans:f.res, prompt:`Calcule <b>${esc(f.e)}</b> pour <b>${f.vals}</b>.`, short:`${f.e} pour ${f.vals}`, dist:f.dist,
      steps:`<p>On remplace chaque lettre par sa valeur et on calcule.</p><p class="concl">${esc(f.e)} = ${esc(f.st)}</p>`};
  },
  egalG(){
    const e = egalCase();
    return {n:"egal", kind:"egal", e, wide:true,
      prompt:`L'égalité <b>${esc(e.eq)}</b> est-elle vraie pour <b>x = ${sn(e.v)}</b> ?`, short:`${e.eq} pour x = ${sn(e.v)}`,
      opts: shuffle(e.ok
        ? [{t:`Vraie : les deux membres valent ${sn(e.g)}`, ok:true}, {t:`Fausse : ${sn(e.g)} d'un côté, ${sn(e.g + 2)} de l'autre`, ok:false}, {t:`Vraie : les deux membres valent ${sn(e.g + 1)}`, ok:false}]
        : [{t:`Fausse : ${sn(e.g)} d'un côté, ${sn(e.d)} de l'autre`, ok:true}, {t:`Vraie : les deux membres valent ${sn(e.g)}`, ok:false}, {t:`Vraie : les deux membres valent ${sn(e.d)}`, ok:false}]),
      answerText: e.ok ? `vraie (les deux membres valent ${sn(e.g)})` : `fausse (${sn(e.g)} ≠ ${sn(e.d)})`,
      steps: egalSteps(e)};
  },
  famG(){
    const d = pick([0, 1, 2]), make = dd => termTxt(dd === 0 ? sgn() * ri(1, 15) : sgn() * ri(1, 9), dd, true);
    const ref = make(d);
    let good; do { good = make(d); } while (good === ref);
    const others = [0, 1, 2].filter(x => x !== d), traps = [];
    while (traps.length < 3) { const t = make(pick(others)); if (!traps.includes(t) && t !== good) traps.push(t); }
    /* piège : même nombre devant, autre famille */
    const m = ref.match(/^−?\d+/);
    if (m && d !== 0) { const alt = termTxt(parseInt(m[0].replace(MINUS, "-"), 10), d === 2 ? 1 : 2, true); if (!traps.includes(alt) && alt !== good) traps[0] = alt; }
    return {n:"famille", kind:"choice", prompt:`Quel terme est de la <b>même famille</b> que <b>${esc(ref)}</b> ?`, short:`Même famille que ${ref}`,
      opts: shuffle([{t:good, ok:true}, ...traps.map(t => ({t, ok:false}))]), answerText: good,
      steps:`<p class="concl">${esc(ref)} est ${famName(d)}, comme ${esc(good)}. ${d === 0 ? "" : "Le nombre devant ne compte pas : c'est la lettre (x ou x²) qui donne la famille."}</p>`};
  },
  famCount(){
    const r = reduceCase(2), d = pick([0, 1, 2]), A = termsTxt(r.terms), ts = r.terms.filter(t => t[1] === d).map(([c]) => termTxt(c, d, true));
    const good = ts.join(" et "), traps = [];
    [0, 1, 2].filter(x => x !== d).forEach(x => traps.push(r.terms.filter(t => t[1] === x).map(([c]) => termTxt(c, x, true)).join(" et ")));
    const mix = [r.terms.find(t => t[1] === d), r.terms.find(t => t[1] !== d)].map(([c, dd]) => termTxt(c, dd, true)).join(" et ");
    traps.push(mix);
    return {n:"famille", kind:"choice", wide:true, prompt:`Dans <b>A = ${esc(A)}</b>, quels sont les termes ${d === 0 ? "<b>sans lettre</b> (les nombres seuls)" : `en <b>${VAR[d]}</b>`} ?`,
      short:`Termes ${d === 0 ? "sans lettre" : "en " + VAR[d]} dans A = ${A}`,
      opts: textChoices(good, traps), answerText: good,
      steps:`<p class="concl">Termes en x² : ${r.terms.filter(t => t[1] === 2).map(([c]) => termTxt(c, 2, true)).join(" et ")} ; termes en x : ${r.terms.filter(t => t[1] === 1).map(([c]) => termTxt(c, 1, true)).join(" et ")} ; nombres seuls : ${r.terms.filter(t => t[1] === 0).map(([c]) => termTxt(c, 0, true)).join(" et ")}.</p>`};
  },
  red1(){ return reduceGen(1); },
  red2(){ return reduceGen(2); }
};
function reduceGen(level){
  const r = reduceCase(level), A = termsTxt(r.terms), s = reduceSteps(r), opts = textChoices(s.res, reduceTraps(r));
  if (!opts || opts.length < 4) return reduceGen(level);
  return {n:"reduire", kind:"poly", target:r.res, wide:level === 2, opts, answerText:s.res,
    prompt:`Réduis l'expression <b>A = ${esc(A)}</b>.`, short:`Réduire A = ${A}`,
    steps:`<p>A = ${esc(A)}</p>${s.grouped !== A ? `<p>A = ${esc(s.grouped)}</p>` : ""}${/\(/.test(s.fact) ? `<p>A = ${esc(s.fact)}</p>` : ""}<p class="concl">A = ${esc(s.res)}</p>`};
}
const GBY_N = {}, KIND = {};
Object.keys(GEN).forEach(g => { const e = GEN[g](); KIND[g] = e.kind; (GBY_N[e.n] = GBY_N[e.n] || []).push(g); });

/* ---------- passage au moteur ---------- */
const GROUPS = {"1": "Expressions et programmes", "2": "Remplacer et tester", "3": "Réduire"};
const NOTIONS = Object.entries(NOT).map(([id, n]) => ({id, name: n.name, tag: n.name, sub: `${GROUPS[n.p]} · ${n.d}`, group: String(n.p)}));
const UBY = Object.fromEntries(NOTIONS.map(u => [u.id, u]));

const review = e => `<span class="tag l${NOT[e.n].p}">${esc(NOT[e.n].name)}</span><span class="q">${esc(e.short)}</span><span>Réponse : <b>${esc(e.answerText || sn(e.ans))}</b></span>`;
const stepsH = e => `<div class="steps">${e.steps}</div>`;
const pcBadge = () => `<p class="label" style="color:var(--red)">À savoir par cœur</p>`;
const pcFront = card => `<div class="fbody"><span class="card-q">${esc(card)}</span><span class="hint">À savoir par cœur · touche la carte</span></div>`;

/* saisie tolérante pour les mots des phrases à trous */
const norm = s => fold(s).replace(/[’']/g, " ").replace(/[^a-z0-9+\- ]+/g, " ").replace(/\b(l|le|la|les|un|une|des|d|de|du|en|au|a)\b/g, " ").replace(/\s+/g, " ").trim();
const stem = s => s.split(" ").map(w => w.replace(/(es|e|s|x)$/, "")).join(" ");
const wordOk = (list, v) => { const a = norm(v); return !!a && list.some(k => { const kk = norm(k); return a === kk || stem(a) === stem(kk); }); };

function fromPC(p){
  return {n: p.n, notion: UBY[p.n], key: "p:" + p.id, kind: "choice", prompt: `${pcBadge()}${esc(p.q)}`, wide: true,
    opts: shuffle(p.o.map((t, i) => ({t, ok: i === 0}))), answerText: p.o[0], short: p.q,
    steps: `<p class="label" style="color:var(--red)">À savoir par cœur · ${esc(p.source)}</p><p class="concl">${esc(p.text)}</p>`, redo: () => fromPC(p)};
}
function fromCours(c){
  return {n: c.n, notion: UBY[c.n], key: "c:" + c.id, kind: "choice", prompt: esc(c.q), wide: true, tip: c.tip,
    opts: shuffle(c.o.map((t, i) => ({t, ok: i === 0}))), answerText: c.o[0], short: c.q,
    steps: `<p class="concl">${esc(c.a).replace(/\n/g, "<br>")}</p>`, redo: () => fromCours(c)};
}
function fromGen(g){
  const e = GEN[g]();
  return Object.assign(e, {notion: UBY[e.n], key: "g:" + g + ":" + e.short + ":" + (e.ans ?? e.answerText), redo: () => fromGen(g)});
}
function trou(p){
  const blanks = [];
  const html = esc(p.trou).replace(/\[\[([^\]]+)\]\]/g, (_, alts) => { blanks.push(alts.split("|")); return `<b style="color:var(--red)">(${blanks.length})</b> ______`; });
  return {unit: UBY[p.n], kind: "fields", wide: true,
    prompt: `${pcBadge()}Complète la phrase du cours :<p style="margin-top:8px">${html}</p>`,
    fields: blanks.map((alts, i) => ({label: `Mot (${i + 1})`, lang: "fr", check: v => { const ok = wordOk(alts, v); return {ok, fix: ok ? "✓" : `→ ${alts[0]}`}; }})),
    correction: () => `<p class="label" style="margin-top:4px;color:var(--red)">À savoir par cœur · ${esc(p.source)}</p><div class="steps"><p class="concl">${esc(p.text)}</p></div>`,
    review: `<span class="tag l${NOT[p.n].p}">${esc(NOT[p.n].name)}</span><span class="q">Phrase par cœur : ${esc(p.card)}</span><span><b>${esc(p.text)}</b></span>`,
    redo: () => trou(p)};
}
const asQuiz = e => ({unit: e.notion, key: e.key, prompt: e.prompt, wide: e.wide, tip: e.tip,
  opts: e.kind === "num" ? relChoices(e.ans, e.dist || []) : e.opts, feedback: () => stepsH(e), review: review(e)});
function egalFields(e){
  return [relField(e.g, "Membre de gauche"), relField(e.d, "Membre de droite"),
    {label: "L'égalité est… (vraie ou fausse)", lang: "fr", check: v => {
      const w = norm(v), ok = e.ok ? /^vrai/.test(w) : /^faus/.test(w);
      return {ok, fix: ok ? "✓" : `→ ${e.ok ? "vraie" : "fausse"} pour x = ${sn(e.v)}`};
    }}];
}
const asControl = e => Object.assign({unit: e.notion, prompt: e.prompt, wide: e.wide, tip: e.tip, review: review(e),
  correction: () => `<p class="label" style="margin-top:4px">Correction</p>${stepsH(e)}`, redo: () => asControl(e.redo())},
  e.kind === "num" ? {kind: "fields", fields: [relField(e.ans)]}
  : e.kind === "poly" ? {kind: "fields", fields: [polyField(e.target)]}
  : e.kind === "expr" ? {kind: "fields", fields: [exprField(e.target, e.naive, e.answerText)]}
  : e.kind === "egal" ? {kind: "fields", fields: egalFields(e.e)}
  : {kind: "choice", opts: e.opts});

function pickItem(pool, R, kind){
  if (kind === "pc") {
    const pp = pool.filter(u => PAR_COEUR.some(p => p.n === u.id));
    if (pp.length) { const n = R.weighted(pp).id; return fromPC(pick(PAR_COEUR.filter(p => p.n === n))); }
  }
  const n = R.weighted(pool).id;
  const cs = COURS.filter(c => c.n === n), gs = GBY_N[n] || [];
  if (kind === "cours" && cs.length) return fromCours(pick(cs));
  return gs.length ? fromGen(pick(gs)) : fromCours(pick(cs));
}

const OVERVIEW = `<div class="steps" style="margin-top:0"><p><b>L'essentiel</b></p>
  <p>Remplacer : on remplace la lettre par la valeur, puis on calcule (2x = 2 × x).</p>
  <p>Tester une égalité : chaque membre séparément, puis on compare et on conclut.</p>
  <p>Réduire : on regroupe les termes en x², en x, et les nombres seuls.</p></div>`;

Revision.start({
  key: "leandre-maths-calcul-litteral-v1",
  title: "Le calcul littéral",
  subtitle: "Maths",
  eyebrow: "Maths · N3 · Calcul littéral",
  hand: "Une lettre, c'est un nombre caché !",
  groups: {
    "1": {name: "Expressions et programmes", cls: "l1", filter: "Programmes"},
    "2": {name: "Remplacer et tester", cls: "l2", filter: "Remplacer, tester"},
    "3": {name: "Réduire", cls: "l3", filter: "Réduire"}
  },
  units: NOTIONS,
  allLabel: () => "Tout le chapitre",
  mastery: {max: MAXM, noun: "notions", feminine: true, help: "Une pastille se remplit à chaque bonne réponse au contrôle et se vide à chaque erreur. Cinq pastilles : notion maîtrisée."},
  modes: {
    cards: ["pour commencer", "La définition et les méthodes à savoir par cœur d'abord, puis des exemples."],
    quiz: ["10 questions", "Programmes de calcul, valeurs à trouver, égalités à tester, expressions à réduire."],
    control: ["noté sur 20", "Tu complètes les phrases du cours, tu calcules, tu écris toi-même les expressions."]
  },
  overview: () => OVERVIEW,
  footnote: "Les exercices changent de nombres à chaque fois.",
  cards: pool => {
    const ids = pool.map(u => u.id);
    const pc = PAR_COEUR.filter(p => ids.includes(p.n)).map(p => ({unit: UBY[p.n], front: pcFront(p.card),
      back: `<div class="fbody left"><span class="card-a">${esc(p.text)}</span><span class="tip">À savoir par cœur · ${esc(p.source)}</span></div>`}));
    const cs = COURS.filter(c => ids.includes(c.n)).map(c => ({unit: UBY[c.n],
      front: `<div class="fbody"><span class="card-q">${esc(c.card)}</span><span class="hint">Touche la carte pour voir la réponse</span></div>`,
      back: `<div class="fbody left"><span class="card-a">${esc(c.a)}</span>${c.tip ? `<span class="tip">${esc(c.tip)}</span>` : ""}</div>`}));
    return [...pc, ...cs];
  },
  quiz: {count: 10, make: (pool, R, i) => asQuiz(pickItem(pool, R, [0, 3, 6, 8].includes(i) ? "pc" : i === 5 ? "cours" : "gen"))},
  control: {
    lead: "Des phrases du cours à compléter, puis des exercices. Pour les expressions, tape x² (ou x^2) et * ou × pour multiplier : (x+3)*9-5.",
    note: "Après chaque réponse, tu vois la correction rédigée, comme au tableau.",
    size: () => 12,
    build: pool => {
      const ids = pool.map(u => u.id);
      const pcs = shuffle(PAR_COEUR.filter(p => ids.includes(p.n)));
      const head = pcs.slice(0, 2).map(trou), items = [];
      const count = () => head.length + items.length;
      if (pcs[2]) items.push(asControl(fromPC(pcs[2])));
      const gp = ids.flatMap(n => GBY_N[n] || []);
      const writeG = gp.filter(g => KIND[g] !== "choice"), chG = gp.filter(g => KIND[g] === "choice");
      let order = shuffle(writeG.slice());
      while (count() < 10 && writeG.length) { if (!order.length) order = shuffle(writeG.slice()); items.push(asControl(fromGen(order.pop()))); }
      shuffle(chG).slice(0, 2).forEach(g => count() < 12 && items.push(asControl(fromGen(g))));
      while (count() < 12) items.push(asControl(fromCours(pick(COURS.filter(c => ids.includes(c.n))))));
      return head.concat(shuffle(items));
    }
  }
});
})();

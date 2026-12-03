/* Leçon pilotée par les données : Revision.lesson(D) construit cartes, quiz, contrôle et rédaction à partir d'un objet
   de données (produit par la fabrique, tools/fabrique/, ou écrit à la main). Schéma : LECON dans tools/fabrique/schemas.py.
   Textes en clair ; **gras** et paragraphes (ligne vide) autorisés dans document, consigne, reponse, explication. */
(() => {
"use strict";
const {esc, shuffle, pick, fold, fmt, parseNum} = Revision;

const md = s => esc(s || "").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const para = s => String(s || "").split(/\n\s*\n/).map(p => `<p>${md(p).replace(/\n/g, "<br>")}</p>`).join("");
const nl = s => md(s).replace(/\n/g, "<br>");
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
/* saisie tolérante : accents, majuscules, articles, pluriels et accords, apostrophes typographiques */
const norm = s => fold(s).replace(/[’']/g, " ").replace(/[^a-z0-9 ]+/g, " ").replace(/\b(l|le|la|les|un|une|des|d|de|du|au|aux)\b/g, " ").replace(/\s+/g, " ").trim();
/* racine d'un mot : on ramène masculin/féminin et singulier/pluriel à la même forme (culturel = culturelle, régional = régionaux) */
const stem1 = w => w.length < 4 ? w : w.replace(/(elles|elle|els)$/, "el").replace(/(ennes|enne|ens)$/, "en").replace(/(ives|ive|ifs)$/, "if")
  .replace(/(euses|euse)$/, "eux").replace(/(eres|ere|ers)$/, "er").replace(/(aux|ales|ale|als)$/, "al").replace(/(eaux|es|e|s|x)$/, "");
const stem = s => s.split(" ").map(stem1).join(" ");
const wordOk = (list, ans) => { const a = norm(ans); return !!a && list.some(k => { const kk = norm(k); return !!kk && (a === kk || stem(a) === stem(kk)); }); };
const WORDNUM = {zero: 0, un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, cent: 100, mille: 1000};
const roman = r => /^[ivxlcdm]+$/.test(r) ? [...r].reduce((a, c, i, s) => { const V = {i: 1, v: 5, x: 10, l: 50, c: 100, d: 500, m: 1000}; return a + (V[c] < (V[s[i + 1]] || 0) ? -V[c] : V[c]); }, 0) : NaN;

function lesson(D){
  const L = k => Array.isArray(D[k]) ? D[k] : [];
  const parts = L("parties"), notions = L("notions");
  const UNITS = notions.map(n => ({id: n.id, group: String(n.partie), name: n.nom, sub: n.detail || "", tag: n.nom}));
  const UBY = Object.fromEntries(UNITS.map(u => [u.id, u]));
  const okN = n => !!UBY[n];
  const PC = L("parCoeur").filter(p => okN(p.notion));
  const COURS = L("cours").filter(c => okN(c.notion));
  const VOC = L("vocabulaire").filter(v => okN(v.notion));
  const VF = L("vraiFaux").filter(v => okN(v.notion));
  const NUM = L("chiffres").filter(x => okN(x.notion) && isFinite(x.valeur));
  const ETA = L("etapes").filter(e => okN(e.notion) && (e.liste || []).length >= 3);
  const CLS = L("classements").filter(c => (c.categories || []).length >= 2);
  const CROQ = D.croquis && (D.croquis.villes || []).length ? D.croquis : null;   // fond de carte à compléter (étape Croquis)
  const pcLabel = p => p.source ? `À savoir par cœur · ${p.source}` : "À savoir par cœur";

  const cls = {1: "l1", 2: "l2", 3: "l3"};
  const tagOf = n => `<span class="tag ${cls[UBY[n].group] || "l1"}">${esc(UBY[n].name)}</span>`;
  const rev = (n, q, a) => `${tagOf(n)}<span class="q">${esc(q)}</span><span>Réponse : <b>${esc(a)}</b></span>`;
  const box = html => `<div class="steps"><p class="concl">${html}</p></div>`;

  /* Chaque générateur renvoie {n, prompt, opts | fields, explain, review, redo} ou null si rien pour cette notion */
  const G = {
    parCoeur(n){
      const pool = PC.filter(p => p.notion === n && (p.pieges || []).length >= 3);
      if (!pool.length) return null;
      const p = pick(pool);
      return {n, wide: true, prompt: `<span class="label">${esc(pcLabel(p))}</span><br>${esc(p.question)}`,
        opts: shuffle([{t: p.phrase, ok: true}, ...p.pieges.slice(0, 3).map(t => ({t, ok: false}))]),
        explain: `La bonne réponse est la phrase à savoir, mot pour mot : <b>${esc(p.phrase)}</b>`,
        review: rev(n, p.question, p.phrase), redo: () => G.parCoeur(n)};
    },
    trous(n, typed){
      if (!typed) return null;
      const pool = PC.filter(p => p.notion === n && (p.motsCles || []).some(m => p.phrase.toLowerCase().includes(String(m).toLowerCase())));
      if (!pool.length) return null;
      const p = pick(pool), low = p.phrase.toLowerCase(), at = m => low.indexOf(String(m).toLowerCase());
      const keys = p.motsCles.filter(m => at(m) >= 0).slice(0, 3).sort((a, b) => at(a) - at(b));  // numérotés dans l'ordre de lecture
      let txt = esc(p.phrase);
      keys.forEach((k, i) => { const re = new RegExp(esc(k).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"); txt = txt.replace(re, `<span class="trou">(${i + 1}) ……</span>`); });
      /* trous d'une énumération (« (1), (2), (3) et … ») : l'ordre ne compte pas */
      const grp = keys.map((_, i) => i);
      /* même liste : séparés par une virgule, « et » ou « ou » (au plus un mot donné entre deux, comme « Paris ») ;
         un trou suivi d'une parenthèse (« (2) …… (marchandises) ») a un sens précis : il reste à sa place */
      const pinned = k => /^\s*\(/.test(low.slice(at(k) + k.length));
      for (let i = 1; i < keys.length; i++) {
        const gap = low.slice(at(keys[i - 1]) + keys[i - 1].length, at(keys[i])), sep = /,|;|\bet\b|\bou\b/;
        const rest = gap.replace(/,|;|\bet\b|\bou\b/g, " ").trim().split(/\s+/).filter(Boolean);
        if (sep.test(gap) && rest.length <= 1 && (rest[0] || "").length <= 12 && !pinned(keys[i - 1]) && !pinned(keys[i])) grp[i] = grp[i - 1];
      }
      const anyOrder = grp.some((g, i) => i && g === grp[i - 1]);
      const judge = (i, v, all) => {
        const mates = grp.map((g, j) => g === grp[i] ? j : -1).filter(j => j >= 0);
        if (mates.length < 2) { const ok = wordOk([keys[i]], v); return {ok, fix: ok ? "✓" : `→ ${keys[i]}`}; }
        const vals = mates.map(j => j === i ? v : (all && all[j] != null ? all[j] : "")), used = new Set(), got = {};
        mates.forEach((j, x) => { const kk = mates.find(m => !used.has(m) && wordOk([keys[m]], vals[x])); if (kk !== undefined) { used.add(kk); got[j] = kk; } });
        if (got[i] !== undefined) return {ok: true, fix: "✓"};
        const left = mates.filter(m => !used.has(m)), wrong = mates.filter(j => got[j] === undefined);
        return {ok: false, fix: `→ ${keys[left[wrong.indexOf(i)]] || keys[i]}`};
      };
      return {n, prompt: `<span class="label">${esc(pcLabel(p))}</span><br>Complète la phrase${anyOrder ? " (les mots d'une liste, dans l'ordre que tu veux)" : ""} :<br><b>${txt}</b>`,
        fields: keys.map((k, i) => ({label: `Mot ${i + 1}`, lang: "fr", check: (v, all) => judge(i, v, all)})),
        explain: esc(p.phrase), review: rev(n, `Phrase à compléter : ${p.question}`, p.phrase), redo: () => G.trous(n, typed)};
    },
    cours(n){
      const pool = COURS.filter(c => c.notion === n && c.qcm && (c.qcm.pieges || []).length >= 3);
      if (!pool.length) return null;
      const c = pick(pool), q = c.qcm;
      return {n, wide: true, prompt: esc(q.question || c.question), opts: shuffle([{t: q.bonne, ok: true}, ...q.pieges.slice(0, 3).map(t => ({t, ok: false}))]),
        explain: nl(c.reponse), tip: c.astuce, review: rev(n, q.question || c.question, q.bonne), redo: () => G.cours(n)};
    },
    vocab(n, typed){
      const pool = VOC.filter(v => v.notion === n);
      if (!pool.length) return null;
      const v = pick(pool), base = {n, prompt: `Quel est le mot ?<br><b>${esc(v.definition)}</b>`, explain: `C'est <b>${esc(v.mot)}</b>.`,
        review: rev(n, v.definition, v.mot), redo: () => G.vocab(n, typed)};
      if (typed) return Object.assign(base, {explain: "", fields: [{label: "Le mot", lang: "fr", check: val => { const ok = wordOk([v.mot, ...(v.variantes || [])], val); return {ok, fix: ok ? "✓" : `→ ${v.mot}`}; }}]});
      const others = shuffle(VOC.filter(x => x !== v && norm(x.mot) !== norm(v.mot))).slice(0, 3).map(x => ({t: x.mot, ok: false}));
      if (others.length < 2) return null;
      return Object.assign(base, {opts: shuffle([{t: v.mot, ok: true}, ...others])});
    },
    vraiFaux(n){
      const pool = VF.filter(v => v.notion === n);
      if (!pool.length) return null;
      const v = pick(pool);
      return {n, prompt: `Vrai ou faux ?<br><b>${esc(v.affirmation)}</b>`, opts: [{t: "Vrai", ok: !!v.vrai}, {t: "Faux", ok: !v.vrai}],
        explain: nl(v.explication), review: rev(n, v.affirmation, v.vrai ? "Vrai" : "Faux"), redo: () => G.vraiFaux(n)};
    },
    chiffre(n, typed){
      const pool = NUM.filter(x => x.notion === n);
      if (!pool.length) return null;
      const x = pick(pool), u = x.unite ? (/^[%°]/.test(x.unite) ? x.unite : " " + x.unite) : "";
      const show = v => fmt(v).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + u;
      const base = {n, prompt: esc(x.question), explain: nl(x.explication), review: rev(n, x.question, show(x.valeur)), redo: () => G.chiffre(n, typed)};
      if (typed) return Object.assign(base, {fields: [{label: "Ta réponse", inputmode: "decimal", unit: (x.unite || "").trim(), check: val => {
        const raw = fold(String(val).replace(/[\u2212\u2013]/g, "-").replace(/[\u00b5\u03bc]m\b/gi, "")).trim().toLowerCase().replace(/^moins\s+(?=\d)/, "-"), w = WORDNUM[raw.split(/\s+/)[0]];
        const clean = raw.replace(/\s/g, "").replace(/(eme|e)?(siecle)?$/, "").replace(/[a-z%°/²³]+$/, "");
        let v = w !== undefined && /^[a-z]+(\s+[a-z]+)*$/.test(raw) ? w : parseNum(clean);
        if (isNaN(v)) v = roman(clean);
        const ok = !isNaN(v) && Math.abs(v - x.valeur) <= (+x.tolerance || 0);
        return {ok, fix: ok ? "✓" : isNaN(v) ? `Écris un nombre. → ${show(x.valeur)}` : `→ ${show(x.valeur)}`};
      }}]});
      const traps = [...new Set((x.pieges || []).filter(t => isFinite(t) && t !== x.valeur))].slice(0, 3);
      if (traps.length < 2) return null;
      return Object.assign(base, {opts: shuffle([{t: show(x.valeur), ok: true}, ...traps.map(t => ({t: show(t), ok: false}))])});
    },
    etape(n){
      const pool = ETA.filter(e => e.notion === n);
      if (!pool.length) return null;
      const e = pick(pool), ch = e.liste, i = Math.floor(Math.random() * (ch.length - 1)), next = ch[i + 1];
      const others = shuffle(ch.filter((_, k) => k !== i && k !== i + 1)).slice(0, 3);
      if (others.length < 1) return null;
      return {n, wide: true, prompt: `${esc(e.nom)} : juste après « <b>${esc(ch[i])}</b> », que se passe-t-il ?`,
        opts: shuffle([{t: cap(next), ok: true}, ...others.map(t => ({t: cap(t), ok: false}))]),
        explain: ch.map((s, k) => k === i + 1 ? `<b>${esc(cap(s))}</b>` : esc(cap(s))).join(" → "),
        review: rev(n, `${e.nom} : après « ${ch[i]} »`, cap(next)), redo: () => G.etape(n)};
    },
    /* « Sur la carte, quelle lettre montre… ? » (modules avec un croquis, fond lib/planisphere.js déjà chargé) */
    carte(n){
      const P = Revision.planisphere, vs = CROQ ? CROQ.villes || [] : [];
      if (!P || !vs.length) return null;
      const all = [...vs.map(v => ({v, p: P.proj(v.lon, v.lat)})), ...(CROQ.points || []).map(([lo, la]) => ({v: null, p: P.proj(lo, la)}))];
      const mine = all.filter(o => o.v && o.v.notion === n && okN(n));
      if (!mine.length) return null;
      const t = pick(mine);
      const others = all.filter(o => o !== t).map(o => [o, Math.hypot(o.p[0] - t.p[0], o.p[1] - t.p[1])]).filter(([, d]) => d > 3.5)
        .sort((a, b) => a[1] - b[1]).slice(0, 3).map(([o]) => o);
      if (others.length < 2) return null;
      const spots = shuffle([t, ...others]), L = "ABCD", good = L[spots.indexOf(t)];
      const xs = spots.map(o => o.p[0]), ys = spots.map(o => o.p[1]), cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
      const vw = Math.min(P.w, Math.max(230, (Math.max(...xs) - Math.min(...xs)) * 1.7, (Math.max(...ys) - Math.min(...ys)) * 1.7 * P.w / P.h));
      const vx = Math.max(0, Math.min(P.w - vw, cx - vw / 2)), vy = Math.max(0, Math.min(P.h - vw * P.h / P.w, cy - vw * P.h / P.w / 2));
      const vh = vw * P.h / P.w, f = vw / 600, fs = (26 * f).toFixed(2);
      const marks = spots.map((o, i) => { const [x, y] = o.p;
        return `<circle class="cq-dot" cx="${x}" cy="${y}" r="${(7 * f).toFixed(2)}" style="stroke-width:${(2 * f).toFixed(2)}"/><text class="cq-lab cq-letter" x="${(x + 11 * f).toFixed(1)}" y="${(y - 8 * f).toFixed(1)}" style="font-size:${fs}px;stroke-width:${(4 * f).toFixed(2)}px">${L[i]}</text>`; }).join("");
      const fig = `<div class="cq-fig"><svg class="cq-svg" viewBox="${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}" role="img" aria-label="Carte avec des lettres"><rect class="cq-sea" x="-5" y="-5" width="${P.w + 10}" height="${P.h + 10}"/><path class="cq-land" d="${P.d}" style="stroke-width:${(.9 * f).toFixed(2)}"/>${marks}</svg></div>`;
      return {n, prompt: `Sur la carte, quelle lettre montre <b>${esc(t.v.nom)}</b> ?`, fig,
        opts: spots.map((o, i) => ({t: L[i], ok: o === t})),
        explain: `C'est la lettre <b>${good}</b>${t.v.ou ? ` : ${esc(t.v.ou)}` : ""}.`, review: rev(n, `Où se trouve ${t.v.nom} sur la carte ?`, t.v.ou || `lettre ${good}`), redo: () => G.carte(n)};
    },
    classement(n){
      const pool = [];
      CLS.forEach(c => (c.items || []).forEach(it => { if (it.notion === n && c.categories.includes(it.categorie)) pool.push([c, it]); }));
      if (!pool.length) return null;
      const [c, it] = pick(pool), bad = shuffle(c.categories.filter(k => k !== it.categorie && !(it.pas || []).includes(k))).slice(0, 3);
      if (!bad.length) return null;
      return {n, wide: true, prompt: `${esc(c.question || "C'est…")}<br><b>${esc(it.nom)}</b>`, opts: shuffle([{t: it.categorie, ok: true}, ...bad.map(t => ({t, ok: false}))]),
        explain: nl(it.pourquoi || ""), review: rev(n, `${it.nom}`, it.categorie), redo: () => G.classement(n)};
    }
  };
  const KINDS = ["cours", "cours", "vocab", "vraiFaux", "chiffre", "etape", "classement", "carte"];
  function make(kinds, n, typed){
    for (const k of shuffle(kinds)) { const e = G[k](n, typed); if (e) return e; }
    for (const u of shuffle(UNITS)) for (const k of KINDS) { const e = G[k](u.id, typed); if (e) return e; }
    return null;
  }
  const asQuiz = e => ({unit: UBY[e.n], key: e.review, prompt: e.prompt, fig: e.fig, wide: e.wide, opts: e.opts, tip: e.tip, feedback: () => e.explain ? box(e.explain) : "", review: e.review});
  const asControl = e => Object.assign({unit: UBY[e.n], prompt: e.prompt, fig: e.fig, wide: e.wide, tip: e.tip, review: e.review,
    correction: () => e.explain ? `<p class="label" style="margin-top:4px">Correction</p>${box(e.explain)}` : "", redo: () => asControl(e.redo())},
    e.fields ? {kind: "fields", fields: e.fields} : {kind: "choice", opts: e.opts});
  const card = (n, front, back, tip, label) => ({unit: UBY[n],
    front: `<div class="fbody">${label ? `<span class="label">${esc(label)}</span>` : ""}<span class="card-q">${front}</span><span class="hint">Touche la carte pour voir la réponse</span></div>`,
    back: `<div class="fbody left"><span class="card-a">${back}</span>${tip ? `<span class="tip">${esc(tip)}</span>` : ""}</div>`});

  const groups = {};
  parts.forEach((p, i) => { groups[String(p.id)] = {name: p.nom, cls: cls[i + 1] || "l1", filter: p.filtre || p.nom}; });
  const nbPC = PC.length, nbRd = L("redaction").length;
  Revision.start({
    key: D.key,
    title: D.titre, subtitle: D.sousTitre || "", eyebrow: D.surtitre || "", hand: D.note || "",
    countdown: D.controle && D.controle.date ? {date: D.controle.date, label: D.controle.label || D.controle.date} : undefined,
    video: D.video || undefined,
    croquis: CROQ || undefined,
    redaction: nbRd ? {items: L("redaction").filter(r => okN(r.notion)).map(r => ({id: r.id, unit: r.notion, titre: r.titre,
      doc: r.document ? para(r.document) : "", consigne: para(r.consigne), modele: r.modele, criteres: r.criteres, photo: r.photo !== false})),
      text: `${nbRd} sujet${nbRd > 1 ? "s" : ""} comme à l'évaluation : tu rédiges (ou tu prends ta copie en photo), puis tu es corrigé critère par critère.`} : undefined,
    groups, units: UNITS,
    allLabel: () => "Tout le chapitre",
    mastery: {max: 5, noun: "notions", feminine: true, help: "Une pastille se remplit à chaque bonne réponse au contrôle et se vide à chaque erreur. Cinq pastilles : notion maîtrisée."},
    modes: {
      cards: ["la leçon", nbPC ? `D'abord les ${nbPC} phrase${nbPC > 1 ? "s" : ""} à savoir par cœur, puis le reste du cours, chaque jour un peu.` : "Les questions du cours, à réviser chaque jour un peu."],
      quiz: ["10 questions", "Les phrases à savoir, le vocabulaire, les chiffres, vrai ou faux."],
      control: ["noté sur 20", "Tu écris les mots et tu complètes les phrases à savoir, comme à l'évaluation."]
    },
    cards: pool => {
      const ids = new Set(pool.map(u => u.id)), out = [];
      PC.filter(p => ids.has(p.notion)).forEach(p => out.push(card(p.notion, esc(p.question), esc(p.phrase), "", pcLabel(p))));
      COURS.filter(c => ids.has(c.notion)).forEach(c => out.push(card(c.notion, esc(c.question), nl(c.reponse), c.astuce)));
      VOC.filter(v => ids.has(v.notion)).forEach(v => out.push(card(v.notion, `Que veut dire « ${esc(v.mot)} » ?`, esc(v.definition))));
      return out.length ? out : [card(UNITS[0].id, esc(D.titre), "Pas encore de cartes pour ces notions.")];
    },
    quiz: {count: 10, make: (pool, R, i) => {
      const n = R.weighted(pool).id;
      const e = (i % 5 < 2 && G.parCoeur(n)) || make(KINDS, n, false) || G.parCoeur(n) || make(["parCoeur"], n, false);
      return asQuiz(e);
    }},
    control: {
      lead: "12 questions : des mots à écrire, des phrases à compléter, des chiffres à retrouver et des questions de cours. Chaque question compte autant.",
      note: "Les accents, les majuscules et les articles ne comptent pas pour les mots. Pour les chiffres, une petite approximation est acceptée.",
      size: () => 12,
      build: pool => {
        const plan = ["vocab", "vocab", "vocab", "trous", "trous", "parCoeur", "chiffre", "etape", "classement", "vraiFaux", "cours", CROQ ? "carte" : "cours"];
        const ids = pool.map(u => u.id), items = [];
        for (const k of plan) {
          let e = null;
          for (let t = 0; t < 12 && !e; t++) { e = G[k](pick(ids), true); if (e && items.some(x => x.review === e.review)) e = null; }
          if (!e) { for (let t = 0; t < 12 && !e; t++) { e = make(KINDS, pick(ids), true); if (e && items.some(x => x.review === e.review)) e = null; } }
          if (e) items.push(e);
        }
        return shuffle(items).map(asControl);
      }
    }
  });
}
Revision.lesson = lesson;
})();

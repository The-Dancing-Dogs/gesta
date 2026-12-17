// Gesta renderer: reads (episode, state), returns HTML strings. Never changes state.
var Gesta = (typeof Gesta !== 'undefined') ? Gesta : {};

Gesta.esc = function (s) {
  return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
};
var esc = Gesta.esc;

// Engine texts (no episode words). An episode may override a log text with ui.log.<key>.
Gesta.UI = {
  damage: { de: 'Schaden', en: 'damage', it: 'danni' },
  missed: { de: 'daneben', en: 'missed', it: 'mancato' },
  counter: { de: 'Gegenschlag', en: 'counter-attack', it: 'contrattacco' },
  destroyed: { de: 'geschlagen', en: 'beaten', it: 'sconfitto' },
  cover: { de: 'Deckung -{n}', en: 'cover -{n}', it: 'copertura -{n}' },
  range: { de: 'Reichweite +{n} durch das Gelände', en: 'range +{n} from the ground', it: 'gittata +{n} dal terreno' },
  cut: { de: 'ohne Nachschub: halbe Stärke', en: 'cut off: half strength', it: 'senza rifornimenti: metà forza' },
  crowd: { de: 'Gedränge: Stärke -{n}', en: 'crowded: strength -{n}', it: 'ressa: forza -{n}' },
  objective: { de: 'Zielfeld (gestrichelt, Stern)', en: 'goal square (dashed, star)', it: 'casella obiettivo (tratteggiata, stella)' },
  crowdMark: { de: 'Orangefarbener Ring: Gedränge, die Figur kämpft schwächer', en: 'orange ring: crowded, the unit fights weaker', it: 'anello arancione: ressa, l\'unità combatte più debole' },
  harm: { de: 'gefährliches Feld', en: 'harmful square', it: 'casella pericolosa' },
  fade: { de: 'ohne Nachschub', en: 'no supply', it: 'senza rifornimenti' },
  threat: { de: 'Feld, das der Gegner nicht halten darf', en: 'square the other side must not hold', it: 'casella che l\'avversario non deve tenere' },
  example: { de: 'Im Alltag', en: 'In everyday life', it: 'Nella vita di tutti i giorni' },
  next: { de: 'Weiter', en: 'Continue', it: 'Avanti' },
  disputedTitle: { de: 'Was Legende oder umstritten ist', en: 'What is legend or disputed', it: 'Che cosa è leggenda o discusso' },
  needsTitle: { de: 'Was du wissen musst', en: 'What you need to know', it: 'Cosa devi sapere' },
  needsFrom: { de: 'ab Klasse {g}', en: 'from grade {g} (German school, about age {a})', it: 'dalla classe {g} (scuola tedesca, circa {a} anni)' },
  howto: { de: 'So spielt man / Hintergrund', en: 'How to play / background', it: 'Come si gioca / sfondo' },
  grade: { de: 'Klasse', en: 'grade', it: 'classe' },
  needsSource: { de: 'Die Klassenstufen sind eine Annäherung durch einen KI-Agenten nach dem Rahmenlehrplan Berlin-Brandenburg.', en: 'The grade levels are an approximation by an AI agent after the Berlin and Brandenburg curriculum.', it: 'Le classi sono un\'approssimazione di un agente IA secondo il programma scolastico di Berlino e del Brandeburgo.' }
};
Gesta.UI.soundOn = { de: 'Ton: an', en: 'Sound: on', it: 'Suono: sì' };
Gesta.UI.soundOff = { de: 'Ton: aus', en: 'Sound: off', it: 'Suono: no' };
Gesta.UI.credits = { de: 'Bildnachweise', en: 'Credits', it: 'Crediti' };
Gesta.UI.creditsTitle = { de: 'Bildnachweise und Lizenzen', en: 'Credits and licences', it: 'Crediti e licenze' };
Gesta.UI.creditsBack = { de: 'Zurück', en: 'Back', it: 'Indietro' };
Gesta.UI.creditsShared = { de: 'Für alle Geschichten', en: 'For all stories', it: 'Per tutte le storie' };

Gesta.UI.noteLink = { de: 'Notiz', en: 'Note', it: 'Nota' };
Gesta.UI.noteTitle = { de: 'Deine Notiz: Was war gut, was war langweilig, was soll anders werden?', en: 'Your note: what was good, what was boring, what should change?', it: 'La tua nota: che cosa era bello, che cosa era noioso, che cosa va cambiato?' };
Gesta.UI.noteHint = { de: 'Schreib einfach drauflos. Bitte tippe keinen Namen und keine Adresse ein.', en: 'Just write. Please do not type your name or address.', it: 'Scrivi pure. Per favore niente nome e niente indirizzo.' };
Gesta.UI.noteCount = { de: '{n} / 1000 Zeichen', en: '{n} / 1000 characters', it: '{n} / 1000 caratteri' };
Gesta.UI.noteSend = { de: 'Abschicken', en: 'Send', it: 'Invia' };
Gesta.UI.noteThanks = { de: 'Danke! Deine Notiz ist angekommen.', en: 'Thank you! Your note arrived.', it: 'Grazie! La tua nota è arrivata.' };
Gesta.UI.noteLocal = { de: 'Gespeichert, aber nur auf diesem Gerät. Sie wird beim nächsten Mal mitgeschickt.', en: 'Saved on this device only. It will be sent along next time.', it: 'Salvata solo su questo dispositivo. Verrà inviata la prossima volta.' };
Gesta.UI.noteAnother = { de: 'Noch eine Notiz schreiben', en: 'Write another note', it: 'Scrivi un\'altra nota' };
Gesta.UI.noteClose = { de: 'Schließen', en: 'Close', it: 'Chiudi' };
Gesta.NOTE_MAX = 1000;

// What a feedback note carries: text, episode id, stage id, language, battle result, round, seed. Nothing about the person.
Gesta.feedbackPayload = function (ep, state, text) {
  var result = 'not finished', round = null, sid = Gesta.stage(ep, state) ? Gesta.stage(ep, state).id : null;
  Object.keys(state.results || {}).forEach(function (k) {
    var r = state.results[k];
    if (r && r.outcome) { result = r.outcome === 'win' ? 'won' : r.outcome === 'lose' ? 'lost' : String(r.outcome); round = r.turns != null ? r.turns : round; }
  });
  var c = state.current;
  if (result === 'not finished' && c && c.type === 'battle') { round = c.turn; if (c.over) result = c.over === 'win' ? 'won' : c.over === 'lose' ? 'lost' : String(c.over); }
  return { text: String(text).slice(0, Gesta.NOTE_MAX), episode: ep.id, stage: sid, lang: state.lang, result: result, round: round, seed: state.seed };
};
// Note panel. fb = { typed, status: '' | 'sent' | 'local', closable }. The text is escaped; never inserted as HTML.
Gesta.noteHTML = function (lang, fb) {
  var T = function (o) { return esc(Gesta.t(o, lang)); }, d = fb.typed || '';
  var h = '<section class="note"><h3>' + T(Gesta.UI.noteTitle) + '</h3>';
  if (fb.status) {
    h += '<p class="notesaid ' + fb.status + '">' + T(fb.status === 'sent' ? Gesta.UI.noteThanks : Gesta.UI.noteLocal) + '</p>' +
      '<button data-action="noteagain">' + T(Gesta.UI.noteAnother) + '</button>';
  } else {
    h += '<p class="notehint">' + T(Gesta.UI.noteHint) + '</p><textarea data-action="notetext" maxlength="' + Gesta.NOTE_MAX + '" rows="5" aria-label="' + T(Gesta.UI.noteTitle) + '">' + esc(d) + '</textarea>' +
      '<p class="notecount" data-notecount>' + esc(Gesta.fmt(Gesta.t(Gesta.UI.noteCount, lang), { n: d.length })) + '</p>' +
      '<button data-action="notesend">' + T(Gesta.UI.noteSend) + '</button>';
  }
  if (fb.closable) h += '<button data-action="noteclose">' + T(Gesta.UI.noteClose) + '</button>';
  return h + '</section>';
};

// Header buttons shared by every screen: sound on/off, credits.
Gesta.hdrButtons = function (lang) {
  var on = !!(Gesta.Sound && Gesta.Sound.isOn());
  return '<button data-action="sound" aria-pressed="' + on + '">' + esc(Gesta.t(on ? Gesta.UI.soundOn : Gesta.UI.soundOff, lang)) + '</button>' +
    '<button data-action="credits">' + esc(Gesta.t(Gesta.UI.credits, lang)) + '</button>';
};
// Terrain square style: colour, optional tile image under it, optional tint (an overlay colour).
Gesta.cellStyle = function (ter) {
  var s = 'background-color:' + esc(ter.color);
  if (ter.tile) s += ';background-image:url(\'' + esc(ter.tile) + '\');background-size:cover';
  if (ter.tint) s += ';--tint:' + esc(ter.tint);
  return s;
};
// Inside of a token / legend counter: glyph (k.icon; k.iconStyle 'mask' = black-on-transparent file drawn as a white shape)
// or, with no icon, the letter large in the middle; strength and hit points as two round badges; k.mark = ring colour.
Gesta.counterInner = function (k, hp) {
  var h = '';
  if (k.icon) {
    if (k.iconStyle === 'mask') h += '<img class="gl glmask" src="' + esc(k.icon) + '" alt="">';
    else h += '<img class="gl" src="' + esc(k.icon) + '" alt="">';
  } else h += '<b class="cb">' + esc(k.letter) + '</b>';
  if (k.mark) h += '<span class="mk" style="border-color:' + esc(k.mark) + '"></span>';
  return h + '<small class="cs">' + k.str + '</small><small class="ch">' + hp + '</small>';
};
// A picture with a small credit line. pic = { src, credit }.
Gesta.picHTML = function (pic, cls, alt) {
  return '<figure class="pic ' + cls + '"><img src="' + esc(pic.src) + '" alt="' + esc(alt || '') + '" loading="lazy">' + (pic.credit ? '<figcaption>' + esc(pic.credit) + '</figcaption>' : '') + '</figure>';
};
// Credits page: shared credits plus those of every loaded episode, de-duplicated by what + author + url.
Gesta.renderCredits = function (episodes, lang) {
  var T = function (o) { return Gesta.t(o, lang); }, seen = {};
  var line = function (c) {
    var key = [c.what, c.author, c.url].join('|');
    if (seen[key]) return '';
    seen[key] = 1;
    return '<li>' + esc(c.what) + ' &ndash; ' + esc(c.author) + ', ' + esc(c.licence) + (c.url ? ', <a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.url) + '</a>' : '') + '</li>';
  };
  var h = '<header><h1>' + esc(T(Gesta.UI.creditsTitle)) + '</h1></header><main class="creditspage"><h2>' + esc(T(Gesta.UI.creditsShared)) + '</h2><ul>';
  (Gesta.sharedCredits || []).forEach(function (c) { h += line(c); });
  h += '</ul>';
  Object.keys(episodes).forEach(function (id) {
    var cs = (episodes[id].credits || []).map(line).join('');
    if (cs) h += '<h2>' + esc(T(episodes[id].title)) + '</h2><ul>' + cs + '</ul>';
  });
  return h + '<button data-action="creditsback">' + esc(T(Gesta.UI.creditsBack)) + '</button></main>';
};
Gesta.AGE_OFFSET = 5; // grade 5 -> about age 10 (the label text the brief quotes)
Gesta.needsLabel = function (N, lang) { return Gesta.fmt(Gesta.t(Gesta.UI.needsFrom, lang), { g: N.from, a: N.from + Gesta.AGE_OFFSET }); };
// ep.needs = { from, note?, items: [{ subject, grade, topic, recap }] }: a card before the first task.
Gesta.needsCard = function (ep, lang) {
  var N = ep.needs, T = function (o) { return Gesta.t(o, lang); };
  var h = '<div class="needs-card"><b>' + esc(T(Gesta.UI.needsTitle)) + '</b> (' + esc(Gesta.needsLabel(N, lang)) + ')';
  if (N.note) h += '<p>' + esc(T(N.note)) + '</p>';
  h += '<ul>';
  (N.items || []).forEach(function (it) {
    h += '<li><details><summary>' + esc(T(it.subject)) + ', ' + esc(T(Gesta.UI.grade)) + ' ' + esc(it.grade) + ': ' + esc(T(it.topic)) + '</summary><p>' + esc(T(it.recap)) + '</p></details></li>';
  });
  return h + '</ul><p class="unchecked">' + esc(T(Gesta.UI.needsSource)) + '</p></div>';
};

// Conditional debrief lines: { when: { var, eq | gt | lt } | { all: [...] }, text }.
Gesta.debriefLines = function (ep, state) {
  var st = Gesta.stage(ep, state), vars = Gesta.debriefVars(ep, state), out = [];
  (st.lines || []).forEach(function (l) {
    if (Gesta.cond(l.when, vars)) out.push(Gesta.fmt(Gesta.t(l.text, state.lang), vars));
  });
  return out;
};

// Start page: one entry per loaded episode file.
Gesta.renderStart = function (episodes, lang, texts) {
  var T = function (o) { return Gesta.t(o, lang); };
  var h = '<header><h1>' + esc(T(texts.title)) + '</h1><div class="langs">';
  ['de', 'en', 'it'].forEach(function (lg) { h += '<button data-action="lang" data-lang="' + lg + '"' + (lg === lang ? ' class="on"' : '') + '>' + lg.toUpperCase() + '</button>'; });
  h += Gesta.hdrButtons(lang) + '</div><p class="unchecked">' + esc(T(texts.unchecked)) + '</p></header><main><ul class="eplist">';
  // Episodes with a numeric `order` (year, negative for BC) first, by that number; the rest after them in load order.
  var ids = Object.keys(episodes).map(function (id, i) { return { id: id, i: i, o: episodes[id].order }; });
  ids.sort(function (p, q) {
    var a = typeof p.o === 'number', c = typeof q.o === 'number';
    if (a && c) return (p.o - q.o) || (p.i - q.i);
    if (a !== c) return a ? -1 : 1;
    return p.i - q.i;
  });
  ids.forEach(function (x) {
    var id = x.id, ep = episodes[id];
    h += '<li class="epcard">' + (ep.cover && ep.cover.src ? Gesta.picHTML(ep.cover, 'cover', T(ep.title)) : '<div class="pic cover ph" aria-hidden="true"></div>') + '<button data-action="pick" data-ep="' + esc(id) + '">' + esc(T(ep.title)) + '</button>' + (ep.summary ? '<span class="sum">' + esc(T(ep.summary)) + '</span>' : '') +
      (ep.needs ? '<span class="needs">' + esc(Gesta.needsLabel(ep.needs, lang)) + '</span>' : '') + '</li>';
  });
  return h + '</ul></main>';
};

// Screen for the parent: ep.parent = { title, checked, note, factHead, facts: [[id, fact, source, range]], choicesTitle, choices, ageTitle, age }.
Gesta.renderParent = function (ep, lang) {
  var P = ep.parent, T = function (o) { return Gesta.t(o, lang); };
  var h = '<header><h1>' + esc(T(P.title)) + '</h1></header><main class="parent">';
  h += '<p class="unchecked">' + esc(T(P.checked)) + '</p>';
  if (P.note) h += '<p>' + esc(T(P.note)) + '</p>';
  h += '<table class="facts"><tr>' + P.factHead.map(function (c) { return '<th>' + esc(T(c)) + '</th>'; }).join('') + '</tr>';
  P.facts.forEach(function (r) { h += '<tr>' + r.map(function (c) { return '<td>' + esc(T(c)) + '</td>'; }).join('') + '</tr>'; });
  h += '</table><h2>' + esc(T(P.choicesTitle)) + '</h2><ol>';
  P.choices.forEach(function (c) { h += '<li>' + esc(T(c)) + '</li>'; });
  h += '</ol>';
  if (P.disputed && P.disputed.length) {
    h += '<h2>' + esc(T(P.disputedTitle || Gesta.UI.disputedTitle)) + '</h2><ul class="disputed">';
    P.disputed.forEach(function (c) { h += '<li>' + esc(T(c)) + '</li>'; });
    h += '</ul>';
  }
  h += '<h2>' + esc(T(P.ageTitle)) + '</h2>';
  P.age.forEach(function (c) { h += '<p>' + esc(T(c)) + '</p>'; });
  return h + '<button data-action="back">' + esc(T(ep.ui.back)) + '</button></main>';
};

Gesta.renderHTML = function (ep, state, fb) {
  fb = fb || { typed: '', status: '', open: false };
  var L = state.lang, T = function (o) { return Gesta.t(o, L); };
  var st = Gesta.stage(ep, state), cur = state.current;
  var h = '<header><h1>' + esc(T(ep.title)) + '</h1><div class="langs">';
  ep.languages.forEach(function (lg) {
    h += '<button data-action="lang" data-lang="' + lg + '"' + (lg === L ? ' class="on"' : '') + '>' + lg.toUpperCase() + '</button>';
  });
  if (ep.parent) h += '<button data-action="parent">' + esc(T(ep.ui.parent)) + '</button>';
  h += Gesta.hdrButtons(L) + '<button data-action="noteopen">' + esc(T(Gesta.UI.noteLink)) + '</button></div><p class="unchecked">' + esc(T(ep.ui.unchecked)) + '</p></header>';
  h += '<nav class="stages">';
  ep.stages.forEach(function (s, i) {
    h += '<span class="' + (i === state.stageIndex ? 'now' : i < state.stageIndex ? 'past' : '') + '">' + (i + 1) + '. ' + esc(T(s.title)) + '</span>';
  });
  h += '</nav><main>';
  if (fb.open && cur.type !== 'debrief') h += Gesta.noteHTML(L, { typed: fb.typed, status: fb.status, closable: true });
  h += '<h2>' + esc(T(st.title)) + '</h2>';
  if (st.intro && cur.type !== 'battle') h += '<p class="intro">' + esc(T(st.intro)) + '</p>';
  if (ep.needs && cur.type === 'task') {
    var firstTask = -1;
    ep.stages.forEach(function (s, i) { if (firstTask < 0 && s.type === 'task' && !s.trigger) firstTask = i; });
    if (state.stageIndex === firstTask) h += Gesta.needsCard(ep, L);
  }
  if (cur.type === 'task') h += renderTask(ep, state, st, cur, T);
  else if (cur.type === 'battle') h += renderBattle(ep, state, st, cur, T);
  else if (cur.type === 'story') h += Gesta.storyHTML(ep, st, T);
  else if (cur.type === 'debrief') {
    h += '<ul class="debrief">' + Gesta.debriefLines(ep, state).map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>';
    h += '<button data-action="restart">' + esc(T(ep.ui.restart)) + '</button>' + Gesta.noteHTML(L, { typed: fb.typed, status: fb.status, closable: false });
  }
  h += '</main><footer>' + esc(T(ep.ui.seed)) + ': ' + state.seed + '</footer>';
  return h;
};

// Story stage: { type: 'story', title, kind?, text: T | [T, ...], example?: T }. Only text and a continue button.
Gesta.storyHTML = function (ep, st, T) {
  var ui = ep.ui || {}, kind = String(st.kind || 'context').replace(/[^\w-]/g, '');
  var h = '<section class="story story-' + kind + '">';
  if (ui.storyKinds && ui.storyKinds[kind]) h += '<p class="story-kind">' + esc(T(ui.storyKinds[kind])) + '</p>';
  if (st.image && st.image.src) h += Gesta.picHTML(st.image, 'storypic', st.image.alt ? T(st.image.alt) : '');
  (Array.isArray(st.text) ? st.text : [st.text]).forEach(function (p) { h += '<p>' + esc(T(p)) + '</p>'; });
  if (st.example) h += '<div class="example"><h3>' + esc(T(ui.example || Gesta.UI.example)) + '</h3><p>' + esc(T(st.example)) + '</p></div>';
  return h + '</section><button data-action="next">' + esc(T(ui.next || Gesta.UI.next)) + '</button>';
};

// Shown value of a task variable: its label if the variable has labels (one per step from min), else the number.
Gesta.varShow = function (v, value, lang) {
  if (v.labels) return Gesta.t(v.labels[Math.round((value - v.min) / (v.step || 1))], lang);
  return value;
};
// Values for feedback templates: the judge's metrics plus label_<varId> for labelled variables.
Gesta.fmtVars = function (st, metrics, values, lang) {
  var m = {};
  Object.keys(metrics || {}).forEach(function (k) { m[k] = metrics[k]; });
  st.variables.forEach(function (v) {
    if (!values || values[v.id] == null) return;
    if (v.labels) m['label_' + v.id] = Gesta.varShow(v, values[v.id], lang);
    else if (v.options) { var o = v.options.filter(function (x) { return x.id === values[v.id]; })[0]; if (o) m['label_' + v.id] = Gesta.t(o.label, lang); }
  });
  return m;
};

// Map for choice variables whose options carry cells: st.pickMap names a battle stage whose map is drawn.
Gesta.pickMapHTML = function (ep, st, cur, T) {
  var ms = Gesta.stageById(ep, st.pickMap), m = ms.map, at = {};
  st.variables.forEach(function (v) {
    (v.options || []).forEach(function (o) { (o.cells || []).forEach(function (c) { at[c[0] + ',' + c[1]] = { v: v, o: o }; }); });
  });
  var h = '<div class="board pickmap" style="grid-template-columns:repeat(' + m.w + ',1fr)">';
  for (var y = 0; y < m.h; y++) for (var x = 0; x < m.w; x++) {
    var ter = Gesta.terrainAt(ms, x, y), a = at[x + ',' + y], cls = 'cell';
    if (a) cls += ' opt' + (cur.values[a.v.id] === a.o.id ? ' chosen' : '');
    h += '<div class="' + cls + '"' + (a && !cur.done ? ' data-action="choose" data-var="' + a.v.id + '" data-val="' + esc(a.o.id) + '"' : '') + ' style="' + Gesta.cellStyle(ter) + '">' + (a ? '<b>' + esc(a.o.id) + '</b>' : '') + '</div>';
  }
  h += '</div><ul class="legend">';
  Object.keys(m.terrainKinds).forEach(function (id) {
    h += '<li><span class="sw" style="' + Gesta.cellStyle(m.terrainKinds[id]) + '"></span> ' + esc(T(m.terrainKinds[id].name)) + '</li>';
  });
  return h + '</ul>';
};

function renderTask(ep, state, st, cur, T) {
  var h = '';
  if (cur.skipped) {
    h += '<p class="bad">' + esc(T(st.skipText)) + '</p>';
    var sv = {}; sv[st.reward.unlock] = cur.reward;
    if (st.reward.skipReward) h += '<p class="reward">' + esc(Gesta.fmt(T(st.reward.skipReward), sv)) + '</p>';
    return h + '<button data-action="next">' + esc(T(ep.ui.next)) + '</button>';
  }
  if (st.hints && st.hints.length) {
    h += '<div class="hints"><b>' + esc(T(ep.ui.hints)) + '</b><ol>';
    st.hints.forEach(function (x) { h += '<li>' + esc(T(x.text)) + '</li>'; });
    h += '</ol></div>';
  }
  var choicesOpen = st.variables.some(function (v) { return v.options && cur.values[v.id] == null; });
  var preview = choicesOpen ? { metrics: st.constants || {} } : Gesta.runJudge(ep, st, cur.values); // pure call: explanation numbers and the static part of the drawing
  h += '<p class="explain">' + esc(Gesta.fmt(T(st.explain), Gesta.fmtVars(st, preview.metrics, cur.values, state.lang))) + '</p>';
  var last = cur.attempts[cur.attempts.length - 1];
  // The picture is a block of its own so that the slider label and button sit below it, not beside it.
  var pic = '';
  if (st.draw && ep.rules[st.draw]) pic = ep.rules[st.draw](last ? last.result : null, last ? last.values : cur.values);
  else if (st.plot) pic = plotSVG(st.plot, preview.scene, cur.attempts);
  else if (st.pickMap) pic = Gesta.pickMapHTML(ep, st, cur, T);
  if (pic) h += '<div class="figure" style="display:block">' + pic + '</div>';
  st.variables.forEach(function (v) {
    if (v.options) {
      h += '<div class="var choice"><span>' + esc(T(v.label)) + ':</span> ';
      v.options.forEach(function (o) {
        h += '<button data-action="choose" data-var="' + v.id + '" data-val="' + esc(o.id) + '"' + (cur.values[v.id] === o.id ? ' class="on"' : '') + (cur.done ? ' disabled' : '') + '>' + esc(T(o.label)) + '</button>';
      });
      h += '</div>';
      return;
    }
    h += '<label class="var">' + esc(T(v.label)) + ': <b data-show="' + v.id + '">' + esc(Gesta.varShow(v, cur.values[v.id], state.lang)) + '</b><br>' +
      '<input type="range" data-action="setvar" data-var="' + v.id + '" min="' + v.min + '" max="' + v.max + '" step="' + v.step + '" value="' + cur.values[v.id] + '"' + (cur.done ? ' disabled' : '') + '></label>';
  });
  if (!cur.done) h += '<button data-action="attempt"' + (choicesOpen ? ' disabled' : '') + '>' + esc(T(ep.ui.tryIt)) + '</button> <span>' + esc(T(ep.ui.attempt)) + ' ' + (cur.attempts.length + 1) + ' ' + esc(T(ep.ui.of)) + ' ' + st.maxAttempts + '</span>';
  h += '<ol class="attempts">';
  cur.attempts.forEach(function (a) {
    var fv = Gesta.fmtVars(st, a.result.metrics, a.values, state.lang);
    h += '<li class="' + (a.result.success ? 'good' : 'bad') + '">' + esc((a.result.outcomes || [a.result.outcome]).map(function (o) { return Gesta.fmt(T(st.feedback[o]), fv); }).join(' ')) + '</li>';
  });
  h += '</ol>';
  if (cur.done) {
    var lv = Gesta.fmtVars(st, last.result.metrics, last.values, state.lang);
    if (cur.gaveUp) h += '<p class="bad">' + esc(Gesta.fmt(T(st.feedback.gaveUp), lv)) + '</p>';
    lv[st.reward.unlock] = cur.reward;
    h += '<p class="reward">' + esc(Gesta.fmt(T(st.reward.text), lv)) + '</p>';
    h += '<button data-action="next">' + esc(T(ep.ui.next)) + '</button>';
  }
  return h;
}

// Generic side-view plot. plot: { xMax, yMax, xLabel }. scene (from the judge): { platformH, targets: [{x0, x1, label}] }.
// Each attempt's result.scene.path ([[x, y], ...]) is drawn; earlier ones faint. Before the first shot no path is shown.
function plotSVG(plot, scene, attempts) {
  var W = 420, H = 180, L = 20, B = 160, sx = (W - L - 10) / plot.xMax, sy = (B - 10) / plot.yMax;
  var X = function (x) { return (L + x * sx).toFixed(1); }, Y = function (y) { return (B - y * sy).toFixed(1); };
  var s = '<svg class="plot" viewBox="0 0 ' + W + ' ' + H + '" width="100%" style="max-width:420px">';
  s += '<rect x="0" y="0" width="' + W + '" height="' + B + '" fill="#eef6ff"/><rect x="0" y="' + B + '" width="' + W + '" height="' + (H - B) + '" fill="#4a90d9" opacity="0.6"/>';
  scene = scene || {};
  if (scene.platformH) s += '<rect x="0" y="' + Y(scene.platformH) + '" width="' + L + '" height="' + (scene.platformH * sy).toFixed(1) + '" fill="#8a7a50"/>';
  s += '<rect x="' + (L - 8) + '" y="' + (Y(scene.platformH || 0) - 6) + '" width="12" height="6" fill="#333"/>';
  (scene.targets || []).forEach(function (t) {
    s += '<rect x="' + X(t.x0) + '" y="' + (B - 12) + '" width="' + Math.max(3, (t.x1 - t.x0) * sx).toFixed(1) + '" height="12" fill="#7a3b1c"/>';
    if (t.label) s += '<text x="' + X((t.x0 + t.x1) / 2) + '" y="' + (B - 16) + '" font-size="10" text-anchor="middle">' + esc(t.label) + '</text>';
  });
  attempts.forEach(function (a, i) {
    var sc = a.result.scene || {}, lastOne = i === attempts.length - 1;
    if (sc.path && sc.path.length) {
      s += '<polyline fill="none" stroke="' + (lastOne ? '#c00' : '#999') + '" stroke-width="' + (lastOne ? 2 : 1) + '" stroke-dasharray="' + (lastOne ? '' : '3,3') + '" points="' +
        sc.path.map(function (p) { return X(Math.min(p[0], plot.xMax)) + ',' + Y(Math.max(0, Math.min(p[1], plot.yMax))); }).join(' ') + '"/>';
      var end = sc.path[sc.path.length - 1];
      if (lastOne) s += '<circle cx="' + X(Math.min(end[0], plot.xMax)) + '" cy="' + Y(Math.max(0, end[1])) + '" r="4" fill="#c00"/>';
    }
    if (sc.burst && lastOne) s += '<text x="' + (L + 4) + '" y="' + (Y(scene.platformH || 0) - 10) + '" font-size="16" fill="#c00">&#10039;</text>';
  });
  s += '<text x="' + (W - 6) + '" y="' + (H - 4) + '" font-size="10" text-anchor="end" fill="#fff">' + esc(plot.xLabel || '') + ' ' + plot.xMax + '</text></svg>';
  return s;
}

function renderBattle(ep, state, st, b, T) {
  var sel = b.selected != null ? Gesta.unitById(b, b.selected) : null;
  var moves = sel ? Gesta.legalMoves(ep, state, sel) : [], targets = sel ? Gesta.legalTargets(ep, state, sel) : [];
  var mk = {}; moves.forEach(function (c) { mk[c.x + ',' + c.y] = 1; });
  var ob = {}; Gesta.objectiveCells(st).forEach(function (c) { ob[c[0] + ',' + c[1]] = 1; });
  var th = {}; Gesta.threatCells(st).forEach(function (c) { th[c[0] + ',' + c[1]] = 1; });
  var anyHarm = false, harmLabel = null, anyCrowd = false;
  var R = Gesta.endRules(st), maxT = b.maxTurns || R.maxTurns;
  // The two instruction paragraphs sit in a <details>: open until the first move of this battle, shut after it.
  var fresh = b.turn === 1 && !b.units.some(function (u) { return u.moved || u.attacked; }) && !(b.log && b.log.length);
  var h = '<details class="howto"' + (fresh ? ' open' : '') + '><summary>' + esc(T(Gesta.UI.howto)) + '</summary>' + (st.intro ? '<p class="intro">' + esc(T(st.intro)) + '</p>' : '') + '<p class="help">' + esc(T(ep.ui.help)) + '</p>' + (st.goal ? '<p class="goal"><b>' + esc(T(st.goal)) + '</b></p>' : '') + '</details>';
  var wk = Gesta.week(st, b);
  if (wk != null) h += '<p><b>' + esc(T(ep.ui.week)) + ' ' + esc(Gesta.weekLabel(st, wk, state.lang)) + '</b> (' + esc(T(ep.ui.turn)) + ' ' + b.turn + ' / ' + maxT + ') &middot; ' + esc(T(ep.ui.yourSide)) + ': ' + esc(T(ep.sides[st.playerSide].name)) + '</p>';
  else h += '<p><b>' + esc(T(ep.ui.turn)) + ' ' + b.turn + ' / ' + maxT + '</b> &middot; ' + esc(T(ep.ui.yourSide)) + ': ' + esc(T(ep.sides[st.playerSide].name)) + '</p>';
  if (st.calendar) { // weather row: one box per week of this battle, the current one marked
    h += '<div class="wxrow">';
    for (var w = b.startWeek; w <= st.calendar.lastWeek; w++) {
      var we = Gesta.weatherAt(st, w);
      h += '<span class="wx' + (w === wk ? ' now' : w < wk ? ' past' : '') + '" title="' + esc(Gesta.weekLabel(st, w, state.lang)) + '">' + esc(T(we.short)) + '</span>';
    }
    h += '</div><p class="wxnow">' + esc(T(ep.ui.weather)) + ': ' + esc(T(Gesta.weatherOf(st, b).name)) + '</p>';
  }
  // Supply: cells where the other side's supply cannot pass (the ring), and units without supply.
  var zone = {};
  if (st.supply) {
    b.units.forEach(function (u) {
      if (u.side !== st.playerSide || b.kinds[u.kind].zoc === false) return;
      for (var dx = -1; dx <= 1; dx++) for (var dy = -1; dy <= 1; dy++) zone[(u.x + dx) + ',' + (u.y + dy)] = 1;
    });
    var watch = b.units.filter(function (u) { return u.group === st.supply.watch; });
    var own = b.units.filter(function (u) { return u.side === st.playerSide && u.supplied === false; }).length;
    h += '<p class="supply">' + esc(Gesta.fmt(T(ep.ui.supplyLine), { cut: watch.filter(function (u) { return u.supplied === false; }).length, total: watch.length, own: own })) + '</p>';
  }
  h += '<div class="board" style="grid-template-columns:repeat(' + b.w + ',1fr);max-width:' + (b.w * 90 + 16) + 'px">';
  for (var y = 0; y < b.h; y++) for (var x = 0; x < b.w; x++) {
    var ter = Gesta.terrainAt(st, x, y), u = Gesta.unitAt(b, x, y), cls = 'cell';
    if (mk[x + ',' + y]) cls += ' move';
    if (ob[x + ',' + y]) cls += ' obj';
    if (zone[x + ',' + y] && ter.cost != null) cls += ' zone';
    if (th[x + ',' + y]) cls += ' threat';
    var hz = Gesta.harmsAt(ep, state, x, y);
    if (hz.length) { cls += ' harm'; anyHarm = true; hz.forEach(function (e) { if (e.h.label && !harmLabel) harmLabel = e.h.label; }); }
    if (u && targets.indexOf(u) >= 0) cls += ' target';
    var done = u && u.side === b.active && Gesta.unitDone(ep, state, u);
    if (sel && u === sel && !done) cls += ' sel';
    h += '<div class="' + cls + '" data-action="cell" data-x="' + x + '" data-y="' + y + '" style="' + Gesta.cellStyle(ter) + '">';
    if (u) {
      var k = b.kinds[u.kind];
      h += '<div class="tok' + (done ? ' done' : (u.moved ? ' spent' : '')) + (u.supplied === false ? ' cut' : '') + (Gesta.crowdPenalty(ep, state, u) ? (anyCrowd = true, ' crowd') : '') + '" data-uid="' + u.id + '" data-hp="' + u.hp + '" title="' + esc(T(k.name)) + '"><span class="ti hasicon" style="background:' + (k.color || ep.sides[u.side].color) + '">' +
        Gesta.counterInner(k, u.hp) + '</span></div>';
    } else if (ob[x + ',' + y]) h += '&#9733;';
    h += '</div>';
  }
  h += '</div>';
  if (!b.over) h += '<button data-action="endturn">' + esc(T(ep.ui.endTurn)) + '</button>';
  else h += '<p class="reward">' + esc(T(ep.ui.outcome[b.over])) + '</p><button data-action="next">' + esc(T(ep.ui.next)) + '</button>';
  if (b.events && b.events.length) {
    h += '<div class="events"><b>' + esc(T(ep.ui.events)) + '</b><ul>';
    var seenEv = {};
    b.events.filter(function (e) { var key = e.turn + '|' + JSON.stringify(e.text || e.key); if (seenEv[key]) return false; seenEv[key] = 1; return true; }).slice(-4).reverse().forEach(function (e) {
      var txt = e.text ? T(e.text) : T((ep.ui.eventText || {})[e.key]);
      var lab = String(Gesta.weekLabel(st, b.startWeek != null ? b.startWeek + e.turn - 1 : null, state.lang) || e.turn);
      var again = txt.toLowerCase().indexOf(lab.toLowerCase()) === 0; // the text already opens with the round's label: no second prefix
      h += '<li>' + (again ? '' : esc(lab) + ': ') + esc(txt) + '</li>';
    });
    h += '</ul></div>';
  }
  h += '<ul class="legend">';
  Object.keys(b.kinds).forEach(function (id) {
    var k = b.kinds[id];
    h += '<li>' + '<span class="sw cnt"><span class="ti hasicon" style="background:' + (k.color || ep.sides[k.side].color) + '">' + Gesta.counterInner(k, k.hp) + '</span></span>' + ' ' + esc(T(k.name)) + ' (' + k.str + '/' + k.hp + ', ' + k.move +
      ((k.range || 1) > 1 ? ', &#8982;' + k.range : '') + (k.accuracy != null ? ', ' + Math.round(k.accuracy * 100) + '%' : '') + ')</li>';
  });
  Object.keys(st.map.terrainKinds).forEach(function (id) {
    if (anyHarm && harmLabel && JSON.stringify(st.map.terrainKinds[id].name) === JSON.stringify(harmLabel)) return; // shown once, with the harm look
    h += '<li><span class="sw" style="' + Gesta.cellStyle(st.map.terrainKinds[id]) + '"></span> ' + esc(T(st.map.terrainKinds[id].name)) + '</li>';
  });
  if (anyHarm) h += '<li><span class="sw harmsw"></span> ' + esc(T(harmLabel || Gesta.UI.harm)) + '</li>';
  if (Object.keys(ob).length) h += '<li><span class="sw objsw">&#9733;</span> ' + esc(T(Gesta.UI.objective)) + '</li>';
  if (anyCrowd) h += '<li><span class="sw crowdsw"></span> ' + esc(T(Gesta.UI.crowdMark)) + '</li>';
  if (Object.keys(th).length) h += '<li><span class="sw threatsw"></span> ' + esc(T(Gesta.UI.threat)) + '</li>';
  h += '</ul><ol class="log">';
  // Log lines name their numbers and what changed the result (cover, range bonus, cut off, crowding, harmful square).
  var LT = function (k, n) { return Gesta.fmt(T(((ep.ui && ep.ui.log) || {})[k] || Gesta.UI[k]), { n: n }); };
  var nm = function (k) { return T((b.kinds[k] || {}).name); };
  b.log.slice(-6).forEach(function (e) {
    var line;
    if (e.what === 'fade') line = nm(e.def) + ': ' + e.dmg + ' ' + LT('damage') + ' (' + T(ep.ui.fade || Gesta.UI.fade) + ')';
    else if (e.what === 'harm') line = nm(e.def) + ': ' + e.dmg + ' ' + LT('damage') + ' (' + LT('harm') + ')';
    else if (e.what === 'gone') line = nm(e.def) + ' \u2716 ' + LT('destroyed');
    else if (e.what === 'kill') line = nm(e.att) + ' \u2716 ' + nm(e.def) + ': ' + LT('destroyed');
    else if (e.what === 'miss') line = nm(e.att) + ' \u2192 ' + nm(e.def) + ': ' + LT('missed');
    else line = nm(e.att) + ' \u2192 ' + nm(e.def) + ': ' + e.dmg + ' ' + LT('damage') + (e.what === 'counter' ? ' (' + LT('counter') + ')' : '');
    var why = (e.why || []).map(function (w) { var p = w.split(':'); return LT(p[0], p[1]); });
    if (why.length) line += ' \u2013 ' + why.join(', ');
    h += '<li>' + e.turn + ': ' + esc(line) + '</li>';
  });
  h += '</ol>';
  return h;
}

// Browser glue: holds the state, turns clicks into engine calls, re-renders. Only a feedback note the child chooses to send leaves the page (see sendNote).
(function () {
  var params = new URLSearchParams(location.search);
  var root = document.getElementById('app');
  var seedFromUrl = parseInt(params.get('seed'), 10);
  var START = {
    title: { de: 'Geschichten', en: 'Stories', it: 'Storie' },
    unchecked: { de: 'Am 28.11.2026 von einem KI-Agenten gegen die in docs/CONTENT_NOTES.md genannten Quellen geprüft; nicht von einem Historiker oder Lehrer geprüft; Spielregeln, die von den Quellen abweichen, sind im Text markiert.', en: 'Checked on 28.11.2026 by an AI agent against the sources listed in docs/CONTENT_NOTES.md; not checked by a historian or teacher; game rules that differ from the sources are marked in the text.', it: 'Controllato il 28.11.2026 da un agente IA rispetto alle fonti elencate in docs/CONTENT_NOTES.md; non controllato da uno storico o da un insegnante; le regole del gioco che si discostano dalle fonti sono segnate nel testo.' },
    home: { de: 'Alle Geschichten', en: 'All stories', it: 'Tutte le storie' }
  };
  var ep = Gesta.episodes[params.get('ep')] || null, state = null, lang = 'de', parentView = false, creditsView = false;
  var S = Gesta.Sound || { play: function () {}, music: function () {}, toggle: function () {}, resume: function () {} };
  var reduced = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  function start(l) {
    var seed = isNaN(seedFromUrl) ? Math.floor(Math.random() * 1e6) : seedFromUrl; // seed choice only, the simulation uses its own generator
    state = Gesta.newGame(ep, seed, l || ep.defaultLang);
    parentView = false; fb = { typed: '', status: '', open: false };
    draw();
  }
  // Look before the redraw (token positions, hit points) so that moves slide, hits flash and beaten units fade. Never delays the game logic.
  function snap() {
    var m = {}, stage = lastStage;
    root.querySelectorAll('.tok[data-uid]').forEach(function (t) { m[t.dataset.uid] = { r: t.getBoundingClientRect(), hp: +t.dataset.hp, html: t.outerHTML }; });
    return { m: m, stage: stage, sx: window.pageXOffset, sy: window.pageYOffset };
  }
  function animate(before) {
    var ev = { moved: 0, hit: 0, gone: 0 };
    root.querySelectorAll('.tok[data-uid]').forEach(function (t) {
      var p = before.m[t.dataset.uid]; if (!p) return;
      var r = t.getBoundingClientRect(), dx = p.r.left - r.left, dy = p.r.top - r.top;
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) { ev.moved++; if (!reduced && t.animate) t.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); }
      if (+t.dataset.hp < p.hp) { ev.hit++; t.classList.add('hit'); }
    });
    Object.keys(before.m).forEach(function (id) {
      if (root.querySelector('.tok[data-uid="' + id + '"]')) return;
      ev.gone++;
      if (reduced) return;
      var p = before.m[id], g = document.createElement('div');
      g.className = 'ghost'; g.innerHTML = p.html;
      g.style.cssText = 'left:' + (p.r.left + before.sx) + 'px;top:' + (p.r.top + before.sy) + 'px;width:' + p.r.width + 'px;height:' + p.r.height + 'px';
      g.addEventListener('animationend', function () { if (g.parentNode) g.parentNode.removeChild(g); });
      document.body.appendChild(g);
      setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 600);
    });
    return ev;
  }
  function draw() {
    var before = (state && ep) ? snap() : null;
    if (creditsView) { root.innerHTML = Gesta.renderCredits(Gesta.episodes, state ? state.lang : lang); return; }
    if (!ep) { root.innerHTML = Gesta.renderStart(Gesta.episodes, lang, START); S.music(null, 'reading'); lastStage = -1; return; }
    if (parentView && ep.parent) { root.innerHTML = Gesta.renderParent(ep, state.lang); return; }
    root.innerHTML = Gesta.renderHTML(ep, state, fb) + '<p><button data-action="home">' + Gesta.esc(Gesta.t(START.home, state.lang)) + '</button></p>';
    S.music(ep, state.current && state.current.type === 'battle' ? 'battle' : 'reading');
    lastEv = (before && before.stage === state.stageIndex) ? animate(before) : { moved: 0, hit: 0, gone: 0 };
    lastStage = state.stageIndex;
  }
  var fb = { typed: '', status: '', open: false }, KEY = 'gesta_notes', sending = false;
  function kept() { try { var a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function keep(a) { try { localStorage.setItem(KEY, JSON.stringify(a.slice(-50))); } catch (e) {} }
  function post(p) {
    if (typeof fetch !== 'function') return Promise.reject(new Error('nofetch'));
    return fetch('feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(p) }).then(function (r) {
      if (r.ok) return true;
      if (r.status >= 400 && r.status < 500 && r.status !== 429) return true; // the server will never accept this one: drop it
      throw new Error('http ' + r.status);
    });
  }
  // Send the note; on failure keep it in localStorage and say so. After a success, also send the kept ones.
  function sendNote() {
    var text = fb.typed.replace(/^\s+|\s+$/g, '');
    if (!text || sending || !ep || !state) return;
    var p = Gesta.feedbackPayload(ep, state, text); sending = true;
    post(p).then(function () {
      fb.status = 'sent';
      var old = kept(); keep([]);
      return old.reduce(function (chain, o) { return chain.then(function () { return post(o); }).catch(function () { keep(kept().concat([o])); }); }, Promise.resolve());
    }, function () { keep(kept().concat([p])); fb.status = 'local'; }).then(function () { fb.typed = ''; sending = false; draw(); });
  }
  var lastStage = -1, lastEv = { moved: 0, hit: 0, gone: 0 };

  function onCell(x, y) {
    var b = state.current;
    if (b.over || b.active !== Gesta.stage(ep, state).playerSide) return;
    var u = Gesta.unitAt(b, x, y);
    var sel = b.selected != null ? Gesta.unitById(b, b.selected) : null;
    if (u && u.side === b.active) Gesta.selectUnit(ep, state, u.id);
    else if (u && sel) Gesta.battleAttack(ep, state, sel.id, u.id);
    else if (!u && sel) { if (!Gesta.battleMove(ep, state, sel.id, x, y)) Gesta.selectUnit(ep, state, null); }
  }

  root.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (!el) return;
    var a = el.dataset.action, selBefore = state && state.current ? state.current.selected : null, wasOver = state && state.current ? state.current.over : null, nAtt = state && state.current && state.current.attempts ? state.current.attempts.length : 0;
    S.resume();
    if (a === 'sound') { S.toggle(); draw(); return; }
    else if (a === 'credits') creditsView = true;
    else if (a === 'creditsback') creditsView = false;
    else if (a === 'lang') { lang = el.dataset.lang; if (state && ep) state.lang = lang; }
    else if (a === 'pick') { ep = Gesta.episodes[el.dataset.ep]; start(lang); return; }
    else if (a === 'home') { lang = state ? state.lang : lang; ep = null; state = null; parentView = false; }
    else if (a === 'parent') parentView = true;
    else if (a === 'back') parentView = false;
    else if (a === 'attempt') Gesta.taskAttempt(ep, state);
    else if (a === 'choose') Gesta.setTaskValue(ep, state, el.dataset.var, el.dataset.val);
    else if (a === 'next') Gesta.advance(ep, state);
    else if (a === 'endturn') Gesta.battleEndTurn(ep, state);
    else if (a === 'cell') onCell(+el.dataset.x, +el.dataset.y);
    else if (a === 'noteopen') { fb.open = true; fb.status = ''; draw(); var n = root.querySelector('.note'); if (n && n.scrollIntoView) n.scrollIntoView(); return; }
    else if (a === 'noteclose') fb.open = false;
    else if (a === 'noteagain') fb.status = '';
    else if (a === 'notesend') { sendNote(); return; }
    else if (a === 'restart') { start(state.lang); return; }
    else return;
    draw();
    // Sound cues, read from what just happened.
    var c = state && state.current;
    if (a === 'cell') {
      if (lastEv.gone) S.play('beaten'); else if (lastEv.hit) S.play('hit'); else if (lastEv.moved) S.play('move'); else if (c && c.selected != null && c.selected !== selBefore) S.play('select');
    } else if (a === 'endturn') { if (lastEv.gone) S.play('beaten'); else if (lastEv.hit) S.play('hit'); else if (lastEv.moved) S.play('move'); }
    if (c && c.type === 'battle' && c.over === 'win' && wasOver !== 'win') S.play('won');
    if (a === 'attempt' && c && c.attempts && c.attempts.length > nAtt) S.play(c.attempts[c.attempts.length - 1].result.success ? 'right' : 'wrong');
  });
  // While dragging: update state and the shown value only (no re-render, which would break the drag).
  root.addEventListener('input', function (e) {
    var el = e.target;
    if (el.dataset.action === 'notetext') {
      fb.typed = el.value.slice(0, Gesta.NOTE_MAX);
      var c = root.querySelector('[data-notecount]'); if (c) c.textContent = Gesta.fmt(Gesta.t(Gesta.UI.noteCount, state ? state.lang : lang), { n: fb.typed.length });
      return;
    }
    if (el.dataset.action !== 'setvar') return;
    Gesta.setTaskValue(ep, state, el.dataset.var, el.value);
    var show = root.querySelector('[data-show="' + el.dataset.var + '"]');
    var v = Gesta.stage(ep, state).variables.filter(function (x) { return x.id === el.dataset.var; })[0];
    if (show && v) show.textContent = Gesta.varShow(v, state.current.values[el.dataset.var], state.lang);
  });
  root.addEventListener('change', function (e) {
    var el = e.target;
    if (el.dataset.action !== 'setvar') return;
    Gesta.setTaskValue(ep, state, el.dataset.var, el.value);
    draw();
    var again = root.querySelector('[data-var="' + el.dataset.var + '"]');
    if (again) again.focus();
  });
  if (ep) start(ep.defaultLang); else draw();
})();

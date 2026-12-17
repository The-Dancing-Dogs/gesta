// Headless check: node test/run.js  (no dependencies, no browser)
var fs = require('fs'), path = require('path'), vm = require('vm');
var root = path.join(__dirname, '..');
var ctx = vm.createContext({ console: console });
var FILES = ['engine/core.js', 'engine/render.js', 'episodes/hannibal_rhone.js', 'episodes/toulon_1793.js'];
FILES.forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }); });
var G = ctx.Gesta, ep = G.episodes.hannibal_rhone, tp = G.episodes.toulon_1793;
var pass = 0, fail = 0;
function check(name, cond, extra) {
  if (cond) { pass++; console.log('PASS ' + name + (extra ? '  [' + extra + ']' : '')); }
  else { fail++; console.log('FAIL ' + name + (extra ? '  [' + extra + ']' : '')); }
}
// node test/run.js --balance <episode id>: win / partial / lose over 50 seeds, nothing else.
if (process.argv[2] === '--balance') { runBalance(process.argv[3]); process.exit(0); }

// ======================= Hannibal (first episode, earlier assertions unchanged) =======================
function tryLogs(state, n) { G.setTaskValue(ep, state, 'logs', n); return G.taskAttempt(ep, state); }

// 1. raft judge
var s = G.newGame(ep, 1, 'de');
var r = tryLogs(s, 5);
check('raft of 5 logs sinks', r.outcome === 'sink' && !r.success, r.outcome);
r = tryLogs(s, 13);
check('raft of 13 logs floats too deep (fails)', r.outcome === 'deep' && !r.success, r.outcome + ' ' + r.metrics.usedPct + '%');
r = tryLogs(s, 16);
check('raft of 16 logs succeeds', r.outcome === 'ok' && r.success, r.outcome + ' ' + r.metrics.usedPct + '%');

// 2. elephants earned match the task result
check('success on try 3 gives 2 elephant tokens', s.unlocks.elephants === 2, 'got ' + s.unlocks.elephants);
var s1 = G.newGame(ep, 1, 'de'); tryLogs(s1, 20);
check('success on try 1 gives 3 elephant tokens', s1.unlocks.elephants === 3, 'got ' + s1.unlocks.elephants);
var s0 = G.newGame(ep, 1, 'de'); for (var i = 0; i < 5; i++) tryLogs(s0, 3);
check('5 failed tries give 0 elephants and the game continues', s0.unlocks.elephants === 0 && s0.current.done && G.advance(ep, s0) && s0.current.type === 'battle', 'got ' + s0.unlocks.elephants);
check('battle with 0 elephants has no elephant tokens', s0.current.units.filter(function (u) { return u.kind === 'c_ele'; }).length === 0);
G.advance(ep, s1);
check('battle with 3 elephants has 3 elephant tokens', s1.current.units.filter(function (u) { return u.kind === 'c_ele'; }).length === 3);

// 3. scripted battle to an end state (player side scripted by the same greedy AI)
function fight(e, st) {
  var b = st.current, stage = G.stage(e, st), guard = 0;
  while (!b.over && guard++ < 100) { G.aiTurn(e, st, stage.playerSide); if (!b.over) G.battleEndTurn(e, st); }
  return b;
}
function playThrough(seed, logsTries) {
  var st = G.newGame(ep, seed, 'en');
  logsTries.forEach(function (n) { if (!st.current.done) tryLogs(st, n); });
  G.advance(ep, st);
  var b = fight(ep, st);
  var res = { over: b.over, turn: b.turn, units: b.units.map(function (u) { return u.kind + '@' + u.x + ',' + u.y + ':' + u.hp; }).join(' '), rng: st.rngState };
  G.advance(ep, st);
  res.debrief = G.debriefLines(ep, st);
  return res;
}
var a = playThrough(42, [20]);
check('battle with seed 42 reaches an end state', a.over === 'win' || a.over === 'lose' || a.over === 'draw', a.over + ' after ' + a.turn + ' rounds');
var a2 = playThrough(42, [20]);
check('same seed gives same result twice', JSON.stringify(a) === JSON.stringify(a2));
check('debrief produced lines', a.debrief.length >= 3, a.debrief.length + ' lines');
console.log('  debrief (seed 42, EN): ' + a.debrief.join(' | '));

// 3b. hints (added with the second episode)
var rh = ep.stages[0];
check('Hannibal raft task exposes its hints, answer built from 2+ of them', rh.hints.length === 3 && rh.answerFrom.length >= 2, rh.hints.length + ' hints');
var sh = G.newGame(ep, 1, 'de'); r = tryLogs(sh, 15); // 600-300 = 300 kg per log; 3600/300 = 12; only 4/5 usable -> 12 * 5/4 = 15
check('Hannibal: answer from the hints (15 logs) succeeds on the first attempt', r.success && sh.unlocks.elephants === 3, r.outcome + ' ' + r.metrics.usedPct + '%');
check('Hannibal debrief names the hints', a.debrief.some(function (l) { return l.indexOf('what one log carries') >= 0; }));

// ======================= Toulon (second episode) =======================
var VAR = { angle: 'angle', powder: 'charge', hill: 'height' };
function shoot(st, v) { G.setTaskValue(tp, st, VAR[G.stage(tp, st).id], v); return G.taskAttempt(tp, st); }
var ANSWER = { angle: 45, powder: 7, hill: 80 }, WRONG = { angle: 10, powder: 2, hill: 20 };

// 4. each task: hints exposed, a failing input fails, the answer from the hints succeeds on shot 1
['angle', 'powder', 'hill'].forEach(function (id, idx) {
  var stg = tp.stages[idx];
  check('Toulon ' + id + ': exposes ' + stg.hints.length + ' hints, answer needs ' + stg.answerFrom.length + ' of them, ' + stg.maxAttempts + ' shots',
    stg.hints.length >= 2 && stg.hints.length <= 4 && stg.answerFrom.length >= 2 && stg.maxAttempts > 0 && stg.hints.every(function (h) { return h.text.de && h.text.en && h.short.de && h.short.en; }));
});
var t = G.newGame(tp, 7, 'de');
r = shoot(t, 30); check('angle 30 falls short (flat)', !r.success && r.outcome === 'flat', r.outcome + ' ' + r.metrics.dist + ' m');
r = shoot(t, 70); check('angle 70 falls short (steep)', !r.success && r.outcome === 'steep', r.outcome + ' ' + r.metrics.dist + ' m');
t = G.newGame(tp, 7, 'de');
r = shoot(t, ANSWER.angle); check('angle 45 (from hints) hits on shot 1', r.success && t.unlocks.gunRange === 1, r.metrics.dist + ' m, gunRange ' + t.unlocks.gunRange);
G.advance(tp, t);
r = shoot(t, 9); check('powder 9 scoops bursts the gun', !r.success && r.outcome === 'burst');
r = shoot(t, 6); check('powder 6 scoops falls short', !r.success && r.outcome === 'short', r.metrics.dist + ' m');
var t2 = G.newGame(tp, 7, 'de'); shoot(t2, 45); G.advance(tp, t2);
r = shoot(t2, ANSWER.powder); check('powder 7 (from hints) hits on shot 1, aim 3', r.success && t2.unlocks.aim === 3, r.metrics.dist + ' m');
G.advance(tp, t2);
check('hill task is entered after a successful angle task', !t2.current.skipped && t2.current.type === 'task');
r = shoot(t2, 70); check('hill 70 m falls short', !r.success && r.outcome === 'short', r.metrics.dist + ' m');
var t3 = G.newGame(tp, 7, 'de'); shoot(t3, 45); G.advance(tp, t3); shoot(t3, 7); G.advance(tp, t3);
r = shoot(t3, ANSWER.hill); check('hill 80 m (from hints) hits on shot 1, hill 1', r.success && t3.unlocks.hill === 1, r.metrics.dist + ' m, ' + r.metrics.time + ' s');
var tg = G.newGame(tp, 7, 'de'); shoot(tg, 45); G.advance(tp, tg); shoot(tg, 6); shoot(tg, 7);
check('graded: powder hit on shot 2 gives aim 2', tg.current.done && tg.unlocks.aim === 2, 'aim ' + tg.unlocks.aim);

// 5. requirement between tasks; never a dead end
var tf = G.newGame(tp, 7, 'de');
for (i = 0; i < 4; i++) shoot(tf, WRONG.angle);
check('4 missed angle shots end the task with gunRange 0', tf.current.done && tf.current.gaveUp && tf.unlocks.gunRange === 0);
G.advance(tp, tf); for (i = 0; i < 4; i++) shoot(tf, WRONG.powder); G.advance(tp, tf);
check('hill task is skipped when the angle task failed (requirement as data)', tf.current.skipped && tf.unlocks.hill === 0 && tf.results.hill.skipped === true);
check('skipped task still lets the game go on', G.advance(tp, tf) && tf.current.type === 'battle');

// 6. unlocks reach the battle
G.advance(tp, t3);
var bS = t3.current, bF = tf.current;
check('all solved: gun range 3, accuracy 0.7, one gun on the hill', bS.kinds.f_art.range === 3 && bS.kinds.f_art.accuracy === 0.7 &&
  bS.units.filter(function (u) { return u.kind === 'f_art' && u.x === 5 && u.y === 1 && u.stay; }).length === 1, 'range ' + bS.kinds.f_art.range + ', acc ' + bS.kinds.f_art.accuracy);
check('all failed: gun range 2, accuracy 0.4, no gun on the hill, still 2 guns', bF.kinds.f_art.range === 2 && bF.kinds.f_art.accuracy === 0.4 &&
  bF.units.filter(function (u) { return u.kind === 'f_art'; }).length === 2 && !bF.units.some(function (u) { return u.kind === 'f_art' && G.terrainAt(G.stage(tp, tf), u.x, u.y).rangeBonus; }));
check('gun on the hill has +1 range there', G.rangeOf(tp, t3, bS.units.filter(function (u) { return u.stay && u.kind === 'f_art'; })[0]) === 4);

// 7. battle end states, determinism, debrief
var PLANS = { SSS: [[45], [7], [80]], SSF: [[45], [7], [20, 20, 20, 20]], SFS: [[45], [2, 2, 2, 2], [80]], SFF: [[45], [2, 2, 2, 2], [20, 20, 20, 20]], FS: [[10, 10, 10, 10], [7], []], FF: [[10, 10, 10, 10], [2, 2, 2, 2], []] };
function playToulon(seed, plan) {
  var st = G.newGame(tp, seed, 'en');
  for (var k = 0; k < 3; k++) { plan[k].forEach(function (v) { if (!st.current.done) shoot(st, v); }); G.advance(tp, st); }
  var b = fight(tp, st);
  var res = { over: b.over, reason: b.reason, turn: b.turn, units: b.units.map(function (u) { return u.kind + '@' + u.x + ',' + u.y + ':' + u.hp; }).join(' '), rng: st.rngState };
  G.advance(tp, st);
  res.debrief = G.debriefLines(tp, st);
  return res;
}
var HOLD_SEED = 1, TURNS_SEED = 1, hres, tres;
while (HOLD_SEED < 50 && (hres = playToulon(HOLD_SEED, PLANS.SSS)).reason !== 'hold') HOLD_SEED++;
while (TURNS_SEED < 50 && (tres = playToulon(TURNS_SEED, PLANS.SSF)).reason !== 'turns') TURNS_SEED++;
check('Toulon battle ends by taking the fort (seed ' + HOLD_SEED + ', all solved)', hres.over === 'win' && hres.reason === 'hold', hres.over + ' by ' + hres.reason + ' in round ' + hres.turn);
check('Toulon battle ends by the turn limit (seed ' + TURNS_SEED + ', hill missed)', tres.over === 'lose' && tres.reason === 'turns' && tres.turn === 8, tres.over + ' by ' + tres.reason + ' in round ' + tres.turn);
check('Toulon: same seed gives same result twice', JSON.stringify(playToulon(HOLD_SEED, PLANS.SSS)) === JSON.stringify(hres) && JSON.stringify(playToulon(TURNS_SEED, PLANS.SSF)) === JSON.stringify(tres));
check('Toulon debrief: no unfilled placeholders, names the hints', hres.debrief.every(function (l) { return l.indexOf('{') < 0; }) && hres.debrief.some(function (l) { return l.indexOf('2 scoops = 400 m') >= 0; }), hres.debrief.length + ' lines');
console.log('  debrief (seed ' + HOLD_SEED + ', EN): ' + hres.debrief.join(' | '));
var fres = playToulon(3, PLANS.FF);
check('Toulon debrief after failed tasks names the skipped hill', fres.debrief.some(function (l) { return l.indexOf('there was no hill') >= 0; }) && fres.debrief.every(function (l) { return l.indexOf('{') < 0; }));

// 8. engine stays generic; every stage of both episodes renders; start page lists both
var eng = ['engine/core.js', 'engine/render.js', 'engine/main.js'].map(function (f) { return fs.readFileSync(path.join(root, f), 'utf8'); }).join('\n');
var bad = (eng.match(/toulon|hannibal|raft|elephant|cannon|rh[oô]ne|bonaparte|napoleon/ig) || []);
check('no episode word in engine/', bad.length === 0, bad.join(','));
var renderOk = true;
[[ep, [[20]]], [tp, [[45], [7], [80]]]].forEach(function (pair) {
  var e = pair[0], st = G.newGame(e, 5, 'de');
  try {
    for (var k = 0; k < e.stages.length; k++) {
      G.renderHTML(e, st); st.lang = 'en'; G.renderHTML(e, st);
      if (st.current.type === 'task') { (pair[1][k] || []).forEach(function (v) { if (!st.current.done) { G.setTaskValue(e, st, e.stages[k].variables[0].id, v); G.taskAttempt(e, st); } }); G.renderHTML(e, st); }
      if (st.current.type === 'battle') { fight(e, st); G.renderHTML(e, st); }
      G.advance(e, st);
    }
  } catch (err) { renderOk = false; console.log('  render error: ' + err.stack); }
});
check('every stage of both episodes renders (DE and EN)', renderOk);
var sp = G.renderStart(G.episodes, 'de', { title: 'x', unchecked: 'y' });
check('start page lists both episodes', sp.indexOf('Hannibal') >= 0 && sp.indexOf('Toulon') >= 0 && (sp.match(/data-action="pick"/g) || []).length === 2);

// 9. balance tables, not assertions
[0, 1, 2, 3].forEach(function (elephants) {
  var tries = { 3: [20], 2: [3, 3, 20], 1: [3, 3, 3, 20], 0: [3, 3, 3, 3, 3] }[elephants];
  var tally = { win: 0, lose: 0, draw: 0 };
  for (var seed = 1; seed <= 50; seed++) tally[playThrough(seed, tries).over]++;
  console.log('INFO Hannibal AI-vs-AI over 50 seeds, ' + elephants + ' elephant tokens: win ' + tally.win + ', lose ' + tally.lose + ', draw ' + tally.draw);
});
Object.keys(PLANS).forEach(function (pk) {
  var tally = { win: 0, lose: 0 }, why = {};
  for (var seed = 1; seed <= 50; seed++) { var x = playToulon(seed, PLANS[pk]); tally[x.over]++; why[x.reason] = (why[x.reason] || 0) + 1; }
  console.log('INFO Toulon AI-vs-AI over 50 seeds, angle/powder/hill ' + pk + ' (S = solved on shot 1, F = failed, hill skipped if angle F): win ' + tally.win + ', lose ' + tally.lose + '  [ends: ' + Object.keys(why).map(function (k) { return k + ' ' + why[k]; }).join(', ') + ']');
});

// ======================= Stalingrad (third episode), in its own context so the 41 earlier checks see two episodes =======================
var FILES3 = FILES.concat(['episodes/stalingrad_1942.js']);
var ctx3 = vm.createContext({ console: console });
FILES3.forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx3, { filename: f }); });
var G3 = ctx3.Gesta, sg = G3.episodes.stalingrad_1942;
function setVals(st, vals) { Object.keys(vals).forEach(function (k) { G3.setTaskValue(sg, st, k, vals[k]); }); return G3.taskAttempt(sg, st); }
var SP = {
  where: { S: [{ north: 'N1', south: 'S1', meet: 'M1' }], F: [0, 1, 2, 3].map(function () { return { north: 'N3', south: 'S2', meet: 'M2' }; }) },
  week: { S: [{ week: 6 }], F: [{ week: 2 }, { week: 2 }, { week: 2 }], L: [{ week: 9 }, { week: 9 }, { week: 9 }] },
  airlift: { S: [{ tonnes: 200, enough: 'no' }], F: [0, 1, 2].map(function () { return { tonnes: 600, enough: 'yes' }; }) }
};
function solve(st, plan) { plan.forEach(function (v) { if (!st.current.done) setVals(st, v); }); }
// plan: { where, week, airlift } each 'S' / 'F' / 'L'
function playSg(seed, plan, lang) {
  var st = G3.newGame(sg, seed, lang || 'en');
  solve(st, SP.where[plan.where]); G3.advance(sg, st);
  solve(st, SP.week[plan.week]); G3.advance(sg, st);
  var guard = 0, midTask = false;
  while (guard++ < 200) {
    var cur = st.current;
    if (cur.type === 'task') { midTask = true; solve(st, SP.airlift[plan.airlift]); G3.advance(sg, st); continue; }
    if (cur.type !== 'battle' || cur.over) break;
    G3.aiTurn(sg, st, 'soviet');
    if (!cur.over) G3.battleEndTurn(sg, st);
  }
  var b = st.current, res = { over: b.over, reason: b.reason, turn: b.turn, linkTurn: b.linkTurn, escaped: b.escaped, midTask: midTask, units: b.units.map(function (u) { return u.kind + '@' + u.x + ',' + u.y + ':' + u.hp; }).join(' '), rng: st.rngState };
  G3.advance(sg, st);
  res.debrief = G3.debriefLines(sg, st);
  return res;
}

// 10. each task's hinted answer succeeds on the first attempt
var q = G3.newGame(sg, 1, 'de');
r = setVals(q, SP.where.S[0]);
check('Stalingrad where: N1+S1+M1 (from the hints) succeeds on try 1, breach 2', r.success && q.unlocks.breach === 2 && q.current.attempts.length === 1, r.outcome);
var q2 = G3.newGame(sg, 1, 'de'); r = setVals(q2, { north: 'N2', south: 'S2', meet: 'M3' });
check('Stalingrad where: every wrong pick gets its own feedback', !r.success && r.outcomes.join(',') === 'n_german,s_german,m_far', r.outcomes.join(','));
G3.advance(sg, q); r = setVals(q, { week: 6 });
check('Stalingrad week: week 6 (19-25 Nov, from the hints) succeeds on try 1, unlock week 6', r.success && q.unlocks.week === 6, r.outcome);
var q3 = G3.newGame(sg, 1, 'de'); setVals(q3, SP.where.S[0]); G3.advance(sg, q3);
check('Stalingrad week: week 2 is mud, week 8 is late', setVals(q3, { week: 2 }).outcome === 'mud' && setVals(q3, { week: 8 }).outcome === 'late');
G3.advance(sg, q);
check('Stalingrad: the airlift task is not asked before the battle', q.current.type === 'battle' && G3.stage(sg, q).id === 'ring');
var aSeed = 1, ares;
while (aSeed < 60 && !(ares = playSg(aSeed, { where: 'S', week: 'S', airlift: 'S' })).midTask) aSeed++;
check('Stalingrad: the airlift task comes up mid-battle when the ring closes (seed ' + aSeed + ')', ares.midTask && ares.linkTurn != null, 'link in round ' + ares.linkTurn);
var qa = G3.newGame(sg, aSeed, 'en'); solve(qa, SP.where.S); G3.advance(sg, qa); solve(qa, SP.week.S); G3.advance(sg, qa);
var g2 = 0; while (qa.current.type === 'battle' && !qa.current.over && g2++ < 50) { G3.aiTurn(sg, qa, 'soviet'); if (!qa.current.over) G3.battleEndTurn(sg, qa); }
r = setVals(qa, SP.airlift.S[0]);
check('Stalingrad airlift: 200 t + "no" (from the hints) succeeds on try 1, 2 extra tokens', qa.current.type === 'task' && r.success && qa.unlocks.reserve === 2, r && r.outcome);
var before = qa.parked.current.units.length; G3.advance(sg, qa);
check('Stalingrad airlift: back in the battle, the 2 extra rifle armies are on the map', qa.current.type === 'battle' && qa.current.units.filter(function (u) { return u.group === 'outer'; }).length === 2 && qa.current.units.length === before + 2);
var qf = G3.newGame(sg, 1, 'de'); r = setVals(qf, { north: 'N1', south: 'S1', meet: 'M1' }); G3.advance(sg, qf); setVals(qf, { week: 6 }); G3.advance(sg, qf);
check('Stalingrad airlift: 600 t + "yes" names the share and the comparison', (function () { var s2 = JSON.parse(JSON.stringify(sg.stages[3])); var o = G3.judges.match({ tonnes: 600, enough: 'yes' }, s2); return o.outcomes.join(',') === 'share,compare'; })());

// 11. unlocks reach the battle
var bq = qf.current;
check('unlocks reach the battle: breach 2 puts the tank armies at (2,2) and (6,5)', bq.units.filter(function (u) { return u.kind === 's_tank'; }).map(function (u) { return u.x + ',' + u.y; }).join(' ') === '2,2 6,5');
check('unlocks reach the battle: week 6 gives 11 rounds labelled 19-25 Nov', bq.maxTurns === 11 && G3.weekLabel(G3.stage(sg, qf), G3.week(G3.stage(sg, qf), bq), 'en') === '19–25 Nov');
check('turn 1 with breach 2: tank +2 vs weak anti-tank on top of the kind bonus (+4), back to +2 in round 2', bq.kinds.s_tank.bonusVs.weakAT === 4);
var qm = G3.newGame(sg, 1, 'de'); solve(qm, SP.where.F); G3.advance(sg, qm); solve(qm, SP.week.F); G3.advance(sg, qm);
check('unlocks reach the battle: failed place + mud week 2: tank armies opposite German units, move 1, 15 rounds', qm.current.units.filter(function (u) { return u.kind === 's_tank'; }).map(function (u) { return u.x + ',' + u.y; }).join(' ') === '6,0 7,4' && qm.current.kinds.s_tank.move === 1 && qm.current.maxTurns === 15);
var ql = G3.newGame(sg, 1, 'de'); solve(ql, SP.where.S); G3.advance(sg, ql); solve(ql, SP.week.L); G3.advance(sg, ql);
var city = ql.current.units.filter(function (u) { return u.kind === 's_city'; })[0];
check('unlocks reach the battle: late week 9 costs the city army 3 hit points, relief already on the map', city.hp === 5 && ql.current.units.some(function (u) { return u.group === 'relief'; }), 'hp ' + city.hp);

// 12. supply: a cut-off unit weakens, a supplied one does not
var qs = G3.newGame(sg, 1, 'de'); solve(qs, SP.where.S); G3.advance(sg, qs); solve(qs, SP.week.S); G3.advance(sg, qs);
var bs = qs.current, cut = { id: 900, kind: 'a_corps', side: 'axis', group: 'pocket', x: 6, y: 3, hp: 12 }, fed = { id: 901, kind: 's_rifle', side: 'soviet', x: 0, y: 0, hp: 12 };
bs.units = [cut, fed];
[[5, 2], [6, 2], [7, 2], [5, 3], [7, 3], [5, 4], [6, 4], [7, 4]].forEach(function (c, i) { bs.units.push({ id: 910 + i, kind: 's_rifle', side: 'soviet', x: c[0], y: c[1], hp: 12 }); });
G3.supplyDrain(sg, qs); var hp1 = cut.hp; G3.supplyDrain(sg, qs);
check('supply: a cut-off unit keeps its hp in the first round (grace 1), loses 1 hp in the second, a supplied one does not', hp1 === 12 && cut.supplied === false && cut.hp === 11 && fed.supplied === true && fed.hp === 12, 'cut ' + cut.hp + ', fed ' + fed.hp);
bs.units = [cut, fed];
G3.supplyDrain(sg, qs);
check('supply: with the ring removed the same unit is supplied again and keeps its hp', cut.supplied === true && cut.hp === 11);
var city2 = { id: 950, kind: 's_city', side: 'soviet', x: 7, y: 3, hp: 8 }; bs.units = [city2]; bs.turn = 5; // week 10: Volga frozen
G3.computeSupply(sg, qs); var frozen = city2.supplied; bs.turn = 1; G3.computeSupply(sg, qs);
check('supply: the city army is supplied across the frozen Volga (week 10), not in drift ice (week 6)', frozen === true && city2.supplied === false);

// 13. endings, determinism
var LSEED = 1, lres, NSEED = 1, nres;
while (LSEED < 60 && (lres = playSg(LSEED, { where: 'S', week: 'S', airlift: 'S' })).over !== 'win') LSEED++;
while (NSEED < 60 && (nres = playSg(NSEED, { where: 'F', week: 'F', airlift: 'F' })).reason !== 'nolink') NSEED++;
check('Stalingrad ends by link-up and a ring held to the turn limit (seed ' + LSEED + ', all solved)', lres.over === 'win' && lres.reason === 'ring' && lres.turn === 11 && lres.linkTurn <= 2, lres.over + ' by ' + lres.reason + ', link round ' + lres.linkTurn + ', ended round ' + lres.turn);
check('Stalingrad ends at the link-up deadline without a ring (seed ' + NSEED + ', none solved)', nres.over === 'lose' && nres.reason === 'nolink' && nres.turn === 4, nres.over + ' by ' + nres.reason + ' in round ' + nres.turn);
check('Stalingrad: same seed gives same result twice', JSON.stringify(playSg(LSEED, { where: 'S', week: 'S', airlift: 'S' })) === JSON.stringify(lres) && JSON.stringify(playSg(NSEED, { where: 'F', week: 'F', airlift: 'F' })) === JSON.stringify(nres));
console.log('  debrief (seed ' + LSEED + ', EN): ' + lres.debrief.join(' | '));

// 14. no unfilled placeholder anywhere; every stage and the parent screen render; engine stays generic
var holes = [];
function scan(label, html) { var m = String(html).match(/\{\w+\}/g); if (m) holes.push(label + ': ' + m.join(',')); }
['de', 'en', 'it'].forEach(function (lg) {
  [{ where: 'S', week: 'S', airlift: 'S' }, { where: 'F', week: 'F', airlift: 'F' }, { where: 'S', week: 'L', airlift: 'F' }, { where: 'F', week: 'S', airlift: 'S' }].forEach(function (plan) {
    for (var sd = 1; sd <= 6; sd++) {
      var st = G3.newGame(sg, sd, lg), guard = 0;
      try {
        while (guard++ < 300) {
          scan(lg + ' ' + st.current.type + ' ' + G3.stage(sg, st).id, G3.renderHTML(sg, st));
          var cur = st.current;
          if (cur.type === 'task' && !cur.done) { var id = G3.stage(sg, st).id; solve(st, SP[id][plan[id]]); continue; }
          if (cur.type === 'battle' && !cur.over) { G3.aiTurn(sg, st, 'soviet'); if (!cur.over) G3.battleEndTurn(sg, st); continue; }
          if (cur.type === 'debrief') { G3.debriefLines(sg, st).forEach(function (l) { scan(lg + ' debrief', l); }); break; }
          if (!G3.advance(sg, st)) break;
        }
      } catch (err) { holes.push('render error: ' + err.stack); }
    }
  });
  scan(lg + ' parent', G3.renderParent(sg, lg));
});
check('Stalingrad: no unfilled placeholder in any rendered text (DE, EN, IT, 4 plans x 6 seeds, parent screen)', holes.length === 0, holes.slice(0, 3).join(' / '));
var sp3 = G3.renderStart(G3.episodes, 'de', { title: 'x', unchecked: 'y' });
check('start page lists all three episodes', (sp3.match(/data-action="pick"/g) || []).length === 3 && sp3.indexOf('Stalingrad') >= 0);
var ps = G3.renderParent(sg, 'en');
check('parent screen: fact table F0-F26, the not-neutral choices, the age note, the checked line', (ps.match(/<tr>/g) || []).length === 28 && ps.indexOf('Choices that are not neutral') >= 0 && ps.indexOf('Age') >= 0 && ps.indexOf('checked on 28.11.2026 by an AI agent') >= 0 && ps.indexOf('not by a historian or teacher') >= 0);
var bad3 = (eng.match(/stalingrad|sowjet|soviet|kalach|kalatsch|volga|wolga|\bdon\b|romania|rumän|airlift|ju ?52|kessel|paulus|pocket|relief|tank|raft/ig) || []);
check('no word of the third episode in engine/ (incl. "raft")', bad3.length === 0, bad3.join(','));
check('the third episode has no rule functions (all tasks are data)', !sg.rules);

// 15. balance, not assertions
[['all solved', { where: 'S', week: 'S', airlift: 'S' }], ['none solved', { where: 'F', week: 'F', airlift: 'F' }],
 ['place + week solved, airlift failed', { where: 'S', week: 'S', airlift: 'F' }], ['place failed, week + airlift solved', { where: 'F', week: 'S', airlift: 'S' }],
 ['place solved, week late, airlift solved', { where: 'S', week: 'L', airlift: 'S' }]].forEach(function (pc) {
  var tally = { win: 0, partial: 0, lose: 0 }, why = {};
  for (var seed = 1; seed <= 50; seed++) { var x = playSg(seed, pc[1]); tally[x.over]++; why[x.reason] = (why[x.reason] || 0) + 1; }
  console.log('INFO Stalingrad AI-vs-AI over 50 seeds, ' + pc[0] + ': win ' + tally.win + ', partial ' + tally.partial + ', lose ' + tally.lose + '  [ends: ' + Object.keys(why).map(function (k) { return k + ' ' + why[k]; }).join(', ') + ']');
});

// 16. Italian: every text object with de and en also has a non-empty it, with the same {placeholders} as the German
var itMissing = [], itHoles = [], itCount = 0;
function walkIt(o, where) {
  if (o == null || typeof o !== 'object') return;
  if (typeof o.de === 'string' && typeof o.en === 'string') {
    itCount++;
    if (typeof o.it !== 'string' || !o.it.trim()) { itMissing.push(where); return; }
    var ph = function (t) { return (t.match(/\{\w+\}/g) || []).sort().join(','); };
    if (ph(o.it) !== ph(o.de)) itHoles.push(where + ' [' + ph(o.de) + ' vs ' + ph(o.it) + ']');
    return;
  }
  Object.keys(o).forEach(function (k) { if (typeof o[k] !== 'function') walkIt(o[k], where + '.' + k); });
}
[ep, tp, sg].forEach(function (e) { walkIt(e, e.id); });
check('Italian: every text with de and en has a non-empty it (' + itCount + ' texts in three episodes)', itMissing.length === 0 && itCount > 0, itMissing.slice(0, 3).join(' / '));
check('Italian: same placeholders as the German in every text', itHoles.length === 0, itHoles.slice(0, 3).join(' / '));
check('language lists and start page offer IT', ep.languages.indexOf('it') >= 0 && tp.languages.indexOf('it') >= 0 && sg.languages.indexOf('it') >= 0 && G3.renderStart(G3.episodes, 'it', { title: 'x', unchecked: 'y' }).indexOf('data-lang="it"') >= 0);
check('Italian parent screen has its own title (not English)', G3.renderParent(sg, 'it').indexOf('Per i genitori') >= 0 && G3.renderParent(sg, 'it').indexOf('Scelte che non sono neutrali') >= 0);


// ======================= Conformance: runs for every file in episodes/ (a new episode needs no edit here) =======================
// Older episodes that carry judge code (ep.rules) are exempt from the data-only check, nothing else.
var CODE_EXEMPT = ['hannibal_rhone', 'toulon_1793'];
function loadEpisode(file) {
  var c = vm.createContext({ console: console });
  ['engine/core.js', 'engine/render.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), c, { filename: f }); });
  vm.runInContext(fs.readFileSync(path.join(root, 'episodes', file), 'utf8'), c, { filename: 'episodes/' + file });
  var id = file.replace(/\.js$/, '');
  return { G: c.Gesta, ep: c.Gesta.episodes[id], ids: Object.keys(c.Gesta.episodes), id: id };
}
function wrongValue(v, right) {
  if (v.options) { var o = v.options.filter(function (x) { return x.id !== right; })[0]; return (o || v.options[0]).id; }
  if (right == null) return v.initial != null ? v.initial : v.min;
  return right === v.min ? v.max : v.min;
}
// plan: { <task id>: 'S' } solves that task with expect.answers; every other task is answered wrongly until it ends.
function playEp(G, e, seed, lang, plan, scan) {
  var st = G.newGame(e, seed, lang), guard = 0, first = {}, A = (e.expect && e.expect.answers) || {}, lines = null;
  var shot = function () { if (scan) scan(G.renderHTML(e, st)); };
  while (guard++ < 600) {
    shot();
    var cur = st.current, sg = G.stage(e, st);
    if (cur.type === 'task' && !cur.done) {
      var ans = plan[sg.id] === 'S' ? A[sg.id] : null, n = 0;
      while (!st.current.done && n++ < 60) {
        sg.variables.forEach(function (v) {
          if (ans) { if (ans[v.id] !== undefined) G.setTaskValue(e, st, v.id, ans[v.id]); }
          else G.setTaskValue(e, st, v.id, wrongValue(v, A[sg.id] && A[sg.id][v.id]));
        });
        var r = G.taskAttempt(e, st);
        if (!r) throw new Error('task ' + sg.id + ': attempt refused (a choice left open)');
        if (first[sg.id] == null) first[sg.id] = !!r.success;
      }
      if (!st.current.done) throw new Error('task ' + sg.id + ' never ends');
      shot(); G.advance(e, st); continue;
    }
    if (cur.type === 'battle' && !cur.over) { G.aiTurn(e, st, sg.playerSide); if (!cur.over) G.battleEndTurn(e, st); continue; }
    if (cur.type === 'debrief') { lines = G.debriefLines(e, st); if (scan) lines.forEach(scan); break; }
    if (!G.advance(e, st)) break;
  }
  var battles = e.stages.filter(function (s) { return s.type === 'battle'; }).map(function (s) { return (st.results[s.id] || {}).outcome || 'none'; });
  return { debrief: lines != null, lines: lines, battles: battles, outcome: battles[battles.length - 1], first: first,
    key: JSON.stringify({ r: st.results, rng: st.rngState, lines: lines }) };
}
function allSolved(e) { var p = {}; e.stages.forEach(function (s) { if (s.type === 'task') p[s.id] = 'S'; }); return p; }
function itProblems(root0) {
  var missing = [], holes = [], count = 0;
  (function walk(o, where) {
    if (o == null || typeof o !== 'object') return;
    if (typeof o.de === 'string' && typeof o.en === 'string') {
      count++;
      if (typeof o.it !== 'string' || !o.it.trim()) { missing.push(where); return; }
      var ph = function (t) { return (t.match(/\{\w+\}/g) || []).sort().join(','); };
      if (ph(o.it) !== ph(o.de)) holes.push(where);
      return;
    }
    Object.keys(o).forEach(function (k) { if (typeof o[k] !== 'function') walk(o[k], where + '.' + k); });
  })(root0, root0.id);
  return { missing: missing, holes: holes, count: count };
}
function functionsIn(o, where, out) {
  if (typeof o === 'function') { out.push(where); return out; }
  if (o && typeof o === 'object') Object.keys(o).forEach(function (k) { functionsIn(o[k], where + '.' + k, out); });
  return out;
}
function conformance(file) {
  var id = file.replace(/\.js$/, ''), L;
  try { L = loadEpisode(file); } catch (err) { check(id + ': file loads', false, String(err).slice(0, 200)); return; }
  var e = L.ep, G = L.G;
  check(id + ': file loads and defines exactly Gesta.episodes.' + id, !!e && e.id === id && L.ids.length === 1, L.ids.join(','));
  if (!e) return;
  // Dress: every referenced asset file exists; an episode using glyph/tile files lists credits.
  (function () {
    var refs = [];
    (function walk(o, key) {
      if (!o || typeof o !== 'object') return;
      Object.keys(o).forEach(function (k) {
        var v = o[k];
        if (typeof v === 'string' && ((k === 'icon' || k === 'tile') || (k === 'src' && (key === 'cover' || key === 'image')) || key === 'music')) refs.push(v);
        else walk(v, k);
      });
    })(e, '');
    var missing = refs.filter(function (r) { return !fs.existsSync(path.join(root, r)); });
    check(id + ': every referenced icon, tile, cover, image and music file exists (' + refs.length + ' refs)', !missing.length, missing.join(', '));
    var mu = e.music || {};
    check(id + ': music has reading and battle paths under assets/music/ that exist on disk', ['reading', 'battle'].every(function (m) { return typeof mu[m] === 'string' && /^assets\/music\/[\w.-]+\.mp3$/.test(mu[m]) && fs.existsSync(path.join(root, mu[m])); }));
    check(id + ': every music file has a complete credit entry naming its path', ['reading', 'battle'].every(function (m) { return (e.credits || []).some(function (c) { return typeof mu[m] === 'string' && c.what && c.what.indexOf(mu[m]) >= 0 && c.author && c.licence && c.url; }); }));
    var glyphs = refs.some(function (r) { return /^assets\/(icons|tiles)\//.test(r); });
    var cr = e.credits || [];
    check(id + ': an episode that uses glyph or tile files lists credits (what, author, licence, url)', !glyphs || (cr.length > 0 && cr.every(function (c) { return c.what && c.author && c.licence && typeof c.url === 'string'; })));
  })();
  var itp = itProblems(e);
  check(id + ': every text with de and en has a non-empty it with the same placeholders (' + itp.count + ' texts)', itp.count > 0 && !itp.missing.length && !itp.holes.length, itp.missing.concat(itp.holes).slice(0, 3).join(' / '));
  var fns = functionsIn(e, id, []);
  if (CODE_EXEMPT.indexOf(id) >= 0) console.log('INFO ' + id + ': older episode with judge code, data-only check skipped (' + fns.length + ' functions)');
  else check(id + ': data only, no functions in the episode', fns.length === 0, fns.slice(0, 3).join(', '));
  var plan = (e.expect && e.expect.answers) ? allSolved(e) : {}, runs = [], err = null;
  try { for (var sd = 1; sd <= 5; sd++) runs.push(playEp(G, e, sd, e.defaultLang || 'de', plan)); } catch (x) { err = x; }
  check(id + ': AI on both sides reaches a debrief for seeds 1-5 without an exception', !err && runs.length === 5 && runs.every(function (r) { return r.debrief; }), err ? String(err.stack).split('\n').slice(0, 2).join(' ') : runs.map(function (r) { return r.outcome; }).join(','));
  var same = false;
  try { same = playEp(G, e, 3, 'en', plan).key === playEp(G, e, 3, 'en', plan).key; } catch (x) { same = false; }
  check(id + ': same seed, same result', same);
  if (e.expect) {
    var A = e.expect.answers || {}, firstOk = {}, wres = null;
    try {
      [e.expect.winSeed || 1, 1, 2, 3, 4, 5].forEach(function (sd2, i) {
        var r = playEp(G, e, sd2, 'en', allSolved(e));
        if (i === 0) wres = r;
        Object.keys(r.first).forEach(function (t) { if (A[t]) firstOk[t] = (firstOk[t] !== false) && r.first[t]; });
      });
    } catch (x) { wres = { battles: ['error: ' + x.message] }; }
    var bad = Object.keys(A).filter(function (t) { return firstOk[t] !== true; });
    check(id + ': each hinted answer in expect.answers succeeds on the first attempt (' + Object.keys(A).join(', ') + ')', Object.keys(A).length > 0 && bad.length === 0, bad.length ? 'failed or never reached: ' + bad.join(', ') : '');
    if (e.expect.winSeed != null) check(id + ': seed ' + e.expect.winSeed + ' with all tasks solved wins (player-side AI)', !!wres && wres.battles.length > 0 && wres.battles.every(function (o) { return o === 'win'; }), wres && wres.battles.join(','));
  }
  var holes = [];
  try {
    ['de', 'en', 'it'].forEach(function (lg) {
      [plan, {}].forEach(function (pl) {
        for (var sd3 = 1; sd3 <= 2; sd3++) playEp(G, e, sd3, lg, pl, function (html) { var m = String(html).match(/\{\w+\}/g); if (m) holes.push(lg + ': ' + m.join(',')); });
      });
      if (e.parent) { var m2 = G.renderParent(e, lg).match(/\{\w+\}/g); if (m2) holes.push(lg + ' parent: ' + m2.join(',')); }
    });
  } catch (x) { holes.push('error: ' + x.message); }
  var stories = e.stages.filter(function (s) { return s.type === 'story'; }), sbad = [];
  stories.forEach(function (s) {
    var paras = Array.isArray(s.text) ? s.text : [s.text], si = e.stages.indexOf(s);
    if (!s.title || !paras.length) sbad.push(s.id + ': no title or text');
    paras.concat(s.example ? [s.example] : []).concat([s.title]).forEach(function (p, k) { ['de', 'en', 'it'].forEach(function (lg) { if (!p || typeof p[lg] !== 'string' || !p[lg].trim()) sbad.push(s.id + ' ' + k + ' ' + lg + ': empty'); }); });
    var g = G.newGame(e, 1, 'de'); g.stageIndex = si; G.enterStage(e, g);
    ['de', 'en', 'it'].forEach(function (lg) { g.lang = lg; var h = G.renderHTML(e, g); if (h.indexOf('data-action="next"') < 0) sbad.push(s.id + ' ' + lg + ': no continue button'); if (/\{\w+\}/.test(h)) sbad.push(s.id + ' ' + lg + ': placeholder'); });
    if (!G.advance(e, g) || g.stageIndex <= si) sbad.push(s.id + ': continue does not move on');
  });
  if (stories.length) check(id + ': story stages have title and text in de, en, it, render with a continue button and move on (' + stories.map(function (s) { return s.id; }).join(', ') + ')', sbad.length === 0, sbad.slice(0, 3).join(' / '));
  if (e.parent && e.parent.disputed) check(id + ': parent screen lists the ' + e.parent.disputed.length + ' legend/disputed items as their own list', G.renderParent(e, 'de').indexOf('class="disputed"') >= 0 && e.parent.disputed.every(function (d) { return G.renderParent(e, 'de').indexOf(G.esc(d.de)) >= 0; }));
  if (!labelChecked) {
    labelChecked = true;
    var fv = G.fmtVars({ variables: [{ id: 'w', options: [{ id: 'A', label: { de: 'Eins', en: 'One', it: 'Uno' } }] }] }, {}, { w: 'A' }, 'en');
    check('{label_<var>} is filled for a choice variable too', fv.label_w === 'One', JSON.stringify(fv));
  }
  check(id + ': no unfilled placeholder in de, en, it (stages, debrief, parent screen)', holes.length === 0, holes.slice(0, 3).join(' / '));
}
var labelChecked = false;
function runBalance(id) {
  var L = loadEpisode(id + '.js'), e = L.ep, G = L.G;
  var tasks = e.stages.filter(function (s) { return s.type === 'task'; }).map(function (s) { return s.id; });
  if (!(e.expect && e.expect.answers)) console.log('NOTE ' + id + ' has no expect.answers: "solved" tasks are played with wrong values too');
  var all = allSolved(e), plans = [['all solved', all], ['none solved', {}]];
  tasks.forEach(function (t) { var p = JSON.parse(JSON.stringify(all)); delete p[t]; plans.push([t + ' failed', p]); });
  plans.forEach(function (pc) {
    var tally = { win: 0, partial: 0, lose: 0 };
    for (var sd = 1; sd <= 50; sd++) {
      var k;
      try { k = playEp(G, e, sd, 'en', pc[1]).outcome; } catch (x) { k = 'error'; }
      tally[k] = (tally[k] || 0) + 1;
    }
    console.log('BALANCE ' + id + ', 50 seeds, ' + pc[0] + ': ' + Object.keys(tally).map(function (k) { return k + ' ' + tally[k]; }).join(', '));
  });
}
fs.readdirSync(path.join(root, 'episodes')).filter(function (f) { return /\.js$/.test(f); }).sort().forEach(conformance);

// ======================= Synthetic episodes for the newer engine fields (built here, neutral words) =======================
var cs = vm.createContext({ console: console });
['engine/core.js', 'engine/render.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), cs, { filename: f }); });
var GS = cs.Gesta;
function tx(s) { return { de: s, en: s, it: s }; }
function synEp(battle, extra) {
  var b = { id: 'field', type: 'battle', title: tx('F'), playerSide: 'blue', enemySide: 'red', setup: [],
    map: { w: 7, h: 5, defaultTerrain: 'p', terrainKinds: { p: { cost: 1, color: '#eee', name: tx('P') } } },
    end: { win: [{ type: 'eliminate', side: 'enemy' }], lose: [{ type: 'eliminate', side: 'player' }], maxTurns: 6, turnLimitResult: 'lose' } };
  Object.keys(battle || {}).forEach(function (k) { b[k] = battle[k]; });
  return { id: 'syn', defaultLang: 'de', languages: ['de', 'en', 'it'], title: tx('Syn'), ui: { outcome: {} },
    sides: { blue: { name: tx('Blue'), color: '#00f' }, red: { name: tx('Red'), color: '#f00' } },
    unitKinds: { bf: { side: 'blue', letter: 'B', name: tx('B'), hp: 10, str: 3, move: 2, range: 1, tags: ['foot'] },
                 rf: { side: 'red', letter: 'R', name: tx('R'), hp: 10, str: 3, move: 2, range: 1, tags: ['foot'] } },
    stages: [b].concat(extra || []).concat([{ id: 'end', type: 'debrief', title: tx('E'), lines: [] }]) };
}
function lateTask() {
  return { id: 'late', type: 'task', trigger: { onTurn: 2 }, title: tx('L'), pickMap: 'field', hints: [],
    variables: [{ id: 'spot', label: tx('S'), options: [{ id: 'A', cells: [[0, 4], [1, 4]], label: tx('A') }, { id: 'B', cells: [[4, 3], [5, 3], [6, 3]], label: tx('B') }] }],
    judge: 'match', answer: { spot: 'B' }, maxAttempts: 2, feedback: { right: tx('ok'), wrong_spot: tx('no'), gaveUp: tx('x') },
    reward: { unlock: 'spotOk', byAttempt: [1, 1], onFail: 0, onSkip: 0, text: tx('r') }, regroup: { group: 'res', fromVar: 'spot' } };
}
var SET4A = [{ kind: 'bf', side: 'blue', group: 'res', cells: [[0, 1], [0, 2]] }, { kind: 'rf', side: 'red', cells: [[6, 0]], stay: true }];
var ea = synEp({ setup: SET4A }, [lateTask()]), sa = GS.newGame(ea, 1, 'de');
check('4a: a task with trigger.onTurn 2 is not asked before the battle', sa.current.type === 'battle' && !sa.results.late);
GS.battleEndTurn(ea, sa);
check('4a: it is asked at the start of turn 2', sa.current.type === 'task' && GS.stage(ea, sa).id === 'late');
GS.setTaskValue(ea, sa, 'spot', 'B'); GS.taskAttempt(ea, sa); GS.advance(ea, sa);
var resAt = sa.current.units.filter(function (u) { return u.group === 'res'; }).map(function (u) { return u.x + ',' + u.y; }).join(' ');
check('4a: regroup: back in the battle (turn 2) the group stands on the chosen option\'s cells', sa.current.type === 'battle' && sa.current.turn === 2 && resAt === '4,3 5,3', resAt);
var eaw = synEp({ setup: SET4A }, [(function () { var t = lateTask(); t.regroup.when = { var: 'spotOk', eq: 1 }; return t; })()]), saw = GS.newGame(eaw, 1, 'de');
GS.battleEndTurn(eaw, saw); GS.setTaskValue(eaw, saw, 'spot', 'A'); GS.taskAttempt(eaw, saw); GS.taskAttempt(eaw, saw); GS.advance(eaw, saw);
var resW = saw.current.units.filter(function (u) { return u.group === 'res'; }).map(function (u) { return u.x + ',' + u.y; }).join(' ');
check('4a: regroup with when: a failed task leaves the group where it stood', resW === '0,1 0,2', resW);
var eas = synEp({ setup: SET4A, end: { win: [], lose: [], maxTurns: 1, turnLimitResult: 'lose' } }, [lateTask()]), sas = GS.newGame(eas, 1, 'de');
GS.battleEndTurn(eas, sas); GS.advance(eas, sas);
check('4a: a battle that ends before that turn skips the task (onSkip) and reaches the debrief', sas.current.type === 'debrief' && sas.results.late && sas.results.late.skipped === true);

function pursueEp(P) {
  return synEp({ setup: [{ kind: 'bf', side: 'blue', cells: [[2, 2]] }, { kind: 'rf', side: 'red', group: 'line', cells: [[4, 2]] }],
    orders: { line: [{ do: 'hold', attack: false, pursue: P }] } });
}
var eb = pursueEp({ steps: 2, maxTimes: 1 }), sb = GS.newGame(eb, 1, 'de');
var me = sb.current.units.filter(function (u) { return u.side === 'blue'; })[0], foe = sb.current.units.filter(function (u) { return u.side === 'red'; })[0];
GS.battleMove(eb, sb, me.id, 3, 2); GS.battleEndTurn(eb, sb); // moves next to the foe: nothing to pursue yet
check('4b: pursue: nothing happens while no neighbour moved away', foe.x === 4 && foe.y === 2);
GS.battleMove(eb, sb, me.id, 1, 2); GS.battleEndTurn(eb, sb);
check('4b: pursue: the holding unit follows the unit that moved away, 2 cells, and stops', foe.x === 2 && foe.y === 2, foe.x + ',' + foe.y);
GS.battleMove(eb, sb, me.id, 1, 4); GS.battleEndTurn(eb, sb);
check('4b: pursue: maxTimes 1: the second time it holds where it stopped', foe.x === 2 && foe.y === 2, foe.x + ',' + foe.y);
var ebw = pursueEp({ steps: 2, maxTimes: 3, when: { var: 'lure', eq: 1 } }), sbw = GS.newGame(ebw, 1, 'de');
var me2 = sbw.current.units.filter(function (u) { return u.side === 'blue'; })[0], foe2 = sbw.current.units.filter(function (u) { return u.side === 'red'; })[0];
GS.battleMove(ebw, sbw, me2.id, 3, 2); GS.battleEndTurn(ebw, sbw); GS.battleMove(ebw, sbw, me2.id, 1, 2); GS.battleEndTurn(ebw, sbw);
var heldW = foe2.x === 4;
var sbw2 = GS.newGame(ebw, 1, 'de'); sbw2.unlocks.lure = 1;
var me3 = sbw2.current.units.filter(function (u) { return u.side === 'blue'; })[0], foe3 = sbw2.current.units.filter(function (u) { return u.side === 'red'; })[0];
GS.battleMove(ebw, sbw2, me3.id, 3, 2); GS.battleEndTurn(ebw, sbw2); GS.battleMove(ebw, sbw2, me3.id, 1, 2); GS.battleEndTurn(ebw, sbw2);
check('4b: pursue with when: only with the unlock set', heldW && foe3.x === 2, foe2.x + ' / ' + foe3.x);

var ec = synEp({
  map: { w: 7, h: 5, defaultTerrain: 'p', terrain: { '3,0': 'f', '1,1': 't' }, terrainKinds: {
    p: { cost: 1, color: '#eee', name: tx('P') },
    f: { cost: 1, color: '#fa6', name: tx('F'), harm: { hp: 2, sides: ['player'], near: true } },
    t: { cost: 1, color: '#a84', name: tx('T'), harm: { hp: 3, on: 'enter', tags: ['foot'] } } } },
  harmCells: [{ cells: [[5, 4]], harm: { hpFrom: 'burn', toTurn: 1 } }],
  setup: [{ kind: 'bf', side: 'blue', cells: [[3, 1], [6, 2], [1, 3], [5, 4]] }, { kind: 'rf', side: 'red', cells: [[4, 0]], stay: true }] });
var sc = GS.newGame(ec, 1, 'de'); sc.unlocks.burn = 2;
var at = function (x, y) { return GS.unitAt(sc.current, x, y); };
var mover = at(1, 3); GS.battleMove(ec, sc, mover.id, 1, 1);
check('4c: harm on entering: 3 hp at once', mover.hp === 7, 'hp ' + mover.hp);
GS.battleEndTurn(ec, sc);
check('4c: harm each round: next to a harmful cell (near) -2, far away 0, other side 0, cell flag from unlock -2', at(3, 1).hp === 8 && at(6, 2).hp === 10 && at(4, 0).hp === 10 && at(5, 4).hp === 8 && mover.hp === 7,
  [at(3, 1).hp, at(6, 2).hp, at(4, 0).hp, at(5, 4).hp].join(','));
GS.battleEndTurn(ec, sc);
check('4c: harm with toTurn 1 stops; the terrain harm goes on', at(5, 4).hp === 8 && at(3, 1).hp === 6);
var hc = GS.renderHTML(ec, sc);
check('4c: harmful cells are drawn with a marker, the log names the harm', (hc.match(/class="cell[^"]* harm/g) || []).length === 2 && hc.indexOf('harmful square') < 0 && hc.indexOf('gefährliches Feld') >= 0);

function holdEp(winR, loseR) {
  return synEp({ setup: [{ kind: 'bf', side: 'blue', cells: [[6, 4]], stay: true }, { kind: 'rf', side: 'red', cells: [[0, 0]], stay: true }],
    end: { win: [{ type: 'hold', cells: [[6, 4]], rounds: winR }], lose: [{ type: 'hold', side: 'enemy', cells: [[0, 0]], rounds: loseR }], maxTurns: 6, turnLimitResult: 'lose' } });
}
var ed = holdEp(3, 2), sd4 = GS.newGame(ed, 1, 'de');
GS.battleEndTurn(ed, sd4); var after1 = sd4.current.over;
GS.battleEndTurn(ed, sd4);
check('4d: hold by the enemy: lose after 2 rounds, counted apart from the player\'s own hold', !after1 && sd4.current.over === 'lose' && sd4.current.reason === 'hold' && sd4.current.turn === 2, after1 + ' / ' + sd4.current.over + ' round ' + sd4.current.turn);
var ed2 = holdEp(2, 3), sd5 = GS.newGame(ed2, 1, 'de'); GS.battleEndTurn(ed2, sd5); GS.battleEndTurn(ed2, sd5);
check('4d: the player\'s hold still wins first when it is shorter', sd5.current.over === 'win' && sd5.current.turn === 2);
var edA = synEp({ setup: [{ kind: 'bf', side: 'blue', cells: [[6, 4]], stay: true }, { kind: 'rf', side: 'red', cells: [[0, 0]], stay: true }],
  end: { win: [{ type: 'hold', all: true, cells: [[6, 4], [5, 4]], rounds: 1 }], lose: [], maxTurns: 3, turnLimitResult: 'lose' } }), sA = GS.newGame(edA, 1, 'de');
GS.battleEndTurn(edA, sA); var allNot = sA.current.over; sA.current.units.push({ id: 99, kind: 'bf', side: 'blue', x: 5, y: 4, hp: 10 }); GS.battleEndTurn(edA, sA);
check('4d: hold with all: true needs every cell held at once', !allNot && sA.current.over === 'win', allNot + ' / ' + sA.current.over);
check('4d: the enemy-held cell is that side\'s AI goal and drawn as a threat', JSON.stringify(GS.objectiveCells(ed.stages[0], 'red')) === '[[0,0]]' && GS.renderHTML(ed, GS.newGame(ed, 1, 'de')).indexOf('threat') >= 0);

var ee = synEp({ map: { w: 7, h: 5, defaultTerrain: 'c', terrainKinds: { c: { cost: 1, color: '#9cf', name: tx('C'), crowd: { limit: 1, penalty: 2 } } } },
  setup: [{ kind: 'bf', side: 'blue', cells: [[2, 2], [1, 2], [3, 3]] }, { kind: 'rf', side: 'red', cells: [[6, 0]], stay: true }] });
var se = GS.newGame(ee, 1, 'de'), cu = GS.unitAt(se.current, 2, 2), p1 = GS.crowdPenalty(ee, se, cu);
se.current.units = se.current.units.filter(function (u) { return !(u.x === 3 && u.y === 3); });
check('4e: crowding: -2 with 2 own units around (limit 1), 0 with 1', p1 === 2 && GS.crowdPenalty(ee, se, cu) === 0);

// 3. the card "what you need to know"
var NEEDS = { from: 5, note: tx('n'), items: [{ subject: { de: 'Mathematik', en: 'Maths', it: 'Matematica' }, grade: 6, topic: { de: 'Winkel', en: 'angles', it: 'angoli' }, recap: tx('recap text') }] };
var en1 = synEp({}), en2 = synEp({}), en3 = synEp({});
en1.id = 'n1'; en1.title = tx('Late one'); en1.order = 1066; en1.needs = NEEDS;
en2.id = 'n2'; en2.title = tx('Early one'); en2.order = -480;
en3.id = 'n3'; en3.title = tx('No order');
en1.stages.unshift({ id: 'q', type: 'task', title: tx('Q'), hints: [], variables: [{ id: 'k', label: tx('K'), options: [{ id: 'a', label: tx('a') }, { id: 'b', label: tx('b') }] }],
  judge: 'match', answer: { k: 'a' }, maxAttempts: 1, feedback: { right: tx('ok'), wrong_k: tx('no'), gaveUp: tx('x') }, reward: { unlock: 'q', byAttempt: [1], onFail: 0, text: tx('r') } });
var EPS = { n3: en3, n1: en1, n2: en2 };
var sDe = GS.renderStart(EPS, 'de', { title: 'x', unchecked: 'y' }), sEn = GS.renderStart(EPS, 'en', { title: 'x', unchecked: 'y' }), sIt = GS.renderStart(EPS, 'it', { title: 'x', unchecked: 'y' });
check('3: start page label per language, only for the episode with needs', (sDe.match(/ab Klasse 5/g) || []).length === 1 && sEn.indexOf('from grade 5 (German school, about age 10)') >= 0 && sIt.indexOf('dalla classe 5 (scuola tedesca, circa 10 anni)') >= 0 && (sEn.match(/class="needs"/g) || []).length === 1);
check('1: start page orders by `order` (BC negative), episodes without it last', sDe.indexOf('Early one') < sDe.indexOf('Late one') && sDe.indexOf('Late one') < sDe.indexOf('No order'));
var card = GS.renderHTML(en1, GS.newGame(en1, 1, 'de')), noCard = GS.renderHTML(en3, GS.newGame(en3, 1, 'de'));
check('3: card before the first task: "subject, grade: topic", recap unfoldable, the curriculum line', card.indexOf('Mathematik, Klasse 6: Winkel') >= 0 && card.indexOf('<details>') >= 0 && card.indexOf('recap text') >= 0 && card.indexOf('Rahmenlehrplan Berlin-Brandenburg') >= 0);
var s2 = GS.newGame(en1, 1, 'de'); GS.setTaskValue(en1, s2, 'k', 'a'); GS.taskAttempt(en1, s2); GS.advance(en1, s2);
check('3: no card on later stages, none for an episode without needs', GS.renderHTML(en1, s2).indexOf('needs-card') < 0 && noCard.indexOf('needs-card') < 0);
var tpN = G.episodes.toulon_1793.needs;
check('3: Toulon carries a full needs block (from, note, items with subject, grade, topic, recap)', tpN && typeof tpN.from === 'number' && tpN.note.it && tpN.items.length >= 3 && tpN.items.every(function (i) { return i.subject.it && typeof i.grade === 'number' && i.topic.it && i.recap.it; }));

// 5. battle screen: labelled log numbers and reasons; acted units
var lg = synEp({ map: { w: 7, h: 5, defaultTerrain: 'p', terrainKinds: { p: { cost: 1, color: '#eee', name: tx('P'), cover: 1 } } },
  setup: [{ kind: 'bf', side: 'blue', cells: [[2, 2]] }, { kind: 'rf', side: 'red', cells: [[3, 2]], stay: true }] });
var sl = GS.newGame(lg, 4, 'en'), lu = GS.unitAt(sl.current, 2, 2);
GS.selectUnit(lg, sl, lu.id); GS.battleAttack(lg, sl, lu.id, GS.unitAt(sl.current, 3, 2).id);
var lh = GS.renderHTML(lg, sl);
check('5: log says "damage" and names the cover; an acted unit is greyed and loses its selection', /\d+ damage/.test(lh) && lh.indexOf('cover -1') >= 0 && lh.indexOf('counter-attack') >= 0 && sl.current.selected === null && lh.indexOf('tok done') >= 0 && lh.indexOf(' sel"') < 0);

// ======================= Feedback note (generic; no personal field) =======================
var fs1 = G.newGame(ep, 7, 'it'), fp = G.feedbackPayload(ep, fs1, 'x'.repeat(1500));
check('note: payload has exactly text, episode, stage, lang, result, round, seed', Object.keys(fp).sort().join() === 'episode,lang,result,round,seed,stage,text', Object.keys(fp).join());
check('note: payload values (cut to 1000, id, language, seed, not finished)', fp.text.length === 1000 && fp.episode === ep.id && fp.lang === 'it' && fp.seed === 7 && fp.result === 'not finished' && fp.stage === ep.stages[0].id);
var ft = G.renderHTML(ep, fs1, { typed: '<img src=x onerror=alert(1)>', status: '', open: true });
check('note: panel opened from the header on a task stage; typed is escaped, never HTML', ft.indexOf('data-action="noteopen"') > 0 && ft.indexOf('<textarea') > 0 && ft.indexOf('<img src=x') < 0 && ft.indexOf('&lt;img') > 0);
check('note: panel closed by default on a non-debrief stage', G.renderHTML(ep, fs1).indexOf('<textarea') < 0);
check('note: no name/e-mail input anywhere in the panel', !/type="(text|email)"|name=/.test(G.noteHTML('en', { typed: '', status: '' })));
check('note: all strings in de, en, it', Object.keys(G.UI).filter(function (k) { return /^note/.test(k); }).every(function (k) { return G.UI[k].de && G.UI[k].en && G.UI[k].it; }));
check('note: thank-you and local-only states render', G.noteHTML('de', { status: 'sent' }).indexOf('noteagain') > 0 && /nur auf diesem Gerät/.test(G.noteHTML('de', { status: 'local' })));
var fdb = G.newGame(ep, 3, 'en'); fdb.stageIndex = ep.stages.length - 1; G.enterStage(ep, fdb);
check('note: panel always on the debrief stage', G.renderHTML(ep, fdb).indexOf('<textarea') > 0);

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);

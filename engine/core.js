// Gesta engine core. Knows nothing about any specific episode.
// Classic script: defines the global `Gesta`. No DOM access in this file.
var Gesta = (typeof Gesta !== 'undefined') ? Gesta : {};
Gesta.episodes = Gesta.episodes || {};

// ---------- text helpers ----------
Gesta.t = function (obj, lang) {
  if (obj == null) return '';
  if (typeof obj === 'string' || typeof obj === 'number') return String(obj);
  return obj[lang] != null ? obj[lang] : (obj.en != null ? obj.en : '');
};
Gesta.fmt = function (str, vars) {
  return String(str).replace(/\{(\w+)\}/g, function (m, k) {
    return vars && vars[k] != null ? vars[k] : m;
  });
};
// Data condition: { var, eq | ne | gt | lt } against a vars object; { all: [cond, ...] } for several.
Gesta.cond = function (w, vars) {
  if (!w) return true;
  if (w.all) return w.all.every(function (c) { return Gesta.cond(c, vars); });
  var v = vars[w.var], ok = true;
  if ('eq' in w) ok = v === w.eq;
  if ('ne' in w) ok = ok && v !== w.ne;
  if ('gt' in w) ok = ok && v > w.gt;
  if ('lt' in w) ok = ok && v < w.lt;
  return ok;
};

// ---------- seeded random (mulberry32), state lives in the game state ----------
// Algorithm: mulberry32 by Tommy Ettinger, 2017, public domain (CC0),
// https://gist.github.com/tommyettinger/46a874533244883189143505d203312c
Gesta.rand = function (state) {
  var a = (state.rngState = (state.rngState + 0x6D2B79F5) | 0);
  var t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
Gesta.randInt = function (state, lo, hi) {
  return lo + Math.floor(Gesta.rand(state) * (hi - lo + 1));
};

// ---------- game / stages ----------
Gesta.newGame = function (ep, seed, lang) {
  var state = {
    episodeId: ep.id,
    lang: lang || ep.defaultLang || 'en',
    seed: seed | 0,
    rngState: seed | 0,
    stageIndex: 0,
    unlocks: {},
    results: {},
    current: null,
    parked: null
  };
  Gesta.enterStage(ep, state);
  return state;
};

Gesta.stage = function (ep, state) { return ep.stages[state.stageIndex]; };
Gesta.stageById = function (ep, id) { return ep.stages.filter(function (s) { return s.id === id; })[0]; };

// A task may require earlier tasks: requires: [{ stage: <id>, success: true|false }].
Gesta.requirementsMet = function (ep, state, st) {
  return (st.requires || []).every(function (r) {
    var res = state.results[r.stage];
    if (!res) return false;
    return r.success ? !!res.success : true;
  });
};

Gesta.skipTask = function (state, st) {
  var rw = st.reward.onSkip != null ? st.reward.onSkip : st.reward.onFail;
  state.unlocks[st.reward.unlock] = rw;
  state.results[st.id] = { attempts: 0, success: false, skipped: true, reward: rw };
  return rw;
};

Gesta.enterStage = function (ep, state) {
  var st = ep.stages[state.stageIndex];
  if (!st) { state.current = { type: 'end' }; return; }
  if (st.type === 'task') {
    var vals = {};
    st.variables.forEach(function (v) { vals[v.id] = v.initial === undefined ? null : v.initial; });
    state.current = { type: 'task', values: vals, attempts: [], done: false, reward: null };
    if (!Gesta.requirementsMet(ep, state, st)) {
      // Never a dead end: the task is skipped, its unlock gets the skip value, the game goes on.
      var rw = Gesta.skipTask(state, st);
      state.current.done = true; state.current.skipped = true; state.current.reward = rw;
    }
  } else if (st.type === 'battle') {
    state.current = Gesta.setupBattle(ep, state, st);
  } else {
    state.current = { type: st.type };
  }
};

Gesta.advance = function (ep, state) {
  var cur = state.current;
  if (cur && cur.type === 'task' && !cur.done) return false;
  if (cur && cur.type === 'battle' && !cur.over) return false;
  if (state.parked) { // a task asked in the middle of a battle is done: back to the battle
    var ts = ep.stages[state.stageIndex], vals = (state.current && state.current.values) || {};
    state.stageIndex = state.parked.stageIndex; state.current = state.parked.current; state.parked = null;
    if (ts && ts.regroup) Gesta.regroup(ep, state, ts, vals);
    Gesta.placeLate(ep, state); Gesta.computeSupply(ep, state);
    if (state.current.adj) Gesta.noteNeighbours(ep, state);
    return true;
  }
  if (state.stageIndex >= ep.stages.length - 1) return false;
  state.stageIndex++;
  // Stages with a trigger are only asked when their event happens in a battle; otherwise they count as skipped.
  while (ep.stages[state.stageIndex].trigger && state.stageIndex < ep.stages.length - 1) {
    var ts = ep.stages[state.stageIndex];
    if (!state.results[ts.id]) Gesta.skipTask(state, ts);
    state.stageIndex++;
  }
  Gesta.enterStage(ep, state);
  return true;
};

// Task stage `regroup: { group, fromVar, when?, say? }`: when the task was asked in the middle of a battle, the units of
// `group` are put back in the battle on the free cells of the option chosen in variable `fromVar` (that option's `cells`),
// in unit order; `when` is a condition on unlocks. Units that find no free cell stay where they are.
Gesta.regroup = function (ep, state, ts, vals) {
  var R = ts.regroup, b = state.current;
  if (R.when && !Gesta.cond(R.when, state.unlocks)) return;
  var v = (ts.variables || []).filter(function (x) { return x.id === R.fromVar; })[0];
  var o = v && (v.options || []).filter(function (x) { return x.id === vals[R.fromVar]; })[0];
  if (!o || !o.cells) return;
  var us = b.units.filter(function (u) { return u.group === R.group; }).sort(function (p, q) { return p.id - q.id; });
  var free = o.cells.filter(function (c) { var w = Gesta.unitAt(b, c[0], c[1]); return !w || w.group === R.group; });
  var stayers = us.slice(Math.min(us.length, free.length));
  free = free.filter(function (c) { return !stayers.some(function (u) { return u.x === c[0] && u.y === c[1]; }); });
  us.slice(0, Math.min(us.length, free.length)).forEach(function (u, i) { u.x = free[i][0]; u.y = free[i][1]; });
  if (R.say && b.events) b.events.push({ turn: b.turn, text: R.say });
};

Gesta.startMidTask = function (ep, state, idx) {
  state.parked = { stageIndex: state.stageIndex, current: state.current };
  state.stageIndex = idx;
  Gesta.enterStage(ep, state);
};

// ---------- learning task ----------
Gesta.setTaskValue = function (ep, state, id, value) {
  var cur = state.current;
  if (cur.type !== 'task' || cur.done) return;
  var v = Gesta.stage(ep, state).variables.filter(function (x) { return x.id === id; })[0];
  if (!v) return;
  if (v.options) { // a choice (buttons, or cells on a map)
    if (v.options.some(function (o) { return o.id === value; })) cur.values[id] = value;
    return;
  }
  value = Math.max(v.min, Math.min(v.max, Math.round(Number(value) || v.min)));
  cur.values[id] = value;
};

// Built-in judges, named by stage.judge when the episode has no rule of that name.
Gesta.judges = {
  // answer: { varId: value | { min, max } }. wrong: { varId: { value: outcome } | [ { min?, max?, near?, tol?, outcome } ] }.
  // Every wrong variable adds one outcome (feedback key); all right gives outcome 'right'.
  match: function (values, st) {
    var outs = [], metrics = {};
    Object.keys(st.constants || {}).forEach(function (k) { metrics[k] = st.constants[k]; });
    Object.keys(values).forEach(function (k) { metrics[k] = values[k]; });
    Object.keys(st.answer).forEach(function (id) {
      var a = st.answer[id], v = values[id];
      var ok = (a !== null && typeof a === 'object') ? (v != null && v >= a.min && v <= a.max) : v === a;
      if (ok) return;
      var w = (st.wrong || {})[id], o = null;
      if (Array.isArray(w)) {
        for (var i = 0; i < w.length && !o; i++) {
          var r = w[i];
          if ((r.min == null || v >= r.min) && (r.max == null || v <= r.max) && (r.near == null || Math.abs(v - r.near) <= (r.tol || 0))) o = r.outcome;
        }
      } else if (w && w[v] != null) o = w[v];
      o = o || ('wrong_' + id);
      if (outs.indexOf(o) < 0) outs.push(o);
    });
    if (!outs.length) return { outcome: 'right', outcomes: ['right'], success: true, metrics: metrics };
    return { outcome: outs[0], outcomes: outs, success: false, metrics: metrics };
  }
};
Gesta.runJudge = function (ep, st, values) {
  if (ep.rules && ep.rules[st.judge]) return ep.rules[st.judge](values, st);
  return Gesta.judges[st.judge](values, st);
};

// The judge returns { outcome: <key into stage.feedback>, outcomes?: [...], success: bool, metrics: {...}, scene?: {...} }.
Gesta.taskAttempt = function (ep, state) {
  var st = Gesta.stage(ep, state), cur = state.current;
  if (cur.type !== 'task' || cur.done) return null;
  if (st.variables.some(function (v) { return v.options && cur.values[v.id] == null; })) return null; // a choice is still open
  var values = JSON.parse(JSON.stringify(cur.values));
  var res = Gesta.runJudge(ep, st, values);
  cur.attempts.push({ values: values, result: res });
  var n = cur.attempts.length, r = st.reward;
  if (res.success) {
    cur.done = true;
    cur.reward = r.byAttempt[Math.min(n - 1, r.byAttempt.length - 1)];
  } else if (n >= st.maxAttempts) {
    cur.done = true;
    cur.gaveUp = true;
    cur.reward = r.onFail;
  }
  if (cur.done) {
    if (r.fromVar) cur.reward = values[r.fromVar]; // the chosen value itself is the unlock (it counts even when wrong)
    state.unlocks[r.unlock] = cur.reward;
    state.results[st.id] = { attempts: n, success: !!res.success, reward: cur.reward };
  }
  return res;
};

// ---------- battle ----------
// Unit kinds are copied per battle; stage.kindMods turn unlock values into stat changes:
// { unlock, kind, stat, per, max? }  ->  stat += unlocks[unlock] * per
// Set-up entries may carry: when (condition on unlocks), group, hpLoss { unlock, over, per },
// enterWeek / enterTurn (arrive later), fromUnlock with an unlock not yet set (arrive once it is set),
// say (event text on arrival). Late entries take the first free cells of their list.
Gesta.extended = function (st, ep) {
  return !!(st.calendar || st.supply || st.orders || st.turnMods || (st.end && st.end.linkup) || Gesta.hasHarm(st) ||
    (ep && ep.stages.some(function (s) { return s.trigger && s.trigger.onTurn != null; })));
};
Gesta.hasHarm = function (st) {
  if (st.harmCells && st.harmCells.length) return true;
  var tk = (st.map && st.map.terrainKinds) || {};
  return Object.keys(tk).some(function (k) { return !!tk[k].harm; });
};

Gesta.makeUnit = function (b, e, c, kinds) {
  var u = { id: b.nextId++, kind: e.kind, side: e.side, x: c[0], y: c[1], hp: kinds[e.kind].hp, moved: false, attacked: false, stay: !!e.stay };
  if (e.group) u.group = e.group;
  return u;
};

Gesta.setupBattle = function (ep, state, st) {
  var kinds = JSON.parse(JSON.stringify(ep.unitKinds));
  (st.kindMods || []).forEach(function (m) {
    var k = kinds[m.kind], v = state.unlocks[m.unlock] || 0;
    k[m.stat] = Math.round(((k[m.stat] || 0) + v * m.per) * 1000) / 1000;
    if (m.max != null) k[m.stat] = Math.min(m.max, k[m.stat]);
  });
  var b = {
    type: 'battle', w: st.map.w, h: st.map.h, units: [], turn: 1, kinds: kinds,
    active: st.playerSide, selected: null, over: null, reason: null, hold: 0,
    stats: { damageByKind: {}, killsByKind: {}, missesByKind: {} }, log: []
  };
  var late = [];
  b.nextId = 1;
  st.setup.forEach(function (e, ei) {
    if (e.when && !Gesta.cond(e.when, state.unlocks)) return;
    if ((e.fromUnlock && state.unlocks[e.fromUnlock] == null) || e.enterWeek != null || e.enterTurn != null) { late.push(ei); return; }
    var cells = e.cells;
    if (e.fromUnlock) cells = cells.slice(0, state.unlocks[e.fromUnlock] || 0);
    if (e.skipFromUnlock) cells = cells.slice(state.unlocks[e.skipFromUnlock] || 0);
    cells.forEach(function (c) {
      var u = Gesta.makeUnit(b, e, c, kinds);
      if (e.hpLoss) u.hp = Math.max(1, u.hp - Math.max(0, (state.unlocks[e.hpLoss.unlock] || 0) - e.hpLoss.over) * e.hpLoss.per);
      b.units.push(u);
    });
  });
  if (!Gesta.extended(st, ep)) { delete b.nextId; return b; }
  b.late = late; b.events = []; b.baseKinds = kinds; b.orderIdx = {}; b.raised = [];
  if (st.calendar) {
    b.startWeek = state.unlocks[st.calendar.fromUnlock] || st.calendar.defaultWeek || 1;
    b.maxTurns = st.calendar.lastWeek - b.startWeek + 1;
  }
  var prev = state.current; state.current = b;
  Gesta.roundStart(ep, state);
  state.current = prev;
  return b;
};

// ---------- calendar, weather, per-turn stat changes ----------
// stage.calendar = { fromUnlock, defaultWeek, lastWeek, labels: [per week], weather: [{ from, to, short, name,
//   terrain: { key: { cost } }, kinds: { kind: { stat: value } }, flags: {...}, drain }] }. Turn 1 = the unlocked week.
Gesta.week = function (st, b) { return st.calendar && b.startWeek != null ? b.startWeek + b.turn - 1 : null; };
Gesta.weekLabel = function (st, wk, lang) { return st.calendar && wk != null ? Gesta.t(st.calendar.labels[wk - 1], lang) : ''; };
Gesta.weatherAt = function (st, wk) {
  if (wk == null) return {};
  return (st.calendar.weather || []).filter(function (w) { return wk >= w.from && wk <= w.to; })[0] || {};
};
Gesta.weatherOf = function (st, b) { return Gesta.weatherAt(st, Gesta.week(st, b)); };
Gesta.getPath = function (o, p) { p.split('.').forEach(function (k) { o = o == null ? undefined : o[k]; }); return o; };
Gesta.setPath = function (o, p, v) {
  var ks = p.split('.');
  for (var i = 0; i < ks.length - 1; i++) { if (o[ks[i]] == null) o[ks[i]] = {}; o = o[ks[i]]; }
  o[ks[ks.length - 1]] = v;
};

// Start of a round: kinds for this round (base + weather + turnMods), late arrivals, order changes, supply.
// turnMods: [{ fromTurn?, toTurn?, when?, kind, stat (dotted path), set | add }].
Gesta.roundStart = function (ep, state) {
  var b = state.current, st = Gesta.stage(ep, state);
  var kinds = JSON.parse(JSON.stringify(b.baseKinds)), w = Gesta.weatherOf(st, b);
  Object.keys(w.kinds || {}).forEach(function (k) {
    Object.keys(w.kinds[k]).forEach(function (s) { Gesta.setPath(kinds[k], s, w.kinds[k][s]); });
  });
  (st.turnMods || []).forEach(function (m) {
    if (m.fromTurn != null && b.turn < m.fromTurn) return;
    if (m.toTurn != null && b.turn > m.toTurn) return;
    if (m.when && !Gesta.cond(m.when, state.unlocks)) return;
    var now = Gesta.getPath(kinds[m.kind], m.stat) || 0;
    Gesta.setPath(kinds[m.kind], m.stat, m.set != null ? m.set : now + m.add);
  });
  b.kinds = kinds;
  Gesta.placeLate(ep, state);
  Object.keys(st.orders || {}).forEach(function (g) {
    var i = Gesta.orderIndex(st, b, g);
    if (i !== b.orderIdx[g]) { b.orderIdx[g] = i; var o = st.orders[g][i]; if (o && o.say && Gesta.cond(o.say.when, state.unlocks)) b.events.push({ turn: b.turn, text: o.say }); }
  });
  Gesta.computeSupply(ep, state);
  Gesta.noteNeighbours(ep, state);
};
// Who stands next to whom (4 neighbours) at the start of the player's move; read by the `pursue` order.
Gesta.noteNeighbours = function (ep, state) {
  var b = state.current;
  b.adj = {};
  b.units.forEach(function (u) {
    b.adj[u.id] = b.units.filter(function (e) { return e.side !== u.side && Gesta.dist(e, u) === 1; }).map(function (e) { return e.id; });
  });
};

Gesta.placeLate = function (ep, state) {
  var b = state.current, st = Gesta.stage(ep, state);
  if (!b || !b.late) return;
  var wk = Gesta.week(st, b);
  b.late = b.late.filter(function (ei) {
    var e = st.setup[ei];
    if (e.fromUnlock && state.unlocks[e.fromUnlock] == null) return true;
    if (e.enterWeek != null && (wk == null || wk < e.enterWeek)) return true;
    if (e.enterTurn != null && b.turn < e.enterTurn) return true;
    var n = e.fromUnlock ? (state.unlocks[e.fromUnlock] || 0) : (e.count || e.cells.length), placed = 0;
    e.cells.forEach(function (c) {
      if (placed >= n || Gesta.unitAt(b, c[0], c[1])) return;
      b.units.push(Gesta.makeUnit(b, e, c, b.kinds)); placed++;
    });
    if (placed && e.say) b.events.push({ turn: b.turn, text: e.say });
    return false;
  });
};

// ---------- supply ----------
// stage.supply = { edges: { side: ['N','E','S','W'] }, drain, halfStrength, watch }.
// A unit is supplied if a path (4 neighbours) leads to a cell of its side's edges through cells that are
// passable terrain, not held by the other side, and not next to (8 neighbours) a unit of the other side,
// unless a unit of its own side stands there. A kind may name its own source cells: supplyFrom { cells, flag },
// usable only while the week's weather does not set that flag to false. Kinds with zoc: false block nothing.
Gesta.isSupplied = function (ep, state, u) {
  var b = state.current, st = Gesta.stage(ep, state), k = Gesta.kind(ep, state, u.kind);
  var flags = Gesta.weatherOf(st, b).flags || {}, src = {}, own = !!k.supplyFrom;
  if (own) {
    if (k.supplyFrom.flag && flags[k.supplyFrom.flag] === false) return false;
    k.supplyFrom.cells.forEach(function (c) { src[c[0] + ',' + c[1]] = 1; });
  } else {
    (st.supply.edges[u.side] || []).forEach(function (e) {
      for (var i = 0; i < Math.max(b.w, b.h); i++) {
        if (e === 'N' && i < b.w) src[i + ',0'] = 1;
        if (e === 'S' && i < b.w) src[i + ',' + (b.h - 1)] = 1;
        if (e === 'W' && i < b.h) src['0,' + i] = 1;
        if (e === 'E' && i < b.h) src[(b.w - 1) + ',' + i] = 1;
      }
    });
    if (src[u.x + ',' + u.y]) return true;
  }
  var blocked = function (x, y) {
    var o = Gesta.unitAt(b, x, y);
    if (o) return o.side !== u.side;
    return b.units.some(function (e) {
      return e.side !== u.side && Gesta.kind(ep, state, e.kind).zoc !== false && Math.abs(e.x - x) <= 1 && Math.abs(e.y - y) <= 1;
    });
  };
  var seen = {}, queue = [[u.x, u.y]], ns = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  seen[u.x + ',' + u.y] = 1;
  while (queue.length) {
    var p = queue.shift();
    for (var i = 0; i < 4; i++) {
      var nx = p[0] + ns[i][0], ny = p[1] + ns[i][1], key = nx + ',' + ny;
      if (nx < 0 || ny < 0 || nx >= b.w || ny >= b.h || seen[key]) continue;
      seen[key] = 1;
      if (own && src[key]) return true; // own source cell: its terrain does not matter
      var ter = Gesta.terrainAt(st, nx, ny);
      if ((ter.cost == null && !ter.supply) || blocked(nx, ny)) continue;
      if (src[key]) return true;
      queue.push([nx, ny]);
    }
  }
  return false;
};
Gesta.computeSupply = function (ep, state) {
  var b = state.current, st = Gesta.stage(ep, state);
  if (!b || b.type !== 'battle' || !st.supply) return;
  b.units.forEach(function (u) { u.supplied = Gesta.isSupplied(ep, state, u); });
};
// A unit counts as cut off once it has ended more than supply.grace rounds in a row without supply.
Gesta.isCut = function (st, u) { return u.supplied === false && (u.cut || 0) > ((st.supply && st.supply.grace) || 0); };
// End of a round: units cut off lose `drain` hit points (the week's weather may change it) and strike at half strength.
Gesta.supplyDrain = function (ep, state) {
  var b = state.current, st = Gesta.stage(ep, state);
  if (!st.supply) return;
  Gesta.computeSupply(ep, state);
  var w = Gesta.weatherOf(st, b), d = w.drain != null ? w.drain : (st.supply.drain || 0);
  b.units.slice().forEach(function (u) {
    if (u.supplied) { u.cut = 0; return; }
    u.cut = (u.cut || 0) + 1;
    if (!Gesta.isCut(st, u)) return;
    u.hp -= d;
    b.log.push({ turn: b.turn, what: 'fade', def: u.kind, dmg: d, side: u.side });
    if (u.hp <= 0) {
      b.units = b.units.filter(function (x) { return x !== u; });
      b.stats.faded = (b.stats.faded || 0) + 1;
      b.log.push({ turn: b.turn, what: 'gone', def: u.kind, side: u.side });
    }
  });
};

Gesta.kind = function (ep, state, id) {
  var b = state.current;
  return (b && b.kinds && b.kinds[id]) || ep.unitKinds[id];
};
Gesta.unitAt = function (b, x, y) {
  for (var i = 0; i < b.units.length; i++) if (b.units[i].x === x && b.units[i].y === y) return b.units[i];
  return null;
};
Gesta.unitById = function (b, id) {
  for (var i = 0; i < b.units.length; i++) if (b.units[i].id === id) return b.units[i];
  return null;
};
// Terrain: either map.terrain {"x,y": key} or map.rows (strings) + map.legend {char: key}.
Gesta.terrainKey = function (st, x, y) {
  var m = st.map, key = m.terrain && m.terrain[x + ',' + y];
  if (!key && m.rows && m.rows[y]) key = m.legend[m.rows[y].charAt(x)];
  return key || m.defaultTerrain;
};
Gesta.terrainAt = function (st, x, y) { return st.map.terrainKinds[Gesta.terrainKey(st, x, y)]; };
Gesta.dist = function (a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); };
// Ranged units (range > 1) gain terrain.rangeBonus where they stand.
Gesta.rangeOf = function (ep, state, unit, x, y) {
  var r = Gesta.kind(ep, state, unit.kind).range || 1;
  if (r > 1) r += Gesta.terrainAt(Gesta.stage(ep, state), x == null ? unit.x : x, y == null ? unit.y : y).rangeBonus || 0;
  return r;
};

// Cells reachable this turn (square grid, 4 neighbours, terrain cost, no passing through units).
// The week's weather may change a terrain's cost or noTags; terrain.noTags bars kinds with those tags;
// stage.minOneStep lets a unit with move > 0 always take one step.
Gesta.legalMoves = function (ep, state, unit, budget) {
  var st = Gesta.stage(ep, state), b = state.current;
  if (unit.moved || unit.attacked) return [];
  var k = Gesta.kind(ep, state, unit.kind), best = {}, out = [];
  if (budget == null) budget = k.move;
  var wt = Gesta.weatherOf(st, b).terrain || {};
  var queue = [{ x: unit.x, y: unit.y, c: 0 }];
  best[unit.x + ',' + unit.y] = 0;
  while (queue.length) {
    queue.sort(function (p, q) { return p.c - q.c; });
    var p = queue.shift();
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
      var nx = p.x + d[0], ny = p.y + d[1];
      if (nx < 0 || ny < 0 || nx >= b.w || ny >= b.h) return;
      var tk = Gesta.terrainKey(st, nx, ny), ter = st.map.terrainKinds[tk];
      var cost = wt[tk] && wt[tk].cost !== undefined ? wt[tk].cost : ter.cost;
      if (cost == null) return;
      var noT = wt[tk] && wt[tk].noTags !== undefined ? wt[tk].noTags : ter.noTags;
      if (noT && (k.tags || []).some(function (t) { return noT.indexOf(t) >= 0; })) return;
      var nc = p.c + cost, key = nx + ',' + ny;
      if (nc > budget) { if (st.minOneStep && p.c === 0 && budget > 0) nc = budget; else return; }
      if (Gesta.unitAt(b, nx, ny)) return;
      if (best[key] != null && best[key] <= nc) return;
      if (best[key] == null) out.push({ x: nx, y: ny });
      best[key] = nc;
      queue.push({ x: nx, y: ny, c: nc });
    });
  }
  return out;
};

Gesta.legalTargets = function (ep, state, unit) {
  var b = state.current;
  if (unit.attacked) return [];
  var range = Gesta.rangeOf(ep, state, unit);
  return b.units.filter(function (u) { return u.side !== unit.side && Gesta.dist(u, unit) <= range; });
};

Gesta.attackStrength = function (ep, state, att, def) {
  var ka = Gesta.kind(ep, state, att.kind), kd = Gesta.kind(ep, state, def.kind);
  var s = ka.str;
  (kd.tags || []).forEach(function (tag) { if (ka.bonusVs && ka.bonusVs[tag]) s += ka.bonusVs[tag]; });
  if (ka.bonusVs) { // also by the ground the target stands on: its terrain kind id or a tag in that kind's tags
    var st = Gesta.stage(ep, state), tk = Gesta.terrainKey(st, def.x, def.y), ter = st.map.terrainKinds[tk] || {};
    [tk].concat(ter.tags || []).forEach(function (tag) { if (ka.bonusVs[tag] && (kd.tags || []).indexOf(tag) < 0) s += ka.bonusVs[tag]; });
  }
  return s;
};

Gesta.selectUnit = function (ep, state, id) {
  var b = state.current;
  if (b.type !== 'battle' || b.over) return;
  var u = id == null ? null : Gesta.unitById(b, id);
  b.selected = (u && u.side === b.active && !Gesta.unitDone(ep, state, u)) ? u.id : null;
};
// A unit has acted when it has attacked, or has moved and has nothing in range.
Gesta.unitDone = function (ep, state, u) { return !!u.attacked || (!!u.moved && !Gesta.legalTargets(ep, state, u).length); };

Gesta.battleMove = function (ep, state, id, x, y) {
  var b = state.current, u = Gesta.unitById(b, id);
  if (!u || b.over || u.side !== b.active) return false;
  var ok = Gesta.legalMoves(ep, state, u).some(function (c) { return c.x === x && c.y === y; });
  if (!ok) return false;
  u.x = x; u.y = y; u.moved = true;
  var st = Gesta.stage(ep, state);
  Gesta.harmsAt(ep, state, x, y).forEach(function (a) {
    if (a.h.on === 'enter' && Gesta.unitById(b, u.id) && Gesta.harmHits(ep, state, st, a.h, u)) Gesta.hurt(ep, state, u, a.hp, a.h.minHp == null ? 1 : a.h.minHp);
  });
  if (b.selected === u.id && (!Gesta.unitById(b, u.id) || Gesta.unitDone(ep, state, u))) b.selected = null;
  return true;
};

// ---------- harmful cells ----------
// map.terrainKinds[key].harm, or stage.harmCells: [{ cells: [[x,y]], harm }]. harm is one object or a list of
// { hp | hpFrom: <unlock> (value x per, per default 1), sides?: [side | 'player' | 'enemy'], tags?: [...], on: 'round' | 'enter',
//   near?: true (round: also the 8 cells around), fromTurn?, toTurn?, when?: condition on unlocks, minHp? }.
// 'round': at the end of each round a unit on (or with near: next to) such a cell loses hp once (the largest that applies).
// 'enter': a unit that ends a move on the cell loses hp at once, not below minHp (default 1). A unit is hit if it matches
// every list given (sides, tags).
Gesta.harmsAt = function (ep, state, x, y) {
  var st = Gesta.stage(ep, state), b = state.current, out = [];
  if (!b || x < 0 || y < 0 || x >= b.w || y >= b.h) return out;
  var add = function (h) {
    [].concat(h || []).forEach(function (e) {
      if (e.when && !Gesta.cond(e.when, state.unlocks)) return;
      if (e.fromTurn != null && b.turn < e.fromTurn) return;
      if (e.toTurn != null && b.turn > e.toTurn) return;
      var hp = e.hpFrom ? (state.unlocks[e.hpFrom] || 0) * (e.per == null ? 1 : e.per) : (e.hp || 0);
      if (hp > 0) out.push({ h: e, hp: hp });
    });
  };
  add(Gesta.terrainAt(st, x, y).harm);
  (st.harmCells || []).forEach(function (hc) { if (hc.cells.some(function (c) { return c[0] === x && c[1] === y; })) add(hc.harm); });
  return out;
};
Gesta.harmHits = function (ep, state, st, h, u) {
  var k = Gesta.kind(ep, state, u.kind);
  if (h.sides && !h.sides.some(function (s) { return Gesta.sideOf(st, s) === u.side; })) return false;
  if (h.tags && !(k.tags || []).some(function (t) { return h.tags.indexOf(t) >= 0; })) return false;
  return true;
};
Gesta.hurt = function (ep, state, u, dmg, minHp) {
  var b = state.current;
  dmg = Math.max(0, Math.min(dmg, u.hp - (minHp || 0)));
  if (!dmg) return;
  u.hp -= dmg;
  b.stats.harmed = (b.stats.harmed || 0) + dmg;
  b.log.push({ turn: b.turn, what: 'harm', def: u.kind, dmg: dmg, side: u.side });
  if (u.hp <= 0) {
    b.units = b.units.filter(function (x) { return x !== u; });
    b.log.push({ turn: b.turn, what: 'gone', def: u.kind, side: u.side });
    if (b.selected === u.id) b.selected = null;
  }
};
Gesta.harmRound = function (ep, state) {
  var b = state.current, st = Gesta.stage(ep, state);
  if (!Gesta.hasHarm(st)) return;
  b.units.slice().forEach(function (u) {
    var worst = null;
    for (var dx = -1; dx <= 1; dx++) for (var dy = -1; dy <= 1; dy++) {
      Gesta.harmsAt(ep, state, u.x + dx, u.y + dy).forEach(function (a) {
        if ((a.h.on || 'round') !== 'round' || ((dx || dy) && !a.h.near) || !Gesta.harmHits(ep, state, st, a.h, u)) return;
        if (!worst || a.hp > worst.hp) worst = a;
      });
    }
    if (worst) Gesta.hurt(ep, state, u, worst.hp, worst.h.minHp);
  });
};

// Crowding: terrainKinds[key].crowd = { limit, penalty }: a unit standing there attacks at strength - penalty while more
// than `limit` units of its own side stand in the 8 cells around it.
Gesta.crowdPenalty = function (ep, state, u) {
  var b = state.current, c = Gesta.terrainAt(Gesta.stage(ep, state), u.x, u.y).crowd;
  if (!c) return 0;
  var n = b.units.filter(function (o) { return o !== u && o.side === u.side && Math.max(Math.abs(o.x - u.x), Math.abs(o.y - u.y)) <= 1; }).length;
  return n > c.limit ? c.penalty : 0;
};

// Ranged shots (distance > 1) by a kind with `accuracy` can miss. Terrain `cover` at the target reduces damage.
// With stage.supply.halfStrength a unit without supply strikes at half strength.
Gesta.strike = function (ep, state, att, def, factor, tag) {
  var b = state.current, st = Gesta.stage(ep, state), ka = Gesta.kind(ep, state, att.kind);
  if (Gesta.dist(att, def) > 1 && ka.accuracy != null && Gesta.rand(state) >= ka.accuracy) {
    b.stats.missesByKind[att.kind] = (b.stats.missesByKind[att.kind] || 0) + 1;
    b.log.push({ turn: b.turn, what: 'miss', att: att.kind, def: def.kind, side: att.side });
    return;
  }
  var why = []; // what changed this result, for the log
  if (st.supply && st.supply.halfStrength && Gesta.isCut(st, att)) { factor *= 0.5; why.push('cut'); }
  var crowd = Gesta.crowdPenalty(ep, state, att);
  if (crowd) why.push('crowd:' + crowd);
  var base = Math.max(0, Gesta.attackStrength(ep, state, att, def) - crowd) * factor;
  var spread = st.damageSpread || [-1, 1];
  var cover = Gesta.terrainAt(st, def.x, def.y).cover || 0;
  if (cover) why.push('cover:' + cover);
  var rb = Gesta.terrainAt(st, att.x, att.y).rangeBonus || 0;
  if (rb && (ka.range || 1) > 1 && Gesta.dist(att, def) > (ka.range || 1)) why.push('range:' + rb);
  var dmg = Math.max(1, Math.round(base * (0.5 + 0.5 * att.hp / ka.hp)) + Gesta.randInt(state, spread[0], spread[1]) - cover);
  dmg = Math.min(dmg, def.hp);
  def.hp -= dmg;
  b.stats.damageByKind[att.kind] = (b.stats.damageByKind[att.kind] || 0) + dmg;
  b.log.push({ turn: b.turn, what: tag, att: att.kind, def: def.kind, dmg: dmg, side: att.side, why: why });
  if (def.hp <= 0) {
    b.units = b.units.filter(function (u) { return u !== def; });
    b.stats.killsByKind[att.kind] = (b.stats.killsByKind[att.kind] || 0) + 1;
    b.log.push({ turn: b.turn, what: 'kill', att: att.kind, def: def.kind, side: att.side });
    if (b.selected === def.id) b.selected = null;
  }
};

Gesta.battleAttack = function (ep, state, attId, defId) {
  var b = state.current, att = Gesta.unitById(b, attId), def = Gesta.unitById(b, defId);
  if (!att || !def || b.over || att.side !== b.active) return false;
  if (Gesta.legalTargets(ep, state, att).indexOf(def) < 0) return false;
  Gesta.strike(ep, state, att, def, 1, 'hit');
  att.attacked = true; att.moved = true;
  if (b.selected === att.id) b.selected = null;
  if (def.hp > 0 && Gesta.dist(att, def) <= Gesta.rangeOf(ep, state, def)) Gesta.strike(ep, state, def, att, 0.5, 'counter');
  Gesta.checkBattleEnd(ep, state, false);
  return true;
};

// End rules as data: stage.end = { win: [cond], lose: [cond], maxTurns, turnLimitResult, linkup?, ring? }.
// cond: { type: 'eliminate', side: 'player'|'enemy', kinds?: [...] } | { type: 'hold', cells: [[x,y]], rounds, side? }
// linkup: { groups: [g1, g2], cells, radius, cutOff: group, byTurn, lateBy, escapePerTurn }: each group has a unit
//   within `radius` (8 neighbours) of a cell and every unit of `cutOff` is without supply. Later than byTurn:
//   escapePerTurn units of cutOff per late turn leave (westmost first) and the result is 'partial'. Not by lateBy: lose.
// ring: { group, breakers: [groups] }: after the link-up a breaker unit next to (8 neighbours) a unit of group loses.
// At the turn limit (calendar or maxTurns) a linked battle ends 'win' or 'partial'.
// Without stage.end: wipe-out both ways plus stage.maxTurns / stage.turnLimitResult (the first episode's fields).
Gesta.endRules = function (st) {
  return st.end || {
    win: [{ type: 'eliminate', side: 'enemy' }],
    lose: [{ type: 'eliminate', side: 'player' }],
    maxTurns: st.maxTurns, turnLimitResult: st.turnLimitResult
  };
};
Gesta.sideOf = function (st, s) { return s === 'player' ? st.playerSide : s === 'enemy' ? st.enemySide : s; };
Gesta.objectiveCells = function (st, side) {
  var out = [], R = Gesta.endRules(st);
  (R.win || []).forEach(function (c) {
    if (c.type === 'hold' && (side == null || Gesta.sideOf(st, c.side || 'player') === side)) out = out.concat(c.cells);
  });
  if (R.linkup && (side == null || side === st.playerSide)) out = out.concat(R.linkup.cells);
  (R.lose || []).forEach(function (c) { // a lose condition held by the other side: that side's goal
    if (c.type === 'hold' && side != null && Gesta.sideOf(st, c.side || 'player') === side) out = out.concat(c.cells);
  });
  return out;
};
// Cells the player must keep the other side off (lose: hold by side 'enemy').
Gesta.threatCells = function (st) {
  var out = [];
  (Gesta.endRules(st).lose || []).forEach(function (c) {
    if (c.type === 'hold' && Gesta.sideOf(st, c.side || 'player') !== st.playerSide) out = out.concat(c.cells);
  });
  return out;
};

Gesta.near8 = function (a, x, y, r) { return Math.max(Math.abs(a.x - x), Math.abs(a.y - y)) <= r; };
Gesta.checkRing = function (ep, state, R) {
  var b = state.current, L = R.linkup, G = R.ring;
  var grp = function (g) { return b.units.filter(function (u) { return u.group === g; }); };
  if (b.linkTurn == null) {
    Gesta.computeSupply(ep, state);
    var met = L.groups.every(function (g) {
      return grp(g).some(function (u) { return L.cells.some(function (c) { return Gesta.near8(u, c[0], c[1], L.radius || 0); }); });
    }) && grp(L.cutOff).every(function (u) { return !u.supplied; });
    if (met) {
      b.linkTurn = b.turn; b.escaped = 0;
      var late = b.turn - L.byTurn;
      if (late > 0) {
        var out = grp(L.cutOff).sort(function (p, q) { return (p.x - q.x) || (p.id - q.id); }).slice(0, late * (L.escapePerTurn || 0));
        b.units = b.units.filter(function (u) { return out.indexOf(u) < 0; });
        b.escaped = out.length;
      }
      b.raised.push('linkup');
      b.events.push({ turn: b.turn, key: 'linkup' });
    } else if (b.turn >= L.lateBy) { b.over = 'lose'; b.reason = 'nolink'; }
  } else if (G && grp(G.group).some(function (p) {
    return b.units.some(function (e) { return G.breakers.indexOf(e.group) >= 0 && Gesta.near8(e, p.x, p.y, 1); });
  })) { b.over = 'lose'; b.reason = 'broken'; }
  if (!b.over && b.turn >= (b.maxTurns || R.maxTurns)) {
    b.over = b.linkTurn == null ? 'lose' : b.linkTurn <= L.byTurn ? 'win' : 'partial';
    b.reason = b.linkTurn == null ? 'nolink' : 'ring';
  }
};

Gesta.checkBattleEnd = function (ep, state, endOfRound) {
  var st = Gesta.stage(ep, state), b = state.current, R = Gesta.endRules(st);
  if (b.over) return b.over;
  var met = function (c, key) {
    if (c.type === 'eliminate') {
      var side = Gesta.sideOf(st, c.side);
      return !b.units.some(function (u) { return u.side === side && (!c.kinds || c.kinds.indexOf(u.kind) >= 0); });
    }
    if (c.type === 'hold') {
      if (!endOfRound) return false;
      var hs = Gesta.sideOf(st, c.side || 'player');
      var held = function (p) { var u = Gesta.unitAt(b, p[0], p[1]); return u && u.side === hs; };
      var on = c.all ? c.cells.every(held) : c.cells.some(held); // all: true = every cell held at once
      b.holds = b.holds || {}; // one counter per hold condition, so a win hold and a lose hold count apart
      b.holds[key] = on ? (b.holds[key] || 0) + 1 : 0;
      if (key.charAt(0) === 'w') b.hold = b.holds[key];
      return b.holds[key] >= (c.rounds || 1);
    }
    return false;
  };
  var hit = function (list, tag) { for (var i = 0; i < (list || []).length; i++) if (met(list[i], tag + i)) return list[i].type; return null; };
  var why;
  if ((why = hit(R.win, 'w'))) { b.over = 'win'; b.reason = why; }
  else if ((why = hit(R.lose, 'l'))) { b.over = 'lose'; b.reason = why; }
  else if (endOfRound && R.linkup) Gesta.checkRing(ep, state, R);
  else if (endOfRound && b.turn >= (b.maxTurns || R.maxTurns)) { b.over = R.turnLimitResult; b.reason = 'turns'; }
  if (b.over) {
    state.results[st.id] = { outcome: b.over, reason: b.reason, turns: b.turn, stats: b.stats };
    if (R.linkup) {
      var r = state.results[st.id];
      r.linked = b.linkTurn != null; r.escaped = b.escaped || 0;
      if (b.linkTurn != null) { r.linkTurn = b.linkTurn; r.linkWeek = Gesta.weekLabel(st, b.startWeek + b.linkTurn - 1, state.lang) || b.linkTurn; }
    }
  }
  return b.over;
};

// ---------- computer player ----------
// stage.orders = { group: [ { fromWeek?, fromTurn?, do: 'hold'|'advance', to?: [[x,y]] | 'group:a,b', attack?, sortie?, say? } ] }.
// The last entry whose fromWeek / fromTurn has come applies. hold: stay, attack in range (unless attack: false);
// sortie { group, within }: once per round one unit of the holding group steps toward that group when it is that close.
// pursue { steps, maxTimes?, when?, say? } on a hold: a unit of the group that had an enemy next to it at the start of the
// enemy's move, and that enemy has moved away, follows it up to `steps` movement points, then holds where it stopped.
// maxTimes counts pursuits per group and battle.
// advance: step toward the nearest target cell, attack what is in range. Units without orders use the greedy rules.
Gesta.orderIndex = function (st, b, g) {
  var list = st.orders && st.orders[g], wk = Gesta.week(st, b), idx = -1;
  (list || []).forEach(function (e, i) {
    if ((e.fromWeek == null || (wk != null && wk >= e.fromWeek)) && (e.fromTurn == null || b.turn >= e.fromTurn)) idx = i;
  });
  return idx;
};
Gesta.orderCells = function (b, to) {
  if (Array.isArray(to)) return to;
  var gs = String(to).replace(/^group:/, '').split(',');
  return b.units.filter(function (u) { return gs.indexOf(u.group) >= 0; }).map(function (u) { return [u.x, u.y]; });
};
// Cost of the cheapest way from each cell to the nearest goal cell for unit u (terrain cost, weather, noTags; cells held by
// other units are blocked, goal cells themselves count as reached). Used by orders when no reachable cell is strictly closer.
Gesta.pathDist = function (ep, state, u, goal) {
  var st = Gesta.stage(ep, state), b = state.current, k = Gesta.kind(ep, state, u.kind), wt = Gesta.weatherOf(st, b).terrain || {};
  var cost = function (x, y) {
    var tk = Gesta.terrainKey(st, x, y), ter = st.map.terrainKinds[tk];
    var c = wt[tk] && wt[tk].cost !== undefined ? wt[tk].cost : ter.cost;
    var noT = wt[tk] && wt[tk].noTags !== undefined ? wt[tk].noTags : ter.noTags;
    if (c == null || (noT && (k.tags || []).some(function (t) { return noT.indexOf(t) >= 0; }))) return null;
    return c;
  };
  var d = {}, q = [];
  goal.forEach(function (c) { var key = c[0] + ',' + c[1]; if (d[key] == null) { d[key] = 0; q.push({ x: c[0], y: c[1], c: 0 }); } });
  while (q.length) {
    q.sort(function (p, r) { return p.c - r.c; });
    var p = q.shift();
    if (p.c > d[p.x + ',' + p.y]) continue;
    var here = cost(p.x, p.y); if (here == null) here = 1;
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (dd) {
      var nx = p.x + dd[0], ny = p.y + dd[1], key = nx + ',' + ny;
      if (nx < 0 || ny < 0 || nx >= b.w || ny >= b.h || cost(nx, ny) == null) return;
      var w = Gesta.unitAt(b, nx, ny); if (w && w.id !== u.id) return;
      var nc = p.c + here;
      if (d[key] == null || nc < d[key]) { d[key] = nc; q.push({ x: nx, y: ny, c: nc }); }
    });
  }
  return d;
};
Gesta.runOrder = function (ep, state, u, o) {
  var b = state.current;
  var pick = function () {
    var ts = Gesta.legalTargets(ep, state, u);
    ts.sort(function (p, q) { return (p.hp - q.hp) || (p.id - q.id); });
    return ts[0];
  };
  var goal = null, budget = null;
  if (o.do === 'advance') goal = Gesta.orderCells(b, o.to);
  if (o.do === 'hold' && o.pursue) { // follow a unit that stood next to this one and moved away
    var P = o.pursue, cnt = (b.pursued = b.pursued || {})[u.group] || 0;
    if (cnt < (P.maxTimes == null ? 1e9 : P.maxTimes) && Gesta.cond(P.when, state.unlocks)) {
      var prey = ((b.adj || {})[u.id] || []).map(function (i) { return Gesta.unitById(b, i); })
        .filter(function (e) { return e && Gesta.dist(e, u) > 1; }).sort(function (p, q) { return p.id - q.id; })[0];
      if (prey) {
        goal = [[prey.x, prey.y]]; budget = P.steps || 1; b.pursued[u.group] = cnt + 1;
        if (P.say && b.events) b.events.push({ turn: b.turn, text: P.say });
      }
    }
  }
  if (o.do === 'hold' && o.sortie && b.sortieTurn !== b.turn) {
    var rel = b.units.filter(function (e) { return e.group === o.sortie.group; });
    if (rel.some(function (e) { return Gesta.dist(e, u) <= o.sortie.within; })) { b.sortieTurn = b.turn; goal = rel.map(function (e) { return [e.x, e.y]; }); }
  }
  var t = pick();
  if (goal && goal.length) {
    var gd = function (p) { var d = 1e9; goal.forEach(function (c) { d = Math.min(d, Math.abs(c[0] - p.x) + Math.abs(c[1] - p.y)); }); return d; };
    var bc = null, bd = gd(u);
    if (!(t && o.do === 'advance' && bd <= 1)) {
      var lm = Gesta.legalMoves(ep, state, u, budget);
      lm.forEach(function (c) { var d = gd(c); if (d < bd) { bd = d; bc = c; } });
      if (!bc && lm.length) { // nothing strictly closer: take a step along the shortest way round the blockers
        var pd = Gesta.pathDist(ep, state, u, goal), pk = function (c) { var v = pd[c.x + ',' + c.y]; return v == null ? 1e9 : v; }, bp = pk(u);
        lm.forEach(function (c) { var d = pk(c); if (d < bp) { bp = d; bc = c; } });
      }
      if (bc) Gesta.battleMove(ep, state, u.id, bc.x, bc.y);
    }
    if (!Gesta.unitById(b, u.id)) return;
    t = pick();
  }
  if (t && o.attack !== false) Gesta.battleAttack(ep, state, u.id, t.id);
};

// Simple greedy computer player, usable for any side (the test also uses it to script the player).
// Unit kinds with aiGoal 'objective' head for their side's hold cells; units placed with stay: true never move;
// ranged units approach only until a target is in range. Units of a group with stage.orders follow those.
Gesta.aiTurn = function (ep, state, side) {
  var b = state.current, st = Gesta.stage(ep, state);
  var obj = Gesta.objectiveCells(st, side);
  var onObj = function (p) { return obj.some(function (c) { return c[0] === p.x && c[1] === p.y; }); };
  var objDist = function (p) { var d = 1e9; obj.forEach(function (c) { d = Math.min(d, Math.abs(c[0] - p.x) + Math.abs(c[1] - p.y)); }); return d; };
  var mine = b.units.filter(function (u) { return u.side === side; }).map(function (u) { return u.id; });
  mine.forEach(function (id) {
    if (b.over) return;
    var u = Gesta.unitById(b, id);
    if (!u) return;
    var k = Gesta.kind(ep, state, u.kind);
    var enemies = b.units.filter(function (e) { return e.side !== side; });
    if (!enemies.length) return;
    if (st.orders && u.group && st.orders[u.group]) {
      var oi = Gesta.orderIndex(st, b, u.group);
      if (oi >= 0) { Gesta.runOrder(ep, state, u, st.orders[u.group][oi]); return; }
    }
    var pick = function () {
      var ts = Gesta.legalTargets(ep, state, u);
      ts.sort(function (p, q) { return ((onObj(q) ? 1 : 0) - (onObj(p) ? 1 : 0)) || (p.hp - q.hp) || (p.id - q.id); });
      return ts[0];
    };
    var t;
    if (u.stay) { t = pick(); if (t) Gesta.battleAttack(ep, state, u.id, t.id); return; }
    if (k.aiGoal === 'objective' && obj.length) {
      t = pick();
      if (onObj(u) || (t && onObj(t))) { if (t) Gesta.battleAttack(ep, state, u.id, t.id); return; }
      var bc = null, bd = objDist(u) + 1; // a sideways step (same distance) is allowed, so a blocked unit walks round
      Gesta.legalMoves(ep, state, u).forEach(function (c) { var d = objDist(c); if (d < bd) { bd = d; bc = c; } });
      if (bc) Gesta.battleMove(ep, state, u.id, bc.x, bc.y);
      t = pick();
      if (t) Gesta.battleAttack(ep, state, u.id, t.id);
      return;
    }
    t = pick();
    if (!t) {
      var ranged = (k.range || 1) > 1;
      var gapAt = function (c) {
        var d = 1e9;
        enemies.forEach(function (e) { d = Math.min(d, Math.abs(e.x - c.x) + Math.abs(e.y - c.y)); });
        return { gap: Math.max(0, d - Gesta.rangeOf(ep, state, u, c.x, c.y)), d: d };
      };
      var now = gapAt(u), bestC = null, bestG = 1e9, bestD = 0;
      Gesta.legalMoves(ep, state, u).forEach(function (c) {
        var g = gapAt(c);
        if (g.gap < bestG || (ranged && g.gap === bestG && g.d > bestD)) { bestG = g.gap; bestD = g.d; bestC = c; }
      });
      if (bestC && bestG < now.gap) Gesta.battleMove(ep, state, u.id, bestC.x, bestC.y);
      t = pick();
    }
    if (t) Gesta.battleAttack(ep, state, u.id, t.id);
  });
};

// Player ends turn: enemy side moves, then a new round starts.
// Extended battles: supply drain, end check, next round (weather, arrivals, orders, supply), then a task whose
// stage.trigger.on names an event raised this round, or whose stage.trigger.onTurn is the new round's number (2 or more),
// is asked before the battle goes on (trigger.battle: only in that battle stage).
Gesta.battleEndTurn = function (ep, state) {
  var st = Gesta.stage(ep, state), b = state.current;
  if (b.over || b.active !== st.playerSide) return;
  b.selected = null;
  b.active = st.enemySide;
  Gesta.aiTurn(ep, state, st.enemySide);
  b.units.forEach(function (u) { u.moved = false; u.attacked = false; });
  b.active = st.playerSide;
  if (!Gesta.extended(st, ep)) { if (!Gesta.checkBattleEnd(ep, state, true)) b.turn++; return; }
  if (b.over) return;
  b.raised = [];
  Gesta.supplyDrain(ep, state);
  Gesta.harmRound(ep, state);
  if (Gesta.checkBattleEnd(ep, state, true)) return;
  b.turn++;
  Gesta.roundStart(ep, state);
  for (var i = 0; i < ep.stages.length; i++) {
    var s = ep.stages[i];
    if (!s.trigger || state.results[s.id] || (s.trigger.battle && s.trigger.battle !== st.id)) continue;
    var tr = s.trigger, now = (tr.on != null && b.raised.indexOf(tr.on) >= 0) || (tr.onTurn != null && tr.onTurn === b.turn);
    if (now) { Gesta.startMidTask(ep, state, i); return; }
  }
};

// Debrief values available to the episode's text templates.
// hints_<taskId>: the short labels of the hints listed in that task's answerFrom, in the current language.
Gesta.debriefVars = function (ep, state) {
  var vars = {};
  Object.keys(state.unlocks).forEach(function (k) { vars[k] = state.unlocks[k]; });
  Object.keys(state.results).forEach(function (sid) {
    var r = state.results[sid];
    Object.keys(r).forEach(function (k) {
      if (typeof r[k] !== 'object') vars[sid + '_' + k] = r[k];
    });
    if (r.stats) {
      Object.keys(ep.unitKinds).forEach(function (kind) {
        vars['dmg_' + kind] = r.stats.damageByKind[kind] || 0;
        vars['kills_' + kind] = r.stats.killsByKind[kind] || 0;
        vars['misses_' + kind] = (r.stats.missesByKind || {})[kind] || 0;
      });
      vars[sid + '_faded'] = r.stats.faded || 0;
    }
  });
  ep.stages.forEach(function (s) {
    if (s.hints && s.answerFrom) vars['hints_' + s.id] = s.answerFrom.map(function (i) { return Gesta.t(s.hints[i].short, state.lang); }).join('; ');
  });
  return vars;
};

// Core logic: storage, mastery, spaced repetition, question checking. No DOM here.
(function () {
  'use strict';
  // ---- storage: profiles, safe loading, rolling copies, schema migrations ----
  // Progress lives in this browser's localStorage. The default profile keeps the original key, so nothing from older versions is ever moved or lost.
  const REG = 'kimiaT4:profiles', BASE = 'kimiaT4:v1', SV = 1; // SV = schema version of the progress object (not the app version)
  const lsGet = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); return true; } catch (e) { return false; } };
  function loadReg() {
    try { const r = JSON.parse(lsGet(REG)); if (r && Array.isArray(r.l) && r.l.length && r.l.every((p) => p && p.id && p.k)) return r; } catch (e) { /* use default */ }
    return { a: 'p0', l: [{ id: 'p0', k: BASE, n: '', av: '', c: Date.now() }] };
  }
  const REGO = loadReg(); if (!REGO.l.some((p) => p.id === REGO.a)) REGO.a = REGO.l[0].id;
  const regSave = () => lsSet(REG, JSON.stringify(REGO));
  const prof = () => REGO.l.find((p) => p.id === REGO.a);
  const KEY = prof().k;
  const DEF = () => ({ v: 1, lang: 'en', theme: 'auto', openAll: false, xp: 0, streak: { last: null, count: 0, best: 0 }, nodes: {}, cards: {}, ach: {}, exams: {}, days: {}, stats: { answered: 0, correct: 0, sessions: 0, reviews: 0, lab: 0 }, last: null, name: '', avatar: '', school: '', target: '', bk: 0, srs: {}, wg: 0, chal: { best: 0, plays: 0 }, cb: {}, ex: { done: {}, q: {} }, fc: { plays: 0, best: {}, xd: { d: '', n: 0 }, dir: 'fwd', deck: 'terms' } });
  const MIG = [ // MIG[n] upgrades progress data from schema n to n+1. Only ever ADD or convert; never delete a student's data.
    (s) => { s.srs = s.srs || {}; s.avatar = s.avatar || ''; s.school = s.school || ''; s.target = s.target || ''; s.bk = s.bk || 0; }
  ];
  const isObj = (o) => o && typeof o === 'object' && !Array.isArray(o);
  const parseOk = (raw) => { if (!raw) return null; try { const o = JSON.parse(raw); return isObj(o) ? o : null; } catch (e) { return null; } };
  function deepDef(t, d) { Object.keys(d).forEach((k) => { if (t[k] === undefined || t[k] === null) t[k] = d[k]; else if (isObj(d[k]) && isObj(t[k])) deepDef(t[k], d[k]); }); return t; }
  function normalise(o) { const from = +o.sv || 0; for (let i = from; i < MIG.length; i++) { try { MIG[i](o); } catch (e) { /* keep going */ } } deepDef(o, DEF()); o.sv = SV; return o; }
  const upgraded = { from: null, to: null };
  let S, recovered = null;
  (function load() {
    const raw = lsGet(KEY); let o = parseOk(raw);
    if (raw && !o) { if (!lsGet(KEY + ':corrupt')) lsSet(KEY + ':corrupt', raw); } // never overwrite the evidence; recovery below
    if (!o) { const alt = [[KEY + ':b', 'copy'], [KEY + ':snap', 'update']]; for (let i = 0; i < alt.length && !o; i++) { o = parseOk(lsGet(alt[i][0])); if (o) recovered = alt[i][1]; } }
    S = normalise(o || {});
    const appv = window.APP_VERSION || '', lastv = lsGet('kimiaT4:appv');
    if (lastv !== appv) { if (lastv && raw && o) lsSet(KEY + ':snap', raw); upgraded.from = lastv; upgraded.to = appv; lsSet('kimiaT4:appv', appv); }
    if (!lsGet(REG)) regSave();
    if (S.name && prof().n !== S.name) { prof().n = S.name; regSave(); }
    if (S.avatar && prof().av !== S.avatar) { prof().av = S.avatar; regSave(); }
  })();
  let persisted = null, lastMirror = 0;
  try { if (navigator.storage && navigator.storage.persist) { navigator.storage.persisted().then((p) => (p ? true : navigator.storage.persist())).then((p) => { persisted = !!p; }).catch(() => {}); } } catch (e) { /* ignore */ }
  const hooks = [];
  const save = () => {
    S.u = Date.now(); S.sv = SV; const txt = JSON.stringify(S);
    if (Date.now() - lastMirror > 600000) { const prev = lsGet(KEY); if (prev && parseOk(prev)) { lsSet(KEY + ':b', prev); lastMirror = Date.now(); } }
    lsSet(KEY, txt); // private mode: progress then lasts for this visit only
    const pr = prof(); if (pr && (pr.n !== (S.name || '') || pr.av !== (S.avatar || ''))) { pr.n = S.name || ''; pr.av = S.avatar || ''; regSave(); }
    hooks.forEach((f) => { try { f(); } catch (e) { /* ignore */ } });
  };
  const onSave = (fn) => hooks.push(fn);
  const dayKey = (d) => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const DAY = 86400000;

  // ---- content registry ----
  const chapters = Object.values((window.KIMIA && window.KIMIA.chapters) || {}).sort((a, b) => a.no - b.no);
  const nodeNo = (id) => +(/n(\d+)$/.exec(id) || [0, 0])[1];
  const nodeMap = {}, qMap = {};
  chapters.forEach((ch) => {
    ch.nodes.sort((a, b) => nodeNo(a.id) - nodeNo(b.id));
    ch.nodes.forEach((n, i) => {
      nodeMap[n.id] = { ch, node: n, idx: i };
      n.questions.forEach((q) => { qMap[q.id] = { q, node: n, ch }; });
    });
  });

  // ---- mastery ----
  const LEVELS = [[85, 'lMastered'], [60, 'lFamiliar'], [1, 'lLearning'], [-1, 'lNew']];
  function nodeState(id) {
    const r = S.nodes[id] || { strength: 0, sessions: 0 };
    const lvl = r.sessions === 0 && !r.skipped ? 'lNew' : (r.strength >= 85 && (r.sessions >= 2 || r.skipped) ? 'lMastered' : r.strength >= 60 ? 'lFamiliar' : 'lLearning');
    return { strength: Math.round(r.strength || 0), sessions: r.sessions || 0, level: lvl, skipped: !!r.skipped };
  }
  function nodeUnlocked(id) {
    if (S.openAll) return true;
    const m = nodeMap[id]; if (!m || m.idx === 0) return true;
    return nodeState(m.ch.nodes[m.idx - 1].id).strength >= 60;
  }
  function chapterProgress(ch) {
    const done = ch.nodes.filter((n) => nodeState(n.id).strength >= 60).length;
    const mastered = ch.nodes.filter((n) => nodeState(n.id).level === 'lMastered').length;
    return { done, total: ch.nodes.length, mastered, pct: Math.round(100 * ch.nodes.reduce((s, n) => s + Math.min(100, nodeState(n.id).strength), 0) / (100 * ch.nodes.length)) };
  }

  // ---- XP / level / streak ----
  const levelOf = (xp) => Math.floor(Math.sqrt(xp / 60)) + 1;
  const levelFloor = (lv) => 60 * (lv - 1) * (lv - 1);
  function addXP(n) { const before = levelOf(S.xp); S.xp += n; return levelOf(S.xp) > before; }
  function touchStreak() {
    const t = dayKey(), y = dayKey(new Date(Date.now() - DAY));
    if (S.streak.last === t) return;
    S.streak.count = S.streak.last === y ? S.streak.count + 1 : 1;
    S.streak.last = t; S.streak.best = Math.max(S.streak.best || 0, S.streak.count);
  }
  const currentStreak = () => { const t = dayKey(), y = dayKey(new Date(Date.now() - DAY)); return (S.streak.last === t || S.streak.last === y) ? S.streak.count : 0; };
  const todayCount = () => S.days[dayKey()] || 0;

  // ---- spaced repetition (Leitner boxes) ----
  const INTERVAL = [0, 1, 3, 7, 14, 30];
  function recordAnswer(qid, ok, usedHint) {
    const c = S.cards[qid] || (S.cards[qid] = { box: 0, due: 0, seen: 0, right: 0 });
    c.seen++; if (ok) c.right++;
    if (ok) { c.box = usedHint ? Math.max(1, c.box) : Math.min(5, c.box + 1); c.due = Date.now() + INTERVAL[c.box] * DAY; }
    else { c.box = 0; c.due = Date.now(); }
    S.stats.answered++; if (ok) S.stats.correct++;
    S.days[dayKey()] = (S.days[dayKey()] || 0) + 1;
  }
  const dueIds = () => Object.keys(S.cards).filter((id) => qMap[id] && S.cards[id].due <= Date.now()).sort((a, b) => S.cards[a].due - S.cards[b].due);

  // ---- question selection ----
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function pickQuestions(node, n, mode) {
    const st = nodeState(node.id).strength;
    let want = mode === 'skip' ? { 1: 0, 2: 2, 3: 3 } : st < 40 ? { 1: 3, 2: 2, 3: 1 } : st < 70 ? { 1: 1, 2: 3, 3: 2 } : { 1: 0, 2: 2, 3: 4 };
    if (mode !== 'skip') { const tot = want[1] + want[2] + want[3]; const k = n / tot; want = { 1: Math.round(want[1] * k), 2: Math.round(want[2] * k), 3: Math.round(want[3] * k) }; }
    const score = (q) => { const c = S.cards[q.id]; return (c ? c.box * 2 + c.seen * 0.2 : -1) + Math.random(); }; // unseen and weak first
    const out = [];
    [1, 2, 3].forEach((d) => { out.push(...node.questions.filter((q) => q.d === d).sort((a, b) => score(a) - score(b)).slice(0, want[d])); });
    if (out.length < n) { const rest = node.questions.filter((q) => !out.includes(q)).sort((a, b) => score(a) - score(b)); out.push(...rest.slice(0, n - out.length)); }
    // avoid same type twice in a row where possible
    const res = []; let pool = shuffle(out);
    while (pool.length) { const last = res[res.length - 1]; let i = pool.findIndex((q) => !last || q.t !== last.t); if (i < 0) i = 0; res.push(pool.splice(i, 1)[0]); }
    return res.slice(0, n);
  }
  function examQuestions(ch, n) {
    const all = []; ch.nodes.forEach((nd) => all.push(...nd.questions.filter((q) => q.t !== 'match' || true)));
    const per = Math.max(1, Math.ceil(n / ch.nodes.length)); const out = [];
    ch.nodes.forEach((nd) => out.push(...shuffle(nd.questions).sort((a, b) => b.d - a.d + (Math.random() - 0.5)).slice(0, per)));
    return shuffle(out).slice(0, n);
  }
  function reviewQuestions(n) { return dueIds().slice(0, n).map((id) => qMap[id].q); }

  // ---- answer checking ----
  const SUBMAP = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '-', '₊': '+', '₋': '-', '−': '-', '–': '-', '→': '->' };
  const norm = (s) => String(s == null ? '' : s).toLowerCase().replace(/<[^>]*>/g, '').replace(/[₀-₉⁰-⁹⁺⁻₊₋−–→]/g, (c) => SUBMAP[c] || c).replace(/[\s_·]/g, '').replace(/[()]/g, '');
  function parseNum(s) {
    s = String(s || '').trim().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/,/g, '.');
    let m = /^(-?\d*\.?\d+)(?:[x×*]10\^?\(?(-?\d+)\)?|e([+-]?\d+))/i.exec(s);
    if (m) return parseFloat(m[1]) * Math.pow(10, +(m[2] !== undefined ? m[2] : m[3]));
    m = /^(-?\d*\.?\d+)/.exec(s); return m ? parseFloat(m[1]) : NaN;
  }
  function check(q, resp) {
    switch (q.t) {
      case 'mcq': return resp === q.a;
      case 'tf': return resp === q.a;
      case 'num': { const x = parseNum(resp); if (!isFinite(x)) return false; return q.tol != null ? Math.abs(x - q.a) <= q.tol + 1e-9 : Math.abs(x - q.a) <= Math.abs(q.a) * q.tolr + 1e-12; }
      case 'fill': { const r = norm(resp); return !!r && q.a.some((a) => norm(a) === r); }
      case 'match': return Array.isArray(resp) && resp.length === q.pairs.length && resp.every((v, i) => v === i);
      case 'order': return Array.isArray(resp) && resp.every((v, i) => v === i);
    }
    return false;
  }

  // ---- session results ----
  function finishNodeSession(node, results, kind) {
    const total = results.length, score = results.reduce((s, r) => s + r.score, 0), acc = total ? score / total : 0;
    const r = S.nodes[node.id] || (S.nodes[node.id] = { strength: 0, sessions: 0 });
    const before = nodeState(node.id);
    if (kind === 'skip') { if (acc >= 0.8) { r.skipped = true; r.strength = Math.max(r.strength, 70); r.sessions = Math.max(1, r.sessions); } }
    else { r.strength = r.sessions === 0 ? acc * 100 : 0.4 * r.strength + 0.6 * acc * 100; r.sessions++; }
    r.last = Date.now();
    S.last = node.id; S.stats.sessions++; touchStreak();
    const after = nodeState(node.id);
    let xp = results.reduce((s, r2) => s + (r2.score === 1 ? 10 : r2.score > 0 ? 5 : 0), 0) + (kind === 'skip' ? 0 : 20);
    if (before.level !== 'lMastered' && after.level === 'lMastered') xp += 50;
    const leveled = addXP(xp); save();
    return { total, score, acc, xp, leveled, before, after, newAch: checkAch(acc === 1 && total >= 4) };
  }
  function finishReview(results) {
    const score = results.reduce((s, r) => s + r.score, 0); S.stats.reviews++; touchStreak();
    const xp = results.reduce((s, r) => s + (r.score === 1 ? 6 : r.score > 0 ? 3 : 0), 0) + 10; const leveled = addXP(xp); save();
    return { total: results.length, score, acc: results.length ? score / results.length : 0, xp, leveled, newAch: checkAch(false) };
  }
  function finishExam(ch, results) {
    const score = results.filter((r) => r.score === 1).length, pct = Math.round(100 * score / results.length);
    const e = S.exams[ch.id] || (S.exams[ch.id] = { best: 0, tries: 0 }); e.best = Math.max(e.best, pct); e.tries++;
    S.stats.sessions++; touchStreak(); const xp = score * 8 + 25; const leveled = addXP(xp); save();
    return { total: results.length, score, pct, xp, leveled, newAch: checkAch(false, pct) };
  }

  // ---- achievements ----
  const ACH = [
    ['first', '🎯', () => S.stats.sessions >= 1], ['streak3', '🔥', () => S.streak.best >= 3], ['streak7', '🏅', () => S.streak.best >= 7],
    ['master', '⭐', () => Object.keys(S.nodes).some((id) => nodeState(id).level === 'lMastered')],
    ['chapter', '📘', () => chapters.some((c) => chapterProgress(c).done === c.nodes.length)],
    ['perfect', '💎', (ctx) => ctx.perfect], ['q100', '💯', () => S.stats.correct >= 100], ['exam', '🎓', (ctx) => (ctx.exam || 0) >= 80 || Object.values(S.exams).some((e) => e.best >= 80)],
    ['review', '🧠', () => S.stats.reviews >= 5], ['lab', '🧪', () => S.stats.lab >= 1],
    ['weekly', '🗓️', () => !!S.wgHit], ['blitz', '⚡', () => !!(S.chal && S.chal.best >= 12)]
  ];
  function checkAch(perfect, exam) {
    const ctx = { perfect, exam }; const out = [];
    ACH.forEach(([id, , fn]) => { if (!S.ach[id] && fn(ctx)) { S.ach[id] = Date.now(); out.push(id); } });
    if (out.length) save(); return out;
  }
  const labUsed = () => { S.stats.lab++; const n = checkAch(false); save(); return n; };

  // ---- backup ----

  // Merge progress from another copy (cloud or file). Never loses progress: takes the better value for everything.
  function mergeInto(S, r) {
    if (!r || typeof r !== 'object') return false;
    S.srs = S.srs || {};
    const n0 = (x) => (typeof x === 'number' && isFinite(x) ? x : 0);
    S.xp = Math.max(S.xp, n0(r.xp));
    const rs = r.streak || {};
    if ((rs.last || '') > (S.streak.last || '')) { S.streak.last = rs.last; S.streak.count = n0(rs.count); }
    S.streak.best = Math.max(S.streak.best || 0, n0(rs.best), S.streak.count || 0);
    Object.keys(r.nodes || {}).forEach((id) => {
      const a = S.nodes[id], b = r.nodes[id]; if (!b || typeof b !== 'object') return;
      if (!a || n0(b.sessions) > n0(a.sessions) || (n0(b.sessions) === n0(a.sessions) && n0(b.strength) > n0(a.strength))) { S.nodes[id] = Object.assign({}, b, (a && a.skipped) ? { skipped: true } : {}); }
      else if (b.skipped) a.skipped = true;
    });
    Object.keys(r.cards || {}).forEach((id) => { const a = S.cards[id], b = r.cards[id]; if (b && (!a || n0(b.seen) > n0(a.seen))) S.cards[id] = b; });
    Object.keys(r.ach || {}).forEach((id) => { if (!S.ach[id] || (r.ach[id] && r.ach[id] < S.ach[id])) S.ach[id] = r.ach[id]; });
    Object.keys(r.exams || {}).forEach((id) => { const a = S.exams[id], b = r.exams[id]; if (!b) return; if (!a) S.exams[id] = b; else { a.best = Math.max(n0(a.best), n0(b.best)); a.tries = Math.max(n0(a.tries), n0(b.tries)); } });
    Object.keys(r.days || {}).forEach((d) => { S.days[d] = Math.max(n0(S.days[d]), n0(r.days[d])); });
    Object.keys(r.stats || {}).forEach((k) => { S.stats[k] = Math.max(n0(S.stats[k]), n0(r.stats[k])); });
    if (!S.last && r.last) S.last = r.last;
    if (!S.name && r.name) S.name = r.name; if (!S.wg && r.wg) S.wg = r.wg; if (r.wgHit) S.wgHit = true;
    if (r.chal) { S.chal = S.chal || { best: 0, plays: 0 }; S.chal.best = Math.max(S.chal.best || 0, n0(r.chal.best)); S.chal.plays = Math.max(S.chal.plays || 0, n0(r.chal.plays)); }
    if (r.fc && typeof r.fc === 'object') { const a = (S.fc = S.fc || {}); a.plays = Math.max(a.plays || 0, n0(r.fc.plays)); a.best = a.best || {}; Object.keys(r.fc.best || {}).forEach((k) => { const v = n0(r.fc.best[k]); if (v > 0 && (!a.best[k] || v < a.best[k])) a.best[k] = v; }); }
    if (r.ex && typeof r.ex === 'object') { const a = (S.ex = S.ex || {}); a.done = Object.assign({}, r.ex.done || {}, a.done || {}); a.q = Object.assign({}, r.ex.q || {}, a.q || {}); Object.keys(r.ex.q || {}).forEach((k) => { if (k.indexOf('sq:') === 0) a.q[k] = Math.max(n0(a.q[k]), n0(r.ex.q[k])); }); }
    Object.keys(r.cb || {}).forEach((id) => { S.cb = S.cb || {}; S.cb[id] = Object.assign({}, r.cb[id], S.cb[id] || {}); });
    Object.keys(r.srs || {}).forEach((id) => { const a = S.srs[id], b = r.srs[id]; if (b && typeof b === 'object' && (!a || n0(b.s) > n0(a.s))) S.srs[id] = b; });
    ['avatar', 'school', 'target'].forEach((k) => { if (!S[k] && r[k]) S[k] = r[k]; }); S.bk = Math.max(n0(S.bk), n0(r.bk));
    return true;
  }
  const merge = (r) => { const ok = mergeInto(S, r); if (ok) save(); return ok; };
  const exportData = () => JSON.stringify(S);
  const stored = (p) => (p.id === REGO.a ? S : normalise(parseOk(lsGet(p.k)) || {}));
  const markBackup = () => { S.bk = Date.now(); save(); };
  function exportAll() { return JSON.stringify({ kimiaBundle: 1, app: window.APP_VERSION || '', at: Date.now(), profiles: REGO.l.map((p) => ({ id: p.id, n: p.n, av: p.av, data: stored(p) })) }); }
  function importData(txt) {
    let o; try { o = JSON.parse(txt); } catch (e) { return false; }
    if (!isObj(o)) return false;
    if (o.kimiaBundle && Array.isArray(o.profiles)) {
      let n = 0;
      o.profiles.forEach((e) => {
        if (!e || !isObj(e.data) || typeof e.data.xp !== 'number') return; const d = normalise(e.data), ex = REGO.l.find((p) => p.id === e.id);
        if (ex && ex.id === REGO.a) { mergeInto(S, d); n++; }
        else if (ex) { const cur = normalise(parseOk(lsGet(ex.k)) || {}); mergeInto(cur, d); lsSet(ex.k, JSON.stringify(cur)); n++; }
        else { const id = (e.id && /^[\w-]{1,24}$/.test(e.id)) ? e.id : 'p' + Date.now().toString(36) + n, k = BASE + ':' + id; REGO.l.push({ id, k, n: e.n || d.name || '', av: e.av || d.avatar || '', c: Date.now() }); lsSet(k, JSON.stringify(d)); n++; }
      });
      if (!n) return false; regSave(); save(); return true;
    }
    if (typeof o.xp !== 'number' || (o.v !== undefined && o.v !== 1)) return false;
    return merge(normalise(o)); // restoring MERGES: it can only add or raise progress, never lower it
  }
  function reset() { const keep = { name: S.name, avatar: S.avatar, school: S.school, target: S.target, lang: S.lang, theme: S.theme }; lsSet(KEY + ':snap', JSON.stringify(S)); S = normalise(Object.assign({}, keep)); save(); }
  // ---- profiles (several students can share one device) ----
  const profiles = {
    list: () => REGO.l.map((p) => ({ id: p.id, n: p.n, av: p.av, active: p.id === REGO.a })),
    get active() { return REGO.a; },
    create(n, av) { const id = 'p' + Date.now().toString(36), k = BASE + ':' + id; REGO.l.push({ id, k, n: n || '', av: av || '', c: Date.now() }); regSave(); const d = normalise({}); d.name = n || ''; d.avatar = av || ''; lsSet(k, JSON.stringify(d)); return id; },
    switchTo(id) { if (!REGO.l.some((p) => p.id === id) || id === REGO.a) return false; save(); REGO.a = id; regSave(); location.hash = '#/'; location.reload(); return true; },
    remove(id) { if (REGO.l.length < 2) return false; const p = REGO.l.find((x) => x.id === id); if (!p) return false; const wasActive = id === REGO.a; [p.k, p.k + ':b', p.k + ':snap', p.k + ':corrupt'].forEach((k) => lsSet(k, null)); REGO.l = REGO.l.filter((x) => x.id !== id); if (wasActive) REGO.a = REGO.l[0].id; regSave(); if (wasActive) { location.hash = '#/'; location.reload(); } return true; },
    set(n, av, extra) { S.name = (n || '').trim().slice(0, 30); S.avatar = av || S.avatar || ''; if (extra) { if (extra.school !== undefined) S.school = String(extra.school).trim().slice(0, 40); if (extra.target !== undefined) S.target = extra.target; } save(); }
  };
  // ---- recovery copies ----
  function recovery() {
    const out = []; [[KEY + ':snap', 'update'], [KEY + ':b', 'copy'], [KEY + ':corrupt', 'corrupt']].forEach(([k, kind]) => { const o = parseOk(lsGet(k)); if (o && typeof o.xp === 'number') out.push({ k, kind, xp: o.xp, at: o.u || 0, streak: (o.streak && o.streak.best) || 0 }); });
    return out;
  }
  function recover(k) { const o = parseOk(lsGet(k)); if (!o || !k.startsWith(KEY + ':')) return false; return merge(normalise(o)); }

  window.Core = { get S() { return S; }, save, dayKey, chapters, nodeMap, qMap, nodeState, nodeUnlocked, chapterProgress, levelOf, levelFloor, addXP, currentStreak, todayCount, recordAnswer, dueIds, shuffle, pickQuestions, examQuestions, reviewQuestions, check, parseNum, norm, finishNodeSession, finishReview, finishExam, ACH, labUsed, checkAch, exportData, exportAll, importData, reset, touchStreak, merge, onSave, profiles, recovery, recover, markBackup, SV, upgraded, get recovered() { return recovered; }, get persisted() { return persisted; }, storageOk: () => lsSet('kimiaT4:t', '1') && lsSet('kimiaT4:t', null) };
})();

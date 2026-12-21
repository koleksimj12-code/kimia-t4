// Structured and calculation questions with step marking. Data: window.STRUCT (content/structured.js).
(function () {
  'use strict';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const K = () => window.UIKit, C = () => window.Core;
  const lang = () => (K() && K().S().lang) || 'en';
  const tr = (en, ms) => (lang() === 'ms' ? ms : en);
  const DATA = () => window.STRUCT || [];
  const SUBS = '₀₁₂₃₄₅₆₇₈₉', SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  // ---------- normalisation ----------
  function ascii(s) {
    return String(s).replace(/[₀-₉]/g, (c) => SUBS.indexOf(c)).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => { const i = SUPS.indexOf(c); return i >= 0 ? i : c; }).replace(/⁺/g, '+').replace(/⁻/g, '-').replace(/[−–]/g, '-');
  }
  const normSh = (s) => ascii(s).toLowerCase().replace(/[\s\-.]/g, '').replace(/[‘’'"“”]/g, '');
  const normTxt = (s) => ascii(s).toLowerCase().replace(/\s+/g, ' ');
  function normEq(s) {
    s = String(s || '').replace(/\s+/g, '').replace(/\((s|l|g|aq)\)/g, '').replace(/[→⟶⇒➔]|=>|->|=/g, '>');
    s = s.replace(/([²³⁴])?([⁺⁻])/g, (m, d, sg) => '{' + (d ? { '²': 2, '³': 3, '⁴': 4 }[d] : '') + (sg === '⁺' ? '+' : '-') + '}').replace(/\^(\d*)([+-])/g, '{$1$2}');
    s = s.replace(/([A-Za-z)\]])(\d?)([+-])(?=$|\+|>)/g, '$1{$2$3}');
    s = s.replace(/[₀-₉]/g, (c) => SUBS.indexOf(c));
    const sides = s.split('>'); if (sides.length !== 2) return null;
    return sides.map((x) => x.split('+').filter(Boolean).sort().join('+')).join('>');
  }
  // ---------- marking ----------
  const tolOf = (st) => (st.tolr != null ? st.tolr : 0.02);
  const near = (x, a, tol) => isFinite(x) && Math.abs(x - a) <= Math.abs(a) * tol + 1e-12;
  function markStep(st, resp, vals, over) {
    const m = st.m, r = { max: m, earned: 0, kind: 'no', msg: '' };
    if (st.t === 'num') {
      const x = C().parseNum(resp); vals.push(x);
      if (!isFinite(x)) { r.msg = tr('Type a number.', 'Taip nombor.'); return r; }
      if (near(x, st.ans, tolOf(st))) { r.earned = m; r.kind = 'ok'; return r; }
      if (st.ecf) { let e = NaN; try { e = st.ecf(vals.slice(0, -1).concat([])); } catch (err) { e = NaN; } if (isFinite(e) && near(x, e, tolOf(st))) { r.earned = m; r.kind = 'ecf'; r.msg = tr('Correct working using your earlier answer (error carried forward).', 'Kaedah betul menggunakan jawapan anda sebelum ini (ikut kesilapan terdahulu).'); return r; } }
      (st.common || []).some((c) => { if (near(x, c[0], tolOf(st))) { r.msg = c[1]; return true; } return false; });
      return r;
    }
    vals.push(NaN);
    if (st.t === 'sh') { const g = normSh(resp); if (g && st.accept.some((a) => normSh(a) === g)) { r.earned = m; r.kind = 'ok'; } return r; }
    if (st.t === 'eq') { const g = normEq(resp); if (g && st.accept.some((a) => normEq(a) === g)) { r.earned = m; r.kind = 'ok'; } else if (g) { const gs = String(resp); r.msg = /[A-Za-z]\d/.test(gs) || true ? tr('Check the formulae and the balancing of the equation.', 'Semak formula dan keseimbangan persamaan.') : ''; } return r; }
    if (st.t === 'txt') {
      const t = normTxt(resp); r.pts = st.pts.map((p, i) => ({ auto: !!t && p.k.every((grp) => grp.some((a) => t.indexOf(normTxt(a)) >= 0)) }));
      r.on = r.pts.map((p, i) => (over && over[i] != null ? over[i] : p.auto)); r.earned = Math.min(m, r.on.filter(Boolean).length); r.kind = r.earned >= m ? 'ok' : r.earned > 0 ? 'part' : 'no'; return r;
    }
    return r;
  }
  function markAll(q, resps, overs) {
    const vals = [], out = q.steps.map((st, i) => markStep(st, resps[i] || '', vals, overs && overs[i]));
    return { steps: out, earned: out.reduce((a, x) => a + x.earned, 0), max: out.reduce((a, x) => a + x.max, 0) };
  }
  const maxOf = (q) => q.steps.reduce((a, s) => a + s.m, 0);
  const bestOf = (id) => { const v = C().S.ex.q['sq:' + id]; return typeof v === 'number' ? v : 0; };
  function record(q, earned) {
    const best = bestOf(q.id), max = maxOf(q), delta = Math.max(0, earned - best); if (!delta) return 0;
    C().S.ex.q['sq:' + q.id] = earned; let xp = delta; if (earned >= max && best < max) xp += 3; C().addXP(xp); C().touchStreak(); C().save(); K().toast('✍️ +' + xp + ' XP'); return xp;
  }
  // ---------- views ----------
  let filt = { ch: 0, type: 'all' };
  const TYPEL = { calc: 'Kiraan', mix: 'Kiraan + bertulis', text: 'Bertulis' };
  const isCalc = (q) => q.type === 'calc' || q.type === 'mix';
  function list() {
    K().setNav('practise'); const all = DATA(), chs = Array.from(new Set(all.map((q) => q.ch))).sort((a, b) => a - b);
    const sh = all.filter((q) => (!filt.ch || q.ch === filt.ch) && (filt.type === 'all' || (filt.type === 'calc' ? isCalc(q) : !isCalc(q) || q.type === 'mix')));
    const tot = all.reduce((a, q) => a + maxOf(q), 0), got = all.reduce((a, q) => a + Math.min(bestOf(q.id), maxOf(q)), 0), full = all.filter((q) => bestOf(q.id) >= maxOf(q)).length;
    let h = K().topbar(tr('Structured and calculation questions', 'Soalan struktur dan kiraan'), '#/') + '<div class="pad">' +
      '<div class="card sqsum"><div><b>' + got + ' / ' + tot + '</b><small>' + tr('marks earned', 'markah diperoleh') + '</small></div><div><b>' + full + ' / ' + all.length + '</b><small>' + tr('full marks', 'markah penuh') + '</small></div>' + K().bar(tot ? Math.round(got / tot * 100) : 0, 'ac') + '</div>' +
      '<p class="muted">' + tr('Answer like in SPM Paper 2. Each step is marked, with follow-through for calculations. Write answers in Bahasa Melayu.', 'Jawab seperti dalam Kertas 2 SPM. Setiap langkah dimarkahkan dan kiraan menerima markah ikut kesilapan terdahulu (ECF). Tulis jawapan dalam Bahasa Melayu.') + '</p>' +
      '<div class="vlind">' + [['all', tr('All', 'Semua')], ['calc', tr('Calculations', 'Kiraan')], ['text', tr('Written', 'Bertulis')]].map((x) => '<a class="chip' + (filt.type === x[0] ? ' on' : '') + '" href="#/struct/f/' + x[0] + '/' + filt.ch + '">' + x[1] + '</a>').join('') + '</div>' +
      '<div class="vlind"><a class="chip' + (!filt.ch ? ' on' : '') + '" href="#/struct/f/' + filt.type + '/0">' + tr('All chapters', 'Semua bab') + '</a>' + chs.map((c) => '<a class="chip' + (filt.ch === c ? ' on' : '') + '" href="#/struct/f/' + filt.type + '/' + c + '">Bab ' + c + '</a>').join('') + '</div>' +
      '<div class="actions row"><a class="btn" href="#/struct/random">🎲 ' + tr('Random question', 'Soalan rawak') + '</a></div>';
    h += sh.map((q) => { const b = Math.min(bestOf(q.id), maxOf(q)), mx = maxOf(q), full = b >= mx; return '<a class="card sqc" href="#/struct/' + q.id + '"><div class="sqb">Bab ' + q.ch + '</div><div class="grow"><b>' + esc(q.ti) + '</b><small>' + (TYPEL[q.type]) + ' · ' + mx + ' ' + tr('marks', 'markah') + '</small></div><div class="sqs ' + (full ? 'full' : b ? 'part' : '') + '">' + (full ? '⭐ ' : '') + b + '/' + mx + '</div></a>'; }).join('') || '<p class="muted">' + tr('No questions here yet.', 'Tiada soalan lagi.') + '</p>';
    K().view().innerHTML = h + '</div>';
  }
  function rand() { const all = DATA().filter((q) => bestOf(q.id) < maxOf(q)); const pool = all.length ? all : DATA(); const q = pool[Math.floor(Math.random() * pool.length)]; K().go('#/struct/' + q.id); }
  let cur = null;
  const PAL = ['₂', '₃', '₄', '⁺', '⁻', '²', '³', '→', '⇌'];
  function stepHTML(st, i) {
    const lab = '(' + st.k + ')', mk = '<span class="sqm">[' + st.m + ']</span>';
    let inp;
    if (st.t === 'num') inp = '<div class="sqin"><input type="text" inputmode="decimal" autocomplete="off" data-i="' + i + '" placeholder="' + tr('answer', 'jawapan') + '"><span class="squn">' + esc(st.unit) + '</span></div>';
    else if (st.t === 'txt') inp = '<textarea rows="3" data-i="' + i + '" placeholder="' + tr('Write your answer in Bahasa Melayu', 'Tulis jawapan anda dalam Bahasa Melayu') + '"></textarea>';
    else inp = '<input type="text" autocomplete="off" data-i="' + i + '" placeholder="' + (st.t === 'eq' ? tr('write the equation', 'tulis persamaan') : tr('answer', 'jawapan')) + '">' + ((st.t === 'eq' || st.t === 'sh') ? '<div class="sqpal">' + PAL.map((c) => '<button type="button" class="sqp" data-ins="' + c + '">' + c + '</button>').join('') + '</div>' : '');
    return '<div class="sqstep" data-s="' + i + '"><div class="sqq"><b>' + lab + '</b> ' + esc(st.q) + ' ' + mk + '</div>' + inp + (st.hint ? '<button type="button" class="sqhint" data-hint="' + i + '">💡 ' + tr('Hint', 'Petunjuk') + '</button><div class="sqhintbox" hidden>' + esc(st.hint) + '</div>' : '') + '<div class="sqres" id="sqr' + i + '"></div></div>';
  }
  function question(id) {
    const q = DATA().find((x) => x.id === id); if (!q) return list(); K().setNav('practise'); cur = { q: q, checked: false, over: {}, resps: [] };
    K().view().innerHTML = K().topbar(esc(q.ti), '#/struct') + '<div class="pad sqwrap"><div class="card sqstem"><small class="muted">Bab ' + q.ch + ' · ' + maxOf(q) + ' ' + tr('marks', 'markah') + ' · ' + (bestOf(q.id) ? tr('best', 'terbaik') + ' ' + bestOf(q.id) + '/' + maxOf(q) : tr('new', 'baharu')) + '</small><p>' + esc(q.stem).replace(/\n/g, '<br>') + '</p>' + (q.given ? '<p class="sqgiven">' + esc(q.given) + '</p>' : '') + '</div>' +
      q.steps.map(stepHTML).join('') + '<div id="sqtot"></div><div class="actions row"><button class="btn" id="sqCheck">✅ ' + tr('Check answers', 'Semak jawapan') + '</button></div><p class="muted"><small>' + (q.steps.some((s) => s.t === 'num') ? tr('Numbers: you may write 6.02×10^23 or 6.02e23. ', 'Nombor: boleh tulis 6.02×10^23 atau 6.02e23. ') : '') + tr('You can still earn marks for later steps by using your own earlier answers.', 'Anda masih boleh dapat markah langkah seterusnya dengan menggunakan jawapan anda sendiri.') + '</small></p></div>';
  }
  function collect() { const r = []; document.querySelectorAll('#view [data-i]').forEach((e) => { r[+e.dataset.i] = e.value; }); return r; }
  function render(res) {
    const q = cur.q;
    q.steps.forEach((st, i) => {
      const r = res.steps[i], box = document.getElementById('sqr' + i), el = document.querySelector('#view [data-s="' + i + '"]'); if (!box) return;
      el.className = 'sqstep ' + (r.kind === 'ecf' ? 'ok' : r.kind);
      let h = '<div class="sqmark">' + (r.kind === 'ok' || r.kind === 'ecf' ? '✅' : r.kind === 'part' ? '🟡' : '❌') + ' <b>' + r.earned + '/' + r.max + '</b>' + (r.kind === 'ecf' ? ' <span class="muted">ECF</span>' : '') + '</div>';
      if (r.msg) h += '<div class="sqmsg">' + esc(r.msg) + '</div>';
      if (st.t === 'txt') {
        h += '<ul class="sqpts">' + st.pts.map((p, j) => '<li><label><input type="checkbox" data-pt="' + i + ':' + j + '"' + (r.on[j] ? ' checked' : '') + '> ' + esc(p.p) + (r.pts[j].auto ? '' : '') + '</label></li>').join('') + '</ul><small class="muted">' + tr('Ticked = point found in your answer. Tick or untick if the marking is wrong; the marks update.', 'Bertanda = isi ditemui dalam jawapan anda. Tanda atau nyahtanda jika pemarkahan tersilap; markah dikemas kini.') + (st.m < st.pts.length ? ' ' + tr('Maximum', 'Maksimum') + ' ' + st.m + '.' : '') + '</small>';
      } else if (r.kind !== 'ok' && r.kind !== 'ecf') {
        h += '<div class="sqans">' + (st.t === 'num' ? tr('Answer', 'Jawapan') + ': <b>' + fmtNum(st.ans) + ' ' + esc(st.unit) + '</b>' : tr('Answer', 'Jawapan') + ': <b>' + esc(st.w) + '</b>') + '</div>';
      }
      if (st.t === 'num' && st.w) h += '<div class="sqwork"><small>' + esc(st.w) + '</small></div>';
      else if (st.t !== 'num' && st.t !== 'txt' && (r.kind === 'ok') && st.w) h += '<div class="sqwork"><small>' + esc(st.w) + '</small></div>';
      box.innerHTML = h;
    });
    const pct = res.max ? Math.round(res.earned / res.max * 100) : 0, msg = pct === 100 ? tr('Excellent! Full marks.', 'Cemerlang! Markah penuh.') : pct >= 70 ? tr('Good work. Review the steps you missed.', 'Bagus. Semak langkah yang tertinggal.') : tr('Keep practising. Study the working below and try again.', 'Teruskan berlatih. Pelajari kaedah di bawah dan cuba lagi.');
    document.getElementById('sqtot').innerHTML = '<div class="card sqtot ' + (pct === 100 ? 'ok' : '') + '"><b>' + tr('Marks', 'Markah') + ': ' + res.earned + ' / ' + res.max + '</b> ' + K().bar(pct, 'ac') + '<p>' + msg + '</p><div class="actions row"><button class="btn ghost" id="sqRetry">↺ ' + tr('Try again', 'Cuba lagi') + '</button><a class="btn" href="#/struct/random">' + tr('Next question', 'Soalan seterusnya') + '</a></div></div>';
  }
  const fmtNum = (v) => (Math.abs(v) >= 1e5 || (Math.abs(v) < 1e-3 && v !== 0) ? v.toExponential(2).replace(/e\+?(-?\d+)/, ' × 10^$1') : String(+v.toPrecision(6)));
  function check() {
    if (!cur) return; cur.resps = collect(); cur.checked = true; const res = markAll(cur.q, cur.resps, cur.over); render(res); record(cur.q, res.earned);
    const t = document.getElementById('sqtot'); if (t && t.scrollIntoView) t.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  document.addEventListener('click', (e) => {
    if (!cur || !document.querySelector('.sqwrap')) return;
    const ins = e.target.closest('[data-ins]'); if (ins) { const stp = ins.closest('.sqstep'), inp = stp && stp.querySelector('input[type=text],textarea'); if (inp) { const s = inp.selectionStart == null ? inp.value.length : inp.selectionStart, en = inp.selectionEnd == null ? s : inp.selectionEnd; inp.value = inp.value.slice(0, s) + ins.dataset.ins + inp.value.slice(en); inp.focus(); inp.setSelectionRange(s + 1, s + 1); } return; }
    const hb = e.target.closest('[data-hint]'); if (hb) { const bx = hb.nextElementSibling; bx.hidden = !bx.hidden; return; }
    if (e.target.closest('#sqCheck')) { check(); return; }
    if (e.target.closest('#sqRetry')) { question(cur.q.id); window.scrollTo(0, 0); }
  });
  document.addEventListener('change', (e) => {
    const pt = e.target.dataset && e.target.dataset.pt; if (!pt || !cur) return; const [i, j] = pt.split(':').map(Number);
    cur.over[i] = cur.over[i] || {}; cur.over[i][j] = e.target.checked; const res = markAll(cur.q, cur.resps, cur.over); render(res); record(cur.q, res.earned);
  });
  function route(a, b, c) {
    if (a === 'f') { filt = { type: b || 'all', ch: +c || 0 }; return list(); }
    if (a === 'random') return rand();
    if (a) return question(a);
    list();
  }
  function homeCard() {
    const n = DATA().length; if (!n) return '';
    return '<a class="card cta" href="#/struct"><div class="ctaic" style="--ac:#8a4fbf">✍️</div><div class="grow"><b>' + tr('Structured and calculation questions', 'Soalan struktur dan kiraan') + '</b><small>' + n + ' ' + tr('SPM-style questions with step-by-step marking', 'soalan gaya SPM dengan pemarkahan langkah demi langkah') + '</small></div></a>';
  }
  function chapterCard(chNo) {
    const l = DATA().filter((q) => q.ch === chNo); if (!l.length) return '';
    const got = l.reduce((a, q) => a + Math.min(bestOf(q.id), maxOf(q)), 0), tot = l.reduce((a, q) => a + maxOf(q), 0);
    return '<a class="card cta" href="#/struct/f/all/' + chNo + '"><div class="ctaic" style="--ac:#8a4fbf">✍️</div><div class="grow"><b>' + tr('Structured and calculation questions', 'Soalan struktur dan kiraan') + ' (' + l.length + ')</b><small>' + got + ' / ' + tot + ' ' + tr('marks', 'markah') + '</small></div></a>';
  }
  window.Struct = { route, homeCard, chapterCard, markAll, markStep, normEq, maxOf, data: DATA };
})();

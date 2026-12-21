// UI: router, views, quiz sessions. UI text via I18N (EN/MS); learning content is always Bahasa Melayu.
(function () {
  'use strict';
  const C = window.Core, $ = (s, r) => (r || document).querySelector(s);
  const S = () => C.S;
  const t = (k) => ((window.I18N[S().lang] || {})[k]) || window.I18N.en[k] || k;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rich = (h) => String(h == null ? '' : h).replace(/\[\[nuc (\S+) (\S+) (\S+)\]\]/g, (m, a, z, x) => '<span class="nuc"><span class="nuc-s"><i>' + a + '</i><i>' + z + '</i></span>' + x + '</span>');
  const view = () => $('#view');
  const GOAL = 15;
  let sess = null, timer = null, deferredInstall = null;

  // ---------- helpers ----------
  const pill = (lvl) => '<span class="pill ' + lvl + '">' + t(lvl) + '</span>';
  const bar = (pct, cls) => '<div class="bar ' + (cls || '') + '"><i style="width:' + Math.max(0, Math.min(100, pct)) + '%"></i></div>';
  const go = (h) => { if (location.hash === h) route(); else location.hash = h; };
  function toast(html) { const el = document.createElement('div'); el.className = 'toast'; el.innerHTML = html; document.body.appendChild(el); setTimeout(() => el.classList.add('show'), 20); setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 400); }, 3600); }
  function toastAch(ids) { ids.forEach((id, i) => { const a = C.ACH.find((x) => x[0] === id); setTimeout(() => toast('<b>' + a[1] + ' ' + t('unlockedAch') + '</b><br>' + t('ach_' + id)), i * 900); }); }
  function applyTheme() { const th = S().theme; if (th === 'auto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', th); document.documentElement.lang = S().lang; document.documentElement.style.fontSize = ({ m: '', l: '112%', xl: '125%' })[S().fs || 'm']; const sk = document.querySelector('.skip'); if (sk && window.Extra) sk.textContent = Extra.skipText(); }
  const THEME = { 1: ['🔬', '#0f766e', '#0f766e'], 2: ['⚛️', '#1d5fa8', '#1d5fa8'], 3: ['🧮', '#4f46a5', '#4f46a5'], 4: ['📊', '#a85a0b', '#a85a0b'], 5: ['🔗', '#a8264f', '#a8264f'], 6: ['🧫', '#237a45', '#237a45'], 7: ['⏱️', '#b4470f', '#b4470f'], 8: ['🏭', '#2f4a82', '#2f4a82'] };
  const SV = (p) => '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>';
  const ART = {
    1: SV('<path d="M46 14h28M52 14v32L24 98a10 10 0 0 0 9 14h54a10 10 0 0 0 9-14L68 46V14"/><path d="M36 80h48"/><circle cx="60" cy="92" r="4"/><circle cx="74" cy="72" r="3"/>'),
    2: SV('<ellipse cx="60" cy="60" rx="50" ry="20"/><ellipse cx="60" cy="60" rx="50" ry="20" transform="rotate(60 60 60)"/><ellipse cx="60" cy="60" rx="50" ry="20" transform="rotate(120 60 60)"/><circle cx="60" cy="60" r="7" fill="currentColor"/>'),
    3: SV('<path d="M60 20v76M30 96h60M24 40h72M24 40l-14 34a14 14 0 0 0 28 0zM96 40l-14 34a14 14 0 0 0 28 0z"/>'),
    4: SV('<rect x="14" y="14" width="22" height="22"/><rect x="44" y="14" width="22" height="22"/><rect x="74" y="14" width="22" height="22"/><rect x="14" y="44" width="22" height="22"/><rect x="44" y="44" width="22" height="22"/><rect x="74" y="44" width="22" height="22"/><rect x="14" y="74" width="22" height="22"/><rect x="44" y="74" width="22" height="22"/><rect x="74" y="74" width="22" height="22"/>'),
    5: SV('<circle cx="34" cy="60" r="20"/><circle cx="86" cy="60" r="20"/><path d="M54 60h12"/><circle cx="60" cy="26" r="8"/><path d="M52 32l-12 10M68 32l12 10"/>'),
    6: SV('<path d="M60 12S28 52 28 76a32 32 0 0 0 64 0C92 52 60 12 60 12z"/><path d="M40 78a20 20 0 0 0 20 20"/>'),
    7: SV('<circle cx="60" cy="62" r="42"/><path d="M60 34v28l20 14M50 10h20"/>'),
    8: SV('<path d="M60 10l40 23v46l-40 23-40-23V33z"/><path d="M60 10v46M20 33l40 23 40-23M60 56v46"/>')
  };
  const chs = (ch) => { const th = THEME[ch.no] || THEME[1]; return '--ac:' + th[1] + ';--ac2:' + th[2] + ';'; };
  const ico = (ch) => (THEME[ch.no] || THEME[1])[0];
  function banner(ch, sub, title, extra) { return '<div class="banner" style="' + chs(ch) + '"><div class="art">' + (ART[ch.no] || '') + '</div><div class="bt"><small>' + sub + '</small><h2>' + title + '</h2>' + (extra || '') + '</div></div>'; }
  function accent(ch) { const r = document.documentElement.style; if (ch) { r.setProperty('--ac', (THEME[ch.no] || THEME[1])[1]); } else r.removeProperty('--ac'); }
  function topbar(title, back, right) { return '<header class="top">' + (back ? '<a class="back" href="' + back + '" aria-label="' + t('back') + '">‹</a>' : '') + '<h1>' + title + '</h1>' + (right || '') + '</header>'; }
  function setNav(active) { document.querySelectorAll('#nav a').forEach((a) => { a.classList.toggle('on', a.dataset.n === active); const k = a.dataset.k; a.querySelector('span').textContent = t(k); }); }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

  // ---------- blocks ----------
  const ABBR = /(?:\b(?:cth|mis|dll|spt|bil|no|rajah|jadual|ms|dr|vs|ig|iaitu)|\b[A-Za-z])\.$/i;
  function sentences(h) {
    const parts = String(h).replace(/([.!?])\s+(?=[A-Z0-9(\[<])/g, '$1\u0001').split('\u0001'), out = [];   // no regex look-behind: older iPhones cannot parse it
    parts.forEach((x) => { if (out.length && ABBR.test(out[out.length - 1])) out[out.length - 1] += ' ' + x; else out.push(x); });
    return out.filter((x) => x.trim());
  }
  function asPoints(h, min) { const ss = sentences(h); return ss.length >= min ? '<ul class="pts">' + ss.map((x) => '<li>' + rich(x) + '</li>').join('') + '</ul>' : null; }

  function blocks(list, nodeId) {
    return list.map((b) => {
      switch (b.t) {
        case 'p': return asPoints(b.h, 2) || '<p>' + rich(b.h) + '</p>';
        case 'h': return '<h3>' + rich(b.h) + '</h3>';
        case 'key': return '<div class="box key"><b>💡 ' + t('keyIdea') + '</b><div>' + (asPoints(b.h, 3) || rich(b.h)) + '</div></div>';
        case 'warn': return '<div class="box warn"><b>⚠️ ' + t('commonMistake') + '</b><div>' + (asPoints(b.h, 3) || rich(b.h)) + '</div></div>';
        case 'list': return '<ul>' + b.items.map((i) => '<li>' + rich(i) + '</li>').join('') + '</ul>';
        case 'steps': return '<ol>' + b.items.map((i) => '<li>' + rich(i) + '</li>').join('') + '</ol>';
        case 'table': return '<div class="tw"><table><thead><tr>' + b.head.map((h) => '<th>' + rich(h) + '</th>').join('') + '</tr></thead><tbody>' + b.rows.map((r) => '<tr>' + r.map((c) => '<td>' + rich(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
        case 'fig': return '<figure><img loading="lazy" src="assets/fig/' + esc(b.src) + '" alt="' + esc(b.cap || '') + '"><figcaption>' + rich(b.cap || '') + '</figcaption></figure>';
      }
      return '';
    }).join('');
  }

  // ---------- views ----------
  function viewHome() {
    setNav('home'); accent(null); const s = S(), lv = C.levelOf(s.xp), lo = C.levelFloor(lv), hi = C.levelFloor(lv + 1);
    const due = C.dueIds().length, today = C.todayCount();
    const cont = s.last && C.nodeMap[s.last] ? s.last : C.chapters[0].nodes[0].id, cm = C.nodeMap[cont];
    view().innerHTML = '<header class="top home"><div class="logo">' + ART[2] + '</div><div class="grow"><h1>' + t('appName') + '</h1><p class="sub">' + t('tagline') + '</p></div><button class="chip sm" data-act="lang">' + (s.lang === 'en' ? 'MS' : 'EN') + '</button></header>' + Profile.homeBar() +
      '<section class="card hero"><div class="heroart">' + ART[2] + '</div><div class="row"><div class="lvl"><small>' + t('level') + '</small><b>' + lv + '</b></div><div class="grow"><div class="between"><span>' + s.xp + ' XP</span><span>' + (hi - s.xp) + ' → ' + (lv + 1) + '</span></div>' + bar(100 * (s.xp - lo) / (hi - lo), 'light') + '</div></div>' +
      '<div class="stats3"><div><b>🔥 ' + C.currentStreak() + '</b><small>' + t('streak') + '</small></div><div><b>🎯 ' + Math.min(today, GOAL) + '/' + GOAL + '</b><small>' + t('dailyGoal') + '</small></div><div><b>🧠 ' + Object.keys(s.cards).length + '</b><small>' + t('cardsLearned') + '</small></div></div>' + bar(100 * today / GOAL, 'light') + '</section>' +
      '<a class="card cta go1" style="' + chs(cm.ch) + '" href="#/node/' + cont + '"><div class="ctaic">' + ico(cm.ch) + '</div><div class="grow"><small>' + (s.last ? t('pickUp') : t('noProgress')) + '</small><b>' + rich(cm.node.title) + '</b><span class="go">' + t('continue') + ' ›</span></div></a>' +
      (due ? '<a class="card cta review" href="#/review"><div class="ctaic">🧠</div><div class="grow"><small>' + t('reviewDue') + '</small><b>' + due + ' ' + t('questions') + '</b><span class="go">' + t('reviewStart') + ' ›</span></div></a>' : '') +
      Rewards.homeCards() + Cards.homeCard() + Explain.homeCard() + Struct.homeCard() + '<h2>' + t('chapters') + '</h2><div class="chapters">' + C.chapters.map((ch) => { const p = C.chapterProgress(ch); return '<a class="card ch" style="' + chs(ch) + '" href="#/ch/' + ch.id + '"><div class="chno">' + ico(ch) + '</div><div class="grow"><small class="bno">' + t('chapter') + ' ' + ch.no + '</small><b>' + esc(ch.title) + '</b><p>' + esc(ch.blurb) + '</p>' + bar(p.pct, 'ac') + '<small>' + p.done + '/' + p.total + ' ' + t('nodeDone') + '</small></div></a>'; }).join('') + '</div>';
  }

  function viewChapter(id) {
    const ch = C.chapters.find((c) => c.id === id); if (!ch) return go('#/'); setNav('home'); accent(ch);
    const ex = S().exams[ch.id], p = C.chapterProgress(ch);
    view().innerHTML = topbar(t('chapter') + ' ' + ch.no, '#/') + banner(ch, t('chapter') + ' ' + ch.no, esc(ch.title), '<p>' + esc(ch.blurb) + '</p><div class="bprog"><i style="width:' + p.pct + '%"></i></div>') + '<div class="pad">' +
      '<div class="path" style="' + chs(ch) + '">' + ch.nodes.map((n, i) => { const st = C.nodeState(n.id), un = C.nodeUnlocked(n.id); return '<a class="node ' + (un ? '' : 'lock') + ' ' + st.level + '" href="#/node/' + n.id + '"><div class="dot">' + (un ? (st.level === 'lMastered' ? '★' : i + 1) : '🔒') + '</div><div class="grow"><b>' + rich(n.title) + '</b><small>' + n.minutes + ' ' + t('min') + ' · ' + n.questions.length + ' ' + t('questions') + '</small>' + (un ? bar(st.strength, st.level === 'lMastered' ? 'gold' : 'ac') : '<small>' + t('lockedHint') + '</small>') + '</div>' + (un ? pill(st.level) : '') + '</a>'; }).join('') + '</div>' +
      Rewards.chapterExtras(ch) + Explain.chapterCards(ch.id) + Struct.chapterCard(ch.no) + '<a class="card cta exam" style="' + chs(ch) + '" href="#/exam/' + ch.id + '"><div class="ctaic">🎓</div><div class="grow"><small>' + t('exam') + (ex ? ' · ' + t('bestScore') + ' ' + ex.best + '%' : '') + '</small><b>' + t('examStart') + '</b><span class="go">›</span></div></a></div>';
  }

  function viewNode(id) {
    const m = C.nodeMap[id]; if (!m) return go('#/'); setNav('home'); accent(m.ch); const n = m.node, st = C.nodeState(id), un = C.nodeUnlocked(id);
    if (!un) { view().innerHTML = topbar(rich(n.title), '#/ch/' + m.ch.id) + '<div class="pad"><div class="card"><h2>🔒 ' + t('locked') + '</h2><p>' + t('lockedHint') + '</p><a class="btn" href="#/ch/' + m.ch.id + '">' + t('back') + '</a></div></div>'; return; }
    const ex = n.example, next = m.ch.nodes[m.idx + 1];
    view().innerHTML = '<header class="top"><a class="back" href="#/ch/' + m.ch.id + '" aria-label="' + t('back') + '">‹</a><h1>' + ico(m.ch) + ' ' + m.ch.no + '.' + (m.idx + 1) + '</h1><a class="chip pr" href="#/practice/' + id + '">✏️ ' + t('practise') + '</a></header>' +
      banner(m.ch, t('chapter') + ' ' + m.ch.no + ' · ' + n.minutes + ' ' + t('min'), rich(n.title)) + '<article class="pad learn" style="' + chs(m.ch) + '">' +
      '<div class="goals"><b>🎯 ' + t('goals') + '</b><ul>' + n.goals.map((g) => '<li>' + rich(g) + '</li>').join('') + '</ul></div>' + blocks(n.learn, id) + Explain.nodeCards(id) +
      '<div class="card ex"><b class="exh">🧪 ' + t('example') + '</b><h3>' + rich(ex.title) + '</h3><p>' + rich(ex.problem) + '</p><ol class="exsteps">' + ex.steps.map((s2, i) => '<li class="' + (i === 0 ? 'show' : '') + '">' + rich(s2) + '</li>').join('') + '</ol><button class="btn ghost" data-act="exstep">' + t('next') + '</button></div>' +
      '<div class="card endcta"><div class="between">' + pill(st.level) + '<span>' + t('mastery') + ' ' + st.strength + '%</span></div>' + bar(st.strength, 'ac') +
      '<a class="btn" href="#/practice/' + id + '">✏️ ' + t('startPractice') + '</a>' + (st.sessions === 0 ? '<a class="btn ghost" href="#/skip/' + id + '">' + t('skipTest') + '</a><small class="muted">' + t('skipTestHint') + '</small>' : '') + (st.strength >= 60 && next ? '<a class="btn ghost" href="#/node/' + next.id + '">' + t('nextTopic') + ' ›</a>' : '') + '</div></article>';
  }

  // ---------- sessions ----------
  function startSession(kind, qs, meta) {
    stopTimer(); sess = Object.assign({ kind, qs: qs.map((q) => ({ q })), i: 0, results: [], retry: false, hint: 0, checked: false }, meta);
    if (!sess.qs.length) return go('#/');
    if (kind === 'exam') { sess.deadline = Date.now() + 15 * 60000; timer = setInterval(tick, 500); }
    renderQ();
  }
  function tick() { const el = $('#timer'); if (!el || !sess || !sess.deadline) return stopTimer(); const left = Math.max(0, sess.deadline - Date.now()); el.textContent = Math.floor(left / 60000) + ':' + String(Math.floor(left / 1000) % 60).padStart(2, '0'); if (left <= 0) { stopTimer(); finishSession(true); } }
  function prepView(item) {
    if (item.view) return item.view; const q = item.q, v = {};
    if (q.t === 'mcq') v.perm = C.shuffle([0, 1, 2, 3]);
    if (q.t === 'match') v.perm = C.shuffle(q.pairs.map((_, i) => i));
    if (q.t === 'order') { let o; do { o = C.shuffle(q.items.map((_, i) => i)); } while (o.every((v2, i) => v2 === i) && q.items.length > 1); v.order = o; }
    return (item.view = v);
  }
  function inputHTML(q, v) {
    switch (q.t) {
      case 'mcq': return '<div class="opts">' + v.perm.map((oi) => '<button class="opt" data-act="opt" data-v="' + oi + '"><span class="k"></span>' + rich(q.o[oi]) + '</button>').join('') + '</div>';
      case 'tf': return '<div class="opts two"><button class="opt" data-act="opt" data-v="true">' + t('trueL') + '</button><button class="opt" data-act="opt" data-v="false">' + t('falseL') + '</button></div>';
      case 'num': return '<div class="inrow"><input id="ans" inputmode="decimal" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="' + t('typeNumber') + '">' + (q.unit ? '<span class="unit">' + rich(q.unit) + '</span>' : '') + '</div>';
      case 'fill': return '<div class="inrow"><input id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="' + t('typeAnswer') + '"></div>';
      case 'match': return '<p class="muted">' + t('matchIt') + '</p><div class="match">' + q.pairs.map((p, i) => '<div class="mrow"><div class="ml">' + rich(p[0]) + '</div><select class="msel" data-row="' + i + '"><option value="">' + t('choose') + '</option>' + v.perm.map((ri) => '<option value="' + ri + '">' + esc(String(q.pairs[ri][1]).replace(/<[^>]*>/g, '')) + '</option>').join('') + '</select></div>').join('') + '</div>';
      case 'order': return '<p class="muted">' + t('order') + '</p><ol class="ord">' + v.order.map((oi, pos) => '<li><span>' + rich(q.items[oi]) + '</span><span class="mv"><button data-act="mv" data-p="' + pos + '" data-d="-1" aria-label="' + t('moveUp') + '">▲</button><button data-act="mv" data-p="' + pos + '" data-d="1" aria-label="' + t('moveDown') + '">▼</button></span></li>').join('') + '</ol>';
    }
    return '';
  }
  function renderQ() {
    setNav(sess.kind === 'review' ? 'review' : 'home'); const item = sess.qs[sess.i], q = item.q, v = prepView(item), n = sess.qs.length; sess.hint = 0; sess.checked = false; sess.sel = null;
    const exam = sess.kind === 'exam';
    view().innerHTML = '<header class="top"><a class="back" href="#" data-act="quit" aria-label="' + t('back') + '">✕</a><div class="grow">' + bar(100 * sess.i / n) + '</div><span class="qn">' + (sess.i + 1) + '/' + n + '</span>' + (exam ? '<span class="timer" id="timer"></span>' : '') + '</header>' +
      '<div class="pad qwrap"><div class="qmeta"><span class="d d' + q.d + '"></span>' + (sess.retry && item.retry ? '<span class="pill lLearning">' + t('retry') + '</span>' : '') + '</div><div class="qtext">' + rich(q.q) + '</div>' + inputHTML(q, v) +
      '<div id="fb"></div><div class="qbtns">' + (exam ? '' : '<button class="btn ghost" data-act="hint" id="hintbtn"' + (q.h && q.h.length ? '' : ' disabled hidden') + '>💡 ' + t('hint') + '</button>') + '<button class="btn" data-act="check" id="chk">' + t('check') + '</button></div></div>';
    if (exam) tick(); const inp = $('#ans'); if (inp) setTimeout(() => inp.focus({ preventScroll: true }), 50);
  }
  function collect(q, v) {
    if (q.t === 'mcq') return sess.sel === null ? undefined : +sess.sel;
    if (q.t === 'tf') return sess.sel === null ? undefined : sess.sel === 'true';
    if (q.t === 'num' || q.t === 'fill') { const x = $('#ans').value.trim(); return x === '' ? undefined : x; }
    if (q.t === 'match') { const r = [...document.querySelectorAll('.msel')].map((s) => s.value); return r.some((x) => x === '') ? undefined : r.map(Number); }
    if (q.t === 'order') return v.order.slice();
  }
  function answerText(q) {
    switch (q.t) {
      case 'mcq': return rich(q.o[q.a]); case 'tf': return q.a ? t('trueL') : t('falseL');
      case 'num': return esc(String(q.a)) + (q.unit ? ' ' + rich(q.unit) : ''); case 'fill': return esc(q.a[0]);
      case 'match': return q.pairs.map((p) => rich(p[0]) + ' → ' + rich(p[1])).join('<br>'); case 'order': return q.items.map((s, i) => (i + 1) + '. ' + rich(s)).join('<br>');
    }
  }
  function respText(q, resp, v) {
    switch (q.t) {
      case 'mcq': return rich(q.o[resp]); case 'tf': return resp ? t('trueL') : t('falseL'); case 'num': case 'fill': return esc(resp);
      case 'match': return resp.map((ri, i) => rich(q.pairs[i][0]) + ' → ' + rich(q.pairs[ri][1])).join('<br>'); case 'order': return resp.map((oi, i) => (i + 1) + '. ' + rich(q.items[oi])).join('<br>');
    }
  }
  function doCheck() {
    const item = sess.qs[sess.i], q = item.q, v = item.view; if (sess.checked) return;
    const resp = collect(q, v); if (resp === undefined) return;
    const ok = C.check(q, resp); const score = ok ? (sess.hint ? 0.5 : 1) : 0;
    sess.checked = true; sess.results.push({ q, resp, ok, score, view: v, retry: !!item.retry });
    if (!item.retry || sess.kind === 'review') C.recordAnswer(q.id, ok, sess.hint > 0); else C.recordAnswer(q.id, ok, true);
    if (sess.kind === 'exam') { next(); return; }
    document.querySelectorAll('.opt,input,select,.mv button').forEach((e) => { e.disabled = true; });
    if (q.t === 'mcq') { document.querySelectorAll('.opt').forEach((b) => { const oi = +b.dataset.v; if (oi === q.a) b.classList.add('right'); else if (oi === resp) b.classList.add('wrong'); }); }
    if (q.t === 'tf') { document.querySelectorAll('.opt').forEach((b) => { const bv = b.dataset.v === 'true'; if (bv === q.a) b.classList.add('right'); else if (bv === resp) b.classList.add('wrong'); }); }
    const last = sess.i === sess.qs.length - 1 && !(sess.kind === 'node' && !sess.retry && sess.results.some((r) => !r.ok));
    $('#fb').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'no') + '"><b>' + (ok ? '✓ ' + t('correct') : '✗ ' + t('incorrect')) + '</b>' + (!ok ? '<div class="ca"><small>' + t('correctAnswer') + '</small><div>' + answerText(q) + '</div></div>' : '') + '<div class="ex"><small>' + t('explanation') + '</small><div>' + rich(q.e) + '</div></div>' + Rewards.whyHTML(q, resp) + (ok ? '' : Explain.hint(q.id)) + (window.AskWhy ? AskWhy.html(q, resp, ok) : '') + '</div>';
    const btn = $('#chk'); btn.disabled = false; btn.dataset.act = 'next'; btn.textContent = (sess.i === sess.qs.length - 1 && !needRetry()) ? t('finish') : t('next');
    if (!ok) $('#fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    const hb = $('#hintbtn'); if (hb) hb.hidden = true;
  }
  const needRetry = () => sess.kind === 'node' && !sess.retry && sess.results.some((r) => !r.ok && r.score === 0);
  function next() {
    if (sess.i < sess.qs.length - 1) { sess.i++; return renderQ(); }
    if (needRetry()) { sess.retry = true; const wrong = sess.results.filter((r) => r.score === 0).slice(0, 3).map((r) => ({ q: r.q, retry: true })); sess.qs = sess.qs.concat(wrong); sess.i++; return renderQ(); }
    finishSession(false);
  }
  function finishSession(timeUp) {
    stopTimer(); const k = sess.kind; let r;
    const firstResults = sess.results.filter((x) => !x.retry);
    if (k === 'exam') {
      while (sess.results.length < sess.qs.length) { const q = sess.qs[sess.results.length].q; sess.results.push({ q, resp: undefined, ok: false, score: 0, view: sess.qs[sess.results.length].view || {}, skipped: true }); }
      r = C.finishExam(sess.ch, sess.results); renderExamResult(r, timeUp);
    } else if (k === 'review') { r = C.finishReview(sess.results); renderSummary(r); }
    else { r = C.finishNodeSession(sess.node, firstResults, k); renderSummary(r); }
    if (r.newAch && r.newAch.length) toastAch(r.newAch);
    Rewards.after();
  }
  function renderSummary(r) {
    const k = sess.kind, pct = Math.round(100 * r.acc), emoji = pct === 100 ? '🏆' : pct >= 70 ? '👏' : pct >= 40 ? '💪' : '📚';
    let body;
    body = '<div class="pad center"><div class="big">' + emoji + '</div><h2>' + t('sessionDone') + '</h2><div class="stats3"><div><b>' + (Math.round(r.score * 2) / 2) + '/' + r.total + '</b><small>' + t('score') + '</small></div><div><b>+' + r.xp + '</b><small>' + t('xpEarned') + '</small></div>' + (r.after ? '<div><b>' + r.after.strength + '%</b><small>' + t('masteryNow') + '</small></div>' : '') + '</div>' + (r.leveled ? '<div class="box key"><b>⬆ ' + t('newLevel') + ' ' + t('level') + ' ' + C.levelOf(S().xp) + '</b></div>' : '');
    if (k === 'skip') body += '<p>' + (r.after.skipped ? '✅ ' + t('skipPassed') : t('skipFailed')) + '</p>';
    if (r.after) body += '<div class="between">' + pill(r.before.level) + '<span>→</span>' + pill(r.after.level) + '</div>' + bar(r.after.strength);
    body += '<div class="actions">';
    if (k === 'node' || k === 'skip') { const m = C.nodeMap[sess.node.id], nx = m.ch.nodes[m.idx + 1]; if (k === 'skip' && !r.after.skipped) body += '<a class="btn" href="#/node/' + sess.node.id + '">' + t('study') + '</a>'; if (nx && r.after.strength >= 60) body += '<a class="btn" href="#/node/' + nx.id + '">' + t('nextTopic') + ' ›</a>'; body += '<a class="btn ghost" href="#/practice/' + sess.node.id + '">' + t('again') + '</a><a class="btn ghost" href="#/ch/' + m.ch.id + '">' + t('backToMap') + '</a>'; }
    else body += '<a class="btn" href="#/">' + t('home') + '</a>';
    view().innerHTML = body + '</div></div>';
  }
  function renderExamResult(r, timeUp) {
    const ch = sess.ch; setNav('home');
    view().innerHTML = '<div class="pad"><div class="center"><div class="big">' + (r.pct >= 80 ? '🎓' : r.pct >= 50 ? '👍' : '📚') + '</div><h2>' + t('examResult') + '</h2><div class="stats3"><div><b>' + r.pct + '%</b><small>' + t('score') + ' (' + r.score + '/' + r.total + ')</small></div><div><b>+' + r.xp + '</b><small>XP</small></div><div><b>' + S().exams[ch.id].best + '%</b><small>' + t('bestScore') + '</small></div></div></div>' +
      '<h3>' + t('review_answers') + '</h3>' + sess.results.map((x, i) => '<details class="card rv ' + (x.ok ? 'ok' : 'no') + '"><summary>' + (x.ok ? '✓' : '✗') + ' ' + (i + 1) + '. ' + rich(x.q.q).replace(/<[^>]*>/g, ' ').slice(0, 110) + '…</summary><div class="qtext">' + rich(x.q.q) + '</div>' + (x.skipped ? '' : '<p><small>' + t('yourAnswer') + '</small><br>' + respText(x.q, x.resp, x.view) + '</p>') + '<p><small>' + t('correctAnswer') + '</small><br>' + answerText(x.q) + '</p><p><small>' + t('explanation') + '</small><br>' + rich(x.q.e) + '</p>' + Rewards.whyHTML(x.q, x.skipped ? undefined : x.resp) + '</details>').join('') +
      '<div class="actions"><a class="btn" href="#/exam/' + ch.id + '">' + t('again') + '</a><a class="btn ghost" href="#/ch/' + ch.id + '">' + t('backToMap') + '</a></div></div>';
  }
  function viewExamIntro(id) {
    const ch = C.chapters.find((c) => c.id === id); if (!ch) return go('#/'); setNav('home');
    view().innerHTML = topbar(t('exam') + ' · ' + t('chapter') + ' ' + ch.no, '#/ch/' + id) + '<div class="pad"><div class="card"><h2>' + esc(ch.title) + '</h2><p>' + t('examIntro') + '</p><a class="btn" href="#/exam-run/' + id + '">' + t('examStart') + '</a></div></div>';
  }
  function viewReview() {
    setNav('review'); const due = C.dueIds().length;
    view().innerHTML = topbar(t('review')) + '<div class="pad"><div class="card"><p>' + t('reviewIntro') + '</p><h2>' + due + ' ' + t('questions') + '</h2>' + (due ? '<a class="btn" href="#/review-run">' + t('reviewStart') + '</a>' : '<p class="muted">' + t('reviewNone') + '</p>') + '</div><p class="muted center">' + Object.keys(S().cards).length + ' ' + t('cardsLearned') + '</p></div>';
  }

  // ---------- lab / me ----------
  function viewLab(sim) {
    setNav('lab');
    if (!sim) {
      view().innerHTML = topbar(t('labTitle')) + '<div class="pad"><p class="muted">' + t('labIntro') + '</p>' + [['balance', '⚖️', 'balanceD'], ['shells', '⚛️', 'shellsD'], ['collide', '💥', 'collideD'], ['mole', '🧮', 'moleD']].map((x) => '<a class="card cta lab" href="#/lab/' + x[0] + '"><div class="emoji">' + x[1] + '</div><div><b>' + t(x[0]) + '</b><p>' + t(x[2]) + '</p></div></a>').join('') + ['ptable', 'phlab', 'titrlab', 'ratelab', 'saltlab', 'dotcross', 'bondlab'].map((k) => { const m = (window.SimsMeta || {})[k]; return m ? '<a class="card cta lab" href="#/lab/' + k + '"><div class="emoji">' + m.ico + '</div><div><b>' + (S().lang === 'ms' ? m.ms : m.en) + '</b><p>' + (S().lang === 'ms' ? m.dms : m.den) + '</p></div></a>' : ''; }).join('') + Explain.homeCard() + '</div>';
      return;
    }
    view().innerHTML = topbar((window.SimsMeta && SimsMeta[sim]) ? (S().lang === 'ms' ? SimsMeta[sim].ms : SimsMeta[sim].en) : t(sim), '#/lab') + '<div class="pad" id="simhost"></div>';
    if (window.Sims && window.Sims[sim]) { window.Sims[sim]($('#simhost'), { t, rich, lang: S().lang }); const n = C.labUsed(); if (n.length) toastAch(n); }
  }
  function viewMe() {
    setNav('me'); const s = S(), acc = s.stats.answered ? Math.round(100 * s.stats.correct / s.stats.answered) : 0;
    const ex = Extra.meCards();
    view().innerHTML = topbar(t('me')) + '<div class="pad">' + Profile.meCard() + ex.account + '<div class="card"><div class="stats3"><div><b>' + s.stats.answered + '</b><small>' + t('answered') + '</small></div><div><b>' + acc + '%</b><small>' + t('accuracy') + '</small></div><div><b>' + s.stats.sessions + '</b><small>' + t('sessions') + '</small></div></div><div class="stats3"><div><b>' + s.xp + '</b><small>XP</small></div><div><b>' + C.currentStreak() + '</b><small>' + t('streak') + '</small></div><div><b>' + (s.streak.best || 0) + '</b><small>🔥 best</small></div></div></div>' +
      Rewards.meCards() + Pack.card() + Cards.homeCard() + '<h2>' + t('achievements') + '</h2><div class="ach">' + C.ACH.map((a) => '<div class="a ' + (s.ach[a[0]] ? 'on' : '') + '"><div class="ic">' + (s.ach[a[0]] ? a[1] : '🔒') + '</div><b>' + t('ach_' + a[0]) + '</b><small>' + t('ach_' + a[0] + '_d') + '</small></div>').join('') + '</div>' +
      '<h2>' + t('settings') + '</h2><div class="card set"><div class="between"><span>' + t('language') + '</span><span class="seg"><button data-act="setlang" data-v="en" class="' + (s.lang === 'en' ? 'on' : '') + '">English</button><button data-act="setlang" data-v="ms" class="' + (s.lang === 'ms' ? 'on' : '') + '">Melayu</button></span></div>' +
      '<div class="between"><span>' + t('theme') + '</span><span class="seg">' + ['auto', 'light', 'dark'].map((x) => '<button data-act="settheme" data-v="' + x + '" class="' + (s.theme === x ? 'on' : '') + '">' + t('theme' + x[0].toUpperCase() + x.slice(1)) + '</button>').join('') + '</span></div>' +
      ex.size + '<label class="between"><span>' + t('openAll') + '</span><input type="checkbox" data-act="openall" ' + (s.openAll ? 'checked' : '') + '></label></div>' +
      '<h2>' + t('backup') + '</h2><div class="card set"><div class="actions row"><button class="btn ghost" data-act="export">' + t('exportP') + '</button><label class="btn ghost">' + t('importP') + '<input type="file" accept="application/json,.json" data-act="import" hidden></label></div><button class="btn danger" data-act="reset">' + t('resetP') + '</button></div>' +
      '<div class="card"><b>' + t('install') + '</b><p class="muted">' + t('installHint') + ' ' + t('offlineReady') + '</p>' + (deferredInstall ? '<button class="btn" data-act="install">' + t('install') + '</button>' : '') + '<p class="muted"><small>' + t('contentNote') + '</small></p></div>' + ex.links + '</div>';
  }

  // ---------- events ----------
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]'); if (!el) return; const a = el.dataset.act;
    if (a === 'lang') { S().lang = S().lang === 'en' ? 'ms' : 'en'; C.save(); applyTheme(); route(); }
    else if (a === 'setlang') { S().lang = el.dataset.v; C.save(); applyTheme(); route(); }
    else if (a === 'settheme') { S().theme = el.dataset.v; C.save(); applyTheme(); route(); }
    else if (a === 'exstep') { const hid = document.querySelector('.exsteps li:not(.show)'); if (hid) hid.classList.add('show'); if (!document.querySelector('.exsteps li:not(.show)')) el.hidden = true; }
    else if (a === 'opt') { document.querySelectorAll('.opt').forEach((b) => b.classList.remove('sel')); el.classList.add('sel'); sess.sel = el.dataset.v; }
    else if (a === 'check') doCheck();
    else if (a === 'next') next();
    else if (a === 'hint') { const q = sess.qs[sess.i].q; if (q.h && sess.hint < q.h.length) { sess.hint++; let box = $('#hintbox'); if (!box) { box = document.createElement('div'); box.id = 'hintbox'; box.className = 'box key'; $('#fb').before(box); } box.innerHTML = '💡 ' + q.h.slice(0, sess.hint).map(rich).join('<br>'); if (sess.hint >= q.h.length) el.disabled = true; } }
    else if (a === 'mv') { const v = sess.qs[sess.i].view, p = +el.dataset.p, d = +el.dataset.d, np = p + d; if (np >= 0 && np < v.order.length) { [v.order[p], v.order[np]] = [v.order[np], v.order[p]]; const q = sess.qs[sess.i].q; $('.ord').outerHTML = inputHTML(q, v).replace(/^<p[^>]*>.*?<\/p>/, ''); } }
    else if (a === 'quit') { e.preventDefault(); stopTimer(); const s0 = sess; sess = null; if (s0 && s0.node) go('#/ch/' + C.nodeMap[s0.node.id].ch.id); else if (s0 && s0.ch) go('#/ch/' + s0.ch.id); else go('#/'); }
    else if (a === 'export') Profile.doBackup();
    else if (a === 'reset') { if (confirm(t('confirmReset'))) { C.reset(); applyTheme(); route(); } }
    else if (a === 'install' && deferredInstall) { deferredInstall.prompt(); deferredInstall = null; }
  });
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-fs]'); if (b) { S().fs = b.dataset.fs; C.save(); applyTheme(); route(); } });
  document.addEventListener('change', (e) => {
    const el = e.target.closest('[data-act]'); if (!el) return;
    if (el.dataset.act === 'openall') { S().openAll = el.checked; C.save(); }
    else if (el.dataset.act === 'import') { const f = el.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { if (C.importData(String(r.result))) { applyTheme(); toast(t('imported')); route(); } else toast(t('importFail')); }; r.readAsText(f); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && sess && e.target.id === 'ans') { e.preventDefault(); sess.checked ? next() : doCheck(); } });
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstall = e; });

  // ---------- router ----------
  function route() {
    stopTimer(); Rewards.leave(); const h = (location.hash || '#/').replace(/^#/, ''), p = h.split('/').filter(Boolean);
    window.scrollTo(0, 0); applyTheme(); if (!['ch','node','practice','skip','exam','exam-run'].includes(p[0])) accent(null); const rp = $('#rp'); if (rp) rp.style.width = '0';
    const leavingSession = !(p[0] === 'practice' || p[0] === 'skip' || p[0] === 'review-run' || p[0] === 'exam-run'); if (leavingSession) sess = null;
    const [a, b] = p;
    if (!a) return viewHome();
    if (a === 'ch') return viewChapter(b);
    if (a === 'node') return viewNode(b);
    if (a === 'practice' || a === 'skip') { const m = C.nodeMap[b]; if (!m || !C.nodeUnlocked(b)) return go('#/'); accent(m.ch); return startSession(a === 'skip' ? 'skip' : 'node', C.pickQuestions(m.node, a === 'skip' ? 5 : 6, a === 'skip' ? 'skip' : ''), { node: m.node }); }
    if (a === 'review') return viewReview();
    if (a === 'review-run') { const qs = C.reviewQuestions(8); if (!qs.length) return go('#/review'); return startSession('review', qs, {}); }
    if (a === 'exam') return viewExamIntro(b);
    if (a === 'exam-run') { const ch = C.chapters.find((c) => c.id === b); if (!ch) return go('#/'); accent(ch); return startSession('exam', C.examQuestions(ch, 10), { ch }); }
    if (a === 'lab') return viewLab(b);
    if (a === 'me') return viewMe();
    if (a === 'challenge' || a === 'cert' || a === 'sheets') return Rewards.pages[a]();
    if (a === 'sheet') return Rewards.pages.sheet(b);
    if (a === 'explain') return b ? Explain.play(b) : Explain.hub();
    if (a === 'struct') return Struct.route(b, p[2], p[3]);
    if (a === 'cards') return Cards.hub();
    if (a === 'srs') return Cards.srs();
    if (a === 'profile') return Profile.page();
    if (a === 'bond') return viewLab('bondlab');
    if (a === 'pack') return Pack.route(b);
    if (a === 'flash') return Cards.flash(decodeURIComponent(b || ''));
    if (a === 'match') return Cards.match(decodeURIComponent(b || ''));
    if (a === 'about') return Extra.about();
    if (a === 'privacy') return Extra.privacy();
    if (a === 'account') return Extra.account();
    viewHome();
  }
  window.addEventListener('scroll', () => { const rp = $('#rp'); if (!rp) return; const el = document.querySelector('.learn'); if (!el) { rp.style.width = '0'; return; } const max = document.documentElement.scrollHeight - innerHeight; rp.style.width = (max > 0 ? Math.min(100, 100 * scrollY / max) : 0) + '%'; }, { passive: true });
  window.addEventListener('hashchange', route);
  window.addEventListener('DOMContentLoaded', () => { applyTheme(); route(); });
  window.UIKit = { S, view, topbar, setNav, toast, toastAch, rich, bar, go, ico, chs };
  window.UI = { route, t };
})();

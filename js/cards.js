// Revision games: flashcards and matching, built from each chapter's key terms plus symbol/ion/compound decks.
// Learning text is Bahasa Melayu; interface labels follow the EN/MS switch.
(function () {
  'use strict';
  const R = {
    en: {
      title: 'Flashcards & matching', desc: 'Quick revision: terms and definitions, symbols and names.', deck: 'Deck', dir: 'Direction',
      dAll: 'All key terms', dSym: 'Element symbols and names', dIon: 'Ions and formulae', dCmp: 'Compounds and formulae',
      fwdT: 'Term → definition', revT: 'Definition → term', fwdS: 'Symbol → name', revS: 'Name → symbol',
      flash: 'Flashcards', flashD: 'Flip the card, then mark whether you knew it.', match: 'Matching game', matchD: 'Pair every item with its partner against the clock.',
      cards: 'cards', show: 'Show answer', got: 'Got it', again: 'Again', left: 'left', done: 'Deck finished!', known: 'Known first time', total: 'Cards', xp: 'XP', retry: 'Study again', back: 'Back',
      tapFlip: 'Tap the card to flip it', time: 'Time', mistakes: 'Mistakes', round: 'Round', pairs: 'pairs', next: 'Next round', best: 'Best time', newBest: 'New best time!', stars: 'Rating',
      matchHint: 'Pick one item on the left, then its partner on the right.', matched: 'Matched', hubHome: 'Flashcards & matching', sessions: 'Sessions played', capNote: 'XP is limited to the first 5 rounds each day.', noDeck: 'This deck has no cards yet.'
    },
    ms: {
      title: 'Kad imbasan & padanan', desc: 'Ulang kaji pantas: istilah dan takrifan, simbol dan nama.', deck: 'Dek', dir: 'Arah',
      dAll: 'Semua istilah penting', dSym: 'Simbol dan nama unsur', dIon: 'Ion dan formula', dCmp: 'Sebatian dan formula',
      fwdT: 'Istilah → takrifan', revT: 'Takrifan → istilah', fwdS: 'Simbol → nama', revS: 'Nama → simbol',
      flash: 'Kad imbasan', flashD: 'Balikkan kad, kemudian tanda sama ada anda tahu.', match: 'Permainan padanan', matchD: 'Padankan setiap item dengan pasangannya melawan masa.',
      cards: 'kad', show: 'Tunjuk jawapan', got: 'Tahu', again: 'Ulang', left: 'berbaki', done: 'Dek selesai!', known: 'Tahu kali pertama', total: 'Kad', xp: 'XP', retry: 'Belajar semula', back: 'Kembali',
      tapFlip: 'Ketik kad untuk membaliknya', time: 'Masa', mistakes: 'Kesilapan', round: 'Pusingan', pairs: 'pasangan', next: 'Pusingan seterusnya', best: 'Masa terbaik', newBest: 'Masa terbaik baharu!', stars: 'Penilaian',
      matchHint: 'Pilih satu item di kiri, kemudian pasangannya di kanan.', matched: 'Dipadankan', hubHome: 'Kad imbasan & padanan', sessions: 'Sesi dimainkan', capNote: 'XP dihadkan kepada 5 pusingan pertama setiap hari.', noDeck: 'Dek ini belum ada kad.'
    }
  };
  const K = () => window.UIKit, C = () => window.Core, S = () => K().S();
  const L = () => (S().lang === 'ms' ? 'ms' : 'en'), r = (k) => R[L()][k] || R.en[k] || k;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rich = (s) => K().rich(s);
  const sub = (n) => '<sub>' + n + '</sub>', sup = (n) => '<sup>' + n + '</sup>';

  // ---------- decks ----------
  const EL = [['H', 'Hidrogen', 1], ['He', 'Helium', 2], ['Li', 'Litium', 3], ['Be', 'Berilium', 4], ['B', 'Boron', 5], ['C', 'Karbon', 6], ['N', 'Nitrogen', 7], ['O', 'Oksigen', 8], ['F', 'Fluorin', 9], ['Ne', 'Neon', 10],
    ['Na', 'Natrium', 11], ['Mg', 'Magnesium', 12], ['Al', 'Aluminium', 13], ['Si', 'Silikon', 14], ['P', 'Fosforus', 15], ['S', 'Sulfur', 16], ['Cl', 'Klorin', 17], ['Ar', 'Argon', 18], ['K', 'Kalium', 19], ['Ca', 'Kalsium', 20],
    ['Cr', 'Kromium', 24], ['Mn', 'Mangan', 25], ['Fe', 'Ferum', 26], ['Ni', 'Nikel', 28], ['Cu', 'Kuprum', 29], ['Zn', 'Zink', 30], ['Br', 'Bromin', 35], ['Ag', 'Argentum', 47], ['Sn', 'Stanum', 50], ['I', 'Iodin', 53], ['Ba', 'Barium', 56], ['Au', 'Aurum', 79], ['Hg', 'Merkuri', 80], ['Pb', 'Plumbum', 82]];
  const ION = [
    ['H' + sup('+'), 'Ion hidrogen'], ['Na' + sup('+'), 'Ion natrium'], ['K' + sup('+'), 'Ion kalium'], ['Ag' + sup('+'), 'Ion argentum'], ['NH' + sub(4) + sup('+'), 'Ion ammonium'],
    ['Mg' + sup('2+'), 'Ion magnesium'], ['Ca' + sup('2+'), 'Ion kalsium'], ['Zn' + sup('2+'), 'Ion zink'], ['Cu' + sup('2+'), 'Ion kuprum(II)'], ['Fe' + sup('2+'), 'Ion ferum(II)'], ['Pb' + sup('2+'), 'Ion plumbum(II)'],
    ['Al' + sup('3+'), 'Ion aluminium'], ['Fe' + sup('3+'), 'Ion ferum(III)'],
    ['Cl' + sup('−'), 'Ion klorida'], ['Br' + sup('−'), 'Ion bromida'], ['I' + sup('−'), 'Ion iodida'], ['OH' + sup('−'), 'Ion hidroksida'], ['NO' + sub(3) + sup('−'), 'Ion nitrat'], ['MnO' + sub(4) + sup('−'), 'Ion manganat(VII)'],
    ['O' + sup('2−'), 'Ion oksida'], ['S' + sup('2−'), 'Ion sulfida'], ['SO' + sub(4) + sup('2−'), 'Ion sulfat'], ['CO' + sub(3) + sup('2−'), 'Ion karbonat'], ['Cr' + sub(2) + 'O' + sub(7) + sup('2−'), 'Ion dikromat(VI)'], ['PO' + sub(4) + sup('3−'), 'Ion fosfat']];
  const CMP = [
    ['H' + sub(2) + 'O', 'Air'], ['H' + sub(2) + 'O' + sub(2), 'Hidrogen peroksida'], ['CO' + sub(2), 'Karbon dioksida'], ['SO' + sub(2), 'Sulfur dioksida'], ['NH' + sub(3), 'Ammonia'], ['CH' + sub(4), 'Metana'],
    ['HCl', 'Asid hidroklorik'], ['H' + sub(2) + 'SO' + sub(4), 'Asid sulfurik'], ['HNO' + sub(3), 'Asid nitrik'], ['CH' + sub(3) + 'COOH', 'Asid etanoik'],
    ['NaOH', 'Natrium hidroksida'], ['KOH', 'Kalium hidroksida'], ['Ca(OH)' + sub(2), 'Kalsium hidroksida'], ['NaCl', 'Natrium klorida'], ['NH' + sub(4) + 'Cl', 'Ammonium klorida'],
    ['Na' + sub(2) + 'CO' + sub(3), 'Natrium karbonat'], ['CaCO' + sub(3), 'Kalsium karbonat'], ['CuSO' + sub(4), 'Kuprum(II) sulfat'], ['AgNO' + sub(3), 'Argentum nitrat'], ['Pb(NO' + sub(3) + ')' + sub(2), 'Plumbum(II) nitrat'],
    ['KMnO' + sub(4), 'Kalium manganat(VII)'], ['MgO', 'Magnesium oksida'], ['ZnO', 'Zink oksida'], ['Al' + sub(2) + 'O' + sub(3), 'Aluminium oksida'], ['Fe' + sub(2) + 'O' + sub(3), 'Ferum(III) oksida']];

  function termsOf(ch) {
    const x = (window.KIMIA.extra || {})[ch.id]; const t = x && x.sheet && x.sheet.terms ? x.sheet.terms : [];
    return t.map((p, i) => ({ id: ch.id + ':' + i, f: p[0], b: p[1], term: true }));
  }
  function deckList() {
    const out = [{ id: 'terms', name: r('dAll'), icon: '📘' }];
    C().chapters.forEach((ch) => out.push({ id: 't:' + ch.id, name: 'Bab ' + ch.no + ' — ' + ch.title, icon: '📗' }));
    out.push({ id: 'sym', name: r('dSym'), icon: '⚛️' }, { id: 'ion', name: r('dIon'), icon: '➕' }, { id: 'cmp', name: r('dCmp'), icon: '🧪' });
    return out;
  }
  function items(id) {
    if (id === 'sym') return EL.map((e) => ({ id: 'sym:' + e[0], f: e[0], b: e[1], h: 'No. proton ' + e[2], sym: true }));
    if (id === 'ion') return ION.map((e, i) => ({ id: 'ion:' + i, f: e[0], b: e[1], sym: true }));
    if (id === 'cmp') return CMP.map((e, i) => ({ id: 'cmp:' + i, f: e[0], b: e[1], sym: true }));
    if (id === 'terms') { let a = []; C().chapters.forEach((ch) => { a = a.concat(termsOf(ch)); }); return a; }
    if (id.indexOf('t:') === 0) { const ch = C().chapters.find((c) => c.id === id.slice(2)); return ch ? termsOf(ch) : []; }
    return [];
  }
  const isSym = (id) => id === 'sym' || id === 'ion' || id === 'cmp';
  const deckName = (id) => { const d = deckList().find((x) => x.id === id); return d ? d.name : id; };
  const validDeck = (id) => !!deckList().find((x) => x.id === id);

  // ---------- persistent state (small, merge-safe) ----------
  function fc() {
    const s = S(); s.fc = s.fc || {}; const f = s.fc;
    if (typeof f.plays !== 'number') f.plays = 0; f.best = f.best || {}; f.xd = f.xd || { d: '', n: 0 }; if (f.dir !== 'rev') f.dir = 'fwd'; if (!f.deck) f.deck = 'terms';
    return f;
  }
  function xpCapped(n) {
    const f = fc(), d = C().dayKey(new Date()); if (f.xd.d !== d) f.xd = { d: d, n: 0 };
    if (f.xd.n >= 5) return 0; f.xd.n++; C().addXP(n); return n;
  }
  const shuffle = (a) => C().shuffle(a.slice());
  const dirLabels = (id) => (isSym(id) ? [r('fwdS'), r('revS')] : [r('fwdT'), r('revT')]);
  // front/back for current direction
  function faces(it, dir) { return dir === 'rev' ? { q: it.b, a: it.f, h: it.h || '' } : { q: it.f, a: it.b, h: it.h || '' }; }

  let timer = null, st = null;
  function stop() { if (timer) { clearInterval(timer); timer = null; } st = null; }
  window.addEventListener('hashchange', stop);

  // ---------- hub ----------
  function hub() {
    stop(); K().setNav('lab'); const f = fc(); if (!validDeck(f.deck)) f.deck = 'terms';
    const n = items(f.deck).length, dl = dirLabels(f.deck);
    const opts = deckList().map((d) => '<option value="' + d.id + '"' + (d.id === f.deck ? ' selected' : '') + '>' + d.icon + ' ' + esc(d.name) + '</option>').join('');
    K().view().innerHTML = K().topbar(r('title'), '#/') + '<div class="pad"><div class="card"><p class="muted">' + r('desc') + '</p>' +
      '<label class="fld"><b>' + r('deck') + '</b><select id="fdeck">' + opts + '</select></label>' +
      '<div class="between fdir"><b>' + r('dir') + '</b><div class="seg" role="group" aria-label="' + esc(r('dir')) + '"><button data-c="dir" data-v="fwd" class="' + (f.dir === 'fwd' ? 'on' : '') + '">' + dl[0] + '</button><button data-c="dir" data-v="rev" class="' + (f.dir === 'rev' ? 'on' : '') + '">' + dl[1] + '</button></div></div>' +
      '<p class="muted"><small id="fcount">' + n + ' ' + r('cards') + ' · ' + r('sessions') + ': ' + f.plays + '</small></p></div>' +
      (n ? '<a class="card cta" id="fgo" href="#/flash/' + encodeURIComponent(f.deck) + '"><div class="ctaic" style="--ac:#2f4a82">🗂️</div><div class="grow"><b>' + r('flash') + '</b><small>' + r('flashD') + '</small></div></a>' +
        '<a class="card cta" id="mgo" href="#/match/' + encodeURIComponent(f.deck) + '"><div class="ctaic" style="--ac:#7b4fd0">🧩</div><div class="grow"><b>' + r('match') + '</b><small>' + r('matchD') + '</small></div></a>' : '<div class="card"><p>' + r('noDeck') + '</p></div>') + '</div>';
  }
  function homeCard() {
    return '<a class="card cta" href="#/cards"><div class="ctaic" style="--ac:#7b4fd0">🗂️</div><div class="grow"><b>' + r('title') + '</b><small>' + r('desc') + '</small></div></a>';
  }

  // ---------- flashcards ----------
  function flashStart(id) {
    stop(); K().setNav('lab'); if (!validDeck(id)) return window.UIKit.go('#/cards');
    const f = fc(); f.deck = id; let list = shuffle(items(id)); if (list.length > 20) list = list.slice(0, 20); if (!list.length) return window.UIKit.go('#/cards');
    st = { kind: 'flash', id: id, q: list, total: list.length, first: 0, seen: {}, flipped: false };
    flashDraw();
  }
  function flashDraw() {
    const f = fc(), s = st, it = s.q[0], fa = faces(it, f.dir), left = s.q.length;
    const sym = isSym(s.id), cls = 'fcard' + (sym ? ' sym' : '') + (s.flipped ? ' flip' : '');
    K().view().innerHTML = K().topbar(deckName(s.id), '#/cards') + '<div class="pad fcwrap"><div class="between cmeta"><span>🗂️ ' + left + ' ' + r('left') + '</span><span>' + (s.total - left) + ' / ' + s.total + '</span></div>' + K().bar(Math.round(100 * (s.total - left) / s.total), 'ac') +
      '<button class="' + cls + '" data-k="flip" aria-live="polite" aria-label="' + esc(r('tapFlip')) + '"><span class="fq"' + (sym ? '' : ' lang="ms"') + '>' + rich(fa.q) + '</span>' +
      (s.flipped ? '<span class="fdiv"></span><span class="fa" lang="ms">' + rich(fa.a) + (fa.h ? '<small class="fh">' + esc(fa.h) + '</small>' : '') + '</span>' : '<span class="ftap">' + r('tapFlip') + '</span>') + '</button>' +
      (s.flipped ? '<div class="actions row fbtns"><button class="btn ghost" data-k="again">↻ ' + r('again') + '</button><button class="btn" data-k="got">✓ ' + r('got') + '</button></div>' : '<button class="btn wide" data-k="flip">' + r('show') + '</button>') + '</div>';
    const g = K().view().querySelector(s.flipped ? '[data-k="got"]' : '.btn.wide'); if (g) g.focus({ preventScroll: true });
  }
  function flashMark(ok) {
    const s = st; if (!s || s.kind !== 'flash') return; const it = s.q.shift();
    if (ok) { if (!s.seen[it.id]) s.first++; } else { s.seen[it.id] = 1; s.q.push(it); }
    s.flipped = false;
    if (!s.q.length) return flashEnd(); flashDraw();
  }
  function flashEnd() {
    const s = st, f = fc(); f.plays++; C().touchStreak(); const xp = xpCapped(10); C().save();
    K().view().innerHTML = K().topbar(deckName(s.id), '#/cards') + '<div class="pad"><div class="card center"><div class="big">🎉</div><h2>' + r('done') + '</h2><div class="stats3"><div><b>' + s.first + '/' + s.total + '</b><small>' + r('known') + '</small></div><div><b>+' + xp + '</b><small>' + r('xp') + '</small></div></div>' +
      (xp ? '' : '<p class="muted"><small>' + r('capNote') + '</small></p>') +
      '<button class="btn wide" data-k="restart" data-id="' + esc(s.id) + '">🗂️ ' + r('retry') + '</button><a class="btn ghost wide" href="#/cards">' + r('back') + '</a></div></div>';
    stopKeep();
  }
  function stopKeep() { if (timer) { clearInterval(timer); timer = null; } }

  // ---------- matching ----------
  function matchStart(id, pool, round, best) {
    stop(); K().setNav('lab'); if (!validDeck(id)) return window.UIKit.go('#/cards');
    const f = fc(); f.deck = id; const all = items(id); if (all.length < 3) return window.UIKit.go('#/cards');
    const n = Math.min(isSym(id) ? 6 : 5, all.length);
    let p = pool && pool.length >= n ? pool : shuffle(all); const pick = p.slice(0, n); p = p.slice(n);
    st = { kind: 'match', id: id, pairs: pick, pool: p, left: shuffle(pick.map((x, i) => i)), right: shuffle(pick.map((x, i) => i)), done: {}, sel: null, mist: 0, t0: Date.now(), round: (round || 0) + 1, over: false, secs: 0 };
    matchDraw(); timer = setInterval(tick, 500);
  }
  function tick() { const s = st; if (!s || s.over) return; s.secs = Math.floor((Date.now() - s.t0) / 1000); const e = document.getElementById('mtime'); if (e) e.textContent = fmt(s.secs); }
  const fmt = (n) => Math.floor(n / 60) + ':' + ('0' + (n % 60)).slice(-2);
  function tile(side, idx) {
    const s = st, f = fc(), it = s.pairs[idx], fa = faces(it, f.dir), txt = side === 'L' ? fa.q : fa.a;
    const on = s.done[idx], sel = s.sel && s.sel.side === side && s.sel.i === idx;
    return '<button class="mt' + (isSym(s.id) ? ' sym' : '') + (on ? ' ok' : '') + (sel ? ' sel' : '') + '" data-k="mt" data-side="' + side + '" data-i="' + idx + '"' + (on ? ' disabled' : '') + ' aria-pressed="' + (sel ? 'true' : 'false') + '" lang="ms">' + rich(txt) + '</button>';
  }
  function matchDraw() {
    const s = st, total = s.pairs.length, n = Object.keys(s.done).length;
    K().view().innerHTML = K().topbar(deckName(s.id), '#/cards') + '<div class="pad mwrap"><div class="between cmeta"><span>⏱️ <b id="mtime">' + fmt(s.secs) + '</b></span><span>' + r('round') + ' ' + s.round + ' · ' + n + '/' + total + '</span><span>❌ ' + s.mist + '</span></div>' + K().bar(Math.round(100 * n / total), 'ac') +
      '<p class="muted"><small>' + r('matchHint') + '</small></p><div class="mgrid" role="group"><div class="mcol">' + s.left.map((i) => tile('L', i)).join('') + '</div><div class="mcol">' + s.right.map((i) => tile('R', i)).join('') + '</div></div></div>';
  }
  function matchTap(side, i) {
    const s = st; if (!s || s.kind !== 'match' || s.over || s.done[i]) return;
    if (!s.sel || s.sel.side === side) { s.sel = { side: side, i: i }; return matchDraw(); }
    const a = s.sel; s.sel = null;
    if (a.i === i) { s.done[i] = 1; if (Object.keys(s.done).length === s.pairs.length) return matchEnd(); return matchDraw(); }
    s.mist++; matchDraw();
    const v = K().view(); [a.side + a.i, side + i].forEach((k) => { const el = v.querySelector('[data-side="' + k[0] + '"][data-i="' + k.slice(1) + '"]'); if (el) { el.classList.add('bad'); setTimeout(() => el.classList.remove('bad'), 450); } });
  }
  function matchEnd() {
    const s = st, f = fc(); s.over = true; stopKeep(); s.secs = Math.floor((Date.now() - s.t0) / 1000);
    const stars = s.mist === 0 ? 3 : s.mist <= 2 ? 2 : 1, key = s.id + '|' + f.dir, prev = f.best[key], isBest = !prev || s.secs < prev; if (isBest) f.best[key] = s.secs;
    f.plays++; C().touchStreak(); const xp = xpCapped(stars * 3); C().save();
    K().view().innerHTML = K().topbar(deckName(s.id), '#/cards') + '<div class="pad"><div class="card center"><div class="big">' + '⭐'.repeat(stars) + '</div><h2>' + r('matched') + '!</h2><div class="stats3"><div><b>' + fmt(s.secs) + '</b><small>' + r('time') + '</small></div><div><b>' + s.mist + '</b><small>' + r('mistakes') + '</small></div><div><b>+' + xp + '</b><small>' + r('xp') + '</small></div></div>' +
      '<p class="muted"><small>' + (isBest ? '🏆 ' + r('newBest') : r('best') + ': ' + fmt(f.best[key])) + '</small></p>' + (xp ? '' : '<p class="muted"><small>' + r('capNote') + '</small></p>') +
      '<button class="btn wide" data-k="mnext">🧩 ' + r('next') + '</button><a class="btn ghost wide" href="#/cards">' + r('back') + '</a></div></div>';
    st = { kind: 'matchend', id: s.id, pool: s.pool, round: s.round, over: true };
  }

  // ---------- events ----------
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-k],[data-c]'); if (!b) return;
    if (b.dataset.c === 'dir') { fc().dir = b.dataset.v; C().save(); return hub(); }
    const k = b.dataset.k;
    if (k === 'flip' && st && st.kind === 'flash') { st.flipped = !st.flipped; flashDraw(); }
    else if (k === 'got') flashMark(true); else if (k === 'again') flashMark(false);
    else if (k === 'restart') flashStart(b.dataset.id);
    else if (k === 'mt') matchTap(b.dataset.side, +b.dataset.i);
    else if (k === 'mnext' && st && st.kind === 'matchend') matchStart(st.id, st.pool, st.round);
  });
  document.addEventListener('change', (e) => {
    if (e.target && e.target.id === 'fdeck') { const f = fc(); f.deck = e.target.value; C().save(); hub(); }
  });

  window.Cards = { hub, homeCard, flash: flashStart, match: (id) => matchStart(id), strings: R, items, deckList, stop };
})();

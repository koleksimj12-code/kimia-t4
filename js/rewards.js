// Rewards & study aids: chapter badges, progress certificate, weekly goal, 60-second challenge,
// one-page formula/key-terms sheets, "common mistakes" lists and "why is this wrong?" explanations.
// Learning text (terms, mistakes, explanations) is Bahasa Melayu; interface labels follow the EN/MS switch.
(function () {
  'use strict';
  const R = {
    en: {
      badges: 'Chapter badges', bronze: 'Bronze', silver: 'Silver', gold: 'Gold',
      bronzeD: 'Every topic at Familiar (60%+)', silverD: 'Every topic Mastered', goldD: 'Chapter exam 80%+',
      weekly: 'Weekly goal', weeklyOff: 'Off', weeklyUnit: 'questions / week', weeklyDone: 'Weekly goal reached! +100 XP', weeklyOn: 'this week', weeklyHint: 'Set a goal that is realistic. The week runs Monday to Sunday.',
      cert: 'Progress certificate', certD: 'Download or print a certificate of your progress.', certName: 'Your name', certNamePh: 'Type your name', certDl: 'Download image', certPrint: 'Print', certNote: 'A personal progress certificate. It is not issued by KPM or any school.',
      challenge: '60-second challenge', challengeD: 'Quickfire true/false and multiple-choice. Answer as many as you can in 60 seconds.', scope: 'Questions from', scopeAll: 'All unlocked topics', start: 'Start', best: 'Best', plays: 'Plays', score: 'Score', combo: 'Combo', correctN: 'Correct', accuracy: 'Accuracy', newBest: 'New personal best!', again: 'Play again', home: 'Home', missed: 'Questions to revisit', answerIs: 'Answer', timeUp: 'Time is up!', tf: 'True / False', trueL: 'True', falseL: 'False', ready: 'Ready?', xpGain: 'XP earned', noQ: 'Not enough questions yet.',
      sheet: 'Formula & key-terms sheet', sheets: 'One-page sheets', sheetsD: 'A one-page summary for each chapter: key terms, formulas and exam tips.', dlPdf: 'Download PDF', print: 'Print', terms: 'Key terms', formulas: 'Formulas & rules', tips: 'Exam tips', openSheet: 'One-page sheet',
      mistakes: 'Common mistakes', wrong: 'Wrong', right: 'Right', whyYours: 'Why your choice is wrong', whyOthers: 'Why the other options are wrong', whyAll: 'Why is each option wrong?', yourChoice: 'Your choice',
      tools: 'Study tools', ach_weekly: 'Weekly winner', ach_blitz: 'Quickfire'
    },
    ms: {
      badges: 'Lencana bab', bronze: 'Gangsa', silver: 'Perak', gold: 'Emas',
      bronzeD: 'Semua topik tahap Biasa (60%+)', silverD: 'Semua topik Dikuasai', goldD: 'Peperiksaan bab 80%+',
      weekly: 'Sasaran mingguan', weeklyOff: 'Tutup', weeklyUnit: 'soalan / minggu', weeklyDone: 'Sasaran mingguan dicapai! +100 XP', weeklyOn: 'minggu ini', weeklyHint: 'Pilih sasaran yang munasabah. Minggu bermula Isnin hingga Ahad.',
      cert: 'Sijil kemajuan', certD: 'Muat turun atau cetak sijil kemajuan anda.', certName: 'Nama anda', certNamePh: 'Taip nama anda', certDl: 'Muat turun imej', certPrint: 'Cetak', certNote: 'Sijil kemajuan peribadi. Bukan dikeluarkan oleh KPM atau mana-mana sekolah.',
      challenge: 'Cabaran 60 saat', challengeD: 'Soalan benar/palsu dan aneka pilihan yang pantas. Jawab sebanyak mungkin dalam 60 saat.', scope: 'Soalan daripada', scopeAll: 'Semua topik yang dibuka', start: 'Mula', best: 'Terbaik', plays: 'Main', score: 'Skor', combo: 'Kombo', correctN: 'Betul', accuracy: 'Ketepatan', newBest: 'Rekod peribadi baharu!', again: 'Main lagi', home: 'Laman utama', missed: 'Soalan untuk disemak semula', answerIs: 'Jawapan', timeUp: 'Masa tamat!', tf: 'Benar / Palsu', trueL: 'Benar', falseL: 'Palsu', ready: 'Sedia?', xpGain: 'XP diperoleh', noQ: 'Belum cukup soalan.',
      sheet: 'Helaian rumus & istilah', sheets: 'Helaian satu halaman', sheetsD: 'Ringkasan satu halaman bagi setiap bab: istilah penting, rumus dan tip peperiksaan.', dlPdf: 'Muat turun PDF', print: 'Cetak', terms: 'Istilah penting', formulas: 'Rumus & peraturan', tips: 'Tip peperiksaan', openSheet: 'Helaian satu halaman',
      mistakes: 'Kesilapan lazim', wrong: 'Salah', right: 'Betul', whyYours: 'Mengapa pilihan anda salah', whyOthers: 'Mengapa pilihan lain salah', whyAll: 'Mengapa setiap pilihan salah?', yourChoice: 'Pilihan anda',
      tools: 'Alat belajar', ach_weekly: 'Juara mingguan', ach_blitz: 'Pantas'
    }
  };
  const K = () => window.UIKit, C = () => window.Core, S = () => K().S();
  const L = () => (S().lang === 'ms' ? 'ms' : 'en'), r = (k) => R[L()][k] || R.en[k] || k;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const X = (id) => (window.KIMIA.extra || {})[id] || null;
  const chapterOf = (qid) => { const m = /^b(\d+)n/.exec(qid); return m ? 'bab' + m[1] : null; };
  const THEMEC = { 1: '#0f766e', 2: '#1d5fa8', 3: '#4f46a5', 4: '#a85a0b', 5: '#a8264f', 6: '#237a45', 7: '#b4470f', 8: '#2f4a82' };

  // ---------------- chapter badges ----------------
  function tiers(ch) {
    const p = C().chapterProgress(ch), ex = S().exams[ch.id];
    return [p.done === ch.nodes.length, p.mastered === ch.nodes.length, !!(ex && ex.best >= 80)];
  }
  const medal = ['🥉', '🥈', '🥇'];
  function badgeRow(ch, big) {
    const t = tiers(ch);
    return '<span class="medals ' + (big ? 'big' : '') + '" role="group" aria-label="' + esc(r('badges')) + '">' + t.map((on, i) => '<span class="medal ' + (on ? 'on' : '') + '" title="' + esc(r(['bronze', 'silver', 'gold'][i]) + ': ' + r(['bronzeD', 'silverD', 'goldD'][i])) + '">' + (on ? medal[i] : '○') + '</span>').join('') + '</span>';
  }
  // award newly earned badges / weekly goal; returns nothing, shows toasts
  function after() {
    const s = S(); s.cb = s.cb || {}; const news = [];
    C().chapters.forEach((ch) => { const t = tiers(ch); s.cb[ch.id] = s.cb[ch.id] || {}; t.forEach((on, i) => { if (on && !s.cb[ch.id][i]) { s.cb[ch.id][i] = Date.now(); news.push(medal[i] + ' ' + r(['bronze', 'silver', 'gold'][i]) + ' · ' + esc(ch.title)); } }); });
    const wk = weekKey();
    if (s.wg > 0 && weekCount() >= s.wg && s.wgDone !== wk) { s.wgDone = wk; s.wgHit = true; C().addXP(100); news.push('🗓️ ' + r('weeklyDone')); }
    const ach = C().checkAch(false); C().save();
    news.forEach((h, i) => setTimeout(() => K().toast(h), 600 + i * 1700));
    if (ach.length) setTimeout(() => K().toastAch(ach), 600 + news.length * 1700);
  }

  // ---------------- weekly goal ----------------
  const monday = (d) => { d = new Date(d || Date.now()); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; };
  const weekKey = () => C().dayKey(monday());
  function weekCount() { const m = monday(), s = S(); let n = 0; for (let i = 0; i < 7; i++) { const d = new Date(m); d.setDate(m.getDate() + i); n += s.days[C().dayKey(d)] || 0; } return n; }
  function weeklyCard() {
    const s = S(); if (!(s.wg > 0)) return '';
    const n = weekCount(), pct = Math.min(100, Math.round(100 * n / s.wg));
    return '<div class="card wgoal"><div class="between"><b>🗓️ ' + r('weekly') + '</b><span>' + Math.min(n, s.wg) + ' / ' + s.wg + '</span></div>' + K().bar(pct, 'ac') + '<small class="muted">' + r('weeklyUnit') + ' · ' + r('weeklyOn') + (n >= s.wg ? ' ✅' : '') + '</small></div>';
  }
  function homeCards() {
    const c = S().chal || { best: 0 };
    return weeklyCard() + '<a class="card cta blitz" href="#/challenge"><div class="ctaic">⚡</div><div class="grow"><small>' + r('challengeD').split('.')[0] + '</small><b>' + r('challenge') + '</b><span class="go">' + (c.best ? r('best') + ': ' + c.best + ' · ' : '') + r('start') + ' ›</span></div></a>';
  }

  // ---------------- Me page block ----------------
  function meCards() {
    const s = S(), opts = [0, 30, 60, 100, 200];
    return '<h2>🏅 ' + r('badges') + '</h2><div class="card badges">' + C().chapters.map((ch) => '<div class="between brow" style="--ac:' + THEMEC[ch.no] + '"><span class="bn"><b class="bno">' + ch.no + '</b><span class="bt2">' + esc(ch.title) + '</span></span>' + badgeRow(ch) + '</div>').join('') +
      '<p class="muted"><small>🥉 ' + r('bronzeD') + ' · 🥈 ' + r('silverD') + ' · 🥇 ' + r('goldD') + '</small></p></div>' +
      '<h2>🛠️ ' + r('tools') + '</h2>' +
      '<a class="card cta" href="#/cert"><div class="ctaic" style="--ac:#a8791d">🎖️</div><div class="grow"><b>' + r('cert') + '</b><small>' + r('certD') + '</small></div></a>' +
      '<a class="card cta" href="#/sheets"><div class="ctaic" style="--ac:#2f4a82">📄</div><div class="grow"><b>' + r('sheets') + '</b><small>' + r('sheetsD') + '</small></div></a>' +
      '<a class="card cta" href="#/challenge"><div class="ctaic" style="--ac:#b4470f">⚡</div><div class="grow"><b>' + r('challenge') + '</b><small>' + (s.chal && s.chal.best ? r('best') + ': ' + s.chal.best : r('challengeD').split('.')[0]) + '</small></div></a>' +
      '<div class="card set"><div class="between"><span>🗓️ ' + r('weekly') + '</span></div><div class="seg wgseg" role="group" aria-label="' + esc(r('weekly')) + '">' + opts.map((o) => '<button data-wg="' + o + '" class="' + ((s.wg || 0) === o ? 'on' : '') + '">' + (o ? o : r('weeklyOff')) + '</button>').join('') + '</div><small class="muted">' + (s.wg ? s.wg + ' ' + r('weeklyUnit') + '. ' : '') + r('weeklyHint') + '</small></div>';
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-wg]'); if (!b) return; S().wg = +b.dataset.wg; C().save(); window.UI.route();
  });

  // ---------------- chapter page extras ----------------
  function chapterExtras(ch) {
    const x = X(ch.id), st = '--ac:' + THEMEC[ch.no] + ';';
    let h = '<div class="card chx" style="' + st + '"><div class="between"><b>🏅 ' + r('badges') + '</b>' + badgeRow(ch, true) + '</div>' +
      '<a class="btn ghost wide" href="#/sheet/' + ch.id + '">📄 ' + r('openSheet') + '</a></div>';
    if (x && x.mistakes && x.mistakes.length) h += '<details class="card mist" style="' + st + '"><summary>⚠️ ' + r('mistakes') + ' (' + x.mistakes.length + ')</summary><ul class="mlist">' + x.mistakes.map((m) => '<li><div class="mw"><span class="tag no">✗ ' + r('wrong') + '</span> ' + K().rich(m.w) + '</div><div class="mr"><span class="tag ok">✓ ' + r('right') + '</span> ' + K().rich(m.r) + '</div></li>').join('') + '</ul></details>';
    return h;
  }

  // ---------------- "why is this wrong?" ----------------
  function whyHTML(q, resp) {
    if (!q || q.t !== 'mcq') return '';
    const x = X(chapterOf(q.id)), w = x && x.why && x.why[q.id]; if (!w) return '';
    const R2 = K().rich; let h = '';
    if (typeof resp === 'number' && resp !== q.a && w[resp]) h += '<div class="why bad"><b>❌ ' + r('whyYours') + '</b><p><span class="wo">' + R2(q.o[resp]) + '</span> — ' + R2(w[resp]) + '</p></div>';
    const others = q.o.map((o, i) => i).filter((i) => i !== q.a && i !== resp && w[i]);
    if (others.length) h += '<details class="why-all"><summary>🔍 ' + r(typeof resp === 'number' && resp !== q.a ? 'whyOthers' : 'whyAll') + '</summary><ul class="pts">' + others.map((i) => '<li><b>' + R2(q.o[i]) + '</b> — ' + R2(w[i]) + '</li>').join('') + '</ul></details>';
    return h;
  }

  // ---------------- one-page sheets ----------------
  function sheetHTML(ch) {
    const x = X(ch.id); if (!x || !x.sheet) return '<p>—</p>'; const s = x.sheet, R2 = K().rich;
    const th = THEMEC[ch.no] || '#1f3a5f';
    return '<div class="sheetdoc" style="--sc:' + th + '"><header class="sh-h"><div><small>KIMIA TINGKATAN 4 · KSSM</small><h1>Bab ' + ch.no + ' — ' + esc(ch.title) + '</h1></div><div class="sh-b">' + ch.no + '</div></header>' +
      '<section><h2>Istilah penting</h2><div class="sh-terms">' + s.terms.map((t) => '<div class="sh-t"><b>' + R2(t[0]) + '</b> ' + R2(t[1]) + '</div>').join('') + '</div></section>' +
      ((s.formulas && s.formulas.length) ? '<section><h2>Rumus &amp; peraturan</h2><div class="sh-f">' + s.formulas.map((f) => '<div class="sh-r"><span class="fn">' + R2(f[0]) + '</span><span class="ff">' + R2(f[1]) + (f[2] ? '<br><span class="fx">' + R2(f[2]) + '</span>' : '') + '</span>' + '</div>').join('') + '</div></section>' : '') +
      ((s.tables && s.tables[0]) ? '<section><h2>' + R2(s.tables[0].title) + '</h2><table><thead><tr>' + s.tables[0].head.map((h) => '<th>' + R2(h) + '</th>').join('') + '</tr></thead><tbody>' + s.tables[0].rows.map((row) => '<tr>' + row.map((c) => '<td>' + R2(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></section>' : '') +
      '<section><h2>Tip peperiksaan</h2><ul>' + s.tips.map((t) => '<li>' + R2(t) + '</li>').join('') + '</ul></section>' +
      '<footer>Kimia T4 · bahan belajar tidak rasmi berdasarkan DSKP Kimia Tingkatan 4 KSSM · semak dengan buku teks dan guru</footer></div>';
  }
  function sheetPage(id) {
    const ch = C().chapters.find((c) => c.id === id); if (!ch) return K().go('#/sheets');
    K().setNav('learn'); document.body.classList.add('sheetmode');
    K().view().innerHTML = K().topbar(r('sheet'), '#/sheets') + '<div class="pad sheetwrap"><div class="actions row noprint"><a class="btn" href="assets/sheets/' + ch.id + '.pdf" download target="_blank" rel="noopener">⬇️ ' + r('dlPdf') + '</a><button class="btn ghost" data-r="print">🖨️ ' + r('print') + '</button></div>' + sheetHTML(ch) + '</div>';
  }
  function sheetsPage() {
    K().setNav('learn');
    K().view().innerHTML = K().topbar(r('sheets'), '#/me') + '<div class="pad"><p class="muted">' + r('sheetsD') + '</p>' + C().chapters.map((ch) => '<a class="card cta" style="--ac:' + THEMEC[ch.no] + '" href="#/sheet/' + ch.id + '"><div class="ctaic">' + K().ico(ch) + '</div><div class="grow"><small class="bno">Bab ' + ch.no + '</small><b>' + esc(ch.title) + '</b><span class="go">' + r('openSheet') + ' ›</span></div></a>').join('') + '</div>';
  }
  function printWith(css, cls) { const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); if (cls) document.body.classList.add(cls); const done = () => { st.remove(); if (cls) document.body.classList.remove(cls); window.removeEventListener('afterprint', done); }; window.addEventListener('afterprint', done); window.print(); }

  // ---------------- certificate ----------------
  function stats() {
    const cs = C().chapters, nodes = cs.reduce((a, c) => a + c.nodes.length, 0), mastered = cs.reduce((a, c) => a + C().chapterProgress(c).mastered, 0), done = cs.reduce((a, c) => a + C().chapterProgress(c).done, 0), s = S();
    return { nodes, mastered, done, lv: C().levelOf(s.xp), xp: s.xp, acc: s.stats.answered ? Math.round(100 * s.stats.correct / s.stats.answered) : 0, answered: s.stats.answered, pct: Math.round(100 * done / nodes) };
  }
  function drawCert(cv, name) {
    const W = 1600, H = 1131, g = cv.getContext('2d'), st = stats(); cv.width = W; cv.height = H;
    g.fillStyle = '#fffdf7'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#1f3a5f'; g.lineWidth = 14; g.strokeRect(40, 40, W - 80, H - 80); g.strokeStyle = '#c59a2a'; g.lineWidth = 4; g.strokeRect(66, 66, W - 132, H - 132);
    const ctr = (txt, y, font, col) => { g.font = font; g.fillStyle = col; g.textAlign = 'center'; g.fillText(txt, W / 2, y); };
    const sans = '"Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif', serif = 'Georgia, "Times New Roman", serif';
    ctr('KIMIA TINGKATAN 4 · KSSM', 170, '600 34px ' + sans, '#4a5a73');
    ctr('Sijil Kemajuan', 262, 'bold 100px ' + serif, '#1f3a5f');
    g.fillStyle = '#c59a2a'; g.fillRect(W / 2 - 120, 296, 240, 5);
    ctr('dengan bangganya diberikan kepada', 372, 'italic 34px ' + serif, '#4a5a73');
    let nm = (name || 'Pelajar').trim() || 'Pelajar', fs = 96; do { g.font = 'bold ' + fs + 'px ' + serif; fs -= 4; } while (g.measureText(nm).width > W - 360 && fs > 36);
    ctr(nm, 490, 'bold ' + (fs + 4) + 'px ' + serif, '#14223a'); g.fillStyle = '#14223a'; g.fillRect(260, 512, W - 520, 2);
    ctr('atas kemajuan dalam pembelajaran Kimia Tingkatan 4', 580, '34px ' + sans, '#33415c');
    const items = [['Tahap', st.lv], ['XP', st.xp], ['Topik dikuasai', st.mastered + '/' + st.nodes], ['Ketepatan', st.acc + '%']], bw = 300, gap = 30, x0 = (W - (items.length * bw + (items.length - 1) * gap)) / 2;
    items.forEach((it, i) => { const x = x0 + i * (bw + gap); g.fillStyle = '#eef3f9'; g.fillRect(x, 625, bw, 130); g.fillStyle = '#1f3a5f'; g.textAlign = 'center'; g.font = 'bold 56px ' + sans; g.fillText(String(it[1]), x + bw / 2, 696); g.fillStyle = '#4a5a73'; g.font = '26px ' + sans; g.fillText(it[0], x + bw / 2, 737); });
    // chapter badges
    const cs = C().chapters, cw = 150, cx0 = (W - cs.length * cw) / 2; ctr('Lencana bab', 818, '600 28px ' + sans, '#4a5a73');
    cs.forEach((ch, i) => { const t = tiers(ch), n = t.filter(Boolean).length, cx = cx0 + i * cw + cw / 2, cy = 890, col = [ '#c9ccd3', '#b08d57', '#aab2bd', '#d4a017'][n];
      g.beginPath(); g.arc(cx, cy, 46, 0, 7); g.fillStyle = n ? col : '#eef0f3'; g.fill(); g.lineWidth = 6; g.strokeStyle = n ? '#7a5c12' : '#c9ccd3'; g.stroke();
      g.fillStyle = n ? '#fff' : '#8a93a3'; g.font = 'bold 44px ' + sans; g.textAlign = 'center'; g.fillText(String(ch.no), cx, cy + 15); g.fillStyle = '#4a5a73'; g.font = '22px ' + sans; g.fillText(['—', 'Gangsa', 'Perak', 'Emas'][n], cx, cy + 82); });
    const d = new Date(), months = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
    g.textAlign = 'left'; g.fillStyle = '#4a5a73'; g.font = '26px ' + sans; g.fillText(d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear(), 120, H - 100);
    g.textAlign = 'right'; g.fillText('Sijil peribadi tidak rasmi · bukan dikeluarkan oleh KPM atau sekolah', W - 120, H - 100);
  }
  function certPage() {
    K().setNav('me'); const s = S();
    K().view().innerHTML = K().topbar(r('cert'), '#/me') + '<div class="pad"><div class="card"><label class="fld"><b>' + r('certName') + '</b><input id="cname" type="text" maxlength="40" autocomplete="name" placeholder="' + esc(r('certNamePh')) + '" value="' + esc(s.name || '') + '"></label><canvas id="certcv" class="certcv" aria-label="' + esc(r('cert')) + '"></canvas>' +
      '<div class="actions row"><button class="btn" data-r="dlcert">⬇️ ' + r('certDl') + '</button><button class="btn ghost" data-r="printcert">🖨️ ' + r('certPrint') + '</button></div><p class="muted"><small>' + r('certNote') + '</small></p></div></div>';
    const cv = document.getElementById('certcv'), inp = document.getElementById('cname'); drawCert(cv, s.name);
    inp.addEventListener('input', () => { drawCert(cv, inp.value); }); inp.addEventListener('change', () => { S().name = inp.value.trim(); C().save(); });
  }

  // ---------------- 60-second challenge ----------------
  let ch = null, timerId = null;
  function stopChallenge() { if (timerId) { clearInterval(timerId); timerId = null; } ch = null; }
  function pool(scope) {
    const cs = C().chapters; let list = [];
    cs.forEach((c) => { if (scope !== 'all' && c.id !== scope) return; c.nodes.forEach((n) => { if (scope === 'all' && !(S().openAll || C().nodeUnlocked(n.id))) return; n.questions.forEach((q) => { if (q.t === 'mcq' || q.t === 'tf') list.push(q); }); }); });
    if (list.length < 15 && scope === 'all') { list = []; cs.forEach((c) => c.nodes.forEach((n) => n.questions.forEach((q) => { if (q.t === 'mcq' || q.t === 'tf') list.push(q); }))); }
    return C().shuffle(list.slice());
  }
  function challengeIntro() {
    stopChallenge(); K().setNav('practise'); const c = S().chal || { best: 0, plays: 0 };
    K().view().innerHTML = K().topbar(r('challenge'), '#/') + '<div class="pad"><div class="card blitzcard"><div class="big center">⚡</div><p>' + r('challengeD') + '</p><div class="stats3"><div><b>' + (c.best || 0) + '</b><small>' + r('best') + '</small></div><div><b>' + (c.plays || 0) + '</b><small>' + r('plays') + '</small></div></div>' +
      '<label class="fld"><b>' + r('scope') + '</b><select id="cscope"><option value="all">' + r('scopeAll') + '</option>' + C().chapters.map((x) => '<option value="' + x.id + '">Bab ' + x.no + ' — ' + esc(x.title) + '</option>').join('') + '</select></label><button class="btn wide" data-r="cstart">⚡ ' + r('start') + '</button></div></div>';
  }
  function challengeStart() {
    const sc = document.getElementById('cscope').value, qs = pool(sc); if (qs.length < 5) { K().toast(r('noQ')); return; }
    ch = { qs, i: 0, score: 0, right: 0, tried: 0, combo: 0, maxCombo: 0, miss: [], t0: Date.now(), left: 60, lock: false, scope: sc };
    challengeQ(); timerId = setInterval(tick, 100);
  }
  function tick() {
    if (!ch) return; ch.left = Math.max(0, 60 - (Date.now() - ch.t0) / 1000); const b = document.getElementById('ctime'), n = document.getElementById('csec');
    if (b) { b.style.width = (ch.left / 60 * 100) + '%'; b.classList.toggle('low', ch.left < 10); } if (n) n.textContent = Math.ceil(ch.left);
    if (ch.left <= 0) challengeEnd();
  }
  function challengeQ() {
    if (!ch) return; if (ch.i >= ch.qs.length) { ch.qs = ch.qs.concat(C().shuffle(pool(ch.scope))); }
    const q = ch.qs[ch.i], o = q.t === 'mcq' ? C().shuffle(q.o.map((t, i) => ({ t, i }))) : [{ t: r('trueL'), i: true }, { t: r('falseL'), i: false }]; ch.cur = { q, o, ans: null };
    K().view().innerHTML = '<header class="top"><a class="back" href="#/" aria-label="✕">✕</a><div class="grow"><div class="bar timebar"><i id="ctime" style="width:' + (ch.left / 60 * 100) + '%"></i></div></div><b class="qn"><span id="csec">' + Math.ceil(ch.left) + '</span>s</b></header>' +
      '<div class="pad qwrap"><div class="between cmeta"><span>⚡ ' + r('score') + ' <b id="cscore">' + ch.score + '</b></span><span>🔥 ' + r('combo') + ' <b id="ccombo">' + ch.combo + '</b></span></div><div class="qtext">' + K().rich(q.q) + '</div><div class="opts' + (q.t === 'tf' ? ' tfopts' : '') + '">' + o.map((x, k) => '<button class="opt" data-r="copt" data-k="' + k + '">' + K().rich(x.t) + '</button>').join('') + '</div><div id="cfb" class="cfb"></div></div>';
  }
  function challengeAnswer(k) {
    if (!ch || ch.lock) return; const cur = ch.cur, q = cur.q, x = cur.o[k], ok = q.t === 'mcq' ? x.i === q.a : x.i === q.a; ch.lock = true; ch.tried++;
    document.querySelectorAll('.opt').forEach((b, i) => { b.disabled = true; const v = cur.o[i].i; if (v === q.a) b.classList.add('right'); else if (i === k) b.classList.add('wrong'); });
    C().recordAnswer(q.id, ok, false);
    if (ok) { ch.right++; ch.combo++; ch.maxCombo = Math.max(ch.maxCombo, ch.combo); ch.score += 1 + Math.floor((ch.combo - 1) / 5); }
    else { ch.combo = 0; ch.miss.push({ q, resp: x.i }); }
    const sEl = document.getElementById('cscore'), cEl = document.getElementById('ccombo'); if (sEl) sEl.textContent = ch.score; if (cEl) cEl.textContent = ch.combo;
    const fb = document.getElementById('cfb'); if (fb) fb.innerHTML = ok ? '<span class="okc">✓</span>' : '<span class="noc">✗ ' + r('answerIs') + ': ' + K().rich(q.t === 'mcq' ? q.o[q.a] : (q.a ? r('trueL') : r('falseL'))) + '</span>';
    setTimeout(() => { if (!ch) return; ch.lock = false; ch.i++; challengeQ(); }, ok ? 350 : 1200);
  }
  function challengeEnd() {
    if (!ch) return; const c = ch; clearInterval(timerId); timerId = null; ch = null;
    const s = S(); s.chal = s.chal || { best: 0, plays: 0 }; const isBest = c.score > s.chal.best; s.chal.best = Math.max(s.chal.best, c.score); s.chal.plays++;
    const xp = Math.min(60, c.score * 3); C().addXP(xp); s.stats.sessions++; C().touchStreak(); C().save(); after();
    const acc = c.tried ? Math.round(100 * c.right / c.tried) : 0;
    K().view().innerHTML = '<div class="pad center"><div class="big">' + (isBest && c.score > 0 ? '🏆' : '⚡') + '</div><h2>' + r('timeUp') + '</h2>' + (isBest && c.score > 0 ? '<p class="newbest">' + r('newBest') + '</p>' : '') +
      '<div class="stats3"><div><b>' + c.score + '</b><small>' + r('score') + '</small></div><div><b>' + c.right + '/' + c.tried + '</b><small>' + r('correctN') + '</small></div><div><b>+' + xp + '</b><small>' + r('xpGain') + '</small></div></div><p class="muted">' + r('accuracy') + ' ' + acc + '% · ' + r('best') + ' ' + s.chal.best + '</p>' +
      '<div class="actions row"><a class="btn" href="#/challenge">⚡ ' + r('again') + '</a><a class="btn ghost" href="#/">' + r('home') + '</a></div>' +
      (c.miss.length ? '<h3 class="left">' + r('missed') + '</h3>' + c.miss.slice(0, 12).map((m) => '<details class="card rv no left"><summary>✗ ' + K().rich(m.q.q).replace(/<[^>]*>/g, ' ').slice(0, 90) + '…</summary><div class="qtext">' + K().rich(m.q.q) + '</div><p><small>' + r('answerIs') + '</small><br>' + K().rich(m.q.t === 'mcq' ? m.q.o[m.q.a] : (m.q.a ? r('trueL') : r('falseL'))) + '</p><p>' + K().rich(m.q.e || '') + '</p>' + whyHTML(m.q, m.resp) + '</details>').join('') : '') + '</div>';
  }

  // ---------------- events ----------------
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-r]'); if (!b) return; const a = b.dataset.r;
    if (a === 'cstart') challengeStart(); else if (a === 'copt') challengeAnswer(+b.dataset.k);
    else if (a === 'print') printWith('@page{size:A4;margin:9mm}');
    else if (a === 'printcert') printWith('@page{size:A4 landscape;margin:0}', 'certmode');
    else if (a === 'dlcert') { const cv = document.getElementById('certcv'); if (cv.toBlob) cv.toBlob((bl) => { const u = URL.createObjectURL(bl), l = document.createElement('a'); l.href = u; l.download = 'sijil-kimia-t4.png'; l.click(); setTimeout(() => URL.revokeObjectURL(u), 3000); }); }
  });
  window.addEventListener('hashchange', () => { stopChallenge(); });
  function leave() { document.body.classList.remove('sheetmode'); }

  window.Rewards = { sheetHTML, weeklyCard, after, homeCards, meCards, chapterExtras, whyHTML, badgeRow, leave, stopChallenge, pages: { challenge: challengeIntro, cert: certPage, sheets: sheetsPage, sheet: sheetPage }, strings: R };
})();

// Revision packs: build a printable (or downloadable, offline) summary from chosen chapters, plus the offline-status card.
// Interface text follows EN/MS; the pack content is Bahasa Melayu.
(function () {
  'use strict';
  const K = () => window.UIKit, C = () => window.Core;
  const tr = (en, ms) => (K().S().lang === 'ms' ? ms : en);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rich = (s) => K().rich(s);
  const PK = 'kimiaT4:pack';
  let opt = { ch: null, goals: true, sheets: true, ref: true, weak: true }, built = '';
  try { const o = JSON.parse(localStorage.getItem(PK)); if (o && typeof o === 'object') opt = Object.assign(opt, o); } catch (e) { /* defaults */ }
  const saveOpt = () => { try { localStorage.setItem(PK, JSON.stringify(opt)); } catch (e) { /* ignore */ } };
  const chosen = () => { const all = C().chapters.map((c) => c.id); return (opt.ch && opt.ch.length ? opt.ch : all).filter((id) => all.indexOf(id) >= 0); };

  function ansText(q) {
    if (q.t === 'mcq') return rich(q.o[q.a]); if (q.t === 'tf') return q.a ? 'Betul' : 'Salah'; if (q.t === 'fill') return esc(q.a[0]); if (q.t === 'num') return esc(q.a + (q.u ? ' ' + q.u : ''));
    return '';
  }
  function weakList(ids) {
    const s = C().S; let out = [];
    Object.keys(s.cards).forEach((id) => { const c = s.cards[id], m = C().qMap[id]; if (!m || ids.indexOf(m.ch.id) < 0 || !c.seen) return; if (c.box <= 1 && c.right < c.seen) out.push({ q: m.q, ch: m.ch, miss: c.seen - c.right, box: c.box }); });
    out = out.filter((x) => ['mcq', 'tf', 'fill', 'num'].indexOf(x.q.t) >= 0);
    return out;
  }
  function refTables() {
    const t = (title, id) => { const it = window.Cards ? Cards.items(id) : []; return '<section class="pk-ref"><h3>' + title + '</h3><div class="pk-grid">' + it.map((x) => '<div><b>' + rich(x.f) + '</b> ' + esc(x.b) + '</div>').join('') + '</div></section>'; };
    return '<section class="pk-sec"><h2>Rujukan pantas</h2>' + t('Simbol unsur', 'sym') + t('Ion dan formula', 'ion') + t('Sebatian dan formula', 'cmp') + '</section>';
  }
  function build() {
    const ids = chosen(), chs = C().chapters.filter((c) => ids.indexOf(c.id) >= 0), name = C().S.name;
    let h = '<div class="packdoc"><header class="pk-h"><small>KIMIA TINGKATAN 4 · KSSM</small><h1>Pek ulang kaji' + (name ? ' · ' + esc(name) : '') + '</h1><p>' + chs.map((c) => 'Bab ' + c.no).join(', ') + ' · ' + C().dayKey() + '</p></header>';
    chs.forEach((ch) => {
      h += '<section class="pk-ch">';
      if (opt.sheets && window.Rewards && Rewards.sheetHTML) h += Rewards.sheetHTML(ch); else h += '<h2>Bab ' + ch.no + ' — ' + esc(ch.title) + '</h2>';
      if (opt.goals) h += '<div class="pk-goals"><h3>Objektif pembelajaran Bab ' + ch.no + '</h3>' + ch.nodes.map((n) => '<h4>' + rich(n.title) + '</h4><ul>' + n.goals.map((g) => '<li>' + rich(g) + '</li>').join('') + '</ul>').join('') + '</div>';
      h += '</section>';
    });
    if (opt.ref) h += refTables();
    if (opt.weak) {
      const w = weakList(ids).sort((a, b) => b.miss - a.miss).slice(0, 30);
      h += '<section class="pk-sec pk-weak"><h2>Soalan yang perlu saya ulang' + (name ? ' (' + esc(name) + ')' : '') + '</h2>' + (w.length ? '<ol>' + w.map((x) => '<li><div class="qtext">' + rich(x.q.q) + '</div><div class="pk-a"><b>Jawapan:</b> ' + ansText(x.q) + '</div><div class="pk-e">' + rich(x.q.e || '') + '</div></li>').join('') + '</ol>' : '<p>Tiada lagi. Soalan yang anda jawab salah akan muncul di sini.</p>') + '</section>';
    }
    return h + '<footer class="pk-f">Kimia T4 · bahan belajar tidak rasmi berdasarkan DSKP Kimia Tingkatan 4 KSSM · semak dengan buku teks dan guru</footer></div>';
  }
  function route() {
    K().setNav('learn'); document.body.classList.remove('packmode'); const ids = chosen();
    const chk = (k, label) => '<label class="between"><span>' + label + '</span><input type="checkbox" data-pk="opt" data-k="' + k + '"' + (opt[k] ? ' checked' : '') + '></label>';
    K().view().innerHTML = K().topbar(tr('Revision packs', 'Pek ulang kaji'), '#/me') + '<div class="pad"><div class="card"><p class="muted">' + tr('Make a printable summary from the chapters you choose. Save it as a PDF, print it, or download one file that opens offline on any device.', 'Hasilkan ringkasan boleh cetak daripada bab pilihan anda. Simpan sebagai PDF, cetak, atau muat turun satu fail yang boleh dibuka luar talian pada mana-mana peranti.') + '</p>' +
      '<h3>' + tr('Chapters', 'Bab') + '</h3><div class="vlind">' + C().chapters.map((c) => '<button type="button" class="chip' + (ids.indexOf(c.id) >= 0 ? ' on' : '') + '" data-pk="ch" data-id="' + c.id + '">Bab ' + c.no + '</button>').join('') + '<button type="button" class="chip sm" data-pk="all">' + tr('All', 'Semua') + '</button></div>' +
      '<h3>' + tr('Include', 'Termasuk') + '</h3>' + chk('sheets', tr('Key terms, formulas and exam tips', 'Istilah penting, rumus dan tip peperiksaan')) + chk('goals', tr('Learning objectives per topic', 'Objektif pembelajaran setiap topik')) + chk('ref', tr('Symbols, ions and compounds reference', 'Rujukan simbol, ion dan sebatian')) + chk('weak', tr('My weak questions with answers', 'Soalan lemah saya dengan jawapan')) +
      '<div class="actions row"><button class="btn" data-pk="build">📄 ' + tr('Build my pack', 'Bina pek saya') + '</button></div></div><div id="pkOut"></div></div>';
    if (built) show();
  }
  function show() {
    const out = document.getElementById('pkOut'); if (!out) return;
    out.innerHTML = '<div class="actions row noprint"><button class="btn" data-pk="print">🖨️ ' + tr('Print or save as PDF', 'Cetak atau simpan sebagai PDF') + '</button><button class="btn ghost" data-pk="dl">⬇️ ' + tr('Download offline file', 'Muat turun fail luar talian') + '</button></div>' + built;
    out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function printNow() { document.body.classList.add('packmode'); const done = () => { document.body.classList.remove('packmode'); window.removeEventListener('afterprint', done); }; window.addEventListener('afterprint', done); window.print(); }
  function download() {
    fetch('css/style.css').then((r) => r.text()).then((css) => {
      const doc = '<!doctype html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kimia T4 - Pek ulang kaji</title><style>' + css + '</style></head><body class="packmode standalone"><div class="pad">' + built + '</div></body></html>';
      const b = new Blob([doc], { type: 'text/html' }), u = URL.createObjectURL(b), l = document.createElement('a'); l.href = u; l.download = 'kimia-t4-pek-ulang-kaji-' + C().dayKey() + '.html'; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 3000);
      K().toast('✅ ' + tr('Saved. Open it any time, even without internet.', 'Disimpan. Buka bila-bila masa, walaupun tanpa internet.'));
    }).catch(() => K().toast('⚠️ ' + tr('Could not create the file. Try Print instead.', 'Tidak dapat mencipta fail. Cuba Cetak.')));
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pk]'); if (!b) return; const a = b.dataset.pk;
    if (a === 'ch') { let ids = chosen().slice(); const i = ids.indexOf(b.dataset.id); if (i >= 0) ids.splice(i, 1); else ids.push(b.dataset.id); if (!ids.length) ids = [b.dataset.id]; opt.ch = ids; saveOpt(); built = ''; route(); }
    else if (a === 'all') { opt.ch = null; saveOpt(); built = ''; route(); }
    else if (a === 'build') { built = build(); show(); }
    else if (a === 'print') printNow();
    else if (a === 'dl') download();
    else if (a === 'upd') { navigator.serviceWorker && navigator.serviceWorker.getRegistration().then((r) => { if (r) { r.update().then(() => K().toast('✅ ' + tr('Checked. You have the latest files.', 'Disemak. Anda mempunyai fail terkini.'))); } else K().toast(tr('Offline files install after the first visit online.', 'Fail luar talian dipasang selepas lawatan pertama dalam talian.')); }); }
  });
  document.addEventListener('change', (e) => { const b = e.target; if (b && b.dataset && b.dataset.pk === 'opt') { opt[b.dataset.k] = b.checked; saveOpt(); built = ''; const out = document.getElementById('pkOut'); if (out) out.innerHTML = ''; } });

  // ---------- offline status ----------
  function offlineCard() {
    return '<h2>📴 ' + tr('Works offline', 'Berfungsi luar talian') + '</h2><div class="card pfsafe" id="offCard"><p class="muted" id="offTxt">' + tr('Checking offline files…', 'Menyemak fail luar talian…') + '</p><div class="actions row"><button class="btn ghost" data-pk="upd">🔄 ' + tr('Check for updates', 'Semak kemas kini') + '</button><a class="btn ghost" href="#/pack">📄 ' + tr('Revision packs', 'Pek ulang kaji') + '</a></div></div>';
  }
  function fillOffline() {
    const el = document.getElementById('offTxt'); if (!el) return;
    if (!('caches' in window) || !('serviceWorker' in navigator)) { el.textContent = tr('This browser cannot save offline files. Use Download offline file in a revision pack.', 'Pelayar ini tidak dapat menyimpan fail luar talian. Gunakan Muat turun fail luar talian dalam pek ulang kaji.'); return; }
    caches.keys().then((ks) => { const k = ks.filter((x) => /^kimia-t4-/.test(x))[0]; if (!k) { el.textContent = '⚠️ ' + tr('Not saved for offline use yet. Stay online for a moment, then reopen the app.', 'Belum disimpan untuk guna luar talian. Kekal dalam talian seketika, kemudian buka semula aplikasi.'); return; } return caches.open(k).then((c) => c.keys()).then((l) => { el.innerHTML = '✅ ' + tr('Ready offline: ', 'Sedia luar talian: ') + '<b>' + l.length + '</b> ' + tr('files saved on this device. Lessons, labs, games and quizzes work without internet.', 'fail disimpan pada peranti ini. Pelajaran, makmal, permainan dan kuiz berfungsi tanpa internet.') + ' <small class="muted">(' + (window.APP_VERSION || '') + ')</small>'; }); }).catch(() => { el.textContent = '—'; });
  }
  window.addEventListener('hashchange', () => setTimeout(fillOffline, 50));
  window.addEventListener('load', () => setTimeout(fillOffline, 300));
  window.addEventListener('offline', () => K().toast('📴 ' + tr('You are offline. Everything still works.', 'Anda luar talian. Semuanya masih berfungsi.')));
  window.addEventListener('online', () => K().toast('🌐 ' + tr('Back online.', 'Kembali dalam talian.')));
  function card() { return '<a class="card cta" href="#/pack"><div class="ctaic" style="--ac:#2f4a82">🖨️</div><div class="grow"><b>' + tr('Revision packs', 'Pek ulang kaji') + '</b><small>' + tr('Print or download a summary of the chapters you choose, plus your weak questions.', 'Cetak atau muat turun ringkasan bab pilihan, serta soalan lemah anda.') + '</small></div></a>'; }
  window.Pack = { route, offlineCard, card, fillOffline };
})();

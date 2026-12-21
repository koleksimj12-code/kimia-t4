// Bonding comparison lab: run virtual tests on ionic and covalent substances, sort the properties, and solve a mystery substance.
// UI chrome follows the app language; chemistry content stays in Bahasa Melayu. Registers Sims.bondlab.
(function () {
  'use strict';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lang = () => (window.UIKit && UIKit.S().lang) || 'en';
  const tr = (en, ms) => (lang() === 'ms' ? ms : en);
  const isDone = (k) => !!(window.Core && Core.S.ex.done[k]);
  const once = (key, xp, msg) => { const C = window.Core; if (!C || C.S.ex.done[key]) return 0; C.S.ex.done[key] = 1; C.addXP(xp); C.touchStreak(); C.save(); if (window.UIKit) UIKit.toast('🔗 ' + msg + ' +' + xp + ' XP'); return xp; };

  const SUB = [
    { id: 'nacl', ion: true, n: 'Natrium klorida', f: 'NaCl', mp: 801, bp: 1413, rt: 'pepejal', cs: 0, cm: 1, ca: 1, sw: 1, so: 0, col: '#e8eef5' },
    { id: 'cacl2', ion: true, n: 'Kalsium klorida', f: 'CaCl₂', mp: 772, bp: 1935, rt: 'pepejal', cs: 0, cm: 1, ca: 1, sw: 1, so: 0, col: '#e8eef5' },
    { id: 'kbr', ion: true, n: 'Kalium bromida', f: 'KBr', mp: 734, bp: 1435, rt: 'pepejal', cs: 0, cm: 1, ca: 1, sw: 1, so: 0, col: '#e8eef5' },
    { id: 'naph', ion: false, n: 'Naftalena', f: 'C₁₀H₈', mp: 80, bp: 218, rt: 'pepejal', cs: 0, cm: 0, ca: 0, sw: 0, so: 1, col: '#f3efe2' },
    { id: 'sulf', ion: false, n: 'Sulfur', f: 'S₈', mp: 115, bp: 445, rt: 'pepejal', cs: 0, cm: 0, ca: 0, sw: 0, so: 1, col: '#f2dc4a' },
    { id: 'ccl4', ion: false, n: 'Tetraklorometana', f: 'CCl₄', mp: -23, bp: 77, rt: 'cecair', cs: 0, cm: 0, ca: 0, sw: 0, so: 1, col: '#e9f1e6' },
    { id: 'etoh', ion: false, n: 'Etanol', f: 'C₂H₅OH', mp: -114, bp: 78, rt: 'cecair', cs: 0, cm: 0, ca: 0, sw: 1, so: 1, col: '#eaf3fb' }
  ];
  const TESTS = ['mp', 'cs', 'cm', 'ca', 'sw', 'so'];
  const TNAME = { mp: 'Takat lebur dan takat didih', cs: 'Kekonduksian: keadaan asal (pepejal/cecair)', cm: 'Kekonduksian: leburan', ca: 'Kekonduksian: larutan akueus', sw: 'Keterlarutan dalam air', so: 'Keterlarutan dalam pelarut organik' };
  const SORT = [
    ['Takat lebur dan takat didih tinggi', 1], ['Takat lebur dan takat didih rendah', 0], ['Mengkonduksi elektrik dalam keadaan leburan', 1], ['Tidak mengkonduksi elektrik dalam sebarang keadaan', 0],
    ['Kebanyakannya larut dalam air', 1], ['Kebanyakannya larut dalam pelarut organik', 0], ['Daya tarikan elektrostatik yang kuat antara ion', 1], ['Daya tarikan antara molekul yang lemah', 0]
  ];
  const WHY = {
    mp: [(s) => 'Banyak tenaga diperlukan untuk mengatasi daya tarikan elektrostatik yang kuat antara ion, maka takat lebur dan takat didih tinggi.', (s) => 'Hanya sedikit tenaga diperlukan untuk mengatasi daya tarikan antara molekul yang lemah, maka takat lebur dan takat didih rendah.'],
    cond: [(s) => 'Ion-ion tidak bebas bergerak dalam keadaan pepejal, tetapi bebas bergerak dalam leburan dan larutan akueus sehingga boleh membawa cas.', (s) => 'Sebatian kovalen terdiri daripada molekul tanpa ion bebas, maka tidak mengkonduksi elektrik.'],
    sol: [(s) => 'Sebatian ion larut dalam air kerana molekul air menarik ion keluar daripada kekisi; ia tidak larut dalam pelarut organik.', (s) => 'Sebatian kovalen kebanyakannya larut dalam pelarut organik dan tidak larut dalam air (ada pengecualian seperti etanol).']
  };

  // ---- drawings
  const bulb = (on) => '<circle cx="160" cy="36" r="17" fill="' + (on ? '#fde047' : 'none') + '" stroke="var(--ink)" stroke-width="2.5"/>' + (on ? [0, 45, 90, 135, 180, 225, 270, 315].map((a) => '<line x1="' + (160 + 22 * Math.cos(a * Math.PI / 180)) + '" y1="' + (36 + 22 * Math.sin(a * Math.PI / 180)) + '" x2="' + (160 + 30 * Math.cos(a * Math.PI / 180)) + '" y2="' + (36 + 30 * Math.sin(a * Math.PI / 180)) + '" stroke="#f59e0b" stroke-width="2.5"/>').join('') : '') + '<path d="M152 42 q4 -10 8 0 q4 -10 8 0" fill="none" stroke="var(--ink)" stroke-width="1.5"/>';
  function circuit(on, fill, label, none) {
    return '<svg viewBox="0 0 320 150" class="vlsvg" role="img" aria-label="' + esc(label) + '"><path d="M40 36 H143 M177 36 H280 V80 M40 36 V80" fill="none" stroke="var(--ink)" stroke-width="2"/>' + bulb(on && !none) +
      '<rect x="22" y="48" width="36" height="14" fill="var(--keybg)" stroke="var(--ink)" stroke-width="2"/><text x="40" y="59" text-anchor="middle" class="xs" fill="currentColor">+ −</text>' +
      '<rect x="75" y="80" width="170" height="62" rx="6" fill="none" stroke="var(--ink)" stroke-width="2.5"/><rect x="77" y="104" width="166" height="36" fill="' + (none ? 'none' : fill) + '" opacity=".85"/>' +
      '<rect x="120" y="70" width="8" height="58" fill="#64748b"/><rect x="192" y="70" width="8" height="58" fill="#64748b"/><line x1="40" y1="80" x2="124" y2="80" stroke="var(--ink)" stroke-width="2"/><line x1="196" y1="80" x2="280" y2="80" stroke="var(--ink)" stroke-width="2"/>' +
      '<text x="160" y="124" text-anchor="middle" class="xs" fill="currentColor">' + esc(label) + '</text></svg>';
  }
  function tubes(sub, water, org) {
    const tube = (x, title, dissolves) => '<path d="M' + x + ' 30 V120 a22 22 0 0 0 44 0 V30" fill="none" stroke="var(--ink)" stroke-width="2.5"/>' +
      (dissolves ? '<rect x="' + (x + 2) + '" y="62" width="40" height="76" fill="' + (sub.col === '#e8eef5' ? '#cfe9f7' : sub.col) + '" opacity=".6"/>' : sub.rt === 'cecair' ? '<rect x="' + (x + 2) + '" y="62" width="40" height="28" fill="#bfe2f5" opacity=".7"/><rect x="' + (x + 2) + '" y="92" width="40" height="46" fill="#b9d9a8" opacity=".8"/><text x="' + (x + 22) + '" y="86" class="xs" text-anchor="middle" fill="currentColor">2 lapisan</text>' : '<rect x="' + (x + 2) + '" y="62" width="40" height="76" fill="#bfe2f5" opacity=".6"/><ellipse cx="' + (x + 22) + '" cy="136" rx="17" ry="6" fill="' + (sub.col === '#e8eef5' ? '#94a3b8' : '#b5a778') + '"/>') +
      '<text x="' + (x + 22) + '" y="20" text-anchor="middle" class="xs" fill="currentColor">' + title + '</text><text x="' + (x + 22) + '" y="162" text-anchor="middle" class="xs" fill="currentColor">' + (dissolves ? 'larut' : 'tidak larut') + '</text>';
    return '<svg viewBox="0 0 320 170" class="vlsvg" role="img" aria-label="solubility">' + (water === undefined ? '' : tube(70, 'Air', water)) + (org === undefined ? '' : tube(206, 'Pelarut organik', org)) + '</svg>';
  }
  function heat(sub) {
    const sc = (v) => Math.max(2, Math.round(Math.sqrt(Math.max(v, 0) / 3000) * 240)), row = (y, lab, v, c) => '<text x="8" y="' + (y + 12) + '" class="xs" fill="currentColor">' + lab + '</text><rect x="80" y="' + y + '" width="' + sc(v) + '" height="16" rx="3" fill="' + c + '"/><text x="' + (86 + sc(v)) + '" y="' + (y + 12) + '" class="xs" fill="currentColor">' + v + ' °C</text>';
    return '<svg viewBox="0 0 340 80" class="vlsvg" role="img" aria-label="melting and boiling point">' + row(10, 'lebur', sub.mp, '#f97316') + row(40, 'didih', sub.bp, '#ef4444') + '</svg>';
  }
  function particles(ion) {
    let s = '<svg viewBox="0 0 320 150" class="vlsvg" role="img" aria-label="particles">';
    if (ion) { for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const p = (i + j) % 2 === 0; s += '<circle cx="' + (50 + i * 44) + '" cy="' + (26 + j * 34) + '" r="' + (p ? 11 : 15) + '" fill="' + (p ? '#60a5fa' : '#f87171') + '" stroke="#475569"/><text x="' + (50 + i * 44) + '" y="' + (30 + j * 34) + '" text-anchor="middle" class="xs" fill="#fff">' + (p ? '+' : '−') + '</text>'; } s += '</svg>'; return s + '<p class="muted"><small>Ion bercas bertentangan tersusun dalam kekisi. Daya tarikan elektrostatik antara ion sangat kuat.</small></p>'; }
    const mol = [[60, 40], [150, 30], [250, 50], [90, 110], [200, 100], [280, 120]];
    mol.forEach((m, i) => { s += '<circle cx="' + m[0] + '" cy="' + m[1] + '" r="11" fill="#fbbf24" stroke="#475569"/><circle cx="' + (m[0] + 20) + '" cy="' + (m[1] + (i % 2 ? 12 : -12)) + '" r="8" fill="#a7f3d0" stroke="#475569"/><line x1="' + (m[0] + 8) + '" y1="' + (m[1] + (i % 2 ? 4 : -4)) + '" x2="' + (m[0] + 14) + '" y2="' + (m[1] + (i % 2 ? 8 : -8)) + '" stroke="#475569" stroke-width="3"/>'; });
    return s + '</svg><p class="muted"><small>Molekul yang berasingan. Daya tarikan antara molekul adalah lemah maka mudah diatasi.</small></p>';
  }

  function bondlab(host) {
    let tab = 'lab', sub = SUB[0], res = {}, mystery = null, sel = null, placed = {}, sortOrder = [], sortDone = false, answered = false;
    const $ = (s) => host.querySelector(s);
    const getSub = () => (tab === 'myst' ? mystery : sub);
    const testsFor = (s) => TESTS.filter((t) => !(t === 'cm' && s.rt === 'cecair') && !(t === 'ca' && !s.sw && s.rt === 'cecair' && false));
    function shell() {
      return '<div class="card vl"><div class="vltabs" role="tablist"><button class="chip' + (tab === 'lab' ? ' on' : '') + '" data-b="tab" data-v="lab">🧪 ' + tr('Test substances', 'Uji bahan') + '</button><button class="chip' + (tab === 'sort' ? ' on' : '') + '" data-b="tab" data-v="sort">⚖️ ' + tr('Compare & sort', 'Banding & kelaskan') + '</button><button class="chip' + (tab === 'myst' ? ' on' : '') + '" data-b="tab" data-v="myst">🕵️ ' + tr('Mystery substance', 'Bahan misteri') + '</button></div><div id="bBody"></div></div>';
    }
    function draw() { host.innerHTML = shell(); Predict.bind(host); body(); }
    function body() {
      const b = $('#bBody'); if (tab === 'lab') b.innerHTML = labHTML(); else if (tab === 'sort') b.innerHTML = sortHTML(); else b.innerHTML = mystHTML();
      if (tab !== 'sort') showEvidence();
    }
    // ----- lab tab
    function pickRow() {
      const c = (s) => '<button type="button" class="chip' + (s.id === sub.id ? ' on' : '') + '" data-b="sub" data-id="' + s.id + '">' + s.f + (isDone('vl:bond:' + s.id) ? ' ✓' : '') + '</button>';
      return '<p class="muted"><b>' + tr('Ionic', 'Ionik') + ':</b></p><div class="vlind">' + SUB.filter((s) => s.ion).map(c).join('') + '</div><p class="muted"><b>' + tr('Covalent', 'Kovalen') + ':</b></p><div class="vlind">' + SUB.filter((s) => !s.ion).map(c).join('') + '</div>';
    }
    function testBtns(s, hidden) {
      return '<div class="vlopts">' + TESTS.map((t) => {
        const na = t === 'cm' && s.rt === 'cecair';
        return '<button type="button" class="btn ghost' + (res[t] ? ' donet' : '') + '" data-b="test" data-t="' + t + '"' + (na ? ' disabled' : '') + '>' + (res[t] ? '✓ ' : '') + (t === 'cs' ? tr('Conductivity: ', 'Kekonduksian: ') + (s.rt === 'cecair' ? 'cecair' : 'pepejal') : t === 'cm' ? tr('Conductivity: molten', 'Kekonduksian: leburan') : t === 'ca' ? tr('Conductivity: aqueous solution', 'Kekonduksian: larutan akueus') : t === 'mp' ? tr('Melting & boiling point', 'Takat lebur dan didih') : t === 'sw' ? tr('Dissolve in water', 'Larutkan dalam air') : tr('Dissolve in organic solvent', 'Larutkan dalam pelarut organik')) + '</button>';
      }).join('') + '</div>';
    }
    function labHTML() {
      const s = sub;
      return pickRow() + '<div class="vlnote"><b>' + esc(s.n) + ' (' + s.f + ')</b> · ' + (s.ion ? tr('ionic compound', 'sebatian ion') : tr('covalent compound', 'sebatian kovalen')) + ' · ' + tr('state at room temperature: ', 'keadaan pada suhu bilik: ') + s.rt + '</div>' +
        '<div id="bPred"></div>' + Predict.toggleHTML() + '<p><b>' + tr('Choose a test', 'Pilih ujian') + '</b></p>' + testBtns(s) + '<div id="bOut"></div><div id="bEv"></div>';
    }
    function outFor(s, t) {
      if (t === 'mp') return heat(s) + '<p>' + tr('Melting point', 'Takat lebur') + ': <b>' + s.mp + ' °C</b>, ' + tr('boiling point', 'takat didih') + ': <b>' + s.bp + ' °C</b>. ' + (s.mp > 500 ? 'Tinggi.' : 'Rendah.') + '</p><p class="muted"><small>' + WHY.mp[s.ion ? 0 : 1]() + '</small></p>';
      if (t === 'cs') return circuit(!!s.cs, s.col, s.rt === 'cecair' ? 'cecair' : 'pepejal') + '<p>' + (s.cs ? 'Mentol menyala.' : 'Mentol tidak menyala.') + '</p><p class="muted"><small>' + (s.ion ? 'Ion tidak bebas bergerak dalam pepejal.' : WHY.cond[1]()) + '</small></p>';
      if (t === 'cm') return circuit(!!s.cm, '#fdba74', 'leburan') + '<p>' + (s.cm ? 'Mentol menyala.' : 'Mentol tidak menyala.') + '</p><p class="muted"><small>' + WHY.cond[s.ion ? 0 : 1]() + '</small></p>';
      if (t === 'ca') return circuit(!!s.ca, '#bfe2f5', s.sw ? 'larutan akueus' : 'tidak larut', !s.sw && s.rt !== 'cecair' ? false : false) + '<p>' + (s.sw ? (s.ca ? 'Mentol menyala.' : 'Mentol tidak menyala walaupun bahan larut.') : 'Bahan tidak larut dalam air; tiada ion bebas dalam air dan mentol tidak menyala.') + '</p><p class="muted"><small>' + WHY.cond[s.ion ? 0 : 1]() + '</small></p>';
      if (t === 'sw') return tubes(s, !!s.sw, undefined) + '<p>' + (s.sw ? 'Larut dalam air.' : 'Tidak larut dalam air.') + '</p><p class="muted"><small>' + WHY.sol[s.ion ? 0 : 1]() + '</small></p>';
      return tubes(s, undefined, !!s.so) + '<p>' + (s.so ? 'Larut dalam pelarut organik.' : 'Tidak larut dalam pelarut organik.') + '</p><p class="muted"><small>' + WHY.sol[s.ion ? 0 : 1]() + '</small></p>';
    }
    function predSpec(s, t) {
      if (t === 'mp') return { title: tr('Predict first', 'Ramal dahulu'), items: [{ q: 'Adakah takat lebur ' + s.n + ' tinggi atau rendah?', opts: ['Tinggi (lebih 500 °C)', 'Rendah (kurang 200 °C)'], a: s.mp > 500 ? 0 : 1, why: WHY.mp[s.ion ? 0 : 1]() }] };
      if (t === 'sw' || t === 'so') return { title: tr('Predict first', 'Ramal dahulu'), items: [{ q: 'Adakah ' + s.n + ' larut dalam ' + (t === 'sw' ? 'air' : 'pelarut organik') + '?', opts: ['Larut', 'Tidak larut'], a: s[t] ? 0 : 1, why: WHY.sol[s.ion ? 0 : 1]() }] };
      return { title: tr('Predict first', 'Ramal dahulu'), items: [{ q: 'Adakah mentol menyala apabila ' + s.n + (t === 'cs' ? ' dalam keadaan asal' : t === 'cm' ? ' dilebur' : ' dilarutkan dalam air') + ' diuji?', opts: ['Menyala', 'Tidak menyala'], a: s[t] ? 0 : 1, why: WHY.cond[s.ion ? 0 : 1]() }] };
    }
    function runTest(t) {
      const s = getSub(), out = $('#bOut'), show = () => { res[t] = 1; let h = outFor(s, t); if (s.hidden) h = h.replace(/<p class="muted"><small>.*?<\/small><\/p>/g, ''); out.innerHTML = '<div class="vltest"><b>' + TNAME[t] + '</b>' + h + '</div>'; refresh(); };
      if (tab === 'lab' && Predict.on() && !res[t]) {
        const spec = predSpec(s, t); out.innerHTML = ''; Predict.ask($('#bPred'), spec, (a) => { show(); if (a) Predict.reveal($('#bPred'), spec, a); });
      } else { $('#bPred') && ($('#bPred').innerHTML = ''); show(); }
    }
    function refresh() {
      const s = getSub(); const btns = host.querySelectorAll('[data-b="test"]'); btns.forEach((bt) => { if (res[bt.dataset.t]) { bt.classList.add('donet'); if (!/^✓/.test(bt.textContent)) bt.textContent = '✓ ' + bt.textContent; } });
      showEvidence();
      if (tab === 'lab' && testsFor(s).every((t) => res[t]) && !s.doneFlag) { s.doneFlag = 1; const x = once('vl:bond:' + s.id, 3, s.f + ' ' + tr('tested', 'diuji')); const ev = $('#bEv'); if (ev) ev.insertAdjacentHTML('beforeend', '<div class="card vlq ok"><b>✅ ' + esc(s.n) + ': ' + (s.ion ? 'sebatian ion' : 'sebatian kovalen') + '</b>' + particles(s.ion) + (x ? '<small>+' + x + ' XP</small>' : '') + '</div>'); if (SUB.every((q) => isDone('vl:bond:' + q.id))) { const y = once('vl:bond:all', 10, tr('All substances tested', 'Semua bahan diuji')); void y; } }
    }
    function showEvidence() {
      const ev = $('#bEv'); if (!ev) return; const s = getSub(), rows = testsFor(s).filter((t) => res[t]);
      const txt = (t) => t === 'mp' ? s.mp + ' / ' + s.bp + ' °C' : t === 'sw' || t === 'so' ? (s[t] ? 'larut' : 'tidak larut') : (s[t] ? 'mengkonduksi' : 'tidak mengkonduksi');
      const keep = ev.querySelector('.vlq'); const keepHTML = keep ? keep.outerHTML : '';
      ev.innerHTML = rows.length ? '<div class="vltab"><table><tr><th>' + tr('Test', 'Ujian') + '</th><th>' + tr('Result', 'Keputusan') + '</th></tr>' + rows.map((t) => '<tr><td>' + TNAME[t] + '</td><td>' + txt(t) + '</td></tr>').join('') + '</table></div>' + keepHTML : keepHTML;
    }
    // ----- sort tab
    function sortHTML() {
      if (!sortOrder.length) sortOrder = Core.shuffle(SORT.map((x, i) => i));
      const cardsLeft = sortOrder.filter((i) => placed[i] === undefined);
      const col = (v, title) => '<div class="bcol" data-b="col" data-v="' + v + '"><b>' + title + '</b>' + SORT.map((x, i) => (placed[i] === v ? '<div class="bchip ' + (sortDone ? (x[1] === v ? 'ok' : 'no') : '') + '">' + esc(x[0]) + '</div>' : '')).join('') + '</div>';
      return '<p class="muted">' + tr('Tap a property card, then tap the column it belongs to.', 'Ketik kad sifat, kemudian ketik lajur yang sepatutnya.') + '</p><div class="vlopts">' + cardsLeft.map((i) => '<button type="button" class="chip' + (sel === i ? ' on' : '') + '" data-b="card" data-i="' + i + '">' + esc(SORT[i][0]) + '</button>').join('') + '</div><div class="bcols">' + col(1, tr('Ionic compounds', 'Sebatian ion')) + col(0, tr('Covalent compounds', 'Sebatian kovalen')) + '</div>' +
        '<div class="actions row">' + (!cardsLeft.length && !sortDone ? '<button type="button" class="btn" data-b="check">' + tr('Check', 'Semak') + '</button>' : '') + '<button type="button" class="btn ghost" data-b="resort">' + tr('Reset', 'Set semula') + '</button></div><div id="bSortFb"></div>' + comparison();
    }
    function comparison() {
      return '<details class="vlrules"' + (sortDone ? ' open' : '') + '><summary>📊 ' + tr('Comparison table', 'Jadual perbandingan') + '</summary><div class="vltab"><table><tr><th></th><th>Sebatian ion</th><th>Sebatian kovalen</th></tr>' +
        '<tr><td>Zarah</td><td>Ion</td><td>Molekul</td></tr><tr><td>Daya tarikan</td><td>Elektrostatik kuat antara ion</td><td>Lemah antara molekul</td></tr><tr><td>Takat lebur / didih</td><td>Tinggi</td><td>Rendah</td></tr><tr><td>Kekonduksian</td><td>Ya, dalam leburan dan larutan akueus</td><td>Tidak</td></tr><tr><td>Keterlarutan</td><td>Larut dalam air, tidak larut dalam pelarut organik</td><td>Tidak larut dalam air (kebanyakannya), larut dalam pelarut organik</td></tr></table></div></details>';
    }
    // ----- mystery tab
    function newMystery() { mystery = Object.assign({}, SUB[Math.floor(Math.random() * SUB.length)]); mystery.hidden = true; res = {}; answered = false; }
    function mystHTML() {
      if (!mystery) newMystery(); const s = mystery;
      return '<p class="muted">' + tr('Bahan X is hidden. Run tests, then decide if it is ionic or covalent.', 'Bahan X disembunyikan. Jalankan ujian, kemudian tentukan sama ada ia ion atau kovalen.') + '</p><div class="vlnote"><b>Bahan X</b> · ' + tr('state at room temperature: ', 'keadaan pada suhu bilik: ') + s.rt + '</div>' + testBtns(s, true) + '<div id="bPred"></div><div id="bOut"></div><div id="bEv"></div>' +
        '<p><b>' + tr('Your decision', 'Keputusan anda') + '</b></p><div class="vlopts"><button type="button" class="btn" data-b="guess" data-v="1">' + tr('Ionic compound', 'Sebatian ion') + '</button><button type="button" class="btn" data-b="guess" data-v="0">' + tr('Covalent compound', 'Sebatian kovalen') + '</button></div><div id="bFb"></div>';
    }
    host.addEventListener('click', (e) => {
      const b = e.target.closest('[data-b]'); if (!b) return; const a = b.dataset.b;
      if (a === 'tab') { tab = b.dataset.v; res = tab === 'myst' ? {} : res; if (tab === 'lab') res = {}; draw(); return; }
      if (a === 'sub') { sub = SUB.find((x) => x.id === b.dataset.id); sub.doneFlag = 0; res = {}; draw(); return; }
      if (a === 'test') { runTest(b.dataset.t); return; }
      if (a === 'card') { sel = +b.dataset.i; body(); return; }
      if (a === 'col') { if (sel === null) return; placed[sel] = +b.dataset.v; sel = null; body(); return; }
      if (a === 'resort') { placed = {}; sel = null; sortDone = false; sortOrder = []; body(); return; }
      if (a === 'check') { sortDone = true; body(); const wrong = SORT.filter((x, i) => placed[i] !== x[1]).length; const fb = $('#bSortFb'); if (!wrong) { const x = once('vl:bond:sort', 5, tr('Properties sorted', 'Sifat dikelaskan')); fb.innerHTML = '<div class="card vlq ok">✅ ' + tr('All correct!', 'Semuanya betul!') + (x ? ' +5 XP' : '') + '</div>'; } else fb.innerHTML = '<div class="card vlq no">❌ ' + wrong + ' ' + tr('wrong. Green cards are right, red ones are in the wrong column.', 'salah. Kad hijau betul, kad merah di lajur yang salah.') + '</div><div class="actions row"><button type="button" class="btn" data-b="resort">' + tr('Try again', 'Cuba lagi') + '</button></div>'; return; }
      if (a === 'guess') {
        const s = mystery, ok = (+b.dataset.v === 1) === s.ion, fb = $('#bFb'), tested = testsFor(s).filter((t) => res[t]).length;
        if (!tested) { fb.innerHTML = '<div class="card vlq no">' + tr('Run at least one test first.', 'Jalankan sekurang-kurangnya satu ujian dahulu.') + '</div>'; return; }
        if (ok) { const x = answered ? 0 : once('vl:bond:m:' + s.id, 4, tr('Mystery solved', 'Misteri dirungkai')); answered = true; fb.innerHTML = '<div class="card vlq ok">✅ Bahan X ialah <b>' + esc(s.n) + ' (' + s.f + ')</b>, ' + (s.ion ? 'sebatian ion' : 'sebatian kovalen') + '.' + (x ? ' +' + x + ' XP' : '') + '</div><div class="actions row"><button type="button" class="btn" data-b="again">' + tr('Another mystery', 'Misteri lain') + '</button></div>' + particles(s.ion); }
        else fb.innerHTML = '<div class="card vlq no">❌ ' + tr('Look at your results again. Which ones point to ', 'Lihat semula keputusan anda. Yang manakah menunjukkan ') + (s.ion ? tr('strong forces between ions?', 'daya tarikan kuat antara ion?') : tr('separate molecules?', 'molekul berasingan?')) + '</div>';
        return;
      }
      if (a === 'again') { newMystery(); draw(); }
    });
    draw();
  }

  window.Sims = Object.assign(window.Sims || {}, { bondlab: bondlab });
  window.SimsMeta = Object.assign(window.SimsMeta || {}, { bondlab: { ico: '🔗', en: 'Bonding comparison lab', ms: 'Makmal perbandingan ikatan', den: 'Test ionic and covalent substances, sort their properties and identify a mystery substance.', dms: 'Uji bahan ion dan kovalen, kelaskan sifatnya dan kenal pasti bahan misteri.' } });
})();

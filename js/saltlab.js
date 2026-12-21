// Salt preparation lab: choose method, reactants, order the procedure, write the equation. Registers Sims.saltlab.
// UI chrome follows the app language; chemistry content stays in Bahasa Melayu.
(function () {
  'use strict';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lang = () => (window.UIKit && UIKit.S().lang) || 'en';
  const tr = (en, ms) => (lang() === 'ms' ? ms : en);
  const $$ = (h, s) => h.querySelector(s);

  // ---- solubility rules (KSSM Form 4)
  const SOL = (cat, an) => {
    if (an === 'NO3') return true;
    if (['Na', 'K', 'NH4'].includes(cat)) return true;
    if (an === 'Cl') return !['Ag', 'Pb'].includes(cat);
    if (an === 'SO4') return !['Ba', 'Pb', 'Ca'].includes(cat);
    if (an === 'I') return !['Pb', 'Ag'].includes(cat);
    if (an === 'CO3') return false;
    return true;
  };
  const CAT = { Cu: 'Cu²⁺', Zn: 'Zn²⁺', Mg: 'Mg²⁺', Na: 'Na⁺', K: 'K⁺', NH4: 'NH₄⁺', Pb: 'Pb²⁺', Ba: 'Ba²⁺', Ag: 'Ag⁺' };
  const AN = { SO4: 'SO₄²⁻', Cl: 'Cl⁻', NO3: 'NO₃⁻', I: 'I⁻', CO3: 'CO₃²⁻' };
  const ACIDS = [
    { id: 'H2SO4', n: 'Asid sulfurik, H₂SO₄', an: 'SO4' },
    { id: 'HCl', n: 'Asid hidroklorik, HCl', an: 'Cl' },
    { id: 'HNO3', n: 'Asid nitrik, HNO₃', an: 'NO3' }
  ];
  const ALKALIS = [
    { id: 'NaOH', n: 'Natrium hidroksida, NaOH', cat: 'Na' },
    { id: 'KOH', n: 'Kalium hidroksida, KOH', cat: 'K' },
    { id: 'NH3', n: 'Ammonia akueus, NH₃', cat: 'NH4' }
  ];
  const SOLNS = [
    { id: 'PbNO3', n: 'Plumbum(II) nitrat, Pb(NO₃)₂', cat: 'Pb', an: 'NO3' },
    { id: 'BaCl2', n: 'Barium klorida, BaCl₂', cat: 'Ba', an: 'Cl' },
    { id: 'AgNO3', n: 'Argentum nitrat, AgNO₃', cat: 'Ag', an: 'NO3' },
    { id: 'KI', n: 'Kalium iodida, KI', cat: 'K', an: 'I' },
    { id: 'Na2SO4', n: 'Natrium sulfat, Na₂SO₄', cat: 'Na', an: 'SO4' },
    { id: 'NaCl', n: 'Natrium klorida, NaCl', cat: 'Na', an: 'Cl' },
    { id: 'KNO3', n: 'Kalium nitrat, KNO₃', cat: 'K', an: 'NO3' },
    { id: 'CuSO4', n: 'Kuprum(II) sulfat, CuSO₄', cat: 'Cu', an: 'SO4' }
  ];
  const SOLIDS = {
    Cu: [['m', 'Kuprum, Cu'], ['o', 'Kuprum(II) oksida, CuO'], ['c', 'Kuprum(II) karbonat, CuCO₃']],
    Zn: [['m', 'Zink, Zn'], ['o', 'Zink oksida, ZnO'], ['c', 'Zink karbonat, ZnCO₃']],
    Mg: [['m', 'Magnesium, Mg'], ['o', 'Magnesium oksida, MgO'], ['c', 'Magnesium karbonat, MgCO₃']]
  };
  const TARGETS = [
    { id: 'cuso4', n: 'Kuprum(II) sulfat, CuSO₄', f: 'CuSO₄', cat: 'Cu', an: 'SO4', method: 'solid', acid: 'H2SO4', col: '#3d8fe0', eq: { o: 'CuO + H₂SO₄ → CuSO₄ + H₂O', c: 'CuCO₃ + H₂SO₄ → CuSO₄ + H₂O + CO₂' } },
    { id: 'znso4', n: 'Zink sulfat, ZnSO₄', f: 'ZnSO₄', cat: 'Zn', an: 'SO4', method: 'solid', acid: 'H2SO4', col: '#e9f4f8', eq: { m: 'Zn + H₂SO₄ → ZnSO₄ + H₂', o: 'ZnO + H₂SO₄ → ZnSO₄ + H₂O', c: 'ZnCO₃ + H₂SO₄ → ZnSO₄ + H₂O + CO₂' } },
    { id: 'mgcl2', n: 'Magnesium klorida, MgCl₂', f: 'MgCl₂', cat: 'Mg', an: 'Cl', method: 'solid', acid: 'HCl', col: '#e9f4f8', eq: { m: 'Mg + 2HCl → MgCl₂ + H₂', o: 'MgO + 2HCl → MgCl₂ + H₂O', c: 'MgCO₃ + 2HCl → MgCl₂ + H₂O + CO₂' } },
    { id: 'nacl', n: 'Natrium klorida, NaCl', f: 'NaCl', cat: 'Na', an: 'Cl', method: 'alkali', acid: 'HCl', alk: 'NaOH', ind: 'fenolftalein', endc: 'merah jambu → tanpa warna', col: '#e9f4f8', eq: { x: 'HCl + NaOH → NaCl + H₂O' } },
    { id: 'kno3', n: 'Kalium nitrat, KNO₃', f: 'KNO₃', cat: 'K', an: 'NO3', method: 'alkali', acid: 'HNO3', alk: 'KOH', ind: 'fenolftalein', endc: 'merah jambu → tanpa warna', col: '#e9f4f8', eq: { x: 'HNO₃ + KOH → KNO₃ + H₂O' } },
    { id: 'nh4so4', n: 'Ammonium sulfat, (NH₄)₂SO₄', f: '(NH₄)₂SO₄', cat: 'NH4', an: 'SO4', method: 'alkali', acid: 'H2SO4', alk: 'NH3', ind: 'metil jingga', endc: 'kuning → jingga', col: '#e9f4f8', eq: { x: 'H₂SO₄ + 2NH₃ → (NH₄)₂SO₄' } },
    { id: 'pbi2', n: 'Plumbum(II) iodida, PbI₂', f: 'PbI₂', cat: 'Pb', an: 'I', method: 'ppt', col: '#f2d531', ion: 'Pb²⁺ + 2I⁻ → PbI₂', chem: 'Pb(NO₃)₂ + 2KI → PbI₂ + 2KNO₃' },
    { id: 'baso4', n: 'Barium sulfat, BaSO₄', f: 'BaSO₄', cat: 'Ba', an: 'SO4', method: 'ppt', col: '#f4f4f4', ion: 'Ba²⁺ + SO₄²⁻ → BaSO₄', chem: 'BaCl₂ + Na₂SO₄ → BaSO₄ + 2NaCl' },
    { id: 'agcl', n: 'Argentum klorida, AgCl', f: 'AgCl', cat: 'Ag', an: 'Cl', method: 'ppt', col: '#f4f4f4', ion: 'Ag⁺ + Cl⁻ → AgCl', chem: 'AgNO₃ + NaCl → AgCl + NaNO₃' }
  ];
  const METHODS = {
    solid: { n: 'Asid + logam / oksida logam / karbonat logam (pepejal berlebihan)', short: 'Asid + pepejal' },
    alkali: { n: 'Asid + alkali (pentitratan)', short: 'Pentitratan' },
    ppt: { n: 'Tindak balas ganda dua (pemendakan)', short: 'Pemendakan' }
  };
  const QUIZ = {
    solid: [
      { q: 'Mengapakah pepejal ditambah sehingga berlebihan?', o: ['Supaya semua asid bertindak balas dan tiada asid tertinggal', 'Supaya larutan menjadi lebih berasid', 'Supaya pepejal mendap sebagai garam', 'Supaya suhu larutan menurun'], a: 0 },
      { q: 'Bagaimanakah baki pepejal berlebihan dibuang?', o: ['Penyulingan', 'Penurasan', 'Pengkristalan terus', 'Pentitratan'], a: 1 }
    ],
    alkali: [
      { q: 'Mengapakah titrasi diulang tanpa penunjuk?', o: ['Supaya larutan garam tidak tercemar oleh penunjuk', 'Supaya takat akhir lebih cepat dicapai', 'Supaya asid menjadi lebih pekat', 'Supaya garam tidak larut'], a: 0 },
      { q: 'Mengapakah kaedah pentitratan digunakan untuk menyediakan garam K⁺, Na⁺ dan NH₄⁺?', o: ['Oksida dan karbonatnya tidak wujud', 'Kalium dan natrium terlalu reaktif untuk ditambah ke dalam asid', 'Garamnya tidak larut dalam air', 'Garamnya sentiasa berwarna'], a: 1 }
    ],
    ppt: [
      { q: 'Mengapakah mendakan dibasuh dengan air suling?', o: ['Supaya ion lain yang melekat dibuang', 'Supaya mendakan larut', 'Supaya mendakan menjadi lebih berat', 'Supaya warna mendakan berubah'], a: 0 },
      { q: 'Garam yang disediakan melalui pemendakan mestilah…', o: ['larut dalam air', 'tidak larut dalam air', 'berwarna biru', 'bersifat asid'], a: 1 }
    ]
  };
  const hasSub = (s, a) => a.some((x) => x === s);

  function procSteps(t, sel) {
    const acid = ACIDS.find((a) => a.id === t.acid), salt = t.f;
    if (t.method === 'solid') {
      const solid = (SOLIDS[t.cat].find((x) => x[0] === sel.solid) || [0, 'pepejal'])[1];
      return [
        { k: 'heat', t: 'Panaskan sedikit asid cair (' + acid.n + ') dalam bikar.' },
        { k: 'beaker', t: 'Tambah ' + solid + ' sedikit demi sedikit sambil mengacau sehingga ia tidak larut lagi (berlebihan).' },
        { k: 'filter', t: 'Turas campuran untuk membuang pepejal berlebihan. Turasat ialah larutan ' + salt + '.' },
        { k: 'heat', t: 'Panaskan turasat dalam pinggan penyejat sehingga larutan tepu.' },
        { k: 'cool', t: 'Sejukkan larutan tepu supaya hablur ' + salt + ' terbentuk.' },
        { k: 'dry', t: 'Turas hablur, bilas dengan sedikit air suling dan keringkan di antara kertas turas.' }
      ];
    }
    if (t.method === 'alkali') {
      const alk = ALKALIS.find((a) => a.id === t.alk);
      return [
        { k: 'flask', t: 'Pipet 25.0 cm³ ' + alk.n + ' ke dalam kelalang kon dan tambah 2–3 titis ' + t.ind + '.' },
        { k: 'titr', t: 'Titrat dengan ' + acid.n + ' daripada buret sehingga takat akhir (' + t.endc + '). Catat isi padu asid.' },
        { k: 'flask', t: 'Ulang tanpa penunjuk, menggunakan isi padu asid yang sama dan 25.0 cm³ alkali.' },
        { k: 'heat', t: 'Panaskan larutan garam dalam pinggan penyejat sehingga tepu.' },
        { k: 'cool', t: 'Sejukkan larutan tepu supaya hablur ' + salt + ' terbentuk.' },
        { k: 'dry', t: 'Turas hablur, bilas dengan sedikit air suling dan keringkan di antara kertas turas.' }
      ];
    }
    const [A, B] = sel.pair.map((id) => SOLNS.find((s) => s.id === id));
    return [
      { k: 'mix', t: 'Campurkan larutan ' + A.n + ' dan larutan ' + B.n + ' dalam bikar. Mendakan ' + salt + ' terbentuk.' },
      { k: 'filter', t: 'Turas campuran. Mendakan tinggal sebagai baki pada kertas turas.' },
      { k: 'wash', t: 'Basuh baki dengan air suling untuk membuang ion lain yang melekat.' },
      { k: 'dry', t: 'Keringkan mendakan di antara kertas turas atau dalam ketuhar.' }
    ];
  }

  // ---- apparatus scene
  function scene(kind, t, done) {
    const c = t.col, W = '#cfe9f7', sol = t.method === 'solid' || t.method === 'alkali';
    const liq = sol ? (c === '#e9f4f8' ? W : c) : W;
    const beaker = (x, y, w, h, fill, lvl) => '<path d="M' + x + ' ' + y + ' L' + (x + 4) + ' ' + (y + h) + ' L' + (x + w - 4) + ' ' + (y + h) + ' L' + (x + w) + ' ' + y + '" fill="none" stroke="var(--ink)" stroke-width="2.5"/><rect x="' + (x + 5) + '" y="' + (y + h - lvl) + '" width="' + (w - 10) + '" height="' + (lvl - 2) + '" fill="' + fill + '" opacity=".85"/>';
    let s = '<rect x="0" y="0" width="360" height="190" fill="none"/><rect x="20" y="172" width="320" height="6" fill="var(--line)" rx="3"/>';
    if (kind === 'heat') s += '<rect x="100" y="140" width="120" height="30" fill="#6b7280" rx="4"/><path d="M138 140 q8 -22 22 0 q8 -22 22 0z" fill="#f97316"/>' + beaker(110, 70, 100, 70, liq, 44) + '<text x="160" y="58" class="xs" text-anchor="middle" fill="currentColor">♨</text>';
    else if (kind === 'beaker') s += beaker(110, 70, 100, 100, liq, 54) + '<ellipse cx="160" cy="154" rx="30" ry="6" fill="' + (t.method === 'solid' ? '#9ca3af' : '#a1887f') + '"/><line x1="190" y1="30" x2="170" y2="130" stroke="var(--ink)" stroke-width="3"/>';
    else if (kind === 'mix') s += beaker(105, 70, 110, 100, W, 60) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => '<circle cx="' + (125 + (i * 17) % 70) + '" cy="' + (118 + (i * 29) % 40) + '" r="4" fill="' + c + '" stroke="#999"/>').join('');
    else if (kind === 'filter') s += '<path d="M120 55 L200 55 L170 105 L150 105z" fill="none" stroke="var(--ink)" stroke-width="2.5"/><path d="M126 60 L194 60 L166 104 L154 104z" fill="#fff" opacity=".8"/><ellipse cx="160" cy="62" rx="22" ry="4" fill="' + (t.method === 'ppt' ? '#d6c9a3' : '#9ca3af') + '"/><rect x="156" y="105" width="8" height="12" fill="var(--ink)"/><circle cx="160" cy="128" r="3" fill="' + liq + '"/>' + beaker(120, 120, 80, 50, liq, 20);
    else if (kind === 'wash') s += '<path d="M120 55 L200 55 L170 105 L150 105z" fill="none" stroke="var(--ink)" stroke-width="2.5"/><ellipse cx="160" cy="62" rx="22" ry="4" fill="' + c + '" stroke="#999"/><circle cx="160" cy="35" r="4" fill="#7dd3fc"/><circle cx="162" cy="45" r="3" fill="#7dd3fc"/>' + beaker(120, 120, 80, 50, W, 20);
    else if (kind === 'cool') s += '<ellipse cx="160" cy="150" rx="70" ry="16" fill="none" stroke="var(--ink)" stroke-width="2.5"/><ellipse cx="160" cy="150" rx="64" ry="12" fill="' + liq + '" opacity=".8"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => '<rect x="' + (120 + i * 11) + '" y="' + (144 + (i * 7) % 8) + '" width="7" height="7" fill="' + (c === '#e9f4f8' ? '#fff' : c) + '" stroke="#64748b" transform="rotate(' + (i * 17) + ' ' + (123 + i * 11) + ' 150)"/>').join('') + '<text x="160" y="110" class="xs" text-anchor="middle" fill="currentColor">❄</text>';
    else if (kind === 'dry') s += '<rect x="90" y="150" width="140" height="14" fill="#fff" stroke="var(--ink)" stroke-width="2"/>' + [0, 1, 2, 3, 4, 5, 6].map((i) => '<rect x="' + (105 + i * 16) + '" y="' + (138 + (i % 2) * 3) + '" width="11" height="11" fill="' + (c === '#e9f4f8' ? '#fff' : c) + '" stroke="#64748b"/>').join('') + '<text x="160" y="116" class="xs" text-anchor="middle" fill="currentColor">' + (t.method === 'ppt' ? 'mendakan kering' : 'hablur kering') + '</text>';
    else if (kind === 'flask') s += '<path d="M145 40 L145 90 L110 160 L210 160 L175 90 L175 40" fill="none" stroke="var(--ink)" stroke-width="2.5"/><path d="M122 140 L198 140 L210 160 L110 160z" fill="' + (t.ind === 'metil jingga' ? '#f9d62e' : '#e83e8c') + '" opacity=".75"/>';
    else if (kind === 'titr') s += '<rect x="154" y="10" width="12" height="70" fill="#fff" stroke="var(--ink)" stroke-width="2"/><rect x="156" y="40" width="8" height="38" fill="#dbeafe"/><circle cx="160" cy="88" r="3" fill="#7dd3fc"/><path d="M145 100 L145 108 L110 165 L210 165 L175 108 L175 100" fill="none" stroke="var(--ink)" stroke-width="2.5"/><path d="M120 148 L200 148 L210 165 L110 165z" fill="#fff" stroke="none" opacity=".9"/>';
    else s += '<text x="160" y="110" class="xs" text-anchor="middle" fill="currentColor">🧪</text>';
    return '<svg viewBox="0 0 320 190" class="vlsvg" role="img" aria-label="' + esc(kind) + '">' + s + '</svg>';
  }

  function saltlab(host) {
    let ph = 'target', t = null, sel = {}, marks = { method: 0, react: 0, proc: 0, eq: 0, quiz: 0 }, tries = {}, proc = null, quiz = null, predBox = null, qi = 0;
    function reset() { ph = 'target'; t = null; sel = {}; marks = { method: 0, react: 0, proc: 0, eq: 0, quiz: 0 }; tries = {}; proc = null; quiz = null; qi = 0; }
    const maxMarks = 8, total = () => marks.method + marks.react + marks.proc + marks.eq + marks.quiz;
    function head() {
      const order = ['target', 'method', 'react', 'proc', 'eq', 'quiz', 'done'], i = order.indexOf(ph), names = [tr('Salt', 'Garam'), tr('Method', 'Kaedah'), tr('Reactants', 'Bahan'), tr('Procedure', 'Prosedur'), tr('Equation', 'Persamaan'), 'Quiz'];
      return '<div class="vlsteps">' + names.map((n, k) => '<span class="vlbadge ' + (k < i ? 'on' : k === i ? 'cur' : '') + '">' + (k < i ? '✓ ' : '') + n + '</span>').join('') + '</div>';
    }
    function rules() {
      return '<details class="vlrules"><summary>📋 ' + tr('Solubility rules', 'Petua keterlarutan') + '</summary><ul><li>Semua garam nitrat larut.</li><li>Garam natrium, kalium dan ammonium larut.</li><li>Garam klorida larut kecuali PbCl₂ dan AgCl.</li><li>Garam sulfat larut kecuali BaSO₄, PbSO₄ dan CaSO₄.</li><li>Garam karbonat tidak larut kecuali garam natrium, kalium dan ammonium.</li></ul></details>';
    }
    function draw() {
      let h = '<div class="card vl">' + head() + Predict.toggleHTML() + '<div id="sPred"></div>';
      if (ph === 'target') {
        h += '<p><b>' + tr('Which salt do you want to prepare?', 'Garam manakah yang ingin anda sediakan?') + '</b></p><div class="vlind">' + TARGETS.map((x) => '<button type="button" class="chip" data-t="' + x.id + '">' + esc(x.f) + '</button>').join('') + '</div>' + rules() +
          '<p class="muted"><small>' + tr('Marks: 8 per salt. Best score is saved and earns XP.', 'Markah: 8 bagi setiap garam. Skor terbaik disimpan dan memberi XP.') + ' <b id="sBest"></b></small></p>';
      } else if (ph === 'method') {
        h += '<p>' + tr('Prepare', 'Sediakan') + ' <b>' + esc(t.n) + '</b>.</p>' + rules() + '<p><b>' + tr('Which method is suitable?', 'Kaedah manakah yang sesuai?') + '</b></p><div class="vlopts">' + Object.keys(METHODS).map((k) => '<button type="button" class="btn ghost" data-m="' + k + '">' + esc(METHODS[k].n) + '</button>').join('') + '</div><div id="sFb"></div>';
      } else if (ph === 'react') {
        h += '<p>' + tr('Prepare', 'Sediakan') + ' <b>' + esc(t.n) + '</b> · ' + esc(METHODS[t.method].short) + '</p><div id="sRx"></div><div id="sFb"></div>';
      } else if (ph === 'proc') {
        h += '<p><b>' + tr('Tap the steps in the correct order.', 'Ketik langkah mengikut susunan yang betul.') + '</b></p><div id="sScene"></div><ol class="vlproc" id="sDone"></ol><div class="vlopts" id="sCards"></div><div id="sFb"></div>';
      } else if (ph === 'eq') {
        const ion = t.method === 'ppt';
        h += '<p><b>' + (ion ? tr('Write the ionic equation for the formation of ', 'Tulis persamaan ion bagi pembentukan ') + esc(t.f) + '.' : tr('Write the balanced chemical equation for this reaction.', 'Tulis persamaan kimia seimbang bagi tindak balas ini.')) + '</b></p>' + (t.method === 'solid' ? '<p class="muted">' + esc(selLabel()) + '</p>' : '') +
          '<input id="sEq" type="text" class="vleq" placeholder="' + (ion ? 'Pb²⁺ + 2I⁻ → ...' : 'CuO + H₂SO₄ → ...') + '" autocomplete="off"><div class="vlpal">' + ['₂', '₃', '₄', '⁺', '⁻', '²', '³', '→', ' + '].map((x) => '<button type="button" class="chip sm" data-ch="' + x + '">' + x.trim() + '</button>').join('') + '</div><div class="actions row"><button type="button" class="btn" data-eqchk>' + tr('Check', 'Semak') + '</button></div><div id="sFb"></div>';
      } else if (ph === 'quiz') {
        const q = quiz[qi];
        h += '<p><b>' + (qi + 1) + '/' + quiz.length + '. ' + esc(q.q) + '</b></p><div class="vlopts">' + q.o.map((o, i) => '<button type="button" class="btn ghost" data-q="' + i + '">' + esc(o) + '</button>').join('') + '</div><div id="sFb"></div>';
      } else {
        h += finish();
      }
      host.innerHTML = h + '</div>'; Predict.bind(host);
      if (ph === 'target') bestLine();
      if (ph === 'proc') drawProc();
      if (ph === 'react') drawReact();
      if (ph === 'target' || ph === 'method') { /* prediction toggle only useful here */ } else { const l = host.querySelector('.vlpred'); if (l) l.remove(); }
    }
    function bestLine() { const el = $$(host, '#sBest'); if (!el) return; const best = TARGETS.filter((x) => typeof Core.S.ex.q['sq:salt-' + x.id] === 'number').length; el.textContent = best ? '✓ ' + best + '/' + TARGETS.length + ' ' + tr('salts completed', 'garam diselesaikan') : ''; }
    function selLabel() { if (t.method === 'solid') { const s = SOLIDS[t.cat].find((x) => x[0] === sel.solid); return s[1] + ' + ' + ACIDS.find((a) => a.id === sel.acid).n; } return ''; }
    function drawReact() {
      let h = '';
      if (t.method === 'solid') {
        h += '<p><b>' + tr('Choose the acid', 'Pilih asid') + '</b></p><div class="vlopts">' + ACIDS.map((a) => '<button type="button" class="chip' + (sel.acid === a.id ? ' on' : '') + '" data-a="' + a.id + '">' + esc(a.n) + '</button>').join('') + '</div>' +
          '<p><b>' + tr('Choose the solid', 'Pilih pepejal') + '</b></p><div class="vlopts">' + SOLIDS[t.cat].map((s) => '<button type="button" class="chip' + (sel.solid === s[0] ? ' on' : '') + '" data-s="' + s[0] + '">' + esc(s[1]) + '</button>').join('') + '</div>';
      } else if (t.method === 'alkali') {
        h += '<p><b>' + tr('Choose the acid', 'Pilih asid') + '</b></p><div class="vlopts">' + ACIDS.map((a) => '<button type="button" class="chip' + (sel.acid === a.id ? ' on' : '') + '" data-a="' + a.id + '">' + esc(a.n) + '</button>').join('') + '</div>' +
          '<p><b>' + tr('Choose the alkali', 'Pilih alkali') + '</b></p><div class="vlopts">' + ALKALIS.map((a) => '<button type="button" class="chip' + (sel.alk === a.id ? ' on' : '') + '" data-k="' + a.id + '">' + esc(a.n) + '</button>').join('') + '</div>';
      } else {
        h += '<p><b>' + tr('Choose two solutions to mix', 'Pilih dua larutan untuk dicampurkan') + '</b></p><div class="vlopts">' + SOLNS.map((s) => '<button type="button" class="chip' + ((sel.pair || []).includes(s.id) ? ' on' : '') + '" data-p="' + s.id + '">' + esc(s.n) + '</button>').join('') + '</div>';
      }
      h += '<div class="actions row"><button type="button" class="btn" data-mix>' + tr('Mix and test', 'Campur dan uji') + '</button></div>';
      $$(host, '#sRx').innerHTML = h;
    }
    function checkReact() {
      const fb = $$(host, '#sFb'); let ok = false, msg = '';
      if (t.method === 'solid') {
        if (!sel.acid || !sel.solid) { fb.innerHTML = '<p class="muted">' + tr('Choose an acid and a solid first.', 'Pilih asid dan pepejal dahulu.') + '</p>'; return; }
        if (sel.acid !== t.acid) msg = 'Asid ini tidak mengandungi anion ' + AN[t.an] + ', maka garam yang terhasil bukan ' + t.f + '. Pilih asid yang mempunyai anion yang sama dengan garam.';
        else if (sel.solid === 'm' && t.cat === 'Cu') msg = 'Kuprum berada di bawah hidrogen dalam siri kereaktifan, maka ia tidak bertindak balas dengan asid cair. Gunakan oksida atau karbonatnya.';
        else { ok = true; const g = sel.solid === 'm' ? 'Gas hidrogen terbebas (uji dengan kayu uji menyala: bunyi “pop”).' : sel.solid === 'c' ? 'Gas karbon dioksida terbebas (air kapur menjadi keruh).' : 'Tiada gas terbebas; serbuk hitam/putih larut perlahan-lahan apabila dipanaskan.'; msg = 'Tindak balas berlaku. ' + g; }
      } else if (t.method === 'alkali') {
        if (!sel.acid || !sel.alk) { fb.innerHTML = '<p class="muted">' + tr('Choose an acid and an alkali first.', 'Pilih asid dan alkali dahulu.') + '</p>'; return; }
        const a = ACIDS.find((x) => x.id === sel.acid), k = ALKALIS.find((x) => x.id === sel.alk);
        if (a.an !== t.an) msg = 'Anion asid ini bukan ' + AN[t.an] + '.'; else if (k.cat !== t.cat) msg = 'Kation alkali ini bukan ' + CAT[t.cat] + '.'; else { ok = true; msg = 'Asid dan alkali sesuai. Garam ' + t.f + ' terlarut dalam air kerana semua garam ' + (t.cat === 'NH4' ? 'ammonium' : t.cat === 'K' ? 'kalium' : 'natrium') + ' larut.'; }
      } else {
        const p = sel.pair || []; if (p.length < 2) { fb.innerHTML = '<p class="muted">' + tr('Choose two solutions.', 'Pilih dua larutan.') + '</p>'; return; }
        const [x, y] = p.map((id) => SOLNS.find((s) => s.id === id));
        const A = [x, y].find((s) => s.cat === t.cat), B = [x, y].find((s) => s.an === t.an && s !== A);
        if (!A) msg = 'Tiada larutan yang membekalkan kation ' + CAT[t.cat] + '.'; else if (!B) msg = 'Tiada larutan yang membekalkan anion ' + AN[t.an] + '.';
        else if (A.an === t.an) msg = 'Larutan ' + A.n + ' sudah mengandungi kedua-dua ion; ia sepatutnya larut dan tiada mendakan.';
        else { const other = [x, y].find((s) => s !== A && s !== B) || B, spCat = B.cat, spAn = A.an; if (!SOL(spCat, spAn)) msg = 'Hasil sampingan ' + CAT[spCat] + ' dan ' + AN[spAn] + ' juga tidak larut, maka mendakan tercemar. Pilih pasangan yang menghasilkan garam larut.'; else { ok = true; msg = 'Mendakan ' + t.f + ' terbentuk. Hasil sampingan ialah garam larut (' + CAT[spCat] + ' dan ' + AN[spAn] + ') yang kekal dalam turasat.'; sel.A = A; sel.B = B; } }
      }
      tries.react = (tries.react || 0) + 1;
      if (ok) { if (!marks.react) marks.react = tries.react === 1 ? 1 : 0; fb.innerHTML = '<div class="card vlq ok">✅ ' + esc(msg) + '</div><div class="actions row"><button type="button" class="btn" data-next>' + tr('Next: procedure', 'Seterusnya: prosedur') + '</button></div>'; }
      else fb.innerHTML = '<div class="card vlq no">❌ ' + esc(msg) + '</div>';
    }
    function drawProc() {
      const done = proc.done, shown = proc.order.filter((i) => !done.includes(i));
      $$(host, '#sScene').innerHTML = scene(done.length ? proc.steps[done[done.length - 1]].k : 'none', t);
      $$(host, '#sDone').innerHTML = done.map((i) => '<li>' + esc(proc.steps[i].t) + '</li>').join('');
      $$(host, '#sCards').innerHTML = shown.map((i) => '<button type="button" class="btn ghost" data-c="' + i + '">' + esc(proc.steps[i].t) + '</button>').join('');
      if (!shown.length) { $$(host, '#sFb').innerHTML = '<div class="card vlq ok">✅ ' + tr('Procedure complete.', 'Prosedur lengkap.') + ' ' + (t.method === 'ppt' ? 'Mendakan' : 'Hablur') + ' ' + esc(t.f) + ' diperoleh.</div><div class="actions row"><button type="button" class="btn" data-next>' + tr('Next: equation', 'Seterusnya: persamaan') + '</button></div>'; }
    }
    function eqAnswer() {
      if (t.method === 'ppt') return [t.ion];
      if (t.method === 'alkali') return [t.eq.x];
      return [t.eq[sel.solid]];
    }
    function finish() {
      const m = total();
      return '<h3>🎉 ' + esc(t.f) + ': ' + m + ' / ' + maxMarks + '</h3><div class="vltab"><table><tr><th>' + tr('Part', 'Bahagian') + '</th><th>' + tr('Marks', 'Markah') + '</th></tr><tr><td>' + tr('Method', 'Kaedah') + '</td><td>' + marks.method + ' / 1</td></tr><tr><td>' + tr('Reactants', 'Bahan') + '</td><td>' + marks.react + ' / 1</td></tr><tr><td>' + tr('Procedure', 'Prosedur') + '</td><td>' + marks.proc + ' / 2</td></tr><tr><td>' + tr('Equation', 'Persamaan') + '</td><td>' + marks.eq + ' / 2</td></tr><tr><td>Quiz</td><td>' + marks.quiz + ' / 2</td></tr></table></div>' +
        '<div class="vlnote">' + (t.method === 'ppt' ? '<b>Persamaan ion:</b> ' + esc(t.ion) + '<br><b>Persamaan kimia:</b> ' + esc(t.chem) : '<b>Persamaan:</b> ' + esc(eqAnswer()[0])) + '</div><div class="actions row"><button type="button" class="btn" data-again>' + tr('Prepare another salt', 'Sediakan garam lain') + '</button></div>';
    }
    function save() {
      const key = 'sq:salt-' + t.id, best = typeof Core.S.ex.q[key] === 'number' ? Core.S.ex.q[key] : 0, m = total(), d = Math.max(0, m - best);
      if (m > best) Core.S.ex.q[key] = m; let xp = d * 2; if (m >= maxMarks && best < maxMarks) xp += 5;
      if (xp) { Core.addXP(xp); Core.touchStreak(); UIKit.toast('🧂 +' + xp + ' XP'); } Core.save();
    }
    function goQuiz() { ph = 'quiz'; quiz = QUIZ[t.method].map((q) => { const idx = q.o.map((o, i) => i), s = Predict.shuffle(idx); return { q: q.q, o: s.map((i) => q.o[i]), a: s.indexOf(q.a) }; }); qi = 0; draw(); }

    host.addEventListener('click', (e) => {
      const el = (s) => e.target.closest(s);
      let b;
      if ((b = el('[data-t]'))) {
        t = TARGETS.find((x) => x.id === b.dataset.t); ph = 'method';
        const go = () => { draw(); };
        if (Predict.on()) {
          host.innerHTML = '<div class="card vl"><div id="sPred"></div></div>'; const sol = SOL(t.cat, t.an), spec = { title: tr('Predict first', 'Ramal dahulu'), items: [{ q: 'Adakah ' + t.f + ' larut dalam air?', opts: ['Larut', 'Tidak larut'], a: sol ? 0 : 1, why: sol ? 'Garam ini larut, maka ia boleh disediakan melalui asid + pepejal atau asid + alkali.' : 'Garam ini tidak larut, maka ia disediakan melalui pemendakan.' }] };
          Predict.ask($$(host, '#sPred'), spec, (a) => { go(); if (a) { const pb = $$(host, '#sPred'); Predict.reveal(pb, spec, a); } });
        } else go();
        return;
      }
      if ((b = el('[data-m]'))) {
        const ok = b.dataset.m === t.method, fb = $$(host, '#sFb'); tries.method = (tries.method || 0) + 1;
        if (ok) { if (tries.method === 1) marks.method = 1; const sol = SOL(t.cat, t.an); fb.innerHTML = '<div class="card vlq ok">✅ ' + (t.method === 'ppt' ? t.f + ' tidak larut dalam air, maka disediakan melalui pemendakan (tindak balas ganda dua antara dua larutan garam larut).' : t.method === 'alkali' ? t.f + ' ialah garam larut bagi kation ' + CAT[t.cat] + '. Logam dan oksida/karbonat bagi kation ini terlalu reaktif atau tidak sesuai ditambah ke dalam asid, maka asid dineutralkan dengan alkali melalui pentitratan.' : t.f + ' ialah garam larut yang bukan garam natrium, kalium atau ammonium, maka asid ditindak balas dengan pepejal berlebihan.') + '</div><div class="actions row"><button type="button" class="btn" data-next>' + tr('Next: reactants', 'Seterusnya: bahan') + '</button></div>'; fb.dataset.ok = 1; void sol; }
        else fb.innerHTML = '<div class="card vlq no">❌ ' + (b.dataset.m === 'ppt' ? t.f + ' larut dalam air; pemendakan hanya sesuai untuk garam tidak larut.' : t.method === 'ppt' ? t.f + ' tidak larut dalam air; ia tidak boleh disediakan daripada asid dan bahan larut sahaja. Gunakan pemendakan.' : b.dataset.m === 'alkali' ? 'Garam ini mempunyai kation daripada logam yang boleh ditambah terus kepada asid dan tidak perlu dititrat.' : 'Kation ' + CAT[t.cat] + ' membentuk garam yang larut dengan alkali; logam K/Na terlalu reaktif dan garam ammonium tiada pepejal. Gunakan pentitratan.') + '</div>';
        return;
      }
      if (el('[data-next]')) {
        if (ph === 'method') { ph = 'react'; draw(); }
        else if (ph === 'react') { ph = 'proc'; const steps = procSteps(t, sel); proc = { steps, order: Predict.shuffle(steps.map((_, i) => i)), done: [], errs: 0 }; draw(); }
        else if (ph === 'proc') { marks.proc = proc.errs === 0 ? 2 : proc.errs <= 2 ? 1 : 0; ph = 'eq'; draw(); }
        else if (ph === 'eq') goQuiz();
        return;
      }
      if (ph === 'react') {
        if ((b = el('[data-a]'))) { sel.acid = b.dataset.a; drawReact(); return; }
        if ((b = el('[data-s]'))) { sel.solid = b.dataset.s; drawReact(); return; }
        if ((b = el('[data-k]'))) { sel.alk = b.dataset.k; drawReact(); return; }
        if ((b = el('[data-p]'))) { const p = sel.pair || []; const i = p.indexOf(b.dataset.p); if (i >= 0) p.splice(i, 1); else { if (p.length >= 2) p.shift(); p.push(b.dataset.p); } sel.pair = p; drawReact(); return; }
        if (el('[data-mix]')) { checkReact(); return; }
      }
      if (ph === 'proc' && (b = el('[data-c]'))) {
        const i = +b.dataset.c, next = proc.done.length;
        if (i === next) { proc.done.push(i); drawProc(); }
        else { proc.errs++; const fb = $$(host, '#sFb'); fb.innerHTML = '<div class="card vlq no">❌ ' + tr('Not yet. Think about what must happen before this step.', 'Belum lagi. Fikirkan apa yang perlu berlaku sebelum langkah ini.') + '</div>'; }
        return;
      }
      if (ph === 'eq') {
        if ((b = el('[data-ch]'))) { const inp = $$(host, '#sEq'); inp.value += b.dataset.ch; inp.focus(); return; }
        if (el('[data-eqchk]')) {
          const inp = $$(host, '#sEq'), g = Struct.normEq(inp.value), fb = $$(host, '#sFb'); if (!g) { fb.innerHTML = '<p class="muted">' + tr('Type your equation first.', 'Taip persamaan anda dahulu.') + '</p>'; return; }
          tries.eq = (tries.eq || 0) + 1; const ans = eqAnswer();
          if (ans.some((a) => Struct.normEq(a) === g)) { marks.eq = tries.eq === 1 ? 2 : tries.eq === 2 ? 1 : 0; fb.innerHTML = '<div class="card vlq ok">✅ ' + tr('Correct!', 'Betul!') + ' <b>' + esc(ans[0]) + '</b></div><div class="actions row"><button type="button" class="btn" data-next>' + tr('Next: quiz', 'Seterusnya: kuiz') + '</button></div>'; }
          else if (tries.eq >= 3) { marks.eq = 0; fb.innerHTML = '<div class="card vlq no">❌ ' + tr('Answer', 'Jawapan') + ': <b>' + esc(ans[0]) + '</b></div><div class="actions row"><button type="button" class="btn" data-next>' + tr('Next: quiz', 'Seterusnya: kuiz') + '</button></div>'; }
          else fb.innerHTML = '<div class="card vlq no">❌ ' + tr('Not quite. Check the formulae and the balancing.', 'Belum tepat. Semak formula dan keseimbangan persamaan.') + (t.method === 'ppt' ? ' Persamaan ion hanya mengandungi ion yang bergabung dan hasil mendakan (tanpa ion spektator).' : '') + '</div>';
          return;
        }
      }
      if (ph === 'quiz' && (b = el('[data-q]'))) {
        const q = quiz[qi], i = +b.dataset.q, fb = $$(host, '#sFb'); if (fb.dataset.done) return; fb.dataset.done = 1;
        if (i === q.a) { marks.quiz++; fb.innerHTML = '<div class="card vlq ok">✅ ' + tr('Correct!', 'Betul!') + '</div>'; } else fb.innerHTML = '<div class="card vlq no">❌ ' + tr('Answer', 'Jawapan') + ': <b>' + esc(q.o[q.a]) + '</b></div>';
        fb.innerHTML += '<div class="actions row"><button type="button" class="btn" data-qn>' + (qi + 1 < quiz.length ? tr('Next', 'Seterusnya') : tr('Finish', 'Selesai')) + '</button></div>'; return;
      }
      if (el('[data-qn]')) { if (qi + 1 < quiz.length) { qi++; draw(); } else { save(); ph = 'done'; draw(); } return; }
      if (el('[data-again]')) { reset(); draw(); }
    });
    reset(); draw();
  }

  window.Sims = Object.assign(window.Sims || {}, { saltlab: saltlab });
  window.SimsMeta = Object.assign(window.SimsMeta || {}, {
    saltlab: { ico: '🧂', en: 'Salt preparation lab', ms: 'Makmal penyediaan garam', den: 'Choose the right method, reactants and procedure to prepare soluble and insoluble salts.', dms: 'Pilih kaedah, bahan dan prosedur yang betul untuk menyediakan garam larut dan tidak larut.' }
  });
})();

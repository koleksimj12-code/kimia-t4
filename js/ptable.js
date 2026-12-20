// Periodic table explorer (Lab). Registers window.Sims.ptable. Chemistry content in Bahasa Melayu, UI chrome follows app language.
(function () {
  'use strict';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lang = () => (window.UIKit && UIKit.S().lang) || 'en';
  const tr = (en, ms) => (lang() === 'ms' ? ms : en);
  const alive = (h) => document.body.contains(h);
  const RAW = 'H|Hidrogen|1.008 He|Helium|4.003 Li|Litium|6.94 Be|Berilium|9.012 B|Boron|10.81 C|Karbon|12.011 N|Nitrogen|14.007 O|Oksigen|15.999 F|Fluorin|18.998 Ne|Neon|20.18 Na|Natrium|22.99 Mg|Magnesium|24.305 Al|Aluminium|26.982 Si|Silikon|28.085 P|Fosforus|30.974 S|Sulfur|32.06 Cl|Klorin|35.45 Ar|Argon|39.948 K|Kalium|39.098 Ca|Kalsium|40.078 Sc|Skandium|44.956 Ti|Titanium|47.867 V|Vanadium|50.942 Cr|Kromium|51.996 Mn|Mangan|54.938 Fe|Ferum|55.845 Co|Kobalt|58.933 Ni|Nikel|58.693 Cu|Kuprum|63.546 Zn|Zink|65.38 Ga|Galium|69.723 Ge|Germanium|72.63 As|Arsenik|74.922 Se|Selenium|78.971 Br|Bromin|79.904 Kr|Kripton|83.798 Rb|Rubidium|85.468 Sr|Strontium|87.62 Y|Itrium|88.906 Zr|Zirkonium|91.224 Nb|Niobium|92.906 Mo|Molibdenum|95.95 Tc|Teknetium|98 Ru|Rutenium|101.07 Rh|Rodium|102.91 Pd|Paladium|106.42 Ag|Argentum|107.87 Cd|Kadmium|112.41 In|Indium|114.82 Sn|Stanum|118.71 Sb|Antimoni|121.76 Te|Telurium|127.6 I|Iodin|126.9 Xe|Xenon|131.29 Cs|Sesium|132.91 Ba|Barium|137.33 La|Lantanum|138.91 Ce|Serium|140.12 Pr|Praseodimium|140.91 Nd|Neodimium|144.24 Pm|Prometium|145 Sm|Samarium|150.36 Eu|Europium|151.96 Gd|Gadolinium|157.25 Tb|Terbium|158.93 Dy|Disprosium|162.5 Ho|Holmium|164.93 Er|Erbium|167.26 Tm|Tulium|168.93 Yb|Iterbium|173.05 Lu|Lutetium|174.97 Hf|Hafnium|178.49 Ta|Tantalum|180.95 W|Tungsten|183.84 Re|Renium|186.21 Os|Osmium|190.23 Ir|Iridium|192.22 Pt|Platinum|195.08 Au|Aurum|196.97 Hg|Merkuri|200.59 Tl|Talium|204.38 Pb|Plumbum|207.2 Bi|Bismut|208.98 Po|Polonium|209 At|Astatin|210 Rn|Radon|222 Fr|Fransium|223 Ra|Radium|226 Ac|Aktinium|227 Th|Torium|232.04 Pa|Protaktinium|231.04 U|Uranium|238.03 Np|Neptunium|237 Pu|Plutonium|244 Am|Amerisium|243 Cm|Kurium|247 Bk|Berkelium|247 Cf|Kalifornium|251 Es|Einsteinium|252 Fm|Fermium|257 Md|Mendelevium|258 No|Nobelium|259 Lr|Lawrensium|266 Rf|Rutherfordium|267 Db|Dubnium|268 Sg|Seaborgium|269 Bh|Bohrium|270 Hs|Hassium|277 Mt|Meitnerium|278 Ds|Darmstadtium|281 Rg|Roentgenium|282 Cn|Kopernisium|285 Nh|Nihonium|286 Fl|Flerovium|289 Mc|Moskovium|290 Lv|Livermorium|293 Ts|Tenesin|294 Og|Oganeson|294';
  const SPM = { 1: 1, 2: 4, 3: 7, 4: 9, 5: 11, 6: 12, 7: 14, 8: 16, 9: 19, 10: 20, 11: 23, 12: 24, 13: 27, 14: 28, 15: 31, 16: 32, 17: 35.5, 18: 40, 19: 39, 20: 40, 26: 56, 29: 64, 30: 65, 47: 108, 82: 207 };
  const EL = RAW.split(' ').map((s, i) => { const p = s.split('|'); return { z: i + 1, s: p[0], n: p[1], ar: +p[2] }; });
  const set = (arr, c) => arr.forEach((z) => { EL[z - 1].c = c; });
  const rng = (a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; };
  EL.forEach((e) => { e.c = 'post'; });
  set([3, 11, 19, 37, 55, 87], 'alk'); set([4, 12, 20, 38, 56, 88], 'ake'); set([].concat(rng(21, 30), rng(39, 48), rng(72, 80), rng(104, 112)), 'tra'); set(rng(57, 71), 'lan'); set(rng(89, 103), 'act');
  set([5, 14, 32, 33, 51, 52], 'met'); set([1, 6, 7, 8, 15, 16, 34], 'non'); set([9, 17, 35, 53, 85, 117], 'hal'); set([2, 10, 18, 36, 54, 86, 118], 'nob');
  const GAS = [1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 86], LIQ = [35, 80], UNK = [85, 87].concat(rng(104, 118));
  EL.forEach((e) => {
    const z = e.z; let g, p, f = false;
    if (z <= 2) { p = 1; g = z === 1 ? 1 : 18; } else if (z <= 10) { p = 2; g = z <= 4 ? z - 2 : z + 8; } else if (z <= 18) { p = 3; g = z <= 12 ? z - 10 : z; } else if (z <= 36) { p = 4; g = z - 18; } else if (z <= 54) { p = 5; g = z - 36; }
    else if (z <= 56) { p = 6; g = z - 54; } else if (z <= 71) { p = 6; f = true; } else if (z <= 86) { p = 6; g = z - 68; } else if (z <= 88) { p = 7; g = z - 86; } else if (z <= 103) { p = 7; f = true; } else { p = 7; g = z - 100; }
    e.p = p; e.g = g; e.f = f;
    e.st = GAS.includes(z) ? 'g' : LIQ.includes(z) ? 'l' : UNK.includes(z) ? 'u' : 's';
    e.spm = SPM[z] != null ? SPM[z] : null;
  });
  const CAT = { alk: ['Logam alkali', '#e8553d'], ake: ['Logam alkali bumi', '#f08a3c'], tra: ['Unsur peralihan', '#e3b53b'], post: ['Logam lain', '#7aa874'], met: ['Separa logam', '#3fa59a'], non: ['Bukan logam', '#4f8fd6'], hal: ['Halogen', '#8e6fd0'], nob: ['Gas adi', '#c768a8'], lan: ['Lantanida', '#9aa4b5'], act: ['Aktinida', '#7f8aa0'] };
  const ST = { s: ['Pepejal', '#8a96a8'], l: ['Cecair', '#2f9fbf'], g: ['Gas', '#e0793a'], u: ['Tidak diketahui', '#d3d9e2'] };
  const RAD = { 1: 31, 2: 28, 3: 128, 4: 96, 5: 84, 6: 76, 7: 71, 8: 66, 9: 57, 10: 58, 11: 166, 12: 141, 13: 121, 14: 111, 15: 107, 16: 105, 17: 102, 18: 106, 19: 203, 20: 176, 21: 170, 22: 160, 23: 153, 24: 139, 25: 139, 26: 132, 27: 126, 28: 124, 29: 132, 30: 122, 31: 122, 32: 120, 33: 119, 34: 120, 35: 120, 36: 116, 37: 220, 53: 139, 54: 140, 55: 244 };
  const ION = { 3: 'Li⁺', 4: 'Be²⁺', 11: 'Na⁺', 12: 'Mg²⁺', 13: 'Al³⁺', 19: 'K⁺', 20: 'Ca²⁺', 7: 'N³⁻', 8: 'O²⁻', 9: 'F⁻', 15: 'P³⁻', 16: 'S²⁻', 17: 'Cl⁻', 35: 'Br⁻', 53: 'I⁻', 26: 'Fe²⁺ atau Fe³⁺', 29: 'Cu²⁺', 30: 'Zn²⁺', 47: 'Ag⁺', 82: 'Pb²⁺', 37: 'Rb⁺', 55: 'Cs⁺', 56: 'Ba²⁺' };
  const FACT = { 1: 'Unsur teringan. Gas diatom H₂, bukan logam walaupun berada di Kumpulan 1.', 2: 'Gas adi pertama. Mempunyai 2 elektron valens (susunan duplet) maka sangat stabil. Digunakan dalam belon.', 3: 'Logam alkali paling ringan. Bertindak balas dengan air menghasilkan LiOH dan gas H₂. Disimpan dalam minyak.', 4: 'Logam alkali bumi yang ringan dan keras.', 5: 'Separa logam. Sifatnya antara logam dan bukan logam.', 6: 'Bukan logam. Terdapat dalam semua sebatian organik. Alotrop: grafit dan intan.', 7: 'N₂ membentuk 78% udara. Ikatan ganda tiga yang kuat menjadikannya tidak reaktif.', 8: 'O₂ membentuk 21% udara. Diperlukan untuk pembakaran dan respirasi.', 9: 'Halogen paling reaktif. Gas kuning pucat.', 10: 'Gas adi dengan oktet lengkap. Digunakan dalam lampu iklan.', 11: 'Logam alkali lembut. Bertindak balas cergas dengan air menghasilkan NaOH dan gas H₂. Ion Na⁺ terdapat dalam garam dapur.', 12: 'Logam alkali bumi. Terbakar dengan nyalaan putih terang. Digunakan dalam aloi ringan.', 13: 'Logam ringan. Lapisan aluminium oksida melindunginya daripada kakisan.', 14: 'Separa logam. Bahan utama pasir dan cip elektronik.', 15: 'Bukan logam. Digunakan dalam baja.', 16: 'Bukan logam pepejal kuning. Digunakan untuk menghasilkan asid sulfurik.', 17: 'Halogen. Gas kuning kehijauan yang beracun. Digunakan untuk membunuh kuman dalam air. Ion Cl⁻ terdapat dalam garam dapur.', 18: 'Gas adi paling banyak dalam udara (0.9%). Digunakan dalam mentol berfilamen.', 19: 'Logam alkali yang lebih reaktif daripada natrium. Bertindak balas dengan air dan menyala dengan nyalaan ungu.', 20: 'Logam alkali bumi dalam batu kapur dan tulang.', 22: 'Unsur peralihan. Kuat dan ringan, digunakan dalam pesawat.', 24: 'Unsur peralihan. Digunakan untuk menyadur dan dalam keluli nirkarat.', 25: 'Unsur peralihan. Mangan(IV) oksida ialah mangkin bagi penguraian hidrogen peroksida.', 26: 'Unsur peralihan. Membentuk ion Fe²⁺ dan Fe³⁺. Asas keluli. Digunakan sebagai mangkin dalam Proses Haber.', 27: 'Unsur peralihan. Sebatiannya berwarna merah jambu atau biru.', 28: 'Unsur peralihan. Digunakan sebagai mangkin dan dalam aloi.', 29: 'Unsur peralihan. Pengalir elektrik yang baik. Ion Cu²⁺ berwarna biru.', 30: 'Logam yang digunakan untuk menyadur besi (galvani) bagi mencegah pengaratan.', 35: 'Halogen. Cecair perang kemerahan pada suhu bilik.', 36: 'Gas adi.', 37: 'Logam alkali yang sangat reaktif, lebih reaktif daripada kalium.', 47: 'Logam peralihan. Pengalir elektrik terbaik.', 50: 'Digunakan dalam aloi piuter dan gangsa.', 53: 'Halogen. Pepejal kelabu gelap yang menyejat menjadi wap ungu.', 54: 'Gas adi.', 55: 'Logam alkali paling reaktif dalam kumpulannya yang boleh diperoleh dengan mudah.', 79: 'Logam mulia yang tidak bertindak balas dengan kebanyakan bahan kimia.', 80: 'Satu-satunya logam yang cecair pada suhu bilik.', 82: 'Logam berat yang toksik. Digunakan dalam bateri asid plumbum.', 86: 'Gas adi radioaktif.', 87: 'Logam alkali radioaktif yang sangat jarang.' };
  const SUP = (n) => String(n).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] || d).join('');
  function shellsOf(z) {
    if (z <= 2) return [z]; if (z <= 10) return [2, z - 2]; if (z <= 18) return [2, 8, z - 10]; if (z <= 20) return [2, 8, 8, z - 18];
    if (z <= 30) { if (z === 24) return [2, 8, 13, 1]; if (z === 29) return [2, 8, 18, 1]; return [2, 8, z - 12, 2]; } if (z <= 36) return [2, 8, 18, z - 28]; return null;
  }
  const valOf = (e) => { const s = shellsOf(e.z); if (e.c === 'tra' || e.f || !s) return e.g === 1 || e.g === 2 ? e.g : (e.g >= 13 && e.g <= 18 ? e.g - 10 : null); return e.g === 18 ? (e.z === 2 ? 2 : 8) : (e.g >= 13 ? e.g - 10 : e.g); };
  function valence(e) { if (e.f || e.c === 'tra') return null; if (e.g === 1 || e.g === 2) return e.g; if (e.g >= 13 && e.g <= 18) return e.z === 2 ? 2 : e.g - 10; return null; }
  void valOf;
  // table layout
  function pos(e) { if (e.f) return { r: e.z <= 71 ? 9 : 10, c: (e.z <= 71 ? e.z - 57 : e.z - 89) + 3 }; return { r: e.p, c: e.g }; }
  function colorFor(mode, e, rmin, rmax) {
    if (mode === 'cat') return CAT[e.c][1];
    if (mode === 'st') return ST[e.st][1];
    if (mode === 'val') { const v = valence(e); if (v == null) return '#c9d1dd'; return ['#c9d1dd', '#e8553d', '#f08a3c', '#e3b53b', '#7aa874', '#3fa59a', '#4f8fd6', '#8e6fd0', '#c768a8'][v]; }
    const r = RAD[e.z]; if (r == null) return '#c9d1dd'; const u = (r - rmin) / (rmax - rmin), a = [47, 111, 205], b = [232, 85, 61]; return 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',') + ')';
  }
  function ptable(host) {
    let mode = 'cat', sel = EL[10], all = false, trend = null, quiz = null, tick = 0;
    host.innerHTML = '<div class="card vl pt">' +
      '<div class="ptbar"><input id="ptQ" type="search" placeholder="' + tr('Search: name, symbol or number', 'Cari: nama, simbol atau nombor') + '" aria-label="search">' +
      '<div class="vlind" id="ptMode"></div></div>' +
      '<div class="ptscroll"><div class="ptgrid" id="ptGrid"></div></div>' +
      '<div class="ptleg" id="ptLeg"></div>' +
      '<label class="between"><span>' + tr('Show all 118 elements', 'Tunjuk semua 118 unsur') + '</span><input type="checkbox" id="ptAll"></label>' +
      '<div class="ptdet" id="ptDet"></div>' +
      '<h3 class="vlh">' + tr('Trends', 'Trend') + '</h3><div class="vlind" id="ptTr"></div><div id="ptTrBox"></div>' +
      '<div class="actions row"><button class="btn" id="ptQuiz">🎯 ' + tr('Table challenge', 'Cabaran jadual') + '</button></div><div id="ptQz"></div>' +
      '<p class="muted"><small>' + tr('Tip: the number of shells equals the period number; valence electrons equal the group number (minus 10 for Groups 13 to 18).', 'Petua: bilangan petala sama dengan nombor kala; elektron valens sama dengan nombor kumpulan (tolak 10 bagi Kumpulan 13 hingga 18).') + '</small></p></div>';
    const $ = (s) => host.querySelector(s);
    const MODES = [['cat', 'Kategori'], ['st', 'Keadaan fizik'], ['val', 'Elektron valens'], ['rad', 'Saiz atom']];
    $('#ptMode').innerHTML = MODES.map((m) => '<button class="chip" data-mode="' + m[0] + '">' + m[1] + '</button>').join('');
    const TR = [['g1', 'Kumpulan 1'], ['g17', 'Kumpulan 17'], ['g18', 'Kumpulan 18'], ['p3', 'Kala 3'], ['tr', 'Unsur peralihan']];
    $('#ptTr').innerHTML = TR.map((m) => '<button class="chip" data-tr="' + m[0] + '">' + m[1] + '</button>').join('');
    const inTrend = (e) => trend === 'g1' ? [3, 11, 19, 37, 55].includes(e.z) : trend === 'g17' ? [9, 17, 35, 53].includes(e.z) : trend === 'g18' ? [2, 10, 18, 36, 54].includes(e.z) : trend === 'p3' ? e.p === 3 : trend === 'tr' ? (e.z >= 21 && e.z <= 30) : false;
    function grid() {
      const list = EL.filter((e) => all || e.z <= 36), rows = all ? 10 : 4, rs = Object.values(RAD), rmin = Math.min.apply(null, rs), rmax = Math.max.apply(null, rs);
      const arr = new Array(rows * 18).fill(null);
      list.forEach((e) => { const p = pos(e); if (p.r <= rows) arr[(p.r - 1) * 18 + (p.c - 1)] = e; });
      if (all) { arr[5 * 18 + 2] = 'La'; arr[6 * 18 + 2] = 'Ac'; }
      host.querySelector('#ptGrid').style.setProperty('--rows', rows);
      $('#ptGrid').innerHTML = arr.map((e) => {
        if (!e) return '<i class="pte empty"></i>'; if (typeof e === 'string') return '<i class="pte ph">' + (e === 'La' ? '57–71' : '89–103') + '</i>';
        const dim = trend && !inTrend(e) ? ' dim' : '', on = sel && sel.z === e.z ? ' sel' : '', hl = trend && inTrend(e) ? ' hl' : '';
        return '<button class="pte' + dim + on + hl + '" data-z="' + e.z + '" style="background:' + colorFor(mode, e, rmin, rmax) + '" aria-label="' + esc(e.n) + '"><small>' + e.z + '</small><b>' + e.s + '</b></button>';
      }).join('');
    }
    function legend() {
      let items = []; if (mode === 'cat') items = Object.keys(CAT).filter((k) => all || (k !== 'lan' && k !== 'act')).map((k) => [CAT[k][1], CAT[k][0]]); else if (mode === 'st') items = Object.keys(ST).map((k) => [ST[k][1], ST[k][0]]);
      else if (mode === 'val') items = [1, 2, 3, 4, 5, 6, 7, 8].map((v) => [['', '#e8553d', '#f08a3c', '#e3b53b', '#7aa874', '#3fa59a', '#4f8fd6', '#8e6fd0', '#c768a8'][v], v + ' e⁻ valens']).concat([['#c9d1dd', 'Peralihan / lain']]);
      else items = [['rgb(47,111,205)', 'Kecil'], ['rgb(140,98,133)', 'Sederhana'], ['rgb(232,85,61)', 'Besar'], ['#c9d1dd', 'Tiada data']];
      $('#ptLeg').innerHTML = items.map((i) => '<span><i style="background:' + i[0] + '"></i>' + i[1] + '</span>').join('') + (mode === 'rad' ? '<span class="muted">Jejari kovalen (pm), unsur 1–37, 53–55</span>' : '');
      host.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('on', b.dataset.mode === mode));
      host.querySelectorAll('[data-tr]').forEach((b) => b.classList.toggle('on', b.dataset.tr === trend));
    }
    function detail() {
      const e = sel, sh = shellsOf(e.z), n = Math.round(SPM[e.z] != null ? SPM[e.z] : e.ar) - e.z, v = valence(e);
      const arrange = sh ? sh.join('.') : null;
      let h = '<div class="ptleft"><div class="ptsym" style="background:' + colorFor('cat', e, 0, 1) + '"><small>' + e.z + '</small><b>' + e.s + '</b><span>' + esc(e.n) + '</span></div><svg id="ptSh" viewBox="0 0 170 170" class="ptsh" role="img" aria-label="electron arrangement"></svg></div>';
      h += '<div class="ptinfo"><div class="ptkv"><span>Kategori</span><b>' + CAT[e.c][0] + '</b></div>' +
        '<div class="ptkv"><span>Jisim atom relatif</span><b>' + (e.spm != null ? e.spm : (+e.ar).toFixed(1)) + '</b></div>' +
        '<div class="ptkv"><span>Kumpulan · Kala</span><b>' + (e.f ? '— · ' + e.p : e.g + ' · ' + e.p) + '</b></div>' +
        '<div class="ptkv"><span>Keadaan pada suhu bilik</span><b>' + ST[e.st][0] + '</b></div>' +
        '<div class="ptkv"><span>Proton · Neutron · Elektron</span><b>' + e.z + ' · ' + n + ' · ' + e.z + '</b></div>' +
        '<div class="ptkv"><span>Susunan elektron</span><b>' + (arrange || 'Di luar skop KSSM') + '</b></div>' +
        (v != null ? '<div class="ptkv"><span>Elektron valens</span><b>' + v + '</b></div>' : '') +
        (ION[e.z] ? '<div class="ptkv"><span>Ion lazim</span><b>' + ION[e.z] + '</b></div>' : '') + '</div>';
      h += '<p class="ptfact">' + esc(FACT[e.z] || ((e.c === 'tra' ? 'Unsur peralihan: ' : '') + CAT[e.c][0] + '.')) + '</p>';
      if (sh && v != null) h += '<p class="ptrule muted">Petala berisi elektron: <b>' + sh.length + '</b> = nombor kala <b>' + e.p + '</b>. Elektron valens <b>' + v + '</b> ' + (e.g <= 2 ? '= nombor kumpulan ' + e.g : '= ' + e.g + ' − 10') + '.</p>';
      $('#ptDet').innerHTML = h; drawShell();
    }
    function drawShell(t) {
      const svg = $('#ptSh'); if (!svg) return; const sh = shellsOf(sel.z); let s = '';
      if (!sh) { svg.innerHTML = '<text x="85" y="90" text-anchor="middle" class="xs" fill="currentColor">Susunan elektron</text><text x="85" y="106" text-anchor="middle" class="xs" fill="currentColor">tidak dalam sukatan</text>'; return; }
      const R = [22, 40, 58, 76].slice(0, sh.length); s += '<circle cx="85" cy="85" r="12" fill="#c0392b"/><text x="85" y="89" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">' + sel.z + '+</text>';
      sh.forEach((c, i) => { s += '<circle cx="85" cy="85" r="' + R[i] + '" fill="none" stroke="var(--line)" stroke-width="1.5"/>'; for (let k = 0; k < c; k++) { const a = (k / c) * Math.PI * 2 + (t || 0) * (0.0006 / (i + 1)) * (i % 2 ? -1 : 1); s += '<circle cx="' + (85 + R[i] * Math.cos(a)).toFixed(1) + '" cy="' + (85 + R[i] * Math.sin(a)).toFixed(1) + '" r="3.4" fill="' + (i === sh.length - 1 ? '#e0a100' : '#2f6fd0') + '"/>'; } });
      svg.innerHTML = s;
    }
    (function loop(t) { if (!alive(host)) return; tick++; if (tick % 2 === 0) drawShell(t); requestAnimationFrame(loop); })(0);
    function selectEl(e, scroll) { sel = e; grid(); detail(); if (scroll) { const d = $('#ptDet'), r = d.getBoundingClientRect(); if (r.top > innerHeight * 0.7 || r.bottom < 60) d.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } }
    // trends
    function bars(vals, mx, color, lab) { return '<div class="ptbars"><b>' + lab + '</b>' + vals.map((v) => '<div class="ptbr"><span>' + v[0] + '</span><i style="width:' + Math.max(4, v[1] / mx * 100) + '%;background:' + color + '"></i><em>' + v[2] + '</em></div>').join('') + '</div>'; }
    function trendBox() {
      const box = $('#ptTrBox'); if (!trend) { box.innerHTML = ''; return; }
      let h = '';
      if (trend === 'g1') h = bars([['Li', 128, '128'], ['Na', 166, '166'], ['K', 203, '203'], ['Rb', 220, '220'], ['Cs', 244, '244']], 244, '#e8553d', 'Saiz atom (pm)') + bars([['Li', 1, 'rendah'], ['Na', 2, ''], ['K', 3, ''], ['Rb', 4, ''], ['Cs', 5, 'tinggi']], 5, '#f08a3c', 'Kereaktifan dengan air') + '<p>Menuruni Kumpulan 1, <b>saiz atom bertambah</b> kerana bilangan petala bertambah. Daya tarikan nukleus ke atas elektron valens <b>berkurang</b>, maka elektron valens lebih mudah dilepaskan. Kereaktifan <b>meningkat</b>.</p>';
      else if (trend === 'g17') h = bars([['F', 57, '57'], ['Cl', 102, '102'], ['Br', 120, '120'], ['I', 139, '139']], 139, '#8e6fd0', 'Saiz atom (pm)') + bars([['F', 4, 'tinggi'], ['Cl', 3, ''], ['Br', 2, ''], ['I', 1, 'rendah']], 4, '#c768a8', 'Kereaktifan') + '<p>Menuruni Kumpulan 17, saiz atom bertambah. Nukleus kurang mampu menarik elektron daripada atom lain, maka atom <b>lebih sukar menerima elektron</b>. Kereaktifan <b>berkurang</b>. Fluorin paling reaktif.</p>';
      else if (trend === 'g18') h = bars([['He', 28, '28'], ['Ne', 58, '58'], ['Ar', 106, '106'], ['Kr', 116, '116'], ['Xe', 140, '140']], 140, '#c768a8', 'Saiz atom (pm)') + '<p>Semua gas adi mempunyai petala valens yang <b>lengkap</b> (duplet bagi He, oktet bagi yang lain). Atomnya stabil, maka <b>tidak reaktif</b> dan wujud sebagai atom tunggal (monoatom).</p>';
      else if (trend === 'p3') h = bars([['Na', 166, '166'], ['Mg', 141, '141'], ['Al', 121, '121'], ['Si', 111, '111'], ['P', 107, '107'], ['S', 105, '105'], ['Cl', 102, '102']], 166, '#2f6fd0', 'Saiz atom (pm), Ar dikecualikan') + '<p>Merentasi Kala 3 daripada kiri ke kanan, bilangan proton bertambah dengan bilangan petala yang sama (3). Daya tarikan nukleus ke atas elektron <b>bertambah</b>, maka <b>saiz atom mengecil</b>. Sifat berubah daripada logam (Na, Mg, Al) kepada bukan logam, dan oksida daripada bes kepada amfoterik kepada asid.</p>';
      else h = '<div class="ptions">' + [['Cu²⁺', '#3b8fd6', 'biru'], ['Fe²⁺', '#8fc79a', 'hijau pucat'], ['Fe³⁺', '#c8864a', 'perang'], ['Cr³⁺', '#4aa36a', 'hijau'], ['Mn²⁺', '#f0c4cf', 'merah jambu pucat'], ['Ni²⁺', '#5fbf7a', 'hijau'], ['Co²⁺', '#e88aa6', 'merah jambu']].map((x) => '<span><i style="background:' + x[1] + '"></i><b>' + x[0] + '</b> ' + x[2] + '</span>').join('') + '</div><p>Unsur peralihan (Skandium hingga Zink dalam jadual ini) mempunyai <b>ciri khas</b>: sebatiannya <b>berwarna</b>, ia membentuk <b>lebih daripada satu ion</b> (cth. Fe²⁺, Fe³⁺), ia bertindak sebagai <b>mangkin</b>, dan ia membentuk ion kompleks. Zink biasanya tidak dikira sebagai unsur peralihan sebenar kerana ionnya tidak berwarna.</p>';
      box.innerHTML = '<div class="card vlq">' + h + '</div>';
    }
    // quiz
    function makeQ() {
      const pool = EL.filter((e) => e.z <= 36), g = (f) => pool.filter(f), pick = (a) => a[Math.floor(Math.random() * a.length)];
      const mk = [
        () => { const e = pick(g((x) => x.z >= 3 && x.z <= 20)); return { q: 'Klik unsur dengan susunan elektron <b>' + shellsOf(e.z).join('.') + '</b>', a: e.z }; },
        () => { const e = pick(g((x) => !x.f && x.z <= 36 && (x.g <= 2 || x.g >= 13) && x.p >= 2)); return { q: 'Klik unsur di <b>Kumpulan ' + e.g + ', Kala ' + e.p + '</b>', a: e.z }; },
        () => { const e = pick(g((x) => x.c === 'hal' || x.c === 'nob' || x.c === 'alk')); return { q: 'Klik ' + (e.c === 'hal' ? '<b>halogen</b>' : e.c === 'nob' ? '<b>gas adi</b>' : '<b>logam alkali</b>') + ' dalam <b>Kala ' + e.p + '</b>', a: e.z, only: e.c }; },
        () => { const e = pick(g((x) => x.z >= 3 && x.z <= 18 && valence(x))); return { q: 'Klik unsur dengan <b>' + e.p + ' petala</b> berisi elektron dan <b>' + valence(e) + ' elektron valens</b>', a: e.z }; },
        () => { const e = pick(g((x) => x.z <= 20)); return { q: 'Klik unsur yang mempunyai <b>' + e.z + ' proton</b>', a: e.z }; }
      ];
      for (let tries = 0; tries < 50; tries++) { const q = pick(mk)(), cnt = EL.filter((x) => x.z <= 36).filter((x) => matches(q, x)).length; if (cnt === 1 || q.only) return q; }
      return mk[4]();
    }
    function matches(q, x) { if (x.z === q.a) return true; if (q.only) return false; const sh = shellsOf(x.z), ta = shellsOf(q.a); if (/susunan/.test(q.q) && sh && ta) return sh.join('.') === ta.join('.') && x.z !== q.a; return false; }
    function qRender() {
      if (!quiz) { $('#ptQz').innerHTML = ''; return; }
      if (quiz.i >= 5) { const ok = quiz.s >= 4; let xp = ''; if (ok && window.Core) { const key = 'vl:pt:' + Core.dayKey(), d = Core.S.ex.done; if (!d[key]) { d[key] = 1; Core.addXP(5); Core.touchStreak(); Core.save(); xp = ' <b>+5 XP</b>'; if (window.UIKit) UIKit.toast('🧪 ' + tr('Table challenge', 'Cabaran jadual') + ' +5 XP'); } }
        $('#ptQz').innerHTML = '<div class="card vlq ' + (ok ? 'ok' : 'no') + '"><b>' + quiz.s + ' / 5</b> ' + (ok ? 'Hebat!' : 'Cuba lagi untuk skor 4 atau lebih.') + xp + '<button class="btn" id="ptQend">' + tr('Close', 'Tutup') + '</button></div>'; return; }
      $('#ptQz').innerHTML = '<div class="card vlq"><span class="muted">' + (quiz.i + 1) + ' / 5</span><b>' + quiz.cur.q + '</b>' + (quiz.fb ? '<p class="' + (quiz.fb.ok ? '' : 'vlbad') + '">' + quiz.fb.t + '</p>' : '') + '</div>';
    }
    host.addEventListener('click', (e) => {
      const m = e.target.closest('[data-mode]'); if (m) { mode = m.dataset.mode; grid(); legend(); return; }
      const t = e.target.closest('[data-tr]'); if (t) { trend = trend === t.dataset.tr ? null : t.dataset.tr; grid(); legend(); trendBox(); return; }
      const c = e.target.closest('[data-z]');
      if (c) { const el = EL[+c.dataset.z - 1]; if (quiz && quiz.i < 5 && !quiz.lock) { const ok = matches(quiz.cur, el); if (ok) quiz.s++; quiz.fb = { ok: ok, t: ok ? '✅ Betul!' : '❌ Jawapan: <b>' + EL[quiz.cur.a - 1].n + ' (' + EL[quiz.cur.a - 1].s + ')</b>' }; quiz.lock = 1; qRender(); setTimeout(() => { if (!quiz) return; quiz.i++; quiz.lock = 0; quiz.fb = null; if (quiz.i < 5) quiz.cur = makeQ(); qRender(); }, 1300); return; } selectEl(el, true); return; }
      if (e.target.closest('#ptQuiz')) { quiz = { i: 0, s: 0, cur: makeQ(), fb: null }; all = false; $('#ptAll').checked = false; grid(); qRender(); return; }
      if (e.target.closest('#ptQend')) { quiz = null; qRender(); }
    });
    $('#ptAll').addEventListener('change', (e) => { all = e.target.checked; grid(); legend(); });
    $('#ptQ').addEventListener('input', (e) => {
      const v = e.target.value.trim().toLowerCase(); if (!v) return; const f = EL.find((x) => x.s.toLowerCase() === v || String(x.z) === v || x.n.toLowerCase() === v) || EL.find((x) => x.n.toLowerCase().startsWith(v));
      if (f) { if (f.z > 36 && !all) { all = true; $('#ptAll').checked = true; } selectEl(f); }
    });
    grid(); legend(); detail();
  }
  window.Sims = Object.assign(window.Sims || {}, { ptable: ptable });
  window.SimsMeta = Object.assign(window.SimsMeta || {}, { ptable: { ico: '🧬', en: 'Periodic table explorer', ms: 'Penjelajah Jadual Berkala', den: 'Tap any element for its electron arrangement, group, period and facts. Colour by category, state, valence electrons or size, explore trends, and take the table challenge.', dms: 'Ketik mana-mana unsur untuk susunan elektron, kumpulan, kala dan fakta. Warnakan mengikut kategori, keadaan, elektron valens atau saiz, terokai trend dan cuba cabaran jadual.' } });
})();

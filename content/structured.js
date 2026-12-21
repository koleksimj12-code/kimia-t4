// Structured and calculation questions with step marking (SPM style). Content in Bahasa Melayu.
// Step types: num (numeric, with follow-through), sh (short answer), eq (chemical equation), txt (written answer marked by keyword rubric).
(function () {
  'use strict';
  const P = (p, ...k) => ({ p: p, k: k });
  const N = (k, q, ans, unit, w, o) => Object.assign({ k: k, t: 'num', q: q, ans: ans, unit: unit || '', m: 1, w: w }, o || {});
  const S = (k, q, accept, w) => ({ k: k, t: 'sh', q: q, accept: accept, m: 1, w: w || '' });
  const Q = (k, q, accept, w) => ({ k: k, t: 'eq', q: q, accept: accept, m: 1, w: w || '' });
  const T = (k, q, pts, m) => ({ k: k, t: 'txt', q: q, pts: pts, m: m || pts.length });
  const AR = 'Ar: H = 1, C = 12, N = 14, O = 16, Na = 23, Mg = 24, Cl = 35.5, Ca = 40. Pemalar Avogadro = 6.02 × 10²³ mol⁻¹. Isi padu molar gas = 24 dm³ mol⁻¹ pada keadaan bilik.';
  const L = [];
  const add = (o) => L.push(o);

  // ================= Bab 2 =================
  add({ id: 's2-01', ch: 2, ti: 'Isotop dan jisim atom relatif', type: 'mix', stem: 'Klorin wujud sebagai dua isotop: 75% ³⁵Cl dan 25% ³⁷Cl. Boron wujud sebagai 20% ¹⁰B dan 80% ¹¹B.', given: '', steps: [
    N('a', 'Hitung jisim atom relatif klorin.', 35.5, '', 'Ar = (75 × 35 + 25 × 37) ÷ 100 = (2625 + 925) ÷ 100 = 35.5', { hint: 'Ar = jumlah (peratus kelimpahan × nombor nukleon) ÷ 100.' }),
    N('b', 'Hitung jisim atom relatif boron.', 10.8, '', 'Ar = (20 × 10 + 80 × 11) ÷ 100 = (200 + 880) ÷ 100 = 10.8'),
    T('c', 'Apakah maksud isotop?', [P('Atom bagi unsur yang sama dengan bilangan proton yang sama', ['proton'], ['sama']), P('tetapi bilangan neutron (nukleon) berbeza', ['neutron', 'nukleon'], ['berbeza', 'lain', 'tidak sama'])])] });
  add({ id: 's2-02', ch: 2, ti: 'Susunan zarah dalam tiga keadaan jirim', type: 'text', stem: 'Jirim wujud dalam tiga keadaan: pepejal, cecair dan gas.', steps: [
    T('a', 'Huraikan susunan dan pergerakan zarah dalam pepejal.', [P('Zarah tersusun rapat dan teratur', ['rapat', 'padat', 'dekat'], ['teratur', 'tetap']), P('Zarah hanya bergetar pada kedudukan tetap', ['getar'])]),
    T('b', 'Huraikan susunan dan pergerakan zarah dalam gas.', [P('Zarah sangat berjauhan antara satu sama lain', ['jauh', 'renggang', 'berjauhan']), P('Zarah bergerak bebas dan rawak dengan laju', ['bebas', 'rawak', 'laju', 'pantas'])]),
    T('c', 'Mengapakah pepejal tidak boleh dimampatkan?', [P('Zarah sangat rapat, tiada ruang antara zarah', ['rapat', 'padat', 'tiada ruang', 'tiada jarak']), P('Daya tarikan antara zarah adalah kuat', ['daya tarikan', 'tarikan'], ['kuat'])])] });
  add({ id: 's2-03', ch: 2, ti: 'Suhu tetap semasa pelakuran', type: 'text', stem: 'Naftalena dipanaskan sehingga melebur. Suhu kekal tetap pada 80 °C semasa naftalena melebur walaupun pemanasan diteruskan.', steps: [
    T('a', 'Terangkan mengapa suhu kekal tetap semasa pelakuran.', [P('Zarah menyerap tenaga haba', ['tenaga haba'], ['serap', 'menyerap', 'diserap']), P('Tenaga haba digunakan untuk mengatasi daya tarikan antara zarah', ['mengatasi', 'atasi', 'melemahkan'], ['daya tarikan', 'tarikan']), P('Tenaga haba tidak digunakan untuk meningkatkan tenaga kinetik zarah', ['tenaga kinetik'], ['tidak', 'bukan'])]),
    S('b', 'Namakan proses apabila cecair bertukar kepada pepejal.', ['pembekuan'], 'Pembekuan.')] });
  add({ id: 's2-04', ch: 2, ti: 'Isotop dan kegunaannya', type: 'text', stem: 'Isotop mempunyai pelbagai kegunaan dalam kehidupan.', steps: [
    T('a', 'Nyatakan maksud isotop.', [P('Atom unsur yang sama dengan bilangan proton sama', ['proton'], ['sama']), P('tetapi bilangan neutron atau nukleon berbeza', ['neutron', 'nukleon'], ['berbeza', 'lain', 'tidak sama'])]),
    S('b', 'Namakan satu isotop yang digunakan untuk menentukan usia fosil (arkeologi).', ['karbon14', 'c14', '14c', 'karbon-14'], 'Karbon-14 (¹⁴C).'),
    S('c', 'Namakan satu isotop yang digunakan dalam bidang perubatan.', ['kobalt60', 'co60', '60co', 'iodin131', 'i131', '131i', 'natrium24', 'na24', 'fosforus32', 'p32'], 'Contoh: kobalt-60 (radioterapi) atau iodin-131 (tiroid).')] });
  add({ id: 's2-05', ch: 2, ti: 'Perkembangan model atom', type: 'text', stem: 'Model atom telah berkembang melalui sumbangan ramai ahli sains.', steps: [
    S('a', 'Siapakah yang menemui neutron?', ['chadwick', 'jameschadwick'], 'James Chadwick.'),
    T('b', 'Nyatakan dua sifat neutron.', [P('Neutron tidak bercas (neutral)', ['neutral', 'tidak bercas', 'tiada cas', 'tanpa cas']), P('Terdapat dalam nukleus', ['nukleus', 'nukleon'])]),
    S('c', 'Siapakah yang mencadangkan elektron bergerak mengelilingi nukleus dalam petala tertentu?', ['bohr', 'nielsbohr'], 'Niels Bohr.')] });

  // ================= Bab 3 =================
  add({ id: 's3-01', ch: 3, ti: 'Mol, jisim molar dan bilangan zarah', type: 'calc', stem: 'Suatu sampel natrium karbonat, Na₂CO₃, berjisim 5.3 g.', given: AR, steps: [
    N('a', 'Hitung jisim molar Na₂CO₃.', 106, 'g mol⁻¹', '2(23) + 12 + 3(16) = 106 g mol⁻¹', { hint: 'Jumlahkan jisim atom relatif semua atom dalam formula.' }),
    N('b', 'Hitung bilangan mol Na₂CO₃ dalam sampel.', 0.05, 'mol', 'n = jisim ÷ jisim molar = 5.3 ÷ 106 = 0.05 mol', { ecf: (v) => 5.3 / v[0], hint: 'n = jisim ÷ jisim molar.', common: [[5.3 * 106, 'Anda mendarab. Sepatutnya jisim dibahagi dengan jisim molar.']] }),
    N('c', 'Hitung bilangan unit formula Na₂CO₃.', 3.01e22, 'unit', 'N = n × 6.02 × 10²³ = 0.05 × 6.02 × 10²³ = 3.01 × 10²²', { ecf: (v) => v[1] * 6.02e23, hint: 'Bilangan zarah = mol × pemalar Avogadro.' }),
    N('d', 'Hitung bilangan atom oksigen dalam sampel.', 9.03e22, 'atom', 'Setiap unit formula mengandungi 3 atom O. 3 × 3.01 × 10²² = 9.03 × 10²²', { ecf: (v) => 3 * v[2] })] });
  add({ id: 's3-02', ch: 3, ti: 'Isi padu gas dan bilangan molekul', type: 'calc', stem: '4.4 g gas karbon dioksida, CO₂, dikumpulkan pada keadaan bilik.', given: AR, steps: [
    N('a', 'Hitung jisim molar CO₂.', 44, 'g mol⁻¹', '12 + 2(16) = 44 g mol⁻¹'),
    N('b', 'Hitung bilangan mol CO₂.', 0.1, 'mol', 'n = 4.4 ÷ 44 = 0.1 mol', { ecf: (v) => 4.4 / v[0] }),
    N('c', 'Hitung isi padu CO₂ pada keadaan bilik.', 2.4, 'dm³', 'V = n × 24 = 0.1 × 24 = 2.4 dm³', { ecf: (v) => v[1] * 24, hint: 'Isi padu = mol × isi padu molar (24 dm³ mol⁻¹).', common: [[0.1 * 24000, 'Anda menggunakan 24 000. Bagi jawapan dalam dm³ guna 24 dm³ mol⁻¹.']] }),
    N('d', 'Hitung bilangan molekul CO₂.', 6.02e22, 'molekul', 'N = 0.1 × 6.02 × 10²³ = 6.02 × 10²²', { ecf: (v) => v[1] * 6.02e23 })] });
  add({ id: 's3-03', ch: 3, ti: 'Kepekatan larutan NaOH', type: 'calc', stem: '4.0 g natrium hidroksida, NaOH, dilarutkan dalam air untuk menghasilkan 500 cm³ larutan.', given: 'Ar: H = 1, O = 16, Na = 23.', steps: [
    N('a', 'Hitung jisim molar NaOH.', 40, 'g mol⁻¹', '23 + 16 + 1 = 40 g mol⁻¹'),
    N('b', 'Hitung bilangan mol NaOH.', 0.1, 'mol', 'n = 4.0 ÷ 40 = 0.1 mol', { ecf: (v) => 4 / v[0] }),
    N('c', 'Tukarkan 500 cm³ kepada dm³.', 0.5, 'dm³', '500 ÷ 1000 = 0.5 dm³'),
    N('d', 'Hitung kepekatan larutan dalam mol dm⁻³.', 0.2, 'mol dm⁻³', 'M = n ÷ V = 0.1 ÷ 0.5 = 0.2 mol dm⁻³', { ecf: (v) => v[1] / v[2], common: [[0.1 / 500, 'Isi padu mesti dalam dm³ (500 cm³ = 0.5 dm³).']] }),
    N('e', 'Hitung kepekatan larutan dalam g dm⁻³.', 8, 'g dm⁻³', 'Jisim ÷ isi padu = 4.0 ÷ 0.5 = 8 g dm⁻³', { ecf: (v) => 4 / v[2] })] });
  add({ id: 's3-04', ch: 3, ti: 'Formula empirik dan formula molekul', type: 'calc', stem: 'Satu hidrokarbon mengandungi 85.7% karbon dan 14.3% hidrogen mengikut jisim. Jisim molar relatifnya ialah 56.', given: 'Ar: H = 1, C = 12.', steps: [
    N('a', 'Hitung bilangan mol atom karbon dalam 100 g sebatian.', 7.14, 'mol', '85.7 ÷ 12 = 7.14 mol', { tolr: 0.01, hint: 'Anggap 100 g sampel, maka jisim C = 85.7 g.' }),
    N('b', 'Hitung bilangan mol atom hidrogen dalam 100 g sebatian.', 14.3, 'mol', '14.3 ÷ 1 = 14.3 mol', { tolr: 0.01 }),
    S('c', 'Tulis nisbah mol C : H yang paling ringkas.', ['1:2', 'c:h=1:2', '1c:2h'], 'Bahagi dengan nombor terkecil: 7.14 ÷ 7.14 = 1; 14.3 ÷ 7.14 = 2. Nisbah = 1 : 2'),
    S('d', 'Tulis formula empirik hidrokarbon itu.', ['ch2'], 'Formula empirik = CH₂'),
    S('e', 'Tulis formula molekul hidrokarbon itu.', ['c4h8'], '(CH₂)ₙ = 56; 14n = 56, n = 4. Formula molekul = C₄H₈')] });
  add({ id: 's3-05', ch: 3, ti: 'Formula empirik magnesium oksida', type: 'calc', stem: '1.2 g pita magnesium dipanaskan dalam udara sehingga bertindak balas lengkap. Jisim magnesium oksida yang terhasil ialah 2.0 g.', given: 'Ar: O = 16, Mg = 24.', steps: [
    N('a', 'Hitung jisim oksigen yang bergabung.', 0.8, 'g', '2.0 − 1.2 = 0.8 g'),
    N('b', 'Hitung bilangan mol atom Mg.', 0.05, 'mol', '1.2 ÷ 24 = 0.05 mol'),
    N('c', 'Hitung bilangan mol atom O.', 0.05, 'mol', '0.8 ÷ 16 = 0.05 mol', { ecf: (v) => v[0] / 16 }),
    S('d', 'Tulis formula empirik magnesium oksida.', ['mgo'], 'Nisbah mol Mg : O = 1 : 1, maka formula empirik = MgO')] });
  add({ id: 's3-06', ch: 3, ti: 'Peratus komposisi mengikut jisim', type: 'calc', stem: 'Ammonium nitrat, NH₄NO₃, digunakan sebagai baja.', given: 'Ar: H = 1, N = 14, O = 16.', steps: [
    N('a', 'Hitung jisim molar relatif NH₄NO₃.', 80, '', '14 + 4(1) + 14 + 3(16) = 80'),
    N('b', 'Hitung peratus jisim nitrogen dalam NH₄NO₃.', 35, '%', '(2 × 14) ÷ 80 × 100 = 35%', { ecf: (v) => 28 / v[0] * 100, hint: 'Terdapat 2 atom nitrogen dalam satu unit formula.' }),
    N('c', 'Hitung jisim nitrogen dalam 40 kg baja itu.', 14, 'kg', '35 ÷ 100 × 40 = 14 kg', { ecf: (v) => v[1] / 100 * 40 })] });
  add({ id: 's3-07', ch: 3, ti: 'Jisim bahan tindak balas dan hasil', type: 'calc', stem: '10.0 g kalsium karbonat, CaCO₃, dipanaskan kuat sehingga terurai lengkap.\nCaCO₃ → CaO + CO₂', given: AR + ' (Jisim molar CaO = 56 g mol⁻¹)', steps: [
    N('a', 'Hitung bilangan mol CaCO₃ yang terurai.', 0.1, 'mol', 'Jisim molar CaCO₃ = 40 + 12 + 48 = 100. n = 10.0 ÷ 100 = 0.1 mol'),
    N('b', 'Hitung bilangan mol CaO yang terhasil.', 0.1, 'mol', 'Nisbah mol CaCO₃ : CaO = 1 : 1, maka n(CaO) = 0.1 mol', { ecf: (v) => v[0] }),
    N('c', 'Hitung jisim CaO yang terhasil.', 5.6, 'g', 'Jisim = 0.1 × 56 = 5.6 g', { ecf: (v) => v[1] * 56 }),
    N('d', 'Hitung isi padu CO₂ yang terbebas pada keadaan bilik.', 2.4, 'dm³', 'n(CO₂) = 0.1 mol; V = 0.1 × 24 = 2.4 dm³', { ecf: (v) => v[0] * 24 })] });
  add({ id: 's3-08', ch: 3, ti: 'Magnesium dengan asid hidroklorik', type: 'calc', stem: '2.4 g magnesium bertindak balas dengan asid hidroklorik berlebihan.', given: AR, steps: [
    Q('a', 'Tulis persamaan kimia seimbang bagi tindak balas ini.', ['Mg+2HCl>MgCl2+H2'], 'Mg + 2HCl → MgCl₂ + H₂'),
    N('b', 'Hitung bilangan mol magnesium.', 0.1, 'mol', '2.4 ÷ 24 = 0.1 mol'),
    N('c', 'Hitung isi padu gas hidrogen pada keadaan bilik.', 2.4, 'dm³', '1 mol Mg menghasilkan 1 mol H₂. n(H₂) = 0.1 mol; V = 0.1 × 24 = 2.4 dm³', { ecf: (v) => v[1] * 24 }),
    N('d', 'Hitung jisim magnesium klorida yang terhasil.', 9.5, 'g', 'Jisim molar MgCl₂ = 24 + 2(35.5) = 95. Jisim = 0.1 × 95 = 9.5 g', { ecf: (v) => v[1] * 95 })] });
  add({ id: 's3-09', ch: 3, ti: 'Menyeimbangkan persamaan kimia', type: 'text', stem: 'Tulis persamaan kimia seimbang bagi setiap tindak balas berikut. Gunakan butang simbol untuk subskrip dan anak panah.', steps: [
    Q('a', 'Aluminium + oksigen → aluminium oksida, Al₂O₃', ['4Al+3O2>2Al2O3'], '4Al + 3O₂ → 2Al₂O₃'),
    Q('b', 'Ferum + klorin → ferum(III) klorida, FeCl₃', ['2Fe+3Cl2>2FeCl3'], '2Fe + 3Cl₂ → 2FeCl₃'),
    Q('c', 'Nitrogen + hidrogen → ammonia, NH₃', ['N2+3H2>2NH3'], 'N₂ + 3H₂ → 2NH₃')] });

  // ================= Bab 4 =================
  add({ id: 's4-01', ch: 4, ti: 'Kereaktifan Kumpulan 1', type: 'text', stem: 'Kalium lebih reaktif daripada litium apabila bertindak balas dengan air.', steps: [
    T('a', 'Terangkan mengapa kalium lebih reaktif daripada litium.', [P('Atom kalium lebih besar (lebih banyak petala)', ['petala', 'saiz atom', 'lebih besar']), P('Daya tarikan nukleus ke atas elektron valens lebih lemah', ['daya tarikan', 'tarikan'], ['lemah', 'berkurang', 'kurang']), P('Elektron valens lebih mudah dilepaskan', ['mudah'], ['lepas', 'derma'])]),
    Q('b', 'Tulis persamaan seimbang bagi tindak balas litium dengan air.', ['2Li+2H2O>2LiOH+H2'], '2Li + 2H₂O → 2LiOH + H₂')] });
  add({ id: 's4-02', ch: 4, ti: 'Kereaktifan Kumpulan 17', type: 'text', stem: 'Klorin lebih reaktif daripada bromin.', steps: [
    T('a', 'Terangkan mengapa klorin lebih reaktif daripada bromin.', [P('Atom klorin lebih kecil (kurang petala)', ['lebih kecil', 'kurang petala', 'saiz atom'], ['klorin', 'kecil']), P('Daya tarikan nukleus ke atas elektron yang diterima lebih kuat', ['tarikan'], ['kuat', 'lebih']), P('Lebih mudah menerima satu elektron', ['mudah'], ['terima', 'menerima', 'tarik'])]),
    Q('b', 'Tulis persamaan seimbang bagi tindak balas klorin dengan larutan kalium bromida.', ['Cl2+2KBr>2KCl+Br2'], 'Cl₂ + 2KBr → 2KCl + Br₂')] });
  add({ id: 's4-03', ch: 4, ti: 'Perubahan merentasi Kala 3', type: 'text', stem: 'Unsur Kala 3 ialah Na, Mg, Al, Si, P, S, Cl dan Ar.', steps: [
    T('a', 'Terangkan mengapa saiz atom berkurang merentasi Kala 3 dari kiri ke kanan.', [P('Bilangan proton bertambah', ['proton'], ['bertambah', 'meningkat']), P('Bilangan petala berisi elektron sama (tiga petala)', ['petala'], ['sama', 'tiga', '3']), P('Daya tarikan nukleus ke atas elektron bertambah', ['tarikan'], ['kuat', 'bertambah', 'meningkat', 'lebih']), P('Saiz atom mengecil', ['mengecil', 'berkurang', 'kecil'])]),
    T('b', 'Huraikan perubahan sifat oksida unsur Kala 3 dari kiri ke kanan.', [P('Natrium oksida bersifat bes atau beralkali', ['bes', 'alkali']), P('Aluminium oksida bersifat amfoterik', ['amfoterik']), P('Sulfur dioksida atau fosforus oksida bersifat asid', ['berasid', 'asid'])])] });
  add({ id: 's4-04', ch: 4, ti: 'Gas adi', type: 'text', stem: 'Gas adi wujud sebagai atom monoatom dan tidak reaktif.', steps: [
    T('a', 'Terangkan mengapa gas adi tidak reaktif.', [P('Mempunyai susunan elektron duplet atau oktet (petala valens penuh)', ['duplet', 'oktet', 'penuh', 'lengkap']), P('Atomnya stabil', ['stabil']), P('Tidak menerima, menderma atau berkongsi elektron', ['tidak'], ['derma', 'terima', 'kongsi'])]),
    T('b', 'Nyatakan dua kegunaan gas adi.', [P('Helium digunakan dalam belon cuaca atau kapal udara', ['helium']), P('Argon dalam mentol berfilamen atau neon dalam lampu iklan', ['argon', 'neon', 'kripton', 'xenon'])])] });
  add({ id: 's4-05', ch: 4, ti: 'Ciri-ciri unsur peralihan', type: 'text', stem: 'Unsur peralihan terletak di antara Kumpulan 2 dan Kumpulan 13.', steps: [
    T('a', 'Nyatakan tiga ciri unsur peralihan.', [P('Sebatian atau ionnya berwarna', ['warna']), P('Membentuk lebih daripada satu ion atau nombor pengoksidaan', ['lebih daripada satu', 'pelbagai', 'beberapa', 'dua nombor', 'berbeza']), P('Bertindak sebagai mangkin', ['mangkin']), P('Membentuk ion kompleks', ['kompleks'])], 3),
    S('b', 'Namakan satu mangkin unsur peralihan dalam Proses Haber.', ['ferum', 'besi', 'fe', 'iron'], 'Ferum (besi).')] });

  // ================= Bab 5 =================
  add({ id: 's5-01', ch: 5, ti: 'Pembentukan ikatan ion NaCl', type: 'text', stem: 'Atom natrium (2.8.1) bertindak balas dengan atom klorin (2.8.7) membentuk natrium klorida.', steps: [
    T('a', 'Terangkan pembentukan ikatan ion dalam natrium klorida.', [P('Atom natrium menderma satu elektron', ['natrium', 'na menderma', 'na melepas'], ['derma', 'lepas']), P('membentuk ion positif Na⁺', ['na⁺', 'na+', 'ion positif', 'kation']), P('Atom klorin menerima satu elektron membentuk ion negatif Cl⁻', ['klorin', 'cl menerima'], ['terima', 'menerima']), P('Daya tarikan elektrostatik yang kuat antara ion Na⁺ dan Cl⁻', ['tarikan elektrostatik', 'daya tarikan', 'tarikan kuat'], ['ion'])]),
    S('b', 'Tulis formula magnesium klorida.', ['mgcl2'], 'MgCl₂')] });
  add({ id: 's5-02', ch: 5, ti: 'Kekonduksian elektrik sebatian ion', type: 'text', stem: 'Natrium klorida tidak mengalirkan elektrik dalam keadaan pepejal tetapi mengalirkan elektrik dalam keadaan leburan.', steps: [
    T('a', 'Terangkan pemerhatian ini.', [P('Dalam pepejal, ion tidak bebas bergerak (terikat pada kedudukan tetap)', ['pepejal'], ['tidak bebas', 'tetap', 'tidak bergerak', 'terikat', 'tidak boleh bergerak']), P('Dalam leburan, ion bebas bergerak', ['leburan', 'akueus', 'larutan'], ['bebas bergerak', 'ion bebas', 'bergerak bebas', 'dapat bergerak', 'bebas']), P('Ion membawa cas elektrik', ['membawa cas', 'mengalirkan cas', 'membawa arus', 'cas'])])] });
  add({ id: 's5-03', ch: 5, ti: 'Sifat sebatian kovalen ringkas', type: 'text', stem: 'Naftalena ialah sebatian kovalen ringkas dengan takat lebur 80 °C.', steps: [
    T('a', 'Terangkan mengapa naftalena mempunyai takat lebur yang rendah.', [P('Daya tarikan antara molekul adalah lemah', ['tarikan antara molekul', 'daya antara molekul', 'van der waals'], ['lemah']), P('Sedikit tenaga haba diperlukan untuk mengatasinya', ['sedikit tenaga', 'kurang tenaga', 'tenaga yang sedikit', 'tenaga haba yang sedikit', 'tenaga rendah'])]),
    T('b', 'Terangkan mengapa naftalena tidak mengalirkan elektrik.', [P('Tiada ion bebas bergerak (molekul neutral)', ['tiada ion', 'tidak mengandungi ion', 'molekul neutral', 'tiada zarah bercas', 'tidak mempunyai ion'])])] });
  add({ id: 's5-04', ch: 5, ti: 'Ikatan logam', type: 'text', stem: 'Kuprum ialah logam yang mengalirkan elektrik dan boleh ditempa.', steps: [
    T('a', 'Terangkan mengapa logam mengalirkan elektrik.', [P('Mempunyai lautan elektron (elektron valens bebas bergerak)', ['elektron bebas', 'lautan elektron', 'elektron valens', 'elektron yang bebas', 'elektron boleh bergerak']), P('Elektron bergerak membawa cas', ['membawa cas', 'mengalirkan cas', 'membawa arus', 'mengalir', 'bergerak'])]),
    T('b', 'Terangkan mengapa logam boleh ditempa.', [P('Lapisan atom menggelongsor apabila daya dikenakan', ['gelongsor']), P('Ikatan logam tidak putus (lautan elektron masih menarik ion positif)', ['ikatan logam', 'lautan elektron', 'tidak putus'])])] });

  // ================= Bab 6 =================
  add({ id: 's6-01', ch: 6, ti: 'Pencairan larutan', type: 'calc', stem: '50.0 cm³ asid hidroklorik 2.0 mol dm⁻³ dicairkan dengan menambah air suling sehingga isi padu akhir 250 cm³.', given: '', steps: [
    N('a', 'Hitung bilangan mol HCl dalam 50.0 cm³ larutan asal.', 0.1, 'mol', 'n = MV ÷ 1000 = 2.0 × 50 ÷ 1000 = 0.1 mol', { hint: 'n = MV ÷ 1000 apabila V dalam cm³.' }),
    N('b', 'Hitung kepekatan larutan selepas pencairan.', 0.4, 'mol dm⁻³', 'M₁V₁ = M₂V₂; 2.0 × 50 = M₂ × 250; M₂ = 0.4 mol dm⁻³', { ecf: (v) => v[0] / 0.25, hint: 'M₁V₁ = M₂V₂ atau mol sama dibahagi isi padu akhir.' }),
    N('c', 'Hitung isi padu air suling yang ditambah.', 200, 'cm³', '250 − 50 = 200 cm³')] });
  add({ id: 's6-02', ch: 6, ti: 'Pentitratan HCl dengan NaOH', type: 'calc', stem: '25.0 cm³ larutan natrium hidroksida dineutralkan oleh 20.0 cm³ asid hidroklorik 0.10 mol dm⁻³.', given: '', steps: [
    Q('a', 'Tulis persamaan kimia seimbang bagi tindak balas ini.', ['HCl+NaOH>NaCl+H2O'], 'HCl + NaOH → NaCl + H₂O'),
    N('b', 'Hitung bilangan mol HCl yang digunakan.', 0.002, 'mol', 'n = 0.10 × 20.0 ÷ 1000 = 0.002 mol'),
    N('c', 'Hitung bilangan mol NaOH yang bertindak balas.', 0.002, 'mol', 'Nisbah mol HCl : NaOH = 1 : 1, maka n(NaOH) = 0.002 mol', { ecf: (v) => v[1] }),
    N('d', 'Hitung kepekatan larutan NaOH.', 0.08, 'mol dm⁻³', 'M = n ÷ V = 0.002 ÷ 0.0250 = 0.08 mol dm⁻³', { ecf: (v) => v[2] / 0.025, common: [[0.002 / 25, 'Isi padu mesti dalam dm³ (25.0 cm³ = 0.0250 dm³).']] })] });
  add({ id: 's6-03', ch: 6, ti: 'Pentitratan H₂SO₄ dengan NaOH', type: 'calc', stem: '20.0 cm³ asid sulfurik 0.100 mol dm⁻³ dineutralkan lengkap oleh 25.0 cm³ larutan natrium hidroksida.', given: '', steps: [
    Q('a', 'Tulis persamaan kimia seimbang bagi tindak balas ini.', ['H2SO4+2NaOH>Na2SO4+2H2O'], 'H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O'),
    N('b', 'Hitung bilangan mol H₂SO₄.', 0.002, 'mol', 'n = 0.100 × 20.0 ÷ 1000 = 0.002 mol'),
    N('c', 'Hitung bilangan mol NaOH yang bertindak balas.', 0.004, 'mol', '1 mol H₂SO₄ ≡ 2 mol NaOH. n(NaOH) = 2 × 0.002 = 0.004 mol', { ecf: (v) => 2 * v[1], hint: 'Rujuk nisbah mol dalam persamaan seimbang.' }),
    N('d', 'Hitung kepekatan larutan NaOH.', 0.16, 'mol dm⁻³', 'M = 0.004 ÷ 0.0250 = 0.16 mol dm⁻³', { ecf: (v) => v[2] / 0.025 })] });
  add({ id: 's6-04', ch: 6, ti: 'Kepekatan dalam g dm⁻³ dan mol dm⁻³', type: 'calc', stem: 'Larutan natrium hidroksida mempunyai kepekatan 0.5 mol dm⁻³.', given: 'Ar: H = 1, O = 16, Na = 23.', steps: [
    N('a', 'Hitung kepekatan larutan dalam g dm⁻³.', 20, 'g dm⁻³', 'Jisim molar NaOH = 40. 0.5 × 40 = 20 g dm⁻³', { hint: 'Kepekatan (g dm⁻³) = kepekatan (mol dm⁻³) × jisim molar.' }),
    N('b', 'Hitung jisim NaOH dalam 250 cm³ larutan itu.', 5, 'g', '20 × 0.25 = 5 g', { ecf: (v) => v[0] * 0.25 })] });
  add({ id: 's6-05', ch: 6, ti: 'Nilai pH', type: 'calc', stem: 'Asid hidroklorik dan natrium hidroksida ialah asid kuat dan alkali kuat yang mengion lengkap dalam air.', given: 'pH = −log[H⁺]. Pada 25 °C, pH + pOH = 14.', steps: [
    N('a', 'Hitung pH larutan HCl 0.01 mol dm⁻³.', 2, '', '[H⁺] = 0.01 = 10⁻². pH = −log 10⁻² = 2'),
    N('b', 'Hitung pH larutan NaOH 0.001 mol dm⁻³.', 11, '', '[OH⁻] = 10⁻³; pOH = 3; pH = 14 − 3 = 11', { hint: 'Hitung pOH dahulu, kemudian pH = 14 − pOH.' }),
    N('c', 'Berapa kali lebih tinggi kepekatan ion H⁺ dalam larutan pH 2 berbanding pH 5?', 1000, 'kali', '10⁻² ÷ 10⁻⁵ = 10³ = 1000 kali', { hint: 'Setiap beza 1 unit pH mewakili faktor 10.' })] });
  add({ id: 's6-06', ch: 6, ti: 'Asid kuat dan asid lemah', type: 'text', stem: 'Asid hidroklorik 0.1 mol dm⁻³ mempunyai pH 1 manakala asid etanoik 0.1 mol dm⁻³ mempunyai pH 3.', steps: [
    T('a', 'Terangkan mengapa pH asid hidroklorik lebih rendah.', [P('Asid hidroklorik mengion lengkap dalam air', ['lengkap', 'sepenuhnya']), P('Asid etanoik mengion separa dalam air', ['separa', 'sebahagian', 'sedikit']), P('Kepekatan ion H⁺ dalam asid hidroklorik lebih tinggi', ['h⁺', 'h+', 'ion hidrogen'], ['tinggi', 'lebih'])])] });
  add({ id: 's6-07', ch: 6, ti: 'Peranan air dalam sifat asid', type: 'text', stem: 'Gas hidrogen klorida kering tidak menukarkan warna kertas litmus biru kering, tetapi larutannya dalam air menukarkan litmus biru kepada merah.', steps: [
    T('a', 'Terangkan pemerhatian ini.', [P('Tanpa air, hidrogen klorida wujud sebagai molekul dan tidak mengion', ['tanpa air', 'tiada air', 'molekul', 'tidak mengion']), P('Dalam air, ia mengion menghasilkan ion hidrogen', ['dalam air', 'air'], ['mengion', 'ion'])]),
    S('b', 'Namakan ion yang menyebabkan sifat asid.', ['h+', 'h⁺', 'ionhidrogen', 'h3o+', 'ionhidronium'], 'Ion hidrogen, H⁺.')] });
  add({ id: 's6-08', ch: 6, ti: 'Persamaan kimia dan persamaan ion', type: 'text', stem: 'Tulis persamaan seimbang bagi setiap tindak balas. Gunakan butang simbol untuk subskrip, cas dan anak panah.', steps: [
    Q('a', 'Kalsium karbonat bertindak balas dengan asid hidroklorik.', ['CaCO3+2HCl>CaCl2+H2O+CO2'], 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂'),
    Q('b', 'Natrium bertindak balas dengan air.', ['2Na+2H2O>2NaOH+H2'], '2Na + 2H₂O → 2NaOH + H₂'),
    Q('c', 'Persamaan ion bagi peneutralan asid dengan alkali.', ['H⁺+OH⁻>H2O'], 'H⁺ + OH⁻ → H₂O'),
    Q('d', 'Persamaan ion bagi pembentukan mendakan plumbum(II) iodida daripada ion Pb²⁺ dan ion I⁻.', ['Pb²⁺+2I⁻>PbI2'], 'Pb²⁺ + 2I⁻ → PbI₂')] });
  add({ id: 's6-09', ch: 6, ti: 'Penyediaan garam', type: 'text', stem: 'Hablur kuprum(II) sulfat disediakan daripada serbuk kuprum(II) oksida dan asid sulfurik.', steps: [
    T('a', 'Huraikan cara menyediakan hablur kuprum(II) sulfat.', [P('Tambah serbuk kuprum(II) oksida berlebihan ke dalam asid sulfurik panas', ['berlebihan', 'lebihan'], ['kuprum', 'cuo', 'oksida']), P('Turaskan campuran untuk membuang oksida yang berlebihan', ['turas', 'tapis']), P('Panaskan turasan untuk menyejat sebahagian air (larutan tepu)', ['tepu', 'sejat', 'panaskan turasan']), P('Sejukkan larutan supaya hablur terbentuk, kemudian bilas dan keringkan', ['sejuk', 'hablur'])]),
    S('b', 'Namakan kaedah penyediaan plumbum(II) iodida.', ['pemendakan', 'tindakbalaspemendakan', 'tindak balaspemendakan'], 'Tindak balas pemendakan (penguraian ganda dua).')] });
  add({ id: 's6-10', ch: 6, ti: 'Ujian untuk gas', type: 'text', stem: 'Gas-gas berikut dikenal pasti melalui ujian makmal yang spesifik.', steps: [
    T('a', 'Huraikan ujian bagi gas hidrogen.', [P('Dekatkan kayu uji menyala pada mulut tabung uji', ['kayu uji menyala', 'kayu uji api', 'kayu uji bernyala', 'kayu uji yang menyala']), P('Bunyi "pop" kedengaran', ['pop'])]),
    T('b', 'Huraikan ujian bagi gas karbon dioksida.', [P('Alirkan gas ke dalam air kapur', ['air kapur']), P('Air kapur menjadi keruh', ['keruh'])]),
    T('c', 'Huraikan ujian bagi gas oksigen.', [P('Kayu uji berbara menyala semula', ['berbara'], ['menyala', 'bernyala'])])] });

  // ================= Bab 7 =================
  add({ id: 's7-01', ch: 7, ti: 'Kadar tindak balas purata', type: 'mix', stem: 'Isi padu gas hidrogen yang dikumpulkan daripada tindak balas zink dengan asid:\nMasa 0 s: 0 cm³; 30 s: 18 cm³; 60 s: 30 cm³.', given: '', steps: [
    N('a', 'Hitung kadar tindak balas purata pada 30 saat pertama.', 0.6, 'cm³ s⁻¹', '18 ÷ 30 = 0.6 cm³ s⁻¹', { hint: 'Kadar purata = perubahan isi padu ÷ masa.' }),
    N('b', 'Hitung kadar tindak balas purata dari 30 s hingga 60 s.', 0.4, 'cm³ s⁻¹', '(30 − 18) ÷ 30 = 0.4 cm³ s⁻¹'),
    N('c', 'Hitung kadar tindak balas purata keseluruhan.', 0.5, 'cm³ s⁻¹', '30 ÷ 60 = 0.5 cm³ s⁻¹'),
    T('d', 'Terangkan mengapa kadar tindak balas berkurang apabila masa meningkat.', [P('Kepekatan bahan tindak balas berkurang', ['kepekatan'], ['kurang', 'berkurang', 'rendah', 'menurun']), P('Frekuensi perlanggaran berkesan berkurang', ['perlanggaran'], ['kurang', 'berkurang', 'rendah', 'menurun', 'kurang kerap'])])] });
  add({ id: 's7-02', ch: 7, ti: 'Kesan suhu terhadap kadar', type: 'text', stem: 'Kadar tindak balas meningkat apabila suhu dinaikkan.', steps: [
    T('a', 'Terangkan kesan suhu menggunakan teori perlanggaran.', [P('Tenaga kinetik zarah bertambah (zarah bergerak lebih laju)', ['tenaga kinetik', 'lebih laju', 'lebih pantas', 'bergerak laju']), P('Lebih banyak zarah mencapai atau melebihi tenaga pengaktifan', ['tenaga pengaktifan'], ['lebih banyak', 'banyak', 'bertambah']), P('Frekuensi perlanggaran berkesan meningkat', ['perlanggaran berkesan'], ['meningkat', 'bertambah', 'tinggi', 'lebih kerap', 'lebih banyak'])])] });
  add({ id: 's7-03', ch: 7, ti: 'Mangkin', type: 'text', stem: 'Mangan(IV) oksida mempercepatkan penguraian hidrogen peroksida.', steps: [
    T('a', 'Terangkan bagaimana mangkin meningkatkan kadar tindak balas.', [P('Menyediakan laluan alternatif', ['laluan alternatif', 'laluan lain', 'lintasan']), P('dengan tenaga pengaktifan yang lebih rendah', ['tenaga pengaktifan'], ['rendah', 'kurang', 'menurun', 'berkurang', 'dikurangkan']), P('Lebih banyak zarah dapat mencapai tenaga pengaktifan, maka perlanggaran berkesan bertambah', ['perlanggaran berkesan', 'lebih banyak zarah'])]),
    Q('b', 'Tulis persamaan seimbang bagi penguraian hidrogen peroksida.', ['2H2O2>2H2O+O2'], '2H₂O₂ → 2H₂O + O₂')] });
  add({ id: 's7-04', ch: 7, ti: 'Saiz bahan dan kepekatan', type: 'text', stem: 'Serbuk kalsium karbonat bertindak balas dengan asid hidroklorik lebih cepat daripada ketulan kalsium karbonat berjisim sama. Kepekatan asid yang lebih tinggi juga meningkatkan kadar.', steps: [
    T('a', 'Terangkan mengapa serbuk bertindak balas lebih cepat.', [P('Jumlah luas permukaan serbuk lebih besar', ['luas permukaan'], ['lebih besar', 'bertambah', 'meningkat', 'lebih luas', 'besar']), P('Frekuensi perlanggaran berkesan meningkat', ['perlanggaran berkesan'], ['meningkat', 'bertambah', 'tinggi', 'lebih kerap', 'lebih banyak'])]),
    T('b', 'Terangkan kesan kepekatan asid yang lebih tinggi.', [P('Bilangan zarah per unit isi padu bertambah', ['per unit isi padu', 'isi padu yang sama', 'lebih banyak zarah', 'bilangan zarah']), P('Perlanggaran berkesan lebih kerap', ['perlanggaran berkesan', 'perlanggaran'], ['kerap', 'meningkat', 'bertambah', 'tinggi'])])] });

  // ================= Bab 8 =================
  add({ id: 's8-01', ch: 8, ti: 'Aloi', type: 'text', stem: 'Gangsa ialah aloi kuprum dan stanum. Gangsa lebih keras daripada kuprum tulen.', steps: [
    T('a', 'Terangkan mengapa gangsa lebih keras daripada kuprum.', [P('Atom stanum mempunyai saiz yang berbeza daripada atom kuprum', ['berbeza saiz', 'saiz berbeza', 'berlainan saiz', 'saiz yang berbeza', 'lebih besar', 'tidak sama saiz']), P('Mengganggu susunan atom kuprum yang teratur', ['mengganggu', 'susunan teratur', 'susunan atom']), P('Menghalang lapisan atom daripada menggelongsor', ['menghalang'], ['gelongsor'])]),
    S('b', 'Nyatakan komposisi aloi gangsa.', ['kuprumdanstanum', 'stanumdankuprum', 'kuprum,stanum', 'kuprum+stanum', 'cudansn'], 'Kuprum dan stanum.'),
    S('c', 'Nyatakan komposisi aloi keluli.', ['besidankarbon', 'karbondanbesi', 'ferumdankarbon', 'karbondanferum'], 'Ferum (besi) dan karbon.')] });

  window.STRUCT = L;
})();

window.KIMIA = window.KIMIA || { chapters: {} };
window.KIMIA.chapters.bab6 = {
  id: 'bab6', no: 6,
  title: 'Asid, Bes dan Garam',
  blurb: 'Fahami mengapa air penting bagi asid dan alkali, bezakan kekuatan dengan kepekatan, hitung pH dan molariti, serta sediakan larutan piawai.',
  nodes: [
    {
      id: 'b6n1',
      title: 'Peranan Air dalam Menunjukkan Sifat Asid dan Alkali',
      minutes: 8,
      goals: ['Takrifkan asid dan alkali serta terangkan peranan air dalam menunjukkan sifat keasidan dan kealkalian.', 'Tentukan kebesan asid dan bilangan ion H<sup>+</sup> atau OH<sup>-</sup> yang dihasilkan.', 'Tuliskan persamaan bagi sifat kimia asid dan alkali.'],
      learn: [
        { t: 'key', h: '<b>Asid</b> ialah bahan kimia yang mengion di dalam air untuk menghasilkan <b>ion hidrogen, H<sup>+</sup></b>.<br><b>Alkali</b> ialah bahan kimia yang mengion di dalam air untuk menghasilkan <b>ion hidroksida, OH<sup>-</sup></b>.' },
        { t: 'p', h: 'Perhatikan frasa <i>di dalam air</i>. Sifat asid dan alkali bukan sifat molekul semata-mata, tetapi sifat yang muncul apabila ion H<sup>+</sup> atau OH<sup>-</sup> wujud dan bebas bergerak.' },
        { t: 'fig', src: 'f6_air.webp', cap: 'Air membolehkan asid mengion menghasilkan ion H+ dan alkali menghasilkan ion OH-.' },
        { t: 'h', h: 'Asid tanpa air dan dengan air' },
        { t: 'p', h: 'Pepejal asid oksalik, C<sub>2</sub>H<sub>2</sub>O<sub>4</sub>, wujud sebagai <b>molekul</b>. Tiada ion H<sup>+</sup>, maka kertas litmus biru kekal biru. Apabila dilarutkan dalam air, molekul mengion menghasilkan ion H<sup>+</sup> dan litmus biru bertukar merah.' },
        { t: 'h', h: 'Alkali tanpa air dan dengan air' },
        { t: 'p', h: 'Pelet NaOH kering mengandungi ion OH<sup>-</sup>, tetapi ion itu <b>terikat dalam struktur kekisi</b> dan tidak bebas bergerak. Litmus merah kekal merah. Apabila dilarutkan dalam air, ion OH<sup>-</sup> bergerak bebas dan litmus merah bertukar biru. Itulah sebab litmus perlu dilembapkan untuk menguji sifat alkali.' },
        { t: 'warn', h: 'Jangan menyatakan "asid kering menunjukkan sifat asid" atau "alkali kering ialah alkali". Tanpa air, tiada ion H<sup>+</sup> bebas (asid) dan ion OH<sup>-</sup> tidak bebas bergerak (alkali), maka sifat keasidan dan kealkalian tidak ditunjukkan.' },
        { t: 'h', h: 'Kebesan asid' },
        { t: 'key', h: '<b>Kebesan asid</b> ialah bilangan ion H<sup>+</sup> yang dihasilkan oleh satu molekul asid apabila mengion dalam air.' },
        { t: 'table', head: ['Asid', 'Pengionan', 'Kebesan'], rows: [['HCl, HNO<sub>3</sub>', 'menghasilkan 1 H<sup>+</sup>', 'Monobes (1)'], ['H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>CO<sub>3</sub>', 'menghasilkan 2 H<sup>+</sup>', 'Dwibes (2)'], ['H<sub>3</sub>PO<sub>4</sub>', 'menghasilkan 3 H<sup>+</sup>', 'Tribes (3)'], ['CH<sub>3</sub>COOH', 'hanya H pada -COOH mengion', 'Monobes (1)']] },
        { t: 'warn', h: 'CH<sub>3</sub>COOH mempunyai 4 atom H, tetapi kebesannya <b>1</b>. Hanya atom H pada kumpulan -COOH yang boleh mengion.' },
        { t: 'h', h: 'Sifat kimia asid' },
        { t: 'list', items: ['Asid + bes (oksida/hidroksida logam) → garam + air. Contoh: H<sub>2</sub>SO<sub>4</sub> + CuO → CuSO<sub>4</sub> + H<sub>2</sub>O', 'Asid + logam reaktif → garam + gas hidrogen. Contoh: 2HCl + Zn → ZnCl<sub>2</sub> + H<sub>2</sub> (gas hidrogen menghasilkan bunyi "pop" dengan kayu uji bernyala)', 'Asid + karbonat logam → garam + karbon dioksida + air. Contoh: 2HNO<sub>3</sub> + CaCO<sub>3</sub> → Ca(NO<sub>3</sub>)<sub>2</sub> + CO<sub>2</sub> + H<sub>2</sub>O (air kapur menjadi keruh)'] },
        { t: 'p', h: 'Kuprum berada di bawah hidrogen dalam siri kereaktifan, maka kuprum tidak bertindak balas dengan asid cair.' },
        { t: 'h', h: 'Sifat kimia alkali' },
        { t: 'list', items: ['Alkali + asid → garam + air (peneutralan).', 'Alkali + garam ammonium → garam + air + gas ammonia (dipanaskan; gas ammonia menukarkan litmus merah lembap kepada biru).', 'Alkali + ion logam → mendakan hidroksida logam yang tak terlarutkan. Contoh: Cu<sup>2+</sup> + 2OH<sup>-</sup> → Cu(OH)<sub>2</sub>'] }
      ],
      example: {
        title: 'Contoh: Bilangan ion yang dihasilkan',
        problem: 'Berapakah bilangan mol ion H<sup>+</sup> dalam larutan yang mengandungi 0.05 mol asid sulfurik, H<sub>2</sub>SO<sub>4</sub>, dan bilangan mol ion OH<sup>-</sup> dalam 0.025 mol Ba(OH)<sub>2</sub>?',
        steps: ['H<sub>2</sub>SO<sub>4</sub> → 2H<sup>+</sup> + SO<sub>4</sub><sup>2-</sup>. Asid dwibes: 1 mol menghasilkan 2 mol H<sup>+</sup>.', 'Mol H<sup>+</sup> = 2 × 0.05 = 0.10 mol.', 'Ba(OH)<sub>2</sub> → Ba<sup>2+</sup> + 2OH<sup>-</sup>. Mol OH<sup>-</sup> = 2 × 0.025 = 0.05 mol.', 'Jawapan: 0.10 mol H<sup>+</sup> dan 0.05 mol OH<sup>-</sup>']
      },
      questions: [
        { id: 'b6n1q1', t: 'mcq', d: 1, q: 'Apakah ion yang sentiasa dihasilkan oleh asid apabila mengion di dalam air?', o: ['Ion hidroksida, OH<sup>-</sup>', 'Ion hidrogen, H<sup>+</sup>', 'Ion klorida, Cl<sup>-</sup>', 'Ion oksonium sahaja tanpa H<sup>+</sup>'], a: 1, e: 'Asid ditakrifkan sebagai bahan yang mengion dalam air menghasilkan ion H<sup>+</sup>. OH<sup>-</sup> ialah ion bagi alkali.' },
        { id: 'b6n1q2', t: 'tf', d: 1, q: 'Pepejal asid oksalik kering boleh menukarkan kertas litmus biru kepada merah.', a: false, e: 'Pepejal kering wujud sebagai molekul dan tiada ion H<sup>+</sup>. Sifat asid hanya ditunjukkan apabila ia dilarutkan dalam air.' },
        { id: 'b6n1q3', t: 'mcq', d: 1, q: 'Apakah warna kertas litmus merah dalam larutan natrium hidroksida?', o: ['Kekal merah', 'Biru', 'Tidak berwarna', 'Hijau'], a: 1, e: 'Larutan alkali mengandungi ion OH<sup>-</sup> bebas yang menukarkan litmus merah kepada biru.' },
        { id: 'b6n1q4', t: 'fill', d: 1, q: 'Asid sulfurik, H<sub>2</sub>SO<sub>4</sub>, menghasilkan dua ion H<sup>+</sup> per molekul. Nyatakan kebesannya (satu perkataan, contoh: monobes).', a: ['dwibes', 'asid dwibes', 'diprotik'], e: 'Satu molekul menghasilkan 2 ion H<sup>+</sup>, maka asid sulfurik ialah asid dwibes.' },
        { id: 'b6n1q5', t: 'mcq', d: 2, q: 'Asid etanoik, CH<sub>3</sub>COOH, mempunyai 4 atom hidrogen. Apakah kebesannya?', o: ['4', '3', '2', '1'], a: 3, e: 'Hanya atom H pada kumpulan -COOH yang mengion menjadi H<sup>+</sup>, maka asid etanoik ialah monobes. Pilihan 4 mengira semua atom H.' },
        { id: 'b6n1q6', t: 'match', d: 2, q: 'Padankan asid dengan kebesannya.', pairs: [['HNO<sub>3</sub>', 'Monobes'], ['H<sub>2</sub>SO<sub>4</sub>', 'Dwibes'], ['H<sub>3</sub>PO<sub>4</sub>', 'Tribes']], e: 'Kebesan = bilangan ion H<sup>+</sup> per molekul: HNO<sub>3</sub> (1), H<sub>2</sub>SO<sub>4</sub> (2), H<sub>3</sub>PO<sub>4</sub> (3).' },
        { id: 'b6n1q7', t: 'mcq', d: 2, q: 'Mengapa pelet natrium hidroksida kering tidak menukarkan kertas litmus merah kering kepada biru?', o: ['Natrium hidroksida bukan alkali', 'Ion OH<sup>-</sup> terikat dalam kekisi dan tidak bebas bergerak tanpa air', 'Natrium hidroksida tidak mengandungi ion OH<sup>-</sup>', 'Litmus merah hanya bertindak balas dengan asid kuat'], a: 1, e: 'NaOH pepejal mengandungi ion OH<sup>-</sup>, tetapi ia terikat dalam kekisi. Dalam air, ion itu bebas bergerak dan menunjukkan sifat alkali. Pilihan ketiga salah kerana ion memang wujud.' },
        { id: 'b6n1q8', t: 'mcq', d: 2, q: 'Gas manakah terhasil apabila serbuk zink ditambah kepada asid hidroklorik cair, dan bagaimana ia diuji?', o: ['Karbon dioksida; air kapur menjadi keruh', 'Hidrogen; kayu uji bernyala menghasilkan bunyi "pop"', 'Oksigen; kayu uji berbara menyala semula', 'Hidrogen; air kapur menjadi keruh'], a: 1, e: 'Asid + logam reaktif menghasilkan garam dan gas hidrogen. Gas hidrogen diuji dengan kayu uji bernyala yang memberi bunyi "pop". Air kapur keruh ialah ujian bagi CO<sub>2</sub>.' },
        { id: 'b6n1q9', t: 'fill', d: 2, q: 'Nyatakan nama garam yang terhasil apabila kuprum(II) oksida bertindak balas dengan asid sulfurik.', a: ['kuprum(II) sulfat', 'kuprum(ii) sulfat', 'kuprum (II) sulfat', 'copper(II) sulfate'], e: 'H<sub>2</sub>SO<sub>4</sub> + CuO → CuSO<sub>4</sub> + H<sub>2</sub>O. Larutan berwarna biru kerana ion Cu<sup>2+</sup>.' },
        { id: 'b6n1q10', t: 'mcq', d: 2, q: 'Logam manakah tidak menghasilkan gas hidrogen apabila ditambah kepada asid hidroklorik cair?', o: ['Magnesium', 'Zink', 'Besi', 'Kuprum'], a: 3, e: 'Kuprum terletak di bawah hidrogen dalam siri kereaktifan, maka ia tidak menyesarkan hidrogen daripada asid cair.' },
        { id: 'b6n1q11', t: 'order', d: 2, q: 'Susun penerangan mengapa pepejal asid oksalik menunjukkan sifat asid hanya selepas dilarutkan dalam air.', items: ['Pepejal asid oksalik wujud sebagai molekul tanpa ion H<sup>+</sup>', 'Pepejal dilarutkan dalam air', 'Molekul asid mengion menghasilkan ion H<sup>+</sup>', 'Ion H<sup>+</sup> menukarkan litmus biru kepada merah'], e: 'Tanpa air tiada ion H<sup>+</sup>; air membolehkan pengionan; ion H<sup>+</sup> menyebabkan sifat keasidan.' },
        { id: 'b6n1q12', t: 'mcq', d: 3, q: 'Asid etanoik glasial (tulen) dalam pelarut metilbenzena tidak menukarkan litmus biru kepada merah, tetapi larutan akueusnya berbuat demikian. Apakah kesimpulan yang paling tepat?', o: ['Metilbenzena menghalang asid daripada bertindak balas', 'Air diperlukan agar molekul asid mengion menghasilkan ion H<sup>+</sup>', 'Asid etanoik hanya menjadi asid pada suhu tinggi', 'Metilbenzena bertindak balas dengan litmus'], a: 1, e: 'Dalam metilbenzena, asid kekal sebagai molekul dan tiada ion H<sup>+</sup>. Hanya dalam air pengionan berlaku.', h: ['Fikirkan ion yang bertanggungjawab ke atas sifat asid.'] },
        { id: 'b6n1q13', t: 'mcq', d: 3, q: 'Manakah persamaan yang betul bagi tindak balas asid hidroklorik dengan zink karbonat?', o: ['2HCl + ZnCO<sub>3</sub> → ZnCl<sub>2</sub> + H<sub>2</sub> + CO<sub>2</sub>', '2HCl + ZnCO<sub>3</sub> → ZnCl<sub>2</sub> + CO<sub>2</sub> + H<sub>2</sub>O', 'HCl + ZnCO<sub>3</sub> → ZnCl + CO<sub>2</sub> + H<sub>2</sub>O', '2HCl + ZnCO<sub>3</sub> → ZnCl<sub>2</sub> + H<sub>2</sub>O'], a: 1, e: 'Asid + karbonat logam → garam + CO<sub>2</sub> + air. Pilihan lain menghasilkan H<sub>2</sub> (salah), formula garam salah (ZnCl), atau tiada CO<sub>2</sub>.' },
        { id: 'b6n1q14', t: 'num', d: 3, q: 'Berapakah bilangan mol ion OH<sup>-</sup> dalam larutan yang mengandungi 0.025 mol Ba(OH)<sub>2</sub>?', a: 0.05, tol: 0.001, unit: 'mol', e: 'Ba(OH)<sub>2</sub> → Ba<sup>2+</sup> + 2OH<sup>-</sup>. Mol OH<sup>-</sup> = 2 × 0.025 = 0.05 mol.', h: ['Satu formula unit Ba(OH)<sub>2</sub> menghasilkan berapa ion OH<sup>-</sup>?'] }
      ]
    },
    {
      id: 'b6n2',
      title: 'Kekuatan Asid dan Alkali',
      minutes: 9,
      goals: ['Hubungkan nilai pH dengan kepekatan ion H<sup>+</sup> dan OH<sup>-</sup> serta hitung pH.', 'Bezakan asid/alkali kuat dengan lemah berdasarkan darjah pengionan.', 'Bezakan kekuatan dengan kepekatan dan gunakan penunjuk untuk menentukan pH.'],
      learn: [
        { t: 'key', h: '<b>Nilai pH</b> ialah ukuran darjah keasidan atau kealkalian larutan akueus.<br>pH = -log [H<sup>+</sup>]<br>pOH = -log [OH<sup>-</sup>]<br>pH + pOH = 14 (pada 25 &deg;C)' },
        { t: 'fig', src: 'f6_ph.webp', cap: 'Skala pH dari 0 hingga 14.' },
        { t: 'list', items: ['pH &lt; 7: berasid; semakin kecil pH, semakin tinggi [H<sup>+</sup>].', 'pH = 7: neutral.', 'pH &gt; 7: beralkali; semakin besar pH, semakin tinggi [OH<sup>-</sup>].'] },
        { t: 'p', h: 'Skala pH ialah skala logaritma. Setiap penurunan 1 unit pH bermakna kepekatan H<sup>+</sup> menjadi <b>10 kali</b> ganda. Larutan pH 2 mempunyai [H<sup>+</sup>] 100 kali lebih tinggi daripada larutan pH 4.' },
        { t: 'h', h: 'Kuat dan lemah' },
        { t: 'fig', src: 'f6_kuat.webp', cap: 'Pengionan lengkap (kuat) dan pengionan separa (lemah).' },
        { t: 'key', h: '<b>Asid kuat / alkali kuat</b> mengion <b>lengkap</b> dalam air menghasilkan kepekatan H<sup>+</sup> / OH<sup>-</sup> yang tinggi.<br><b>Asid lemah / alkali lemah</b> mengion <b>separa</b> menghasilkan kepekatan H<sup>+</sup> / OH<sup>-</sup> yang rendah.' },
        { t: 'table', head: ['', 'Kuat', 'Lemah'], rows: [['Asid', 'HCl, HNO<sub>3</sub>, H<sub>2</sub>SO<sub>4</sub>', 'CH<sub>3</sub>COOH, H<sub>2</sub>C<sub>2</sub>O<sub>4</sub>, H<sub>2</sub>CO<sub>3</sub>'], ['Alkali', 'NaOH, KOH, Ba(OH)<sub>2</sub>', 'NH<sub>3</sub> (larutan ammonia)']] },
        { t: 'p', h: 'Pada kepekatan yang sama, asid kuat mempunyai pH lebih rendah daripada asid lemah, dan alkali kuat mempunyai pH lebih tinggi daripada alkali lemah.' },
        { t: 'warn', h: '<b>Kekuatan</b> ialah darjah pengionan (lengkap atau separa); <b>kepekatan</b> ialah kuantiti zat terlarut per dm<sup>3</sup>. Asid kuat boleh cair, asid lemah boleh pekat. Jangan campurkan kedua-duanya.' },
        { t: 'h', h: 'Penunjuk' },
        { t: 'table', head: ['Penunjuk', 'Asid', 'Neutral', 'Alkali'], rows: [['Kertas litmus', 'Merah', 'Tidak berubah', 'Biru'], ['Penunjuk universal', 'Merah/jingga/kuning', 'Hijau', 'Biru/ungu']] },
        { t: 'p', h: 'Kertas litmus hanya membezakan asid daripada alkali. Penunjuk universal (atau meter pH) memberi anggaran nilai pH, maka boleh membezakan kekuatan.' }
      ],
      example: {
        title: 'Contoh: pH asid dan alkali',
        problem: 'Hitung pH bagi (a) asid hidroklorik 0.01 mol dm<sup>-3</sup>, (b) larutan barium hidroksida, Ba(OH)<sub>2</sub> 0.005 mol dm<sup>-3</sup>.',
        steps: ['(a) HCl asid kuat monobes, [H<sup>+</sup>] = 0.01 mol dm<sup>-3</sup>. pH = -log 0.01 = 2.', '(b) Ba(OH)<sub>2</sub> → Ba<sup>2+</sup> + 2OH<sup>-</sup>, maka [OH<sup>-</sup>] = 2 × 0.005 = 0.01 mol dm<sup>-3</sup>.', 'pOH = -log 0.01 = 2; pH = 14 - 2 = 12.', 'Jawapan: (a) pH = 2; (b) pH = 12']
      },
      questions: [
        { id: 'b6n2q1', t: 'mcq', d: 1, q: 'Larutan yang mempunyai pH 3 ialah larutan yang', o: ['neutral', 'beralkali', 'berasid', 'tiada ion H<sup>+</sup>'], a: 2, e: 'pH kurang daripada 7 menunjukkan larutan berasid.' },
        { id: 'b6n2q2', t: 'tf', d: 1, q: 'Asid kuat mengion lengkap dalam air.', a: true, e: 'Asid kuat seperti HCl mengion sepenuhnya menghasilkan kepekatan H<sup>+</sup> yang tinggi.' },
        { id: 'b6n2q3', t: 'mcq', d: 1, q: 'Apakah warna penunjuk universal dalam air suling?', o: ['Merah', 'Hijau', 'Biru', 'Kuning'], a: 1, e: 'Larutan neutral (pH 7) menjadikan penunjuk universal berwarna hijau.' },
        { id: 'b6n2q4', t: 'mcq', d: 1, q: 'Manakah merupakan alkali lemah?', o: ['Natrium hidroksida', 'Kalium hidroksida', 'Larutan ammonia', 'Barium hidroksida'], a: 2, e: 'Ammonia, NH<sub>3</sub>, mengion separa dalam air, maka ia alkali lemah. Yang lain ialah alkali kuat.' },
        { id: 'b6n2q5', t: 'num', d: 2, q: 'Hitung pH asid hidroklorik 0.01 mol dm<sup>-3</sup>.', a: 2, tol: 0.05, e: 'HCl asid kuat, [H<sup>+</sup>] = 0.01. pH = -log 0.01 = 2.', h: ['Gunakan pH = -log [H<sup>+</sup>].'] },
        { id: 'b6n2q6', t: 'num', d: 2, q: 'Hitung kepekatan ion H<sup>+</sup> (dalam mol dm<sup>-3</sup>) bagi larutan dengan pH 3.', a: 0.001, tolr: 0.01, unit: 'mol dm-3', e: '[H<sup>+</sup>] = 10<sup>-pH</sup> = 10<sup>-3</sup> = 0.001 mol dm<sup>-3</sup>.', h: ['[H<sup>+</sup>] = 10 dikuasakan dengan negatif pH.'] },
        { id: 'b6n2q7', t: 'num', d: 2, q: 'Hitung pH larutan barium hidroksida, Ba(OH)<sub>2</sub>, 0.005 mol dm<sup>-3</sup>.', a: 12, tol: 0.05, e: '[OH<sup>-</sup>] = 2 × 0.005 = 0.01. pOH = 2, pH = 14 - 2 = 12. Pelajar yang lupa mendarab 2 mendapat pOH 2.3, pH 11.7.', h: ['Ba(OH)<sub>2</sub> menghasilkan 2 ion OH<sup>-</sup>.', 'Kira pOH dahulu, kemudian pH = 14 - pOH.'] },
        { id: 'b6n2q8', t: 'match', d: 2, q: 'Padankan bahan dengan kekuatannya.', pairs: [['HNO<sub>3</sub>', 'Asid kuat'], ['CH<sub>3</sub>COOH', 'Asid lemah'], ['KOH', 'Alkali kuat'], ['NH<sub>3</sub>', 'Alkali lemah']], e: 'HNO<sub>3</sub> dan KOH mengion lengkap; CH<sub>3</sub>COOH dan NH<sub>3</sub> mengion separa.' },
        { id: 'b6n2q9', t: 'mcq', d: 2, q: 'Asid hidroklorik 0.1 mol dm<sup>-3</sup> mempunyai pH lebih rendah daripada asid etanoik 0.1 mol dm<sup>-3</sup>. Mengapa?', o: ['HCl mempunyai kebesan lebih tinggi', 'HCl mengion lengkap, [H<sup>+</sup>] lebih tinggi', 'Asid etanoik tidak menghasilkan ion H<sup>+</sup>', 'HCl lebih pekat daripada asid etanoik'], a: 1, e: 'Kedua-duanya monobes dan berkepekatan sama. HCl mengion lengkap, asid etanoik separa, maka [H<sup>+</sup>] HCl lebih tinggi dan pH lebih rendah.' },
        { id: 'b6n2q10', t: 'mcq', d: 3, q: 'Larutan X mempunyai pH 2 dan larutan Y pH 4. Bandingkan [H<sup>+</sup>] dalam X dengan Y.', o: ['X dua kali ganda Y', 'X seratus kali ganda Y', 'Y seratus kali ganda X', 'X dua puluh kali ganda Y'], a: 1, e: 'Perbezaan 2 unit pH bermakna 10<sup>2</sup> = 100 kali. pH lebih rendah bermakna [H<sup>+</sup>] lebih tinggi, jadi X ialah 100 kali Y.' },
        { id: 'b6n2q11', t: 'mcq', d: 3, q: 'Asid hidroklorik 0.001 mol dm<sup>-3</sup> mempunyai pH 3, manakala asid etanoik 1.0 mol dm<sup>-3</sup> mempunyai pH kira-kira 2.4. Pernyataan manakah betul?', o: ['Asid etanoik lebih kuat kerana pH lebih rendah', 'Asid hidroklorik lebih kuat tetapi asid etanoik lebih pekat dan [H<sup>+</sup>] nya lebih tinggi', 'Kedua-duanya sama kuat', 'Asid hidroklorik lebih pekat daripada asid etanoik'], a: 1, e: 'Kekuatan ialah darjah pengionan, bukan kepekatan. HCl kuat tetapi sangat cair; asid etanoik lemah tetapi pekat sehingga [H<sup>+</sup>] lebih tinggi.' },
        { id: 'b6n2q12', t: 'num', d: 3, q: 'Asid etanoik 0.1 mol dm<sup>-3</sup> mempunyai pH 2.9. Hitung peratus pengionan asid itu (peratus molekul yang mengion). [Asid monobes]', a: 1.26, tolr: 0.05, unit: '%', e: '[H<sup>+</sup>] = 10<sup>-2.9</sup> = 0.00126 mol dm<sup>-3</sup>. Peratus = 0.00126/0.1 × 100 = 1.26%. Ini menunjukkan pengionan separa yang sangat kecil.', h: ['Cari [H<sup>+</sup>] daripada pH dahulu.', 'Bandingkan [H<sup>+</sup>] dengan kepekatan asid.'] },
        { id: 'b6n2q13', t: 'order', d: 2, q: 'Susun larutan berikut (semua 0.1 mol dm<sup>-3</sup>) mengikut pH daripada paling rendah kepada paling tinggi.', items: ['Asid hidroklorik', 'Asid etanoik', 'Air suling', 'Larutan ammonia', 'Natrium hidroksida'], e: 'Asid kuat (pH 1) &lt; asid lemah (kira-kira 2.9) &lt; neutral (7) &lt; alkali lemah (kira-kira 11) &lt; alkali kuat (13).' }
      ]
    },
    {
      id: 'b6n3',
      title: 'Kepekatan Larutan dan Larutan Piawai',
      minutes: 9,
      goals: ['Hitung kepekatan dalam g dm<sup>-3</sup> dan kemolaran (mol dm<sup>-3</sup>).', 'Gunakan M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub> untuk pencairan.', 'Huraikan penyediaan larutan piawai dan kaitkan pH dengan kepekatan.'],
      learn: [
        { t: 'key', h: '<b>Kepekatan</b> ialah kuantiti zat terlarut dalam 1 dm<sup>3</sup> larutan.<br>Kepekatan (g dm<sup>-3</sup>) = jisim zat terlarut (g) / isi padu (dm<sup>3</sup>)<br><b>Kemolaran</b> M (mol dm<sup>-3</sup>) = n / V, n dalam mol, V dalam dm<sup>3</sup>.' },
        { t: 'fig', src: 'f6_segitiga.webp', cap: 'Segitiga hubungan antara kuantiti dalam pengiraan kepekatan.' },
        { t: 'p', h: 'Tukar dahulu isi padu: <b>V (dm<sup>3</sup>) = V (cm<sup>3</sup>) / 1000</b>. Hubungan antara dua unit kepekatan: kepekatan (g dm<sup>-3</sup>) = kemolaran × jisim molar.' },
        { t: 'warn', h: 'Kesilapan paling lazim ialah memasukkan isi padu dalam cm<sup>3</sup> terus ke dalam M = n/V. Bahagi dengan 1000 untuk mendapat dm<sup>3</sup>. Pelajar juga lupa mendarab dengan kebesan apabila mengira kepekatan ion H<sup>+</sup> atau OH<sup>-</sup>.' },
        { t: 'h', h: 'Larutan piawai' },
        { t: 'fig', src: 'f6_piawai.webp', cap: 'Menyediakan larutan piawai dalam kelalang volumetrik.' },
        { t: 'key', h: '<b>Larutan piawai</b> ialah larutan yang kepekatannya diketahui dengan tepat.' },
        { t: 'steps', items: ['Hitung jisim zat terlarut yang diperlukan, kemudian timbang dalam bikar.', 'Larutkan dengan sedikit air suling dan kacau sehingga larut.', 'Pindahkan ke dalam kelalang volumetrik; bilas bikar dan rod kaca, masukkan air bilasan ke dalam kelalang.', 'Tambah air suling sehingga hampir tanda sukatan, kemudian titis air sehingga meniskus bawah tepat pada tanda (paras mata sejajar).', 'Sumbat kelalang dan songsangkan beberapa kali supaya larutan sekata.'] },
        { t: 'p', h: 'Bilasan memastikan semua zat terlarut dipindahkan. Sumbat mengelakkan penyejatan yang mengubah kepekatan.' },
        { t: 'h', h: 'Pencairan' },
        { t: 'fig', src: 'f6_cair.webp', cap: 'Pencairan: menambah air tanpa mengubah bilangan mol zat terlarut.' },
        { t: 'key', h: 'Semasa pencairan, bilangan mol zat terlarut tidak berubah: <b>M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub></b> (V<sub>1</sub> dan V<sub>2</sub> mesti dalam unit yang sama).' },
        { t: 'p', h: 'Pencairan menurunkan kepekatan ion. Bagi asid kuat, [H<sup>+</sup>] berkurang maka pH bertambah; bagi alkali kuat, [OH<sup>-</sup>] berkurang maka pH berkurang. Pencairan 10 kali ganda mengubah pH satu unit bagi asid atau alkali kuat.' }
      ],
      example: {
        title: 'Contoh: Penyediaan dan pencairan',
        problem: 'Berapakah jisim natrium hidroksida, NaOH, yang diperlukan untuk menyediakan 250 cm<sup>3</sup> larutan 0.4 mol dm<sup>-3</sup>? Kemudian berapa isi padu larutan ini yang perlu dicairkan untuk menyediakan 100 cm<sup>3</sup> larutan 0.1 mol dm<sup>-3</sup>? [Na = 23, O = 16, H = 1]',
        steps: ['n = MV = 0.4 × (250/1000) = 0.1 mol.', 'Jisim molar NaOH = 40 g mol<sup>-1</sup>, jisim = 0.1 × 40 = 4.0 g.', 'M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>: 0.4 × V<sub>1</sub> = 0.1 × 100, maka V<sub>1</sub> = 25 cm<sup>3</sup>.', 'Jawapan: 4.0 g; 25 cm<sup>3</sup>']
      },
      questions: [
        { id: 'b6n3q1', t: 'mcq', d: 1, q: 'Apakah unit kemolaran?', o: ['g dm<sup>-3</sup>', 'mol dm<sup>-3</sup>', 'mol g<sup>-1</sup>', 'cm<sup>3</sup> mol<sup>-1</sup>'], a: 1, e: 'Kemolaran ialah bilangan mol per dm<sup>3</sup> larutan.' },
        { id: 'b6n3q2', t: 'tf', d: 1, q: 'Apabila larutan dicairkan dengan menambah air, bilangan mol zat terlarut berkurang.', a: false, e: 'Hanya isi padu bertambah; bilangan mol zat terlarut tidak berubah, maka kepekatan berkurang.' },
        { id: 'b6n3q3', t: 'mcq', d: 1, q: 'Apakah larutan piawai?', o: ['Larutan yang sangat pekat', 'Larutan yang kepekatannya diketahui dengan tepat', 'Larutan yang pHnya 7', 'Larutan yang dicairkan sepuluh kali'], a: 1, e: 'Larutan piawai mempunyai kepekatan yang diketahui dengan tepat.' },
        { id: 'b6n3q4', t: 'num', d: 2, q: 'Hitung kemolaran larutan yang mengandungi 0.4 mol zat terlarut dalam 2 dm<sup>3</sup> larutan.', a: 0.2, tol: 0.005, unit: 'mol dm-3', e: 'M = n/V = 0.4 / 2 = 0.2 mol dm<sup>-3</sup>.' },
        { id: 'b6n3q5', t: 'num', d: 2, q: 'Hitung kemolaran larutan yang mengandungi 4.0 g NaOH dalam 250 cm<sup>3</sup> larutan. [Na = 23, O = 16, H = 1]', a: 0.4, tol: 0.01, unit: 'mol dm-3', e: 'n = 4.0/40 = 0.1 mol; V = 0.25 dm<sup>3</sup>; M = 0.1/0.25 = 0.4 mol dm<sup>-3</sup>.', h: ['Tukar jisim kepada mol dan cm<sup>3</sup> kepada dm<sup>3</sup>.'] },
        { id: 'b6n3q6', t: 'num', d: 2, q: 'Hitung kepekatan (dalam g dm<sup>-3</sup>) larutan asid sulfurik, H<sub>2</sub>SO<sub>4</sub>, 0.5 mol dm<sup>-3</sup>. [H = 1, O = 16, S = 32]', a: 49, tol: 0.5, unit: 'g dm-3', e: 'Jisim molar = 98 g mol<sup>-1</sup>. Kepekatan = 0.5 × 98 = 49 g dm<sup>-3</sup>.' },
        { id: 'b6n3q7', t: 'num', d: 2, q: 'Berapakah isi padu larutan 1.0 mol dm<sup>-3</sup> yang diperlukan untuk menyediakan 250 cm<sup>3</sup> larutan 0.1 mol dm<sup>-3</sup>?', a: 25, tol: 0.5, unit: 'cm3', e: 'M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>: 1.0 × V<sub>1</sub> = 0.1 × 250; V<sub>1</sub> = 25 cm<sup>3</sup>.', h: ['Bilangan mol sebelum dan selepas pencairan adalah sama.'] },
        { id: 'b6n3q8', t: 'order', d: 2, q: 'Susun langkah menyediakan larutan piawai daripada pepejal zat terlarut.', items: ['Timbang jisim zat terlarut yang dikira', 'Larutkan dalam sedikit air suling di dalam bikar', 'Pindahkan ke kelalang volumetrik dan bilas bikar', 'Tambah air suling sehingga tanda sukatan', 'Sumbat dan songsangkan kelalang beberapa kali'], e: 'Timbang, larutkan, pindahkan dan bilas, penuhkan ke tanda, kemudian goncangkan supaya sekata.' },
        { id: 'b6n3q9', t: 'mcq', d: 2, q: 'Mengapakah bikar dan rod kaca dibilas dan air bilasan dimasukkan ke dalam kelalang volumetrik?', o: ['Untuk menyejukkan larutan', 'Untuk memastikan semua zat terlarut dipindahkan', 'Untuk menambah kepekatan larutan', 'Untuk mengelakkan penyejatan'], a: 1, e: 'Sisa zat terlarut yang tertinggal pada bikar menyebabkan kepekatan kurang tepat. Mengelakkan penyejatan ialah tujuan sumbat.' },
        { id: 'b6n3q10', t: 'num', d: 3, q: 'Berapakah jisim natrium karbonat, Na<sub>2</sub>CO<sub>3</sub>, yang diperlukan untuk menyediakan 250 cm<sup>3</sup> larutan piawai 0.2 mol dm<sup>-3</sup>? [Na = 23, C = 12, O = 16]', a: 5.3, tol: 0.05, unit: 'g', e: 'n = 0.2 × 0.25 = 0.05 mol; jisim molar = 106 g mol<sup>-1</sup>; jisim = 0.05 × 106 = 5.3 g.', h: ['Kira bilangan mol dahulu, kemudian darab dengan jisim molar.'] },
        { id: 'b6n3q11', t: 'num', d: 3, q: '20 cm<sup>3</sup> asid nitrik 1.0 mol dm<sup>-3</sup> dicairkan kepada 1000 cm<sup>3</sup>. Hitung pH larutan yang terhasil. [HNO<sub>3</sub> asid kuat monobes]', a: 1.7, tol: 0.05, e: 'M<sub>2</sub> = (1.0 × 20)/1000 = 0.02 mol dm<sup>-3</sup>. [H<sup>+</sup>] = 0.02, pH = -log 0.02 = 1.70.', h: ['Kira kepekatan baharu menggunakan M<sub>1</sub>V<sub>1</sub> = M<sub>2</sub>V<sub>2</sub>.', 'Kemudian pH = -log [H<sup>+</sup>].'] },
        { id: 'b6n3q12', t: 'mcq', d: 3, q: 'Asid hidroklorik 0.1 mol dm<sup>-3</sup> dicairkan 10 kali ganda dengan air suling. Apakah perubahan pH?', o: ['Dari 1 kepada 0.1', 'Dari 1 kepada 2', 'Dari 1 kepada 10', 'Tiada perubahan'], a: 1, e: 'pH asal = 1. Selepas pencairan [H<sup>+</sup>] = 0.01, pH = 2. Pencairan menurunkan [H<sup>+</sup>], maka pH bertambah.' },
        { id: 'b6n3q13', t: 'mcq', d: 3, q: 'Seorang pelajar membilas pipet dengan air suling sebelum memipet larutan natrium karbonat 1.0 mol dm<sup>-3</sup>. Apakah kesan kepada larutan?', o: ['Tiada kesan kerana air tidak mengandungi zat terlarut', 'Larutan menjadi sedikit lebih cair daripada 1.0 mol dm<sup>-3</sup>', 'Larutan menjadi lebih pekat', 'Isi padu yang dipipet berubah menjadi 20 cm<sup>3</sup>'], a: 1, e: 'Titisan air bilasan yang tertinggal mencairkan larutan, maka kepekatan sebenar lebih rendah. Pipet patut dibilas dengan larutan itu sendiri.' }
      ]
    }
  ]
};

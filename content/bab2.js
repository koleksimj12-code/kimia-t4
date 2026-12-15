window.KIMIA = window.KIMIA || { chapters: {} };
window.KIMIA.chapters.bab2 = {
  id: 'bab2', no: 2,
  title: 'Jirim dan Struktur Atom',
  blurb: 'Memahami zarah dalam jirim, perubahan keadaan, perkembangan model atom, struktur atom, susunan elektron dan isotop.',
  nodes: [
    {
      id: 'b2n1', title: 'Jirim dan Zarah', minutes: 6,
      goals: ['Takrifkan jirim dan bezakan jirim daripada bukan jirim.', 'Bezakan atom, molekul dan ion serta kenal pasti zarah dalam sesuatu bahan.'],
      learn: [
        { t: 'key', h: '<b>Jirim</b> ialah sesuatu yang mempunyai jisim dan memenuhi ruang (mempunyai isi padu). Jirim terdiri daripada zarah yang halus dan diskrit.' },
        { t: 'p', h: 'Batu, air dan udara ialah jirim. Pelangi, cahaya, bunyi dan haba <b>bukan</b> jirim kerana tidak mempunyai jisim dan tidak memenuhi ruang. Jirim wujud sebagai pepejal, cecair atau gas.' },
        { t: 'p', h: 'Zarah dalam jirim terdiri daripada tiga jenis: <b>atom</b>, <b>molekul</b> dan <b>ion</b>.' },
        { t: 'key', h: '<b>Atom</b>: zarah terkecil sesuatu unsur yang mengambil bahagian dalam tindak balas kimia.<br><b>Molekul</b>: kumpulan dua atau lebih atom yang terikat secara kimia.<br><b>Ion</b>: atom atau kumpulan atom yang bercas, terbentuk apabila atom menderma atau menerima elektron.' },
        { t: 'table', head: ['Bahan', 'Jenis zarah', 'Contoh'], rows: [['Kebanyakan unsur', 'Atom', 'Karbon, C; kuprum, Cu'], ['Sebahagian unsur', 'Molekul unsur', 'Oksigen, O<sub>2</sub>'], ['Sebatian kovalen', 'Molekul sebatian', 'Air, H<sub>2</sub>O'], ['Sebatian ion', 'Ion', 'Natrium klorida, NaCl']] },
        { t: 'fig', src: 'f2_ion.webp', cap: 'Pembentukan ion apabila atom menderma atau menerima elektron.' },
        { t: 'p', h: 'Atom yang <b>menderma</b> elektron menjadi <b>kation</b> (bercas positif). Atom yang <b>menerima</b> elektron menjadi <b>anion</b> (bercas negatif). Bilangan proton dan neutron tidak berubah; hanya bilangan elektron berubah.' },
        { t: 'warn', h: 'Ion terbentuk melalui perubahan bilangan <b>elektron</b>, bukan proton. Jika nukleus berubah, atom itu sudah menjadi unsur lain.' }
      ],
      example: {
        title: 'Contoh: Pembentukan ion natrium',
        problem: 'Atom natrium mempunyai 11 proton dan 11 elektron. Atom itu menderma 1 elektron. Apakah cas dan bilangan elektron ion yang terbentuk?',
        steps: ['Selepas menderma 1 elektron: elektron = 11 − 1 = 10.', 'Proton kekal 11, jadi cas bersih = 11 − 10 = +1.', 'Jawapan: ion Na<sup>+</sup> dengan 10 elektron (kation).']
      },
      questions: [
        { id: 'b2n1q1', t: 'mcq', d: 1, q: 'Apakah takrif jirim?', o: ['Sesuatu yang boleh dilihat dan dirasa', 'Sesuatu yang mempunyai jisim dan memenuhi ruang', 'Sesuatu yang mempunyai tenaga', 'Sesuatu yang hanya wujud sebagai pepejal'], a: 1, e: 'Jirim mesti mempunyai jisim dan memenuhi ruang. Cahaya boleh dilihat tetapi bukan jirim kerana tiada jisim.', h: ['Dua syarat: jisim dan ruang.'] },
        { id: 'b2n1q2', t: 'mcq', d: 1, q: 'Manakah yang BUKAN jirim?', o: ['Udara', 'Air', 'Bunyi', 'Batu'], a: 2, e: 'Bunyi ialah tenaga; ia tidak mempunyai jisim dan tidak memenuhi ruang. Udara juga jirim walaupun tidak kelihatan.' },
        { id: 'b2n1q3', t: 'tf', d: 1, q: 'Ion terbentuk apabila atom menukar bilangan protonnya.', a: false, e: 'Ion terbentuk apabila atom menderma atau menerima elektron. Bilangan proton tidak berubah.' },
        { id: 'b2n1q4', t: 'mcq', d: 1, q: 'Apakah jenis zarah dalam wayar kuprum, Cu?', o: ['Atom', 'Molekul', 'Ion', 'Elektron sahaja'], a: 0, e: 'Kuprum ialah unsur logam; zarahnya ialah atom kuprum.' },
        { id: 'b2n1q5', t: 'match', d: 2, q: 'Padankan setiap bahan dengan jenis zarahnya.', pairs: [['Kuprum, Cu', 'Atom'], ['Oksigen, O<sub>2</sub>', 'Molekul unsur'], ['Air, H<sub>2</sub>O', 'Molekul sebatian'], ['Natrium klorida, NaCl', 'Ion']], e: 'Cu ialah unsur yang terdiri daripada atom; O₂ ialah unsur yang terdiri daripada molekul; H₂O ialah sebatian yang terdiri daripada molekul; NaCl ialah sebatian ion.' },
        { id: 'b2n1q6', t: 'mcq', d: 2, q: 'Atom klorin menjadi ion klorida, Cl<sup>-</sup>. Apakah yang berlaku?', o: ['Atom klorin menderma satu elektron', 'Atom klorin menerima satu elektron', 'Atom klorin menerima satu proton', 'Atom klorin kehilangan satu neutron'], a: 1, e: 'Cas negatif terbentuk apabila elektron bertambah. Atom klorin menerima satu elektron.', h: ['Cas negatif bermaksud elektron lebih banyak daripada proton.'] },
        { id: 'b2n1q7', t: 'fill', d: 2, q: 'Namakan ion yang bercas positif.', a: ['kation'], e: 'Kation ialah ion positif, terbentuk apabila atom menderma elektron. Ion negatif dipanggil anion.' },
        { id: 'b2n1q8', t: 'mcq', d: 2, q: 'Atom oksigen menerima 2 elektron. Apakah ion yang terbentuk?', o: ['O<sup>2+</sup>', 'O<sup>2-</sup>', 'O<sup>+</sup>', 'O<sup>-</sup>'], a: 1, e: 'Penerimaan 2 elektron memberi cas −2, iaitu O²⁻ (anion).' },
        { id: 'b2n1q9', t: 'num', d: 2, q: 'Atom natrium mempunyai 11 elektron. Berapakah bilangan elektron dalam ion Na<sup>+</sup>?', a: 10, tol: 0.01, e: 'Na⁺ terbentuk apabila atom natrium menderma 1 elektron: 11 − 1 = 10.', h: ['Kation = kehilangan elektron.'] },
        { id: 'b2n1q10', t: 'mcq', d: 3, q: 'Manakah ialah unsur yang zarahnya berbentuk molekul?', o: ['Air, H<sub>2</sub>O', 'Oksigen, O<sub>2</sub>', 'Natrium klorida, NaCl', 'Karbon dioksida, CO<sub>2</sub>'], a: 1, e: 'O₂ terdiri daripada dua atom daripada unsur yang sama, maka ia ialah molekul unsur. H₂O dan CO₂ ialah molekul sebatian manakala NaCl terdiri daripada ion.', h: ['Unsur hanya mengandungi satu jenis atom.'] },
        { id: 'b2n1q11', t: 'mcq', d: 3, q: 'Suatu bahan terdiri daripada kumpulan zarah. Setiap zarah mengandungi dua jenis atom berbeza yang terikat secara kimia. Apakah jenis zarah dan bahan itu?', o: ['Atom unsur', 'Molekul unsur', 'Molekul sebatian', 'Ion'], a: 2, e: 'Atom terikat secara kimia membentuk molekul. Dua jenis atom berbeza bermaksud sebatian, jadi ia molekul sebatian.', h: ['Kumpulan atom terikat = molekul. Satu jenis atau dua jenis atom?'] },
        { id: 'b2n1q12', t: 'tf', d: 3, q: 'Haba ialah jirim kerana kita boleh merasainya.', a: false, e: 'Haba ialah tenaga. Ia tidak mempunyai jisim dan tidak memenuhi ruang, jadi bukan jirim.' },
        { id: 'b2n1q13', t: 'order', d: 3, q: 'Susun langkah pembentukan ion Na<sup>+</sup> daripada atom natrium.', items: ['Atom natrium mempunyai 11 proton dan 11 elektron', 'Atom natrium menderma 1 elektron', 'Bilangan elektron (10) kurang daripada bilangan proton (11)', 'Ion Na<sup>+</sup> yang bercas +1 terbentuk'], e: 'Atom neutral menderma elektron, elektron menjadi kurang daripada proton, maka cas bersih +1.' }
      ]
    },
    {
      id: 'b2n2', title: 'Keadaan Jirim dan Perubahan Keadaan', minutes: 9,
      goals: ['Huraikan susunan, pergerakan dan daya tarikan zarah dalam pepejal, cecair dan gas serta perubahan keadaan jirim.', 'Tafsir lengkung pemanasan dan penyejukan serta terangkan mengapa suhu malar semasa peleburan dan pembekuan.'],
      learn: [
        { t: 'fig', src: 'f2_keadaan.webp', cap: 'Susunan zarah dalam pepejal, cecair dan gas.' },
        { t: 'table', head: ['Keadaan', 'Susunan zarah', 'Tenaga kinetik', 'Daya tarikan'], rows: [['Pepejal', 'Sangat rapat dan teratur', 'Rendah (zarah bergetar)', 'Kuat'], ['Cecair', 'Rapat tetapi tidak teratur', 'Sederhana', 'Sederhana'], ['Gas', 'Sangat berjauhan dan rawak', 'Sangat tinggi', 'Lemah']] },
        { t: 'p', h: 'Jirim berubah keadaan apabila menyerap atau membebaskan tenaga haba. Perubahan ini menjejaskan tiga perkara: <b>tenaga kinetik</b>, <b>susunan</b> dan <b>daya tarikan</b> antara zarah.' },
        { t: 'table', head: ['Proses', 'Perubahan', 'Haba'], rows: [['Peleburan', 'Pepejal → cecair', 'Diserap'], ['Pembekuan', 'Cecair → pepejal', 'Dibebaskan'], ['Pendidihan / penyejatan', 'Cecair → gas', 'Diserap'], ['Kondensasi', 'Gas → cecair', 'Dibebaskan'], ['Pemejalwapan', 'Pepejal → gas', 'Diserap'], ['Pengendapan', 'Gas → pepejal', 'Dibebaskan']] },
        { t: 'key', h: '<b>Takat lebur</b>: suhu malar apabila pepejal bertukar menjadi cecair.<br><b>Takat beku</b>: suhu malar apabila cecair bertukar menjadi pepejal.<br>Bagi bahan tulen, takat lebur sama dengan takat beku (naftalena: 80 °C).' },
        { t: 'fig', src: 'f2_radas.webp', cap: 'Kaedah kukus air untuk memanaskan naftalena.' },
        { t: 'p', h: 'Naftalena mudah terbakar, jadi ia dipanaskan secara <b>kukus air</b> (haba diagihkan secara serata). Semasa penyejukan, tabung didih diletakkan dalam kelalang kon dan naftalena dikacau berterusan supaya haba diagihkan serata. Jika tidak dikacau, <b>penyejukan lampau</b> berlaku.' },
        { t: 'fig', src: 'f2_lengkung.webp', cap: 'Lengkung pemanasan dan penyejukan naftalena.' },
        { t: 'list', items: ['<b>Pemanasan (pepejal):</b> zarah menyerap haba, bergetar lebih laju, suhu naik.', '<b>Peleburan (suhu malar):</b> haba yang diserap digunakan untuk mengatasi daya tarikan antara zarah.', '<b>Pembekuan (suhu malar):</b> haba yang dibebaskan ke persekitaran diimbangi oleh haba yang terbebas apabila zarah menarik satu sama lain membentuk pepejal.'] },
        { t: 'warn', h: 'Jangan tulis "zarah berhenti bergerak" semasa suhu malar. Zarah masih bergerak dan tenaga kinetik puratanya tidak berubah. Jangan tulis "zarah menjadi lebih besar" apabila dipanaskan; saiz zarah tidak berubah.' }
      ],
      example: {
        title: 'Contoh: Huraikan perubahan zarah bagi gas kepada cecair',
        problem: 'Wap air disejukkan sehingga menjadi air. Huraikan perubahan zarah air.',
        steps: ['Namakan proses: kondensasi (gas → cecair), haba dibebaskan.', 'Tenaga kinetik zarah berkurang, zarah bergerak lebih perlahan.', 'Zarah menjadi lebih rapat dan daya tarikan antara zarah menjadi lebih kuat.', 'Jawapan: ketiga-tiga perkara (tenaga kinetik, susunan, daya tarikan) mesti disebut untuk markah penuh.']
      },
      questions: [
        { id: 'b2n2q1', t: 'mcq', d: 1, q: 'Bagaimanakah susunan zarah dalam pepejal?', o: ['Berjauhan dan bergerak bebas', 'Rapat tetapi tidak teratur', 'Sangat rapat dan teratur', 'Berjauhan tetapi teratur'], a: 2, e: 'Zarah pepejal tersusun rapat dan teratur, hanya bergetar pada kedudukan tetap. Pilihan "rapat tetapi tidak teratur" ialah cecair.' },
        { id: 'b2n2q2', t: 'mcq', d: 1, q: 'Apakah nama proses apabila kapur barus (naftalena) berubah terus daripada pepejal kepada gas?', o: ['Peleburan', 'Penyejatan', 'Pemejalwapan', 'Pengendapan'], a: 2, e: 'Pepejal → gas ialah pemejalwapan. Pengendapan ialah proses songsangnya (gas → pepejal).' },
        { id: 'b2n2q3', t: 'tf', d: 1, q: 'Haba dibebaskan semasa pembekuan.', a: true, e: 'Semasa cecair menjadi pepejal, zarah membebaskan haba ke persekitaran.' },
        { id: 'b2n2q4', t: 'match', d: 1, q: 'Padankan proses dengan perubahan keadaan jirim.', pairs: [['Peleburan', 'Pepejal kepada cecair'], ['Pembekuan', 'Cecair kepada pepejal'], ['Kondensasi', 'Gas kepada cecair'], ['Pengendapan', 'Gas kepada pepejal']], e: 'Peleburan: pepejal → cecair; pembekuan: cecair → pepejal; kondensasi: gas → cecair; pengendapan: gas → pepejal.' },
        { id: 'b2n2q5', t: 'num', d: 1, q: 'Berapakah takat lebur naftalena dalam °C?', a: 80, tol: 0.5, unit: '°C', e: 'Takat lebur dan takat beku naftalena ialah 80 °C.' },
        { id: 'b2n2q6', t: 'mcq', d: 2, q: 'Apabila alkohol disapu pada kulit, kulit terasa sejuk. Mengapa?', o: ['Alkohol membebaskan haba ke kulit', 'Alkohol menyejat dengan menyerap haba daripada kulit', 'Alkohol berkondensasi di atas kulit', 'Alkohol membeku pada kulit'], a: 1, e: 'Penyejatan memerlukan haba. Haba diserap daripada kulit, maka kulit terasa sejuk.', h: ['Alkohol mudah meruap. Apakah proses cecair → gas?'] },
        { id: 'b2n2q7', t: 'mcq', d: 2, q: 'Mengapakah suhu malar semasa naftalena melebur?', o: ['Naftalena tidak menyerap haba', 'Zarah berhenti bergerak', 'Haba yang diserap digunakan untuk mengatasi daya tarikan antara zarah', 'Haba yang diserap meningkatkan tenaga kinetik zarah'], a: 2, e: 'Semasa peleburan, haba diserap untuk mengatasi daya tarikan antara zarah, bukan untuk menaikkan tenaga kinetik, maka suhu tidak naik. Zarah tidak berhenti bergerak.', h: ['Suhu mengukur tenaga kinetik purata zarah.'] },
        { id: 'b2n2q8', t: 'mcq', d: 2, q: 'Mengapakah naftalena dikacau secara berterusan semasa penyejukan?', o: ['Untuk mempercepat pembekuan sehingga di bawah takat beku', 'Untuk mengagihkan haba secara serata dan mengelakkan penyejukan lampau', 'Untuk menaikkan takat beku', 'Untuk menghalang pemejalwapan'], a: 1, e: 'Mengacau mengagihkan haba secara serata. Tanpa mengacau, penyejukan lampau berlaku (suhu turun di bawah takat beku sebelum pepejal terbentuk).' },
        { id: 'b2n2q9', t: 'mcq', d: 2, q: 'Mengapakah naftalena dipanaskan dengan kaedah kukus air dan bukan dipanaskan terus dengan api?', o: ['Naftalena mudah terbakar', 'Air meningkatkan takat lebur naftalena', 'Naftalena larut dalam air', 'Penunu Bunsen tidak cukup panas'], a: 0, e: 'Naftalena mudah terbakar. Kukus air juga memberi pemanasan sekata.' },
        { id: 'b2n2q10', t: 'tf', d: 2, q: 'Semasa suhu malar pada takat lebur, zarah naftalena berhenti bergerak.', a: false, e: 'Zarah masih bergerak. Suhu malar kerana haba digunakan untuk mengatasi daya tarikan, bukan kerana zarah berhenti.' },
        { id: 'b2n2q11', t: 'mcq', d: 3, q: 'Asid laurik cecair disejukkan dan suhu dicatat setiap minit: 0 min 60 °C, 1 min 52 °C, 2 min 46 °C, 3 min 43 °C, 4 min 43 °C, 5 min 43 °C, 6 min 40 °C, 7 min 35 °C. Apakah takat beku asid laurik dan keadaan jirim pada minit ke-4?', o: ['46 °C; cecair sahaja', '43 °C; cecair dan pepejal wujud bersama', '43 °C; pepejal sahaja', '40 °C; cecair dan pepejal wujud bersama'], a: 1, e: 'Suhu malar pada 43 °C ialah takat beku. Pada minit ke-4 pembekuan sedang berlaku, maka cecair dan pepejal wujud bersama.', h: ['Cari suhu yang tidak berubah.', 'Semasa suhu malar, proses perubahan keadaan sedang berlaku.'] },
        { id: 'b2n2q12', t: 'mcq', d: 3, q: 'Manakah huraian yang lengkap bagi perubahan zarah apabila gas bertukar kepada cecair?', o: ['Tenaga kinetik bertambah, zarah menjauh, daya tarikan lemah', 'Tenaga kinetik berkurang, zarah menjadi lebih rapat, daya tarikan menjadi lebih kuat', 'Tenaga kinetik berkurang, zarah menjadi lebih besar, daya tarikan kuat', 'Tenaga kinetik tidak berubah, zarah menjadi lebih rapat, daya tarikan kuat'], a: 1, e: 'Jawapan perlu menyebut tenaga kinetik, susunan dan daya tarikan. Saiz zarah tidak berubah semasa perubahan keadaan.' },
        { id: 'b2n2q13', t: 'order', d: 3, q: 'Susun langkah menentukan takat lebur naftalena dengan betul.', items: ['Isi satu per tiga tabung didih dengan naftalena dan letakkan termometer', 'Masukkan tabung didih ke dalam bikar berisi air (kukus air)', 'Panaskan air sambil mengacau naftalena; mulakan jam randik pada 60.0 °C', 'Catat suhu dan keadaan jirim setiap 30 saat sehingga 90.0 °C'], e: 'Sediakan naftalena, atur kukus air, panaskan dan mulakan jam pada 60.0 °C, kemudian catat bacaan setiap 30 saat.' }
      ]
    },
    {
      id: 'b2n3', title: 'Perkembangan Model Atom', minutes: 7,
      goals: ['Susun urutan perkembangan model atom dan nyatakan sumbangan Dalton, Thomson, Rutherford, Bohr dan Chadwick.', 'Bandingkan cas relatif dan jisim relatif proton, neutron dan elektron.'],
      learn: [
        { t: 'p', h: 'Atom tidak dapat dilihat dengan mata kasar. Model atom diperbaiki daripada masa ke semasa apabila bukti baharu ditemui oleh ramai ahli sains.' },
        { t: 'fig', src: 'f2_model.webp', cap: 'Perkembangan model atom.' },
        { t: 'table', head: ['Ahli sains', 'Sumbangan / model', 'Kelemahan'], rows: [['John Dalton', 'Atom ialah sfera kecil, pejal dan tidak boleh dibahagi lagi', 'Tiada zarah subatom'], ['J.J. Thomson', 'Menemui elektron; atom ialah sfera bercas positif dengan elektron tertanam di dalamnya', 'Tiada nukleus'], ['Ernest Rutherford', 'Menemui nukleus dan proton; elektron bergerak di luar nukleus', 'Susunan elektron tidak diterangkan; neutron belum ditemui'], ['Niels Bohr', 'Elektron bergerak dalam petala tertentu mengelilingi nukleus', 'Neutron belum ditemui'], ['James Chadwick', 'Menemui neutron dalam nukleus', 'Model asas yang digunakan dalam KSSM']] },
        { t: 'key', h: 'Urutan: <b>Dalton → Thomson → Rutherford → Bohr → Chadwick</b><br>(atom → elektron → nukleus dan proton → petala → neutron)' },
        { t: 'p', h: 'Atom mengandungi tiga <b>zarah subatom</b>. Proton dan neutron berada dalam nukleus; elektron bergerak di luar nukleus dalam petala.' },
        { t: 'table', head: ['Zarah', 'Cas relatif', 'Jisim relatif'], rows: [['Proton', '+1', '1'], ['Neutron', '0', '1'], ['Elektron', '-1', '0 (kira-kira 1/1840)']] },
        { t: 'p', h: 'Jisim proton dan neutron kira-kira 1.67 × 10<sup>-24</sup> g, manakala jisim elektron hanya 9.11 × 10<sup>-28</sup> g. Oleh sebab itu hampir seluruh jisim atom tertumpu di nukleus. Atom neutral kerana bilangan proton sama dengan bilangan elektron.' },
        { t: 'warn', h: 'Rutherford menemui <b>nukleus dan proton</b>, bukan neutron. Neutron ditemui oleh Chadwick. Jangan tulis neutron bercas -1 atau jisim elektron = 1.' }
      ],
      example: {
        title: 'Contoh: Jisim relatif elektron',
        problem: 'Jisim proton = 1.67 × 10<sup>-24</sup> g dan jisim elektron = 9.11 × 10<sup>-28</sup> g. Tentukan jisim relatif elektron jika jisim relatif proton = 1.',
        steps: ['Nisbah = jisim elektron ÷ jisim proton = (9.11 × 10<sup>-28</sup>) ÷ (1.67 × 10<sup>-24</sup>).', 'Nisbah = 0.000545, iaitu kira-kira 0.0005.', 'Jawapan: jisim relatif elektron hampir 0 (kira-kira 1/1840 jisim proton).']
      },
      questions: [
        { id: 'b2n3q1', t: 'mcq', d: 1, q: 'Siapakah yang menemui neutron?', o: ['Rutherford', 'Thomson', 'Chadwick', 'Bohr'], a: 2, e: 'James Chadwick menemui neutron. Rutherford menemui nukleus dan proton.' },
        { id: 'b2n3q2', t: 'mcq', d: 1, q: 'Siapakah yang menemui elektron?', o: ['Dalton', 'Thomson', 'Bohr', 'Rutherford'], a: 1, e: 'J.J. Thomson menemui elektron bercas negatif dan mencadangkan model sfera positif dengan elektron tertanam.' },
        { id: 'b2n3q3', t: 'tf', d: 1, q: 'Rutherford menemui neutron.', a: false, e: 'Rutherford menemui nukleus dan proton. Neutron ditemui oleh Chadwick.' },
        { id: 'b2n3q4', t: 'match', d: 1, q: 'Padankan ahli sains dengan sumbangannya.', pairs: [['Dalton', 'Atom sebagai sfera pejal yang tidak boleh dibahagi'], ['Thomson', 'Menemui elektron'], ['Rutherford', 'Menemui nukleus'], ['Bohr', 'Elektron dalam petala tertentu'], ['Chadwick', 'Menemui neutron']], e: 'Dalton: atom pejal; Thomson: elektron; Rutherford: nukleus dan proton; Bohr: petala; Chadwick: neutron.' },
        { id: 'b2n3q5', t: 'fill', d: 2, q: 'Namakan zarah subatom yang bercas positif.', a: ['proton'], e: 'Proton bercas +1 dan berada dalam nukleus.' },
        { id: 'b2n3q6', t: 'order', d: 2, q: 'Susun ahli sains mengikut urutan perkembangan model atom.', items: ['Dalton', 'Thomson', 'Rutherford', 'Bohr', 'Chadwick'], e: 'Urutan: Dalton (atom), Thomson (elektron), Rutherford (nukleus), Bohr (petala), Chadwick (neutron).' },
        { id: 'b2n3q7', t: 'mcq', d: 2, q: 'Apakah kelemahan model atom Thomson?', o: ['Tiada elektron', 'Tiada nukleus', 'Tiada proton dan elektron', 'Atom dianggap boleh dibahagi'], a: 1, e: 'Dalam model Thomson, elektron tertanam dalam sfera positif dan tiada nukleus. Nukleus ditemui oleh Rutherford.' },
        { id: 'b2n3q8', t: 'tf', d: 2, q: 'Atom bersifat neutral kerana bilangan proton sama dengan bilangan elektron.', a: true, e: 'Cas positif proton dan cas negatif elektron sama magnitud, maka kesannya saling membatalkan.' },
        { id: 'b2n3q9', t: 'mcq', d: 2, q: 'Apakah cas relatif dan jisim relatif elektron?', o: ['+1 dan 1', '-1 dan 1', '-1 dan kira-kira 0', '0 dan kira-kira 0'], a: 2, e: 'Elektron bercas -1 dan jisimnya sangat kecil (kira-kira 1/1840 jisim proton), maka jisim relatifnya kira-kira 0.' },
        { id: 'b2n3q10', t: 'num', d: 3, q: 'Jisim proton ialah 1.67 × 10<sup>-24</sup> g dan jisim elektron ialah 9.11 × 10<sup>-28</sup> g. Jisim proton ialah kira-kira berapa kali jisim elektron?', a: 1833, tolr: 0.01, e: '(1.67 × 10⁻²⁴) ÷ (9.11 × 10⁻²⁸) = 1833. Ini menjelaskan mengapa jisim relatif elektron dianggap kira-kira 0.', h: ['Bahagikan jisim proton dengan jisim elektron.', 'Ingat 10⁻²⁴ ÷ 10⁻²⁸ = 10⁴.'] },
        { id: 'b2n3q11', t: 'mcq', d: 3, q: 'Pernyataan: "Elektron bergerak dalam petala mengelilingi nukleus yang mengandungi proton dan neutron." Pernyataan ini menggabungkan sumbangan siapa?', o: ['Dalton dan Thomson', 'Thomson dan Rutherford', 'Bohr dan Chadwick', 'Rutherford dan Dalton'], a: 2, e: 'Petala ialah sumbangan Bohr, manakala neutron dalam nukleus ditemui oleh Chadwick.', h: ['Siapa mencadangkan petala? Siapa menemui neutron?'] },
        { id: 'b2n3q12', t: 'mcq', d: 3, q: 'Mengapakah hampir seluruh jisim atom tertumpu di nukleus?', o: ['Elektron tidak mempunyai jisim langsung', 'Proton dan neutron mempunyai jisim relatif 1 manakala jisim elektron sangat kecil', 'Nukleus mengandungi elektron', 'Neutron bercas positif'], a: 1, e: 'Proton dan neutron masing-masing berjisim relatif 1, manakala elektron kira-kira 1/1840. Elektron bukan berjisim sifar secara tepat, tetapi terlalu kecil untuk diambil kira.' },
        { id: 'b2n3q13', t: 'mcq', d: 3, q: 'Manakah kelemahan model atom Dalton berdasarkan penemuan kemudian?', o: ['Atom tidak wujud', 'Atom boleh dibahagi kerana mengandungi zarah subatom', 'Atom tidak bercas', 'Atom mempunyai petala'], a: 1, e: 'Dalton menganggap atom tidak boleh dibahagi, tetapi penemuan elektron, proton dan neutron menunjukkan atom mengandungi zarah subatom.' }
      ]
    },
    {
      id: 'b2n4', title: 'Struktur Atom, Perwakilan Piawai dan Isotop', minutes: 9,
      goals: ['Tentukan nombor proton, nombor nukleon serta bilangan proton, neutron dan elektron dalam atom dan ion, dan tulis perwakilan piawai.', 'Takrifkan isotop, hitung jisim atom relatif daripada kelimpahan semula jadi dan nyatakan kegunaan isotop.'],
      learn: [
        { t: 'key', h: '<b>Nombor proton (Z)</b> = bilangan proton dalam nukleus. Setiap unsur mempunyai nombor proton yang unik.<br><b>Nombor nukleon (A)</b> = jumlah bilangan proton dan neutron dalam nukleus.' },
        { t: 'list', items: ['Bilangan neutron = nombor nukleon − nombor proton', 'Bilangan elektron = bilangan proton (bagi atom neutral)'] },
        { t: 'p', h: 'Perwakilan piawai atom ditulis [[nuc A Z X]] dengan A = nombor nukleon, Z = nombor proton dan X = simbol unsur. Contoh: [[nuc 23 11 Na]] bermaksud natrium dengan 11 proton, 23 − 11 = 12 neutron dan 11 elektron. Ia boleh juga ditulis natrium-23.' },
        { t: 'fig', src: 'f2_notasi.webp', cap: 'Perwakilan piawai atom dan zarah subatomnya.' },
        { t: 'table', head: ['', 'Atom Cl', 'Ion Cl<sup>-</sup>'], rows: [['Proton', '17', '17'], ['Neutron', '18', '18'], ['Elektron', '17', '18']] },
        { t: 'p', h: 'Apabila ion terbentuk, hanya bilangan elektron berubah. Contoh: Ca<sup>2+</sup> (Z = 20) mempunyai 20 proton dan 18 elektron.' },
        { t: 'key', h: '<b>Isotop</b> ialah atom-atom bagi unsur yang sama yang mempunyai nombor proton yang sama tetapi nombor nukleon (bilangan neutron) yang berbeza. Contoh: [[nuc 35 17 Cl]] dan [[nuc 37 17 Cl]].' },
        { t: 'fig', src: 'f2_isotop.webp', cap: 'Isotop hidrogen dan klorin.' },
        { t: 'p', h: 'Isotop mempunyai <b>sifat kimia yang sama</b> (bilangan elektron dan elektron valens sama) tetapi <b>sifat fizik berbeza</b> (contohnya ketumpatan dan takat lebur). Kebanyakan unsur wujud sebagai campuran isotop, jadi <b>jisim atom relatif</b> ialah purata berpemberat: JAR = Σ (% isotop × jisim isotop) ÷ 100.' },
        { t: 'table', head: ['Isotop', 'Kegunaan'], rows: [['Kobalt-60', 'Radioterapi membunuh sel kanser; mensterilkan alat perubatan'], ['Iodin-131', 'Merawat penyakit tiroid'], ['Fosforus-32', 'Mengkaji metabolisme tumbuhan'], ['Uranium-235', 'Bahan api dalam penjana kuasa nuklear'], ['Karbon-14', 'Menganggar umur artifak dan fosil'], ['Natrium-24', 'Mengesan kebocoran paip bawah tanah']] },
        { t: 'warn', h: 'JAR klorin bukan (35 + 37) ÷ 2 = 36. Kelimpahan semula jadi mesti digunakan sebagai pemberat: (75 × 35 + 25 × 37) ÷ 100 = 35.5. Jangan lupa bahagi dengan 100.' }
      ],
      example: {
        title: 'Contoh: JAR bagi boron',
        problem: 'Boron terdiri daripada <sup>11</sup>B (80.0%) dan satu isotop lain <sup>y</sup>B (20.0%). JAR boron = 10.81. Tentukan nombor nukleon y.',
        steps: ['(80.0 × 11 + 20.0 × y) ÷ 100 = 10.81', '880 + 20y = 1081, maka 20y = 201 dan y = 10.05.', 'Nombor nukleon mestilah integer, maka y = 10.', 'Jawapan: isotop itu ialah [[nuc 10 5 B]].']
      },
      questions: [
        { id: 'b2n4q1', t: 'mcq', d: 1, q: 'Apakah maksud nombor nukleon?', o: ['Bilangan proton sahaja', 'Bilangan proton dan elektron', 'Jumlah bilangan proton dan neutron', 'Bilangan neutron sahaja'], a: 2, e: 'Nombor nukleon = proton + neutron. Bilangan proton sahaja ialah nombor proton.' },
        { id: 'b2n4q2', t: 'num', d: 1, q: 'Atom natrium mempunyai 11 proton dan 12 neutron. Berapakah nombor nukleonnya?', a: 23, tol: 0.01, e: '11 + 12 = 23.' },
        { id: 'b2n4q3', t: 'tf', d: 1, q: 'Isotop bagi unsur yang sama mempunyai bilangan elektron yang berbeza.', a: false, e: 'Isotop mempunyai bilangan proton dan elektron yang sama. Hanya bilangan neutron berbeza.' },
        { id: 'b2n4q4', t: 'match', d: 1, q: 'Padankan isotop dengan kegunaannya.', pairs: [['Kobalt-60', 'Radioterapi kanser'], ['Iodin-131', 'Merawat penyakit tiroid'], ['Karbon-14', 'Menganggar umur fosil'], ['Natrium-24', 'Mengesan kebocoran paip bawah tanah'], ['Uranium-235', 'Bahan api reaktor nuklear']], e: 'Kegunaan isotop: Co-60 radioterapi; I-131 tiroid; C-14 penentuan umur; Na-24 kebocoran paip; U-235 bahan api nuklear.' },
        { id: 'b2n4q5', t: 'num', d: 2, q: 'Berapakah bilangan neutron dalam atom [[nuc 31 15 P]]?', a: 16, tol: 0.01, e: 'Neutron = nombor nukleon − nombor proton = 31 − 15 = 16.', h: ['Neutron = A − Z.'] },
        { id: 'b2n4q6', t: 'mcq', d: 2, q: 'Atom klorin mempunyai 17 proton dan 18 neutron. Apakah perwakilan piawainya?', o: ['[[nuc 17 35 Cl]]', '[[nuc 35 17 Cl]]', '[[nuc 18 17 Cl]]', '[[nuc 37 17 Cl]]'], a: 1, e: 'A = 17 + 18 = 35 (atas) dan Z = 17 (bawah): [[nuc 35 17 Cl]]. Pilihan pertama menukar kedudukan A dan Z.', h: ['Nombor atas = proton + neutron; nombor bawah = proton.'] },
        { id: 'b2n4q7', t: 'mcq', d: 2, q: 'Berapakah bilangan elektron dalam ion Ca<sup>2+</sup>? [Nombor proton Ca = 20]', o: ['22', '20', '18', '2'], a: 2, e: 'Atom Ca ada 20 elektron. Ca²⁺ kehilangan 2 elektron, maka 18 elektron. Pilihan 22 menambah elektron secara salah.', h: ['Cas +2 bermaksud 2 elektron hilang.'] },
        { id: 'b2n4q8', t: 'mcq', d: 2, q: 'Jadual menunjukkan nombor proton dan nombor nukleon empat atom: P (8, 16), Q (9, 19), R (8, 18), S (10, 20). Manakah pasangan isotop?', o: ['P dan Q', 'P dan R', 'Q dan S', 'R dan S'], a: 1, e: 'P dan R mempunyai nombor proton sama (8) tetapi nombor nukleon berbeza (16 dan 18), maka ia isotop oksigen.', h: ['Cari atom dengan nombor proton yang sama.'] },
        { id: 'b2n4q9', t: 'mcq', d: 2, q: 'Mengapakah karbon-12 dan karbon-14 mempunyai sifat kimia yang sama?', o: ['Nombor nukleonnya sama', 'Bilangan neutronnya sama', 'Bilangan elektron valensnya sama', 'Jisim atomnya sama'], a: 2, e: 'Sifat kimia bergantung kepada elektron valens. Isotop mempunyai bilangan elektron yang sama, maka elektron valens sama.' },
        { id: 'b2n4q10', t: 'fill', d: 2, q: 'Namakan isotop yang digunakan untuk menganggar umur fosil dan artifak.', a: ['karbon-14', 'karbon 14', 'c-14', 'c14', '14c'], e: 'Karbon-14 digunakan untuk menganggar umur artifak dan fosil.' },
        { id: 'b2n4q11', t: 'num', d: 3, q: 'Kuprum terdiri daripada 69% <sup>63</sup>Cu dan 31% <sup>65</sup>Cu. Hitung jisim atom relatif kuprum.', a: 63.62, tol: 0.02, e: '(69 × 63 + 31 × 65) ÷ 100 = (4347 + 2015) ÷ 100 = 63.62.', h: ['Darab setiap peratusan dengan nombor nukleonnya.', 'Jumlahkan dan bahagi dengan 100.'] },
        { id: 'b2n4q12', t: 'num', d: 3, q: 'Litium terdiri daripada 7.5% <sup>6</sup>Li dan 92.5% <sup>7</sup>Li. Hitung jisim atom relatif litium.', a: 6.925, tol: 0.01, e: '(7.5 × 6 + 92.5 × 7) ÷ 100 = (45 + 647.5) ÷ 100 = 6.925.', h: ['Isotop <sup>7</sup>Li lebih banyak, jadi JAR dekat dengan 7.'] },
        { id: 'b2n4q13', t: 'mcq', d: 3, q: 'Satu ion X<sup>3+</sup> mempunyai 10 elektron dan 14 neutron. Apakah perwakilan piawai atom X?', o: ['[[nuc 24 10 X]]', '[[nuc 27 13 Al]]', '[[nuc 27 14 Si]]', '[[nuc 24 13 Al]]'], a: 1, e: 'Atom X menderma 3 elektron, jadi atom mempunyai 10 + 3 = 13 elektron = 13 proton. A = 13 + 14 = 27. Atom ini ialah aluminium, [[nuc 27 13 Al]].', h: ['Cas +3 bermaksud 3 elektron telah hilang.', 'Atom neutral: elektron = proton.'] },
        { id: 'b2n4q14', t: 'mcq', d: 3, q: 'Mengapakah jisim atom relatif klorin ialah 35.5 dan bukan 35 atau 37?', o: ['Klorin mempunyai 35.5 neutron', 'Klorin ialah campuran isotop <sup>35</sup>Cl dan <sup>37</sup>Cl dengan kelimpahan berbeza', 'Satu atom klorin mempunyai separuh proton', 'Klorin sentiasa wujud sebagai satu isotop'], a: 1, e: 'JAR ialah purata berpemberat isotop semula jadi: kira-kira 75% ³⁵Cl dan 25% ³⁷Cl memberi 35.5. Tiada atom tunggal berjisim 35.5.' }
      ]
    },
    {
      id: 'b2n5', title: 'Susunan Elektron dan Elektron Valens', minutes: 8,
      goals: ['Tulis susunan elektron atom bagi unsur nombor proton 1 hingga 20.', 'Tentukan elektron valens dan terangkan hubungannya dengan sifat kimia.'],
      learn: [
        { t: 'p', h: 'Elektron mengorbit nukleus dalam <b>petala</b>. Elektron mengisi petala yang paling dekat dengan nukleus dahulu; apabila penuh, barulah petala seterusnya diisi.' },
        { t: 'key', h: 'Bilangan maksimum elektron (unsur nombor proton 1 hingga 20):<br>Petala pertama: <b>2</b> &nbsp;|&nbsp; Petala kedua: <b>8</b> &nbsp;|&nbsp; Petala ketiga: <b>8</b>' },
        { t: 'steps', items: ['Tentukan bilangan elektron (= nombor proton bagi atom neutral).', 'Isi petala pertama dengan 2 elektron.', 'Isi petala kedua dengan 8 elektron, kemudian petala ketiga dengan 8 elektron.', 'Baki elektron berada pada petala seterusnya.', 'Semak: jumlah semua nombor = nombor proton.'] },
        { t: 'fig', src: 'f2_atom20.webp', cap: 'Susunan elektron bagi 20 unsur pertama.' },
        { t: 'table', head: ['Unsur (Z)', 'Susunan elektron', 'Elektron valens'], rows: [['H (1), He (2)', '1, 2', '1, 2'], ['Li (3) hingga Ne (10)', '2.1 hingga 2.8', '1 hingga 8'], ['Na (11) hingga Ar (18)', '2.8.1 hingga 2.8.8', '1 hingga 8'], ['K (19), Ca (20)', '2.8.8.1, 2.8.8.2', '1, 2']] },
        { t: 'key', h: '<b>Petala valens</b> ialah petala terluar yang mengandungi elektron. Elektron pada petala itu ialah <b>elektron valens</b>. Unsur dengan bilangan elektron valens yang sama mempunyai sifat kimia yang sama.' },
        { t: 'p', h: 'Contoh: Li (2.1), Na (2.8.1) dan K (2.8.8.1) masing-masing mempunyai 1 elektron valens, maka sifat kimianya serupa.' },
        { t: 'p', h: '<b>Rajah susunan elektron</b> menunjukkan nukleus (simbol unsur) dan elektron dalam petala. <b>Rajah struktur atom</b> juga menunjukkan bilangan proton dan neutron dalam nukleus. Contoh aluminium: nukleus 13 p, 14 n; petala 2.8.3.' },
        { t: 'warn', h: 'Susunan elektron kalium ialah 2.8.8.1, bukan 2.8.9. Bagi unsur 1 hingga 20, petala ketiga hanya boleh memuatkan 8 elektron dahulu. Selain itu, ion tidak sama dengan atom: Na<sup>+</sup> ialah 2.8 (bukan 2.8.1).' }
      ],
      example: {
        title: 'Contoh: Susunan elektron kalium',
        problem: 'Tulis susunan elektron atom kalium (nombor proton 19) dan nyatakan elektron valensnya.',
        steps: ['Bilangan elektron = 19.', 'Petala 1: 2; petala 2: 8; petala 3: 8. Jumlah = 18.', 'Baki 19 − 18 = 1 elektron pada petala keempat.', 'Jawapan: 2.8.8.1; elektron valens = 1.']
      },
      questions: [
        { id: 'b2n5q1', t: 'mcq', d: 1, q: 'Berapakah bilangan maksimum elektron yang boleh dimuatkan oleh petala pertama?', o: ['1', '2', '8', '18'], a: 1, e: 'Petala pertama memuatkan maksimum 2 elektron.' },
        { id: 'b2n5q2', t: 'fill', d: 1, q: 'Tulis susunan elektron atom nitrogen (nombor proton 7).', a: ['2.5', '2,5', '2 5'], e: 'Petala pertama 2 elektron, baki 5 elektron pada petala kedua: 2.5.' },
        { id: 'b2n5q3', t: 'mcq', d: 1, q: 'Berapakah elektron valens atom magnesium (nombor proton 12)?', o: ['1', '2', '3', '12'], a: 1, e: 'Susunan elektron Mg ialah 2.8.2, maka elektron valens = 2.', h: ['Tulis dahulu susunan elektron, kemudian ambil nombor terakhir.'] },
        { id: 'b2n5q4', t: 'fill', d: 2, q: 'Tulis susunan elektron atom klorin (nombor proton 17).', a: ['2.8.7', '2,8,7', '2 8 7'], e: '2 + 8 = 10, baki 17 − 10 = 7: 2.8.7.', h: ['Isi 2, kemudian 8, kemudian baki.'] },
        { id: 'b2n5q5', t: 'fill', d: 2, q: 'Tulis susunan elektron atom kalium (nombor proton 19).', a: ['2.8.8.1', '2,8,8,1', '2 8 8 1'], e: '2 + 8 + 8 = 18 dan baki 1 elektron pada petala keempat: 2.8.8.1 (bukan 2.8.9).' },
        { id: 'b2n5q6', t: 'tf', d: 2, q: 'Susunan elektron ion Na<sup>+</sup> ialah 2.8.1.', a: false, e: 'Atom Na ialah 2.8.1. Na⁺ menderma 1 elektron valens, jadi susunannya 2.8.' },
        { id: 'b2n5q7', t: 'mcq', d: 2, q: 'Atom unsur Y mempunyai nombor proton 16. Berapakah elektron valens Y?', o: ['2', '6', '8', '16'], a: 1, e: 'Susunan elektron 2.8.6, maka elektron valens = 6.' },
        { id: 'b2n5q8', t: 'mcq', d: 2, q: 'Manakah pasangan unsur yang mempunyai sifat kimia yang serupa?', o: ['Li (2.1) dan Be (2.2)', 'Na (2.8.1) dan K (2.8.8.1)', 'C (2.4) dan N (2.5)', 'Mg (2.8.2) dan Al (2.8.3)'], a: 1, e: 'Na dan K masing-masing mempunyai 1 elektron valens. Pasangan lain mempunyai elektron valens berbeza.' },
        { id: 'b2n5q9', t: 'match', d: 2, q: 'Padankan unsur dengan susunan elektronnya.', pairs: [['Ne (nombor proton 10)', '2.8'], ['Si (nombor proton 14)', '2.8.4'], ['P (nombor proton 15)', '2.8.5'], ['Ca (nombor proton 20)', '2.8.8.2']], e: 'Ne 2.8; Si 2.8.4; P 2.8.5; Ca 2.8.8.2 (jumlah elektron sama dengan nombor proton).' },
        { id: 'b2n5q10', t: 'order', d: 2, q: 'Susun langkah menulis susunan elektron suatu atom.', items: ['Tentukan jumlah elektron (sama dengan nombor proton)', 'Isi petala pertama dengan 2 elektron', 'Isi petala kedua dengan 8 elektron', 'Isi baki elektron pada petala seterusnya dan semak jumlah'], e: 'Isi petala dari dalam ke luar mengikut kapasiti maksimum, kemudian semak jumlah.' },
        { id: 'b2n5q11', t: 'num', d: 3, q: 'Atom X mempunyai nombor nukleon 31 dan 16 neutron. Berapakah bilangan elektron valens atom X?', a: 5, tol: 0.01, e: 'Nombor proton = 31 − 16 = 15. Susunan elektron 2.8.5, maka elektron valens = 5.', h: ['Cari nombor proton dahulu.', 'Nombor proton 15 = 2.8.?'] },
        { id: 'b2n5q12', t: 'mcq', d: 3, q: 'Apakah susunan elektron ion klorida, Cl<sup>-</sup>? [Nombor proton Cl = 17]', o: ['2.8.7', '2.8.8', '2.8.6', '2.8'], a: 1, e: 'Cl menerima 1 elektron, jadi ada 18 elektron: 2.8.8. Pilihan 2.8.7 ialah atom klorin.', h: ['Anion mempunyai elektron lebih banyak.'] },
        { id: 'b2n5q13', t: 'mcq', d: 3, q: 'Atom Y mempunyai tiga petala berisi elektron dan 4 elektron valens. Berapakah nombor proton Y?', o: ['12', '14', '16', '18'], a: 1, e: 'Susunan elektron 2.8.4, jumlah elektron = 14, maka nombor proton = 14 (silikon).', h: ['Tiga petala dengan petala terluar 4: 2.8.4.'] }
      ]
    }
  ]
};

window.KIMIA = window.KIMIA || { chapters: {} };
window.KIMIA.extra = window.KIMIA.extra || {};
window.KIMIA.extra.bab3 = {
  mistakes: [
    { w: 'Menganggap JAR, JMR dan JFR mempunyai unit gram.', r: 'Ketiga-tiganya nisbah, jadi <b>tiada unit</b>. Hanya jisim molar ada unit, iaitu g mol<sup>-1</sup>.' },
    { w: 'Menulis jisim molar O<sub>2</sub> = 16 g mol<sup>-1</sup>.', r: 'Oksigen ialah molekul dwiatom. Jisim molar O<sub>2</sub> = 2 × 16 = <b>32 g mol<sup>-1</sup></b>. Begitu juga H<sub>2</sub>, N<sub>2</sub>, Cl<sub>2</sub>.' },
    { w: 'Mengira bilangan atom dengan terus darab mol × N<sub>A</sub>.', r: 'Itu bilangan <b>molekul</b>. Darab lagi dengan bilangan atom dalam satu molekul. 1 mol O<sub>2</sub> = 1.204 × 10<sup>24</sup> atom.' },
    { w: 'Menyebut "molekul NaCl" atau "molekul MgO".', r: 'Sebatian ion tiada molekul. Guna <b>unit formula</b> atau ion.' },
    { w: 'Menggunakan 22.4 dm<sup>3</sup> mol<sup>-1</sup> pada keadaan bilik (atau 24 pada STP).', r: 'Baca syarat soalan: keadaan bilik = <b>24</b>, STP = <b>22.4</b> dm<sup>3</sup> mol<sup>-1</sup>.' },
    { w: 'Terlupa menukar cm<sup>3</sup> kepada dm<sup>3</sup>.', r: 'Bahagi dengan 1000 dahulu. 1 dm<sup>3</sup> = 1000 cm<sup>3</sup>.' },
    { w: 'Menyeimbangkan persamaan dengan menukar subskrip.', r: 'Ubah <b>pekali</b> sahaja. Menukar subskrip menukar bahan itu kepada bahan lain.' },
    { w: 'Mengambil nisbah jisim daripada pekali, contohnya 2 g H<sub>2</sub> : 1 g O<sub>2</sub>.', r: 'Pekali ialah <b>nisbah mol</b>. Tukar jisim kepada mol dahulu.' },
    { w: 'Membundarkan nisbah mol 1 : 1.5 kepada 1 : 1 atau 1 : 2.', r: 'Darab dengan 2 untuk mendapat <b>2 : 3</b>. Bundar hanya jika sangat hampir integer (cth. 2.98).' }
  ],
  sheet: {
    terms: [
      ['JAR', 'Jisim purata satu atom berbanding 1/12 jisim satu atom karbon-12.'],
      ['JMR', 'Jumlah JAR semua atom dalam satu molekul.'],
      ['JFR', 'Jumlah JAR semua atom dalam unit formula sebatian ion.'],
      ['Mol', 'Unit SI bagi kuantiti bahan; 1 mol mengandungi 6.02 × 10<sup>23</sup> entiti asas.'],
      ['Pemalar Avogadro', 'Bilangan entiti dalam 1 mol, N<sub>A</sub> = 6.02 × 10<sup>23</sup> mol<sup>-1</sup>.'],
      ['Entiti asas', 'Atom, molekul atau unit formula/ion bagi sesuatu bahan.'],
      ['Jisim molar', 'Jisim bagi 1 mol bahan, unit g mol<sup>-1</sup>.'],
      ['Isi padu molar', 'Isi padu yang ditempati oleh 1 mol gas.'],
      ['Hukum Avogadro', 'Pada suhu dan tekanan sama, isi padu gas sama mengandungi bilangan molekul sama.'],
      ['Keadaan bilik', '25 °C dan 1 atm; isi padu molar 24 dm<sup>3</sup> mol<sup>-1</sup>.'],
      ['STP', '0 °C dan 1 atm; isi padu molar 22.4 dm<sup>3</sup> mol<sup>-1</sup>.'],
      ['Formula empirik', 'Nisbah teringkas bilangan atom setiap unsur dalam sebatian.'],
      ['Formula molekul', 'Bilangan sebenar atom setiap unsur dalam satu molekul.'],
      ['Kaedah silang', 'Cas satu ion menjadi bilangan ion yang lain, kemudian diringkaskan.'],
      ['Persamaan kimia', 'Huraian tindak balas dengan formula; atom seimbang di kedua-dua belah.'],
      ['Pekali', 'Nombor di hadapan formula; menunjukkan nisbah mol dalam persamaan.'],
      ['Hukum keabadian jisim', 'Jirim tidak dicipta atau dimusnahkan dalam tindak balas kimia.'],
      ['Jisim tetap', 'Jisim yang tidak berubah selepas pemanasan berulang; tindak balas lengkap.']
    ],
    formulas: [
      ['Bilangan mol (jisim)', '<i>n</i> = <i>m</i> ÷ <i>M</i>', 'M = jisim molar (g mol<sup>-1</sup>)'],
      ['Jisim', '<i>m</i> = <i>n</i> × <i>M</i>', 'jisim dalam gram'],
      ['Bilangan zarah', '<i>N</i> = <i>n</i> × N<sub>A</sub>', 'n = N ÷ N<sub>A</sub>'],
      ['Isi padu gas', '<i>V</i> = <i>n</i> × V<sub>m</sub>', 'n = V ÷ V<sub>m</sub>'],
      ['V<sub>m</sub> keadaan bilik', '24 dm<sup>3</sup> mol<sup>-1</sup>', '1 dm<sup>3</sup> = 1000 cm<sup>3</sup>'],
      ['V<sub>m</sub> STP', '22.4 dm<sup>3</sup> mol<sup>-1</sup>', '0 °C, 1 atm'],
      ['Formula molekul', '(formula empirik)<sub>n</sub>', 'n = JMR ÷ JFR empirik'],
      ['Mol atom', 'mol = jisim ÷ JAR', 'bahagi dengan nilai terkecil'],
      ['Nisbah mol', 'pekali = nisbah mol', 'bukan nisbah jisim'],
      ['Laluan penukaran', 'A → mol → B', 'mol ialah titik tengah']
    ],
    tables: [
      { title: 'Entiti asas dan jisim molar',
        head: ['Jenis bahan', 'Contoh', 'Entiti asas', 'Nilai jisim molar'],
        rows: [
          ['Atom', 'Cu, Mg, He', 'atom', 'JAR (g mol<sup>-1</sup>)'],
          ['Molekul', 'H<sub>2</sub>O, CO<sub>2</sub>', 'molekul', 'JMR (g mol<sup>-1</sup>)'],
          ['Sebatian ion', 'NaCl, MgO', 'unit formula', 'JFR (g mol<sup>-1</sup>)'],
          ['Gas dwiatom', 'O<sub>2</sub>, N<sub>2</sub>', 'molekul (2 atom)', '2 × JAR']
        ] }
    ],
    tips: [
      'Tulis jisim molar dengan unit g mol<sup>-1</sup> dan tunjukkan setiap langkah pengiraan.',
      'Semak syarat: keadaan bilik (24) atau STP (22.4) dan tukar cm<sup>3</sup> kepada dm<sup>3</sup>.',
      'Semak persamaan kimia diseimbangkan, kemudian gunakan pekali sebagai nisbah mol.',
      'Untuk formula empirik, tulis jadual jisim, mol dan nisbah; darab jika nisbah bukan integer.'
    ]
  },
  why: {
    'b3n1q1': [
      'Hidrogen-1 pernah digunakan sebagai piawai pada masa lalu, tetapi skala JAR kini menggunakan karbon-12.',
      null,
      'Oksigen-16 juga pernah digunakan dahulu, tetapi piawai semasa ialah karbon-12.',
      'Satu gram hidrogen ialah jisim sebenar, bukan jisim atom; JAR membandingkan satu atom dengan piawai atom.'
    ],
    'b3n1q3': [
      '17 dikira dengan hanya satu atom H (1 + 16); subskrip 2 bermaksud ada dua atom H.',
      null,
      '16 ialah JAR oksigen sahaja; anda terlupa menjumlahkan atom hidrogen.',
      '34 dikira dengan 2 × (1 + 16); subskrip 2 hanya mendarab hidrogen, bukan oksigen.'
    ],
    'b3n1q6': [
      'Anda terlupa bahawa subskrip 2 di luar kurungan juga mendarab O, jadi atom O ialah 2, bukan 1.',
      null,
      '3 diperoleh dengan menjumlahkan 1 atom Mg dan 2 atom O; soalan hanya meminta atom oksigen.',
      '4 diperoleh dengan menjumlahkan atom O dan atom H (2 + 2); soalan hanya meminta atom oksigen.'
    ],
    'b3n1q7': [
      '119 = 23 + 32 + 64: anda hanya mengira satu atom Na, sedangkan subskrip 2 bermaksud dua atom Na.',
      null,
      '126 = 46 + 32 + 48: anda mengira 3 atom O, sedangkan formula mempunyai 4 atom O.',
      '71 = 23 + 32 + 16: anda mengira setiap unsur sekali sahaja dan mengabaikan semua subskrip.'
    ],
    'b3n1q11': [
      '112 ialah nilai 2X; anda terlupa membahagi dengan 2 untuk mendapat JAR satu atom X.',
      null,
      '28 diperoleh dengan membahagi 56 sekali lagi; selepas 2X = 112, bahagi dengan 2 sekali sahaja.',
      '48 ialah jumlah jisim tiga atom O (3 × 16); anda menjawab jisim oksigen, bukan JAR bagi X.'
    ],
    'b3n2q1': [
      'Gram ialah unit jisim, bukan unit kuantiti bahan.',
      null,
      'Dm<sup>3</sup> ialah unit isi padu; ia tidak mengukur kuantiti bahan.',
      'Kilogram ialah unit SI bagi jisim, bukan bagi kuantiti bahan.'
    ],
    'b3n2q3': [
      null,
      'Pemalar Planck berkaitan tenaga foton dan frekuensi, bukan bilangan zarah dalam 1 mol.',
      'Isi padu molar ialah isi padu 1 mol gas dengan unit dm<sup>3</sup> mol<sup>-1</sup>.',
      'Jisim molar ialah jisim 1 mol bahan dengan unit g mol<sup>-1</sup>, bukan 6.02 × 10<sup>23</sup>.'
    ],
    'b3n2q6': [
      '6.02 × 10<sup>23</sup> ialah bilangan molekul O<sub>2</sub>; anda terlupa setiap molekul mempunyai 2 atom O.',
      null,
      '3.01 × 10<sup>23</sup> diperoleh dengan membahagi dua; sepatutnya darab dua kerana O<sub>2</sub> dwiatom.',
      '3.01 × 10<sup>24</sup> ialah ralat eksponen; nilai ini 2.5 kali ganda terlalu besar berbanding jawapan sebenar.'
    ],
    'b3n2q8': [
      'NaCl ialah sebatian ion dan tidak mempunyai molekul; entiti asasnya ialah unit formula.',
      null,
      'Atom tidak wujud dalam NaCl; ia terdiri daripada ion Na<sup>+</sup> dan Cl<sup>-</sup>, dan entiti asasnya ialah unit formula.',
      'Bilangan unit formula dalam 1 mol ialah 6.02 × 10<sup>23</sup>; 2 × 6.02 × 10<sup>23</sup> ialah jumlah ion Na<sup>+</sup> dan Cl<sup>-</sup>.'
    ],
    'b3n2q10': [
      '1 mol He ialah gas monoatom, iaitu hanya 1 mol atom; ia paling sedikit antara pilihan.',
      '1 mol O<sub>2</sub> mengandungi 2 mol atom, kurang daripada 3 mol atom dalam CO<sub>2</sub>.',
      null,
      '0.5 mol CH<sub>4</sub> = 0.5 × 5 = 2.5 mol atom; anda betul mendarab dengan 5, tetapi nilainya masih kurang daripada 3.'
    ],
    'b3n3q1': [
      'Gram ialah unit jisim sahaja; jisim molar ialah jisim bagi setiap mol.',
      'Mol ialah unit kuantiti bahan, bukan unit jisim molar.',
      null,
      'Unit ini terbalik; jisim molar ialah jisim ÷ mol, iaitu g mol<sup>-1</sup>.'
    ],
    'b3n3q3': [
      '64 g ialah jisim, bukan jisim molar; jisim molar mesti ada unit g mol<sup>-1</sup>.',
      null,
      '32 g mol<sup>-1</sup> ialah separuh JAR; Cu ialah atom tunggal jadi jisim molarnya sama dengan JAR.',
      '6.4 g mol<sup>-1</sup> salah kerana titik perpuluhan; jisim molar Cu sama dengan JAR iaitu 64.'
    ],
    'b3n3q6': [
      '16 ialah jisim molar atom O; oksigen gas ialah molekul dwiatom, O<sub>2</sub>.',
      null,
      '8 diperoleh dengan membahagi 16 dengan 2; sepatutnya darab dengan 2 untuk O<sub>2</sub>.',
      'Nilai 32 betul tetapi jisim molar mesti mempunyai unit g mol<sup>-1</sup>; tanpa unit ia ialah JMR.'
    ],
    'b3n3q10': [
      null,
      '14 g N<sub>2</sub> = 14 ÷ 28 = 0.5 mol sahaja; jisimnya kecil dan jisim molar N<sub>2</sub> ialah 28.',
      '32 g O<sub>2</sub> = 32 ÷ 32 = 1 mol, kurang daripada 2 mol H<sub>2</sub>.',
      '44 g CO<sub>2</sub> = 44 ÷ 44 = 1 mol; jisim terbesar tidak bermakna bilangan molekul terbanyak.'
    ],
    'b3n3q12': [
      'CO<sub>2</sub> mempunyai M = 44 g mol<sup>-1</sup>; 0.1 mol hanya berjisim 4.4 g, bukan 6.4 g.',
      null,
      'O<sub>2</sub> mempunyai M = 32 g mol<sup>-1</sup>; 0.1 mol hanya berjisim 3.2 g.',
      'NO<sub>2</sub> mempunyai M = 46 g mol<sup>-1</sup>; 0.1 mol hanya berjisim 4.6 g.'
    ],
    'b3n4q1': [
      '22.4 dm<sup>3</sup> mol<sup>-1</sup> ialah isi padu molar pada STP (0 °C), bukan keadaan bilik.',
      null,
      'Unit cm<sup>3</sup> menjadikan nilai 1000 kali terlalu kecil; unit yang betul ialah dm<sup>3</sup> mol<sup>-1</sup>.',
      '1 dm<sup>3</sup> mol<sup>-1</sup> tidak sepadan dengan mana-mana keadaan piawai; 1 mol gas menempati 24 dm<sup>3</sup>.'
    ],
    'b3n4q3': [
      'Jisim yang sama tidak memberi bilangan molekul yang sama kerana jisim molar gas berbeza.',
      null,
      'Ini bukan hukum Avogadro; nilai 24 dm<sup>3</sup> hanya sah pada keadaan bilik, bukan pada sebarang suhu.',
      'Isi padu berkadar <b>terus</b> dengan bilangan mol pada suhu dan tekanan tetap, bukan songsang.'
    ],
    'b3n4q6': [
      '0.01 mol diperoleh jika titik perpuluhan silap atau dibahagi 240; n = 2.4 ÷ 24 = 0.1.',
      null,
      '1 mol ialah n untuk 24 dm<sup>3</sup>; anda mengabaikan isi padu 2.4 dm<sup>3</sup> dalam soalan.',
      '10 mol diperoleh dengan 24 ÷ 2.4; anda menterbalikkan rumus, sepatutnya V ÷ V<sub>m</sub>.'
    ],
    'b3n4q7': [
      '16 dm<sup>3</sup> diperoleh dengan 24 ÷ 1.5; anda membahagi, sepatutnya mendarab mol dengan V<sub>m</sub>.',
      '33.6 dm<sup>3</sup> = 1.5 × 22.4; anda menggunakan nilai STP, sedangkan soalan memberi 24 dm<sup>3</sup> mol<sup>-1</sup>.',
      null,
      '48 dm<sup>3</sup> dikira untuk 2 mol (2 × 24); mol sebenar ialah 1.5, bukan 2.'
    ],
    'b3n4q12': [
      '8 g mengandaikan jisim sama memberi isi padu sama; yang sama ialah bilangan mol, bukan jisim.',
      null,
      '32 g ialah 1 mol O<sub>2</sub>; CH<sub>4</sub> hanya 0.5 mol, jadi O<sub>2</sub> mestilah 0.5 mol.',
      '44 g ialah jisim molar CO<sub>2</sub>; soalan menanyakan O<sub>2</sub>, bukan CO<sub>2</sub>.'
    ],
    'b3n5q1': [
      'Itu ciri formula molekul; formula empirik hanya menunjukkan nisbah teringkas.',
      null,
      'JMR dikira daripada formula molekul dan JAR; formula empirik tidak memberi jisim sebenar.',
      'Formula empirik tidak menunjukkan struktur atau ikatan, hanya nisbah atom.'
    ],
    'b3n5q2': [
      'CHO bermaksud nisbah 1 : 1 : 1; nisbah sebenar ialah 6 : 12 : 6 = 1 : 2 : 1, jadi H ialah 2.',
      null,
      'C<sub>3</sub>H<sub>6</sub>O<sub>3</sub> dibahagi dengan 2 sahaja; ia masih boleh diringkaskan lagi dengan 3.',
      'C<sub>2</sub>H<sub>4</sub>O<sub>2</sub> dibahagi dengan 3 sahaja; ia masih boleh diringkaskan lagi dengan 2.'
    ],
    'b3n5q5': [
      'Anda menyilang secara terbalik; cas 2 patut menjadi bilangan PO<sub>4</sub> dan cas 3 menjadi bilangan Ca.',
      null,
      'Anda tidak menyilang cas; 1 Ca<sup>2+</sup> dan 1 PO<sub>4</sub><sup>3-</sup> jumlah cas -1, tidak neutral.',
      'Ca<sub>3</sub>P<sub>2</sub>O<sub>8</sub> menulis semula atom tanpa kurungan; ion poliatom PO<sub>4</sub> mesti kekal sebagai kumpulan.'
    ],
    'b3n5q9': [
      'Hidrogen bertindak balas dengan oksigen dalam CuO, bukan dengan kuprum.',
      null,
      'Jisim kuprum bertambah hanya jika kuprum teroksida semula; itulah ralat yang mahu dielakkan.',
      'Air terbentuk, tetapi aliran hidrogen berterusan bukan untuk pemeluwapan; tujuannya mencegah pengoksidaan semula.'
    ],
    'b3n5q10': [
      'Nisbah 1 : 1.5 tidak boleh dibundarkan kepada 1 : 1; ralat terlalu besar.',
      'Membundarkan 1.5 kepada 2 mengubah formula; 1.5 bukan hampir integer.',
      null,
      'Darab dengan 3 memberi 3 : 4.5 yang bukan integer; faktor yang betul ialah 2.'
    ],
    'b3n5q12': [
      'NO bernisbah 1 : 1; nisbah mol data ialah 1 : 2, kerana O hampir dua kali ganda N.',
      null,
      'N<sub>2</sub>O bernisbah 2 : 1; anda menterbalikkan nisbah N dan O.',
      'N<sub>2</sub>O<sub>3</sub> bernisbah 2 : 3 = 1 : 1.5; data menunjukkan 1 : 2.0.'
    ],
    'b3n6q1': [
      null,
      '(ak) tidak bermaksud aktif; ia ialah singkatan akueus.',
      'Asid kuat ialah jenis larutan, bukan simbol keadaan fizik.',
      'Alkali ialah jenis bes larut; simbol keadaan fizik (ak) bermaksud larutan dalam air.'
    ],
    'b3n6q3': [
      null,
      'Pekali ialah nisbah mol, bukan nisbah jisim; 2 g Na dan 1 g Cl<sub>2</sub> tidak mengikut pekali.',
      'Nisbah ini terbalik; pekali Na ialah 2 dan Cl<sub>2</sub> ialah 1.',
      'Jumlah mol bahan tindak balas ialah 3, tetapi hasilnya 2 mol NaCl; mol tidak semestinya terabadi.'
    ],
    'b3n6q4': [
      null,
      'Hukum Avogadro berkaitan isi padu dan bilangan molekul gas, bukan keabadian atom.',
      'Hukum Boyle berkaitan tekanan dan isi padu gas, bukan pengimbangan persamaan.',
      'Hukum berkala mengaturkan unsur mengikut nombor proton, bukan penyeimbangan persamaan.'
    ],
    'b3n6q5': [
      'Dengan 2, 3, 1 atom Al seimbang (2 = 2) tetapi atom O kiri = 6 dan kanan = 3.',
      null,
      'Dengan 2, 2, 1 atom O kiri = 4 tetapi kanan = 3.',
      'Dengan 4, 2, 2 atom Al seimbang (4 = 4) tetapi O kiri = 4 dan kanan = 6.'
    ],
    'b3n6q7': [
      'Dengan 1, 1, 2, 1 atom O kiri = 6 tetapi kanan = 1 + 4 + 2 = 7.',
      null,
      'Dengan 2, 2, 2, 1 atom O kiri = 12 tetapi kanan = 2 + 4 + 2 = 8; N juga tidak seimbang (4 dan 2).',
      'Dengan 1, 1, 1, 1 atom O kiri = 6 tetapi kanan = 1 + 2 + 2 = 5, dan N 2 lawan 1.'
    ],
    'b3n6q13': [
      '4.48 dm<sup>3</sup> = 0.2 × 22.4; anda menggunakan mol Al, mengabaikan nisbah Al : Cl<sub>2</sub> = 2 : 3.',
      null,
      '7.20 dm<sup>3</sup> = 0.3 × 24; anda menggunakan nilai keadaan bilik, sedangkan soalan menyatakan STP.',
      '10.08 dm<sup>3</sup> = 0.45 × 22.4; anda mendarab nisbah 3/2 dua kali.'
    ]
  }
};

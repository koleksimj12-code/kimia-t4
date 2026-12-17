window.KIMIA = window.KIMIA || { chapters: {} };
window.KIMIA.extra = window.KIMIA.extra || {};
window.KIMIA.extra.bab2 = {
  mistakes: [
    { w: 'Haba, cahaya dan bunyi dianggap jirim.', r: 'Jirim mesti mempunyai jisim dan memenuhi ruang. Haba, cahaya dan bunyi ialah bentuk tenaga, bukan jirim.' },
    { w: 'Zarah berhenti bergerak semasa suhu malar (peleburan/pembekuan).', r: 'Zarah masih bergerak. Tenaga kinetik purata tidak berubah; haba digunakan untuk mengatasi atau dibebaskan semasa daya tarikan antara zarah berubah.' },
    { w: 'Zarah menjadi lebih besar apabila jirim dipanaskan atau memuai.', r: 'Saiz zarah tetap. Yang berubah ialah jarak antara zarah, tenaga kinetik dan daya tarikan antara zarah.' },
    { w: 'Rutherford menemui neutron, atau Thomson menemui nukleus.', r: 'Thomson: elektron. Rutherford: nukleus dan proton. Bohr: petala. Chadwick: neutron.' },
    { w: 'Neutron bercas -1, atau jisim relatif elektron = 1.', r: 'Neutron neutral (cas 0). Elektron bercas -1 dan jisimnya kira-kira 0 (1/1840 jisim proton).' },
    { w: 'Menukar nombor proton dan nombor nukleon dalam perwakilan piawai.', r: 'Nombor nukleon (A) di atas, nombor proton (Z) di bawah. Neutron = A - Z. Z sentiasa lebih kecil atau sama dengan A.' },
    { w: 'Menganggap isotop mempunyai sifat kimia berbeza.', r: 'Isotop mempunyai bilangan elektron valens yang sama, maka sifat kimia sama. Hanya sifat fizik (ketumpatan, takat lebur) berbeza.' },
    { w: 'JAR klorin dikira (35 + 37) ÷ 2 = 36.', r: 'Guna kelimpahan sebagai pemberat: (75 × 35 + 25 × 37) ÷ 100 = 35.5.' },
    { w: 'Susunan elektron kalium ditulis 2.8.9 atau ion dianggap sama dengan atomnya.', r: 'Kalium 2.8.8.1 (petala ketiga maksimum 8 bagi unsur 1-20). Ion ada bilangan elektron berbeza daripada atom, contohnya Cl<sup>-</sup> ialah 2.8.8.' }
  ],
  sheet: {
    terms: [
      ['Jirim', 'Sesuatu yang mempunyai jisim dan memenuhi ruang.'],
      ['Atom', 'Zarah terkecil unsur yang mengambil bahagian dalam tindak balas kimia.'],
      ['Molekul', 'Kumpulan dua atau lebih atom yang terikat secara kimia.'],
      ['Ion', 'Atom atau kumpulan atom yang bercas akibat menderma atau menerima elektron.'],
      ['Takat lebur', 'Suhu malar apabila pepejal bertukar menjadi cecair.'],
      ['Takat beku', 'Suhu malar apabila cecair bertukar menjadi pepejal.'],
      ['Pemejalwapan', 'Perubahan terus daripada pepejal kepada gas tanpa melalui cecair.'],
      ['Nombor proton (Z)', 'Bilangan proton dalam nukleus; unik bagi setiap unsur.'],
      ['Nombor nukleon (A)', 'Jumlah bilangan proton dan neutron dalam nukleus.'],
      ['Perwakilan piawai', 'Penulisan atom dengan A di atas, Z di bawah dan simbol unsur.'],
      ['Isotop', 'Atom unsur sama dengan nombor proton sama tetapi nombor nukleon berbeza.'],
      ['JAR', 'Jisim atom relatif: purata berpemberat jisim isotop berbanding 1/12 jisim atom C-12.'],
      ['Petala valens', 'Petala terluar atom yang mengandungi elektron.'],
      ['Elektron valens', 'Elektron pada petala valens.'],
      ['Model Dalton', 'Atom ialah sfera pejal yang tidak boleh dibahagi.'],
      ['Model Thomson', 'Elektron tertanam dalam sfera bercas positif.'],
      ['Model Rutherford', 'Atom mempunyai nukleus kecil bercas positif dengan elektron di sekelilingnya.'],
      ['Model Bohr', 'Elektron bergerak mengelilingi nukleus dalam petala tertentu.']
    ],
    formulas: [
      ['Bilangan neutron', 'A - Z', 'nombor nukleon - nombor proton'],
      ['Bilangan elektron (atom)', 'e = Z', 'atom neutral'],
      ['Ion X<sup>n+</sup>', 'e = Z - n', 'kation: kurang elektron'],
      ['Ion Y<sup>n-</sup>', 'e = Z + n', 'anion: lebih elektron'],
      ['Perwakilan piawai', '<sup>A</sup><sub>Z</sub>X', 'contoh <sup>23</sup><sub>11</sub>Na'],
      ['Susunan elektron', '2.8.8.1', 'petala 1 = 2, petala 2 = 8, petala 3 = 8 (Z 1-20)'],
      ['JAR purata', 'Σ(% × jisim) ÷ 100', 'Cl: (75 × 35 + 25 × 37) ÷ 100 = 35.5'],
      ['Cas relatif zarah', 'p +1, e -1, n 0', 'jisim relatif p = n = 1, e ≈ 0']
    ],
    tables: [
      { title: 'Zarah subatom', head: ['Zarah', 'Cas relatif', 'Jisim relatif', 'Lokasi'], rows: [
        ['Proton', '+1', '1', 'Nukleus'],
        ['Neutron', '0', '1', 'Nukleus'],
        ['Elektron', '-1', '≈ 0', 'Petala'] ] }
    ],
    tips: [
      'Tulis urutan penemu: Dalton → Thomson → Rutherford → Bohr → Chadwick, beserta penemuan masing-masing.',
      'Bagi suhu malar, jelaskan: haba diserap/dibebaskan digunakan untuk mengatasi/diimbangi daya tarikan, bukan menaikkan tenaga kinetik.',
      'Bagi ion, kira elektron dahulu (Z ± cas) sebelum menulis susunan elektron.',
      'Isotop: nyatakan sifat kimia sama kerana elektron valens sama, dan sifat fizik berbeza kerana jisim berbeza.'
    ]
  },
  why: {
    'b2n1q1': [
      'Banyak jirim tidak dapat dilihat (contohnya udara). Takrif jirim bergantung pada jisim dan ruang, bukan pada penglihatan.',
      null,
      'Tenaga tidak sama dengan jirim; haba dan cahaya mempunyai tenaga tetapi bukan jirim.',
      'Jirim wujud dalam tiga keadaan: pepejal, cecair dan gas; bukan pepejal sahaja.'
    ],
    'b2n1q2': [
      'Udara mempunyai jisim dan memenuhi ruang, maka ia ialah jirim.',
      'Air mempunyai jisim dan memenuhi ruang, maka ia ialah jirim.',
      null,
      'Batu mempunyai jisim dan memenuhi ruang, maka ia ialah jirim.'
    ],
    'b2n1q4': [
      null,
      'Kuprum ialah logam; logam terdiri daripada atom, bukan molekul.',
      'Kuprum unsur neutral, bukan ion; ion terdapat dalam sebatian ion seperti NaCl.',
      'Elektron ialah zarah subatom, bukan jenis zarah jirim; wayar kuprum terdiri daripada atom Cu.'
    ],
    'b2n1q6': [
      'Menderma elektron menghasilkan kation (bercas positif), bukan anion Cl<sup>-</sup>.',
      null,
      'Proton berada dalam nukleus dan tidak berpindah dalam pembentukan ion; hanya elektron berubah.',
      'Neutron tidak menentukan cas; kehilangan neutron mengubah isotop, bukan menghasilkan ion.'
    ],
    'b2n1q8': [
      'O<sup>2+</sup> terbentuk jika oksigen menderma 2 elektron; di sini ia menerima elektron, maka casnya negatif.',
      null,
      'O<sup>+</sup> hanya melibatkan satu elektron; soalan menyatakan dua elektron diterima.',
      'O<sup>-</sup> hanya menerima satu elektron; menerima dua elektron memberi cas -2.'
    ],
    'b2n1q10': [
      'Air memang molekul, tetapi ia sebatian (dua unsur berbeza), bukan unsur.',
      null,
      'NaCl ialah sebatian ion yang terdiri daripada ion, bukan molekul unsur.',
      'CO<sub>2</sub> ialah molekul sebatian kerana mengandungi atom karbon dan oksigen yang berbeza.'
    ],
    'b2n1q11': [
      'Atom unsur hanya mengandungi satu jenis atom dan tidak berpasangan secara kimia.',
      'Molekul unsur mengandungi atom yang sama jenis (contohnya O<sub>2</sub>), bukan dua jenis berbeza.',
      null,
      'Ion ialah zarah bercas; soalan menerangkan atom berbeza yang terikat, iaitu molekul.'
    ],
    'b2n2q1': [
      'Berjauhan dan bergerak bebas menghuraikan gas, bukan pepejal.',
      'Rapat tetapi tidak teratur menghuraikan cecair.',
      null,
      'Zarah pepejal tidak berjauhan; ia sangat rapat. Berjauhan ialah ciri gas.'
    ],
    'b2n2q2': [
      'Peleburan ialah pepejal menjadi cecair, namun naftalena berubah terus kepada gas.',
      'Penyejatan ialah cecair menjadi gas; di sini tiada fasa cecair.',
      null,
      'Pengendapan ialah gas terus menjadi pepejal, iaitu arah yang bertentangan.'
    ],
    'b2n2q6': [
      'Jika alkohol membebaskan haba, kulit akan terasa panas, bukan sejuk.',
      null,
      'Kondensasi membebaskan haba, maka kulit tidak akan terasa sejuk.',
      'Pembekuan juga membebaskan haba dan alkohol tidak membeku pada suhu kulit.'
    ],
    'b2n2q7': [
      'Naftalena tetap menyerap haba, tetapi haba itu tidak menaikkan suhu semasa peleburan.',
      'Zarah masih bergerak; ia tidak berhenti walaupun suhu malar.',
      null,
      'Jika haba menambah tenaga kinetik, suhu akan naik. Semasa peleburan, tenaga kinetik purata tidak berubah.'
    ],
    'b2n2q8': [
      'Pengacauan bertujuan mengelakkan penyejukan lampau, bukan mempercepat pembekuan di bawah takat beku.',
      null,
      'Pengacauan tidak mengubah takat beku; takat beku ialah sifat bahan.',
      'Pemejalwapan berlaku daripada pepejal kepada gas dan tidak dipengaruhi oleh pengacauan semasa penyejukan.'
    ],
    'b2n2q9': [
      null,
      'Air tidak mengubah takat lebur naftalena; kukus air hanya memberi pemanasan lembut dan serata.',
      'Kelarutan tidak berkaitan; naftalena dipanaskan dalam tabung didih yang berada dalam air, bukan dilarutkan.',
      'Penunu Bunsen cukup panas; masalahnya ialah naftalena mudah terbakar, bukan kekurangan haba.'
    ],
    'b2n2q11': [
      '46 °C ialah bacaan sebelum suhu malar; takat beku ialah suhu yang tidak berubah selama beberapa minit.',
      null,
      'Pada suhu malar sedang berlaku pembekuan, jadi cecair dan pepejal wujud bersama, bukan pepejal sahaja.',
      '40 °C ialah suhu selepas pembekuan selesai (pepejal menyejuk); takat beku ialah 43 °C.'
    ],
    'b2n2q12': [
      'Ini menghuraikan cecair menjadi gas (pendidihan), iaitu arah yang bertentangan.',
      null,
      'Zarah tidak menjadi lebih besar; hanya jaraknya berubah.',
      'Tenaga kinetik zarah berkurang apabila haba dibebaskan semasa kondensasi; ia tidak kekal sama.'
    ],
    'b2n3q1': [
      'Rutherford menemui nukleus dan proton, bukan neutron.',
      'Thomson menemui elektron.',
      null,
      'Bohr mencadangkan elektron bergerak dalam petala, bukan menemui neutron.'
    ],
    'b2n3q2': [
      'Dalton mencadangkan atom sebagai sfera pejal; beliau tidak mengetahui tentang elektron.',
      null,
      'Bohr mencadangkan petala elektron selepas elektron sudah ditemui.',
      'Rutherford menemui nukleus dan proton, bukan elektron.'
    ],
    'b2n3q7': [
      'Model Thomson memang mengandungi elektron; elektron itulah sumbangan utamanya.',
      null,
      'Model Thomson mengandungi elektron dan sfera positif; kelemahannya ialah ketiadaan nukleus.',
      'Dalton yang menganggap atom tidak boleh dibahagi; Thomson sudah menemui elektron.'
    ],
    'b2n3q9': [
      'Elektron bercas negatif, bukan positif, dan jisimnya jauh lebih kecil daripada 1.',
      'Cas -1 betul tetapi jisim relatif elektron jauh lebih kecil daripada 1; ia kira-kira 0.',
      null,
      'Elektron bercas -1, bukan 0; zarah neutral ialah neutron.'
    ],
    'b2n3q11': [
      'Dalton dan Thomson tidak menyebut nukleus atau petala; itu penemuan yang lebih kemudian.',
      'Thomson dan Rutherford tidak menyebut petala dan neutron.',
      null,
      'Dalton tidak menyumbang kepada elektron, nukleus atau petala; model beliau ialah sfera pejal.'
    ],
    'b2n3q12': [
      'Elektron mempunyai jisim, walaupun sangat kecil, bukan sifar.',
      null,
      'Nukleus mengandungi proton dan neutron; elektron berada di luar nukleus.',
      'Neutron tidak bercas; ia neutral dan bukan positif.'
    ],
    'b2n3q13': [
      'Dalton tidak salah kerana atom wujud; yang salah ialah anggapan atom tidak boleh dibahagi.',
      null,
      'Atom secara keseluruhan memang neutral; ini bukan kelemahan model Dalton.',
      'Petala dicadangkan oleh Bohr dan bukan kelemahan model Dalton.'
    ],
    'b2n4q1': [
      'Proton sahaja ialah nombor proton, bukan nombor nukleon.',
      'Elektron bukan nukleon dan tidak berada dalam nukleus.',
      null,
      'Neutron sahaja tidak mencukupi; nombor nukleon termasuk proton juga.'
    ],
    'b2n4q6': [
      'Anda menukar nombor nukleon dengan nombor proton; nombor nukleon (35) di atas dan nombor proton (17) di bawah.',
      null,
      'Anda menggunakan bilangan neutron sebagai nombor nukleon; nukleon = 17 + 18 = 35.',
      'Nombor nukleon 37 ialah isotop dengan 20 neutron; klorin ini mempunyai 18 neutron.'
    ],
    'b2n4q7': [
      'Ion Ca<sup>2+</sup> kehilangan elektron, bukan mendapatnya; anda menambah 2 elektron.',
      'Ini bilangan elektron atom Ca neutral; ion Ca<sup>2+</sup> sudah kehilangan 2 elektron.',
      null,
      'Cas +2 bukan bilangan elektron; 2 ialah bilangan elektron yang dilepaskan.'
    ],
    'b2n4q8': [
      'P dan Q mempunyai nombor proton berbeza (8 dan 9), maka bukan unsur yang sama.',
      null,
      'Q dan S mempunyai nombor proton berbeza (9 dan 10), maka bukan isotop.',
      'R dan S mempunyai nombor proton berbeza (8 dan 10); isotop mesti sama nombor proton.'
    ],
    'b2n4q9': [
      'Nombor nukleon C-12 dan C-14 berbeza (12 dan 14); itulah yang menjadikannya isotop.',
      'Bilangan neutron berbeza (6 dan 8); perbezaan ini mempengaruhi sifat fizik, bukan kimia.',
      null,
      'Jisim atom berbeza; perbezaan jisim hanya mengubah sifat fizik.'
    ],
    'b2n4q13': [
      'Anda menggunakan bilangan elektron sebagai nombor proton; ion X<sup>3+</sup> telah kehilangan 3 elektron, maka Z = 13.',
      null,
      'Anda menggunakan bilangan neutron sebagai nombor proton; Z = 10 + 3 = 13, bukan 14.',
      'Z = 13 betul tetapi A = 13 + 14 = 27, bukan 24; anda menjumlahkan elektron dan neutron.'
    ],
    'b2n4q14': [
      'Atom tidak boleh mempunyai pecahan neutron; 35.5 ialah purata berpemberat.',
      null,
      'Atom tidak mempunyai separuh proton; bilangan proton sentiasa nombor bulat.',
      'Klorin wujud sebagai dua isotop; jika satu sahaja, JAR akan menjadi 35 atau 37.'
    ],
    'b2n5q1': [
      'Petala pertama boleh memuatkan 2 elektron; 1 ialah bilangan elektron hidrogen sahaja.',
      null,
      '8 ialah maksimum petala kedua dan ketiga (unsur 1-20), bukan petala pertama.',
      '18 tidak terpakai pada petala pertama; ia hanya relevan untuk petala yang lebih jauh.'
    ],
    'b2n5q3': [
      'Magnesium (2.8.2) mempunyai 2 elektron valens, bukan 1.',
      null,
      'Magnesium 2.8.2 mempunyai 2 elektron valens; 3 ialah bagi aluminium.',
      '12 ialah nombor proton; elektron valens hanya elektron pada petala terluar.'
    ],
    'b2n5q7': [
      'Susunan elektron Y ialah 2.8.6; 2 ialah elektron pada petala pertama, bukan petala valens.',
      null,
      '8 ialah elektron petala kedua; petala valens ialah petala ketiga dengan 6 elektron.',
      '16 ialah jumlah elektron, bukan elektron valens.'
    ],
    'b2n5q8': [
      'Li mempunyai 1 elektron valens manakala Be 2; sifat kimia berbeza.',
      null,
      'C mempunyai 4 elektron valens manakala N 5; bilangan elektron valens berbeza.',
      'Mg mempunyai 2 elektron valens manakala Al 3; walau satu kala, sifatnya berbeza.'
    ],
    'b2n5q12': [
      '2.8.7 ialah susunan atom klorin neutral; Cl<sup>-</sup> menerima satu elektron.',
      null,
      '2.8.6 menunjukkan kehilangan elektron; anion Cl<sup>-</sup> mendapat elektron.',
      '2.8 menunjukkan kehilangan petala valens; Cl<sup>-</sup> menerima satu elektron, bukan kehilangan.'
    ],
    'b2n5q13': [
      '12 mempunyai susunan 2.8.2 (2 elektron valens), bukan 4.',
      null,
      '16 mempunyai susunan 2.8.6 (6 elektron valens), bukan 4.',
      '18 mempunyai susunan 2.8.8 (8 elektron valens), bukan 4.'
    ]
  }
};

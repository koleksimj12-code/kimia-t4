window.KIMIA = window.KIMIA || { chapters: {} };
window.KIMIA.extra = window.KIMIA.extra || {};
window.KIMIA.extra.bab5 = {
  mistakes: [
    { w: 'Ikatan ion terbentuk antara mana-mana dua atom yang berbeza.', r: 'Ikatan ion terbentuk antara atom <b>logam</b> dan <b>bukan logam</b>. Dua bukan logam berkongsi elektron (kovalen).' },
    { w: 'Ion klorida, Cl<sup>-</sup>, mempunyai susunan elektron 2.8.7.', r: 'Cl menerima 1 elektron, maka Cl<sup>-</sup> ialah <b>2.8.8</b>. Ion bukan logam mencapai oktet penuh.' },
    { w: 'Sebatian ion mengkonduksi elektrik dalam keadaan pepejal.', r: 'Dalam pepejal, ion terkunci pada kedudukan tetap. Ia mengkonduksi hanya apabila <b>lebur</b> atau <b>larut dalam air</b> kerana ion bebas bergerak.' },
    { w: 'Takat didih sebatian kovalen rendah kerana ikatan kovalennya lemah.', r: 'Ikatan kovalen dalam molekul adalah kuat dan tidak putus. Yang diatasi ialah <b>daya van der Waals</b> antara molekul yang lemah.' },
    { w: 'Ikatan hidrogen ialah ikatan kovalen yang kuat di dalam molekul.', r: 'Ikatan hidrogen ialah daya tarikan <b>antara molekul</b>, H yang terikat kepada N, O atau F. Ia lebih lemah daripada ikatan kovalen.' },
    { w: 'Pasangan elektron bebas dilupakan semasa melukis gambar rajah kovalen.', r: 'Lukis semua elektron valens. Contohnya O dalam H<sub>2</sub>O ada <b>2 pasang bebas</b>, Cl dalam Cl<sub>2</sub> ada 3 pasang bebas setiap atom.' },
    { w: 'Dalam ikatan datif, kedua-dua atom menyumbang satu elektron.', r: 'Satu atom menyumbang <b>kedua-dua</b> elektron (pasangan bebas) kepada atom yang kekurangan elektron, contohnya N kepada H<sup>+</sup>.' },
    { w: 'Logam mengkonduksi elektrik kerana ion logam bergerak.', r: 'Ion logam kekal pada kedudukan tetap. <b>Elektron yang dinyahsetempatkan</b> yang bergerak membawa cas.' },
    { w: 'Formula sebatian ion ditulis dengan menyalin bilangan elektron yang dikongsi.', r: 'Seimbangkan <b>cas ion</b>: jumlah cas positif = jumlah cas negatif. Contohnya Al<sup>3+</sup> dan O<sup>2-</sup> memberi Al<sub>2</sub>O<sub>3</sub>.' }
  ],
  sheet: {
    terms: [
      ['Ikatan kimia', 'Daya tarikan kuat yang mengikat atom atau ion dalam sesuatu sebatian.'],
      ['Susunan duplet', 'Petala valens dengan 2 elektron, seperti helium.'],
      ['Susunan oktet', 'Petala valens dengan 8 elektron, seperti neon dan argon.'],
      ['Ikatan ion', 'Daya tarikan elektrostatik antara kation dan anion selepas pemindahan elektron.'],
      ['Kation', 'Ion positif yang terbentuk apabila atom menderma elektron.'],
      ['Anion', 'Ion negatif yang terbentuk apabila atom menerima elektron.'],
      ['Ikatan kovalen', 'Ikatan hasil perkongsian pasangan elektron antara atom bukan logam.'],
      ['Ikatan tunggal/ganda dua/ganda tiga', 'Perkongsian 1, 2 atau 3 pasang elektron antara dua atom.'],
      ['Pasangan elektron bebas', 'Pasangan elektron valens yang tidak dikongsi dalam ikatan.'],
      ['Molekul ringkas', 'Molekul kecil dengan daya van der Waals lemah antara molekul.'],
      ['Molekul gergasi', 'Struktur kovalen besar, contohnya SiO<sub>2</sub>, dengan takat lebur sangat tinggi.'],
      ['Daya van der Waals', 'Daya tarikan lemah antara molekul.'],
      ['Ikatan hidrogen', 'Tarikan antara molekul, H yang terikat kepada N, O atau F.'],
      ['Ikatan datif', 'Ikatan kovalen yang kedua-dua elektronnya disumbangkan oleh satu atom.'],
      ['Ion hidroksonium', 'H<sub>3</sub>O<sup>+</sup>, terbentuk apabila H<sub>2</sub>O menerima H<sup>+</sup> secara datif.'],
      ['Ikatan logam', 'Tarikan antara ion logam positif dengan lautan elektron.'],
      ['Elektron nyahsetempat', 'Elektron valens logam yang bebas bergerak dalam seluruh struktur.'],
      ['Keboleh-tempaan', 'Sifat logam yang boleh ditempa kerana lapisan ion menggelongsor.']
    ],
    formulas: [
      ['Setengah persamaan kation', 'M → M<sup>n+</sup> + ne<sup>-</sup>', 'Elektron di sebelah kanan.'],
      ['Setengah persamaan anion', 'X + ne<sup>-</sup> → X<sup>n-</sup>', 'Elektron di sebelah kiri.'],
      ['Susunan ion', 'Na<sup>+</sup> = 2.8; Cl<sup>-</sup> = 2.8.8', 'Mencapai duplet atau oktet.'],
      ['Formula sebatian ion', 'Cas positif = cas negatif', 'Al<sub>2</sub>O<sub>3</sub>, MgCl<sub>2</sub>'],
      ['Pasangan dikongsi', 'H<sub>2</sub>O: 2; NH<sub>3</sub>: 3; CO<sub>2</sub>: 4 pasang', 'CO<sub>2</sub> ada 2 ikatan ganda dua.'],
      ['Ion ammonium', 'NH<sub>3</sub> + H<sup>+</sup> → NH<sub>4</sub><sup>+</sup>', 'N menyumbang pasangan bebas.'],
      ['Ion hidroksonium', 'H<sub>2</sub>O + H<sup>+</sup> → H<sub>3</sub>O<sup>+</sup>', 'O menyumbang pasangan bebas.']
    ],
    tables: [
      { title: 'Perbandingan sifat bahan', head: ['Sifat', 'Sebatian ion', 'Kovalen ringkas', 'Logam'],
        rows: [
          ['Takat lebur', 'Tinggi', 'Rendah', 'Tinggi'],
          ['Elektrik (pepejal)', 'Tidak', 'Tidak', 'Ya'],
          ['Elektrik (lebur)', 'Ya', 'Tidak', 'Ya'],
          ['Larut dalam air', 'Kebanyakan larut', 'Kebanyakan tidak larut', 'Tidak larut'],
          ['Pembawa cas', 'Ion', 'Tiada', 'Elektron']
        ] }
    ],
    tips: [
      'Tulis susunan elektron atom dahulu, kemudian tentukan derma, terima atau kongsi.',
      'Sentiasa lukis pasangan elektron bebas dan tunjuk cas ion dalam kurungan.',
      'Terangkan sifat dengan tiga langkah: jenis zarah, jenis daya, tenaga untuk diatasi.',
      'Jangan sebut "ikatan kovalen putus" untuk takat lebur sebatian molekul ringkas.'
    ]
  },
  why: {
    b5n1q1: [
      'Gas adi sebenarnya mempunyai elektron; mereka stabil kerana petala valens sudah penuh.', null,
      'Gas adi mempunyai 2 atau 8 elektron valens, bukan satu; satu elektron valens menjadikan atom sangat reaktif.',
      'Jisim bukan punca kereaktifan; kestabilan bergantung pada susunan elektron valens.'
    ],
    b5n1q3: [
      null,
      'Tiada ikatan nuklear dalam topik ini; ikatan kimia melibatkan elektron valens, bukan inti.',
      'Haba ialah tenaga, bukan jenis ikatan kimia.',
      'Atom dan molekul ialah zarah, bukan jenis ikatan.'
    ],
    b5n1q5: [
      'X ialah logam (2.8.1), maka ia menderma elektron, bukan berkongsi.',
      null,
      'Y (2.7) menerima elektron; ia tidak menderma kerana hanya perlu satu elektron lagi untuk oktet.',
      'Kedua-dua atom tidak stabil, jadi mereka bertindak balas untuk mencapai oktet.'
    ],
    b5n1q6: [
      '2.8.1 ialah logam dan cenderung menderma elektron, bukan berkongsi dengan atom sejenis.',
      '2.8.2 ialah logam yang menderma 2 elektron untuk membentuk ion.', null,
      '2.8 ialah gas adi yang sudah stabil dan tidak membentuk ikatan.'
    ],
    b5n1q9: [
      'Atom logam kehilangan sebahagian elektron valens sahaja, bukan semua elektronnya.', null,
      'Inti atom tidak bercantum dalam tindak balas kimia; hanya elektron valens terlibat.',
      'Gas adi tidak membentuk ikatan kerana sudah stabil; atom lain yang membentuk ikatan.'
    ],
    b5n1q10: [
      'P (2.8.2) ialah logam yang menderma elektron, bukan menerima; Q pula menerima, bukan menderma.', null,
      'P ialah logam maka menderma elektron; perkongsian berlaku antara dua bukan logam.',
      'P dan Q bertindak balas kerana kedua-duanya tidak mempunyai susunan elektron yang stabil.'
    ],
    b5n2q1: [
      'Penerimaan elektron dilakukan oleh atom bukan logam; logam menderma elektron.', null,
      'Perkongsian elektron ialah ciri ikatan kovalen antara bukan logam.',
      'Proton berada dalam inti dan tidak berubah dalam tindak balas kimia.'
    ],
    b5n2q3: [
      '2.8.1 ialah atom Na; ion Na<sup>+</sup> telah kehilangan 1 elektron.', null,
      '2.8.2 bermaksud bertambah satu elektron, tetapi Na menderma elektron.',
      '2.7 salah kerana Na<sup>+</sup> kehilangan petala ketiga, lalu berbaki 2.8, bukan 2.7.'
    ],
    b5n2q5: [
      'MgCl akan mempunyai cas +2 dan -1, jadi cas tidak seimbang.',
      'Mg<sub>2</sub>Cl menunjukkan 2 atom Mg dan 1 Cl, terbalik daripada yang diperlukan.', null,
      'Mg<sub>2</sub>Cl<sub>2</sub> ialah nisbah 1:1 sahaja, tidak mengimbangi cas +2 dan -1.'
    ],
    b5n2q6: [
      'Pilihan ini menunjukkan oksigen kehilangan elektron, sedangkan oksigen menerima elektron menjadi anion.', null,
      'O<sup>-</sup> hanya menerima satu elektron, tidak mencapai oktet; ion oksida ialah O<sup>2-</sup>.',
      'Oksigen ialah bukan logam yang membentuk anion, bukan kation O<sup>2+</sup>.'
    ],
    b5n2q9: [
      'XY memerlukan cas +1 dan -1, tetapi X<sup>3+</sup> dan Y<sup>2-</sup> tidak seimbang dalam nisbah 1:1.', null,
      'X<sub>3</sub>Y<sub>2</sub> menyongsangkan subskrip; jumlah cas ialah +9 dan -4, tidak seimbang.',
      'XY<sub>2</sub> memberikan cas +3 dan -4, jadi cas tidak seimbang.'
    ],
    b5n2q10: [
      'Klorin ialah bukan logam yang menerima elektron, bukan menderma.', null,
      'Klorin bukan logam (2.8.7); dua atom diperlukan kerana setiap atom hanya menerima satu elektron.',
      'Magnesium ialah logam yang menderma 2 elektron, bukan menerima.'
    ],
    b5n2q11: [
      'Ada kesilapan: Cl<sup>-</sup> telah menerima 1 elektron, jadi susunannya berubah.', null,
      'Cl<sup>-</sup> ada 3 petala, maka 2.8 ialah susunan ion argon bukan klorida; yang betul ialah 2.8.8.',
      '2.7 ialah atom klorin, bukan ion klorida yang telah menerima elektron.'
    ],
    b5n3q1: [
      'Pemindahan sepenuhnya ialah ciri ikatan ion, bukan kovalen.', null,
      'Elektron valens kekal dikongsi di antara dua nukleus, bukan bebas sebagai dalam logam.',
      'Elektron tidak hilang; ia dikongsi supaya kedua-dua atom mencapai oktet.'
    ],
    b5n3q4: [
      'Na ialah logam dan Cl bukan logam, maka mereka membentuk ikatan ion.',
      'Mg ialah logam dan O bukan logam, jadi ikatan ion terbentuk.', null,
      'K ialah logam dan F bukan logam, maka ikatan ion terbentuk.'
    ],
    b5n3q5: [
      null,
      'N bukan logam, jadi ia tidak menderma elektron; ia berkongsi elektron dengan H.',
      'N sudah mempunyai 5 elektron valens; ia hanya memerlukan 3 lagi untuk mencapai oktet.',
      'H hanya mempunyai 1 elektron valens, jadi tidak mungkin menderma 3 elektron.'
    ],
    b5n3q6: [
      'Oksigen mempunyai 6 elektron valens dan hanya 2 dikongsi, jadi masih ada pasangan bebas.',
      'Hanya 1 pasang bebas bermaksud 2 elektron, tetapi O ada 4 elektron tidak dikongsi.', null,
      '3 pasang bebas memerlukan 6 elektron, sedangkan 2 elektron valens O sudah dikongsi dengan H.'
    ],
    b5n3q9: [
      'Dua pasang hanya menunjukkan satu ikatan ganda dua; CO<sub>2</sub> ada dua ikatan ganda dua.',
      '3 pasang tidak sepadan dengan O=C=O; setiap ikatan ganda dua ialah 2 pasang.', null,
      '6 mengira ikatan tunggal sahaja; CO<sub>2</sub> berkongsi 8 elektron, iaitu 4 pasang.'
    ],
    b5n3q10: [
      'Y (nitrogen) dan H kedua-duanya bukan logam, maka ikatan ialah kovalen, bukan ion.', null,
      'Nitrogen tidak membentuk 5 ikatan dengan H; ia hanya memerlukan 3 elektron untuk oktet.',
      'Y<sub>3</sub>H salah kerana Y ialah bukan logam dan tidak membentuk ikatan ion dengan H.'
    ],
    b5n3q11: [
      'Satu ikatan tunggal sudah cukup apabila 3 pasang bebas dilukis pada setiap atom Cl.', null,
      'Cl<sub>2</sub> terdiri daripada dua bukan logam, jadi ia ialah molekul kovalen, bukan ion.',
      'Ada kesilapan: pasangan elektron bebas tidak dilukis, maka oktet tidak lengkap.'
    ],
    b5n4q1: [
      'Takat lebur sebatian ion tinggi, bukan rendah, kerana tarikan antara ion yang kuat.',
      'Ion terkunci dalam pepejal, jadi sebatian ion tidak mengkonduksi elektrik ketika pepejal.', null,
      'Kebanyakan sebatian ion larut dalam air, bukan pelarut organik sahaja.'
    ],
    b5n4q3: [
      'Naftalena ialah sebatian kovalen bukan kutub yang tidak larut dalam air.', null,
      'Larutan natrium klorida ialah pelarut berair, jadi naftalena tidak larut di dalamnya.',
      'Asid sulfurik cair ialah larutan berair, bukan pelarut organik, jadi naftalena tidak larut.'
    ],
    b5n4q4: [
      'Sebatian ion tidak mempunyai elektron bebas; pembawa cas dalam larutan ialah ion.', null,
      'Molekul MgCl<sub>2</sub> tidak wujud kerana ia sebatian ion yang terurai kepada ion dalam air.',
      'Ikatan ion wujud dalam pepejal; sebab tidak mengkonduksi ialah ion terkunci, bukan tiada ikatan.'
    ],
    b5n4q5: [
      'Ikatan kovalen dalam molekul kuat dan kekal utuh semasa lebur atau didih.', null,
      'Daya elektrostatik antara ion berlaku dalam sebatian ion, bukan ais kering atau naftalena.',
      'Ikatan logam wujud dalam logam; CO<sub>2</sub> dan naftalena ialah bahan kovalen.'
    ],
    b5n4q8: [
      'Sebatian kovalen molekul ringkas mempunyai takat lebur rendah, bukan 800 °C.', null,
      'Logam mengkonduksi elektrik dalam keadaan pepejal, tetapi X tidak.',
      'Unsur bukan logam tidak mengkonduksi ketika lebur dan biasanya tidak larut dalam air.'
    ],
    b5n4q9: [
      'SiO<sub>2</sub> terdiri daripada Si dan O, kedua-duanya bukan logam, maka ia sebatian kovalen.', null,
      'Daya van der Waals CO<sub>2</sub> lemah, itulah sebab ia gas.',
      'Keelektronegatifan tidak menerangkan takat lebur; struktur gergasi yang menerangkannya.'
    ],
    b5n5q1: [
      'C, Cl dan S tidak cukup kecil dan elektronegatif, maka tidak membentuk ikatan hidrogen.', null,
      'Na, Mg dan Al ialah logam yang membentuk ikatan logam atau ion, bukan ikatan hidrogen.',
      'Be, B dan C tidak cukup elektronegatif untuk membentuk ikatan hidrogen.'
    ],
    b5n5q3: [
      'OH<sup>-</sup> ialah ion hidroksida yang bercas negatif.', null,
      'NH<sub>4</sub><sup>+</sup> ialah ion ammonium, bukan hidroksonium.',
      'H<sub>2</sub>O<sup>+</sup> bukan ion hidroksonium; oksigen menerima H<sup>+</sup> menjadi H<sub>3</sub>O<sup>+</sup>.'
    ],
    b5n5q4: [
      'Ikatan kovalen tidak putus semasa mendidih; yang diatasi ialah daya antara molekul.', null,
      'Bilangan atom tidak menentukan takat didih; jenis daya antara molekul yang menentukan.',
      'H<sub>2</sub>S ialah sebatian kovalen molekul, bukan ion.'
    ],
    b5n5q5: [
      'Atom H dalam NH<sub>3</sub> sudah berkongsi elektronnya dan tidak menyumbang pasangan bebas.',
      'H<sup>+</sup> tidak mempunyai elektron, jadi ia tidak boleh menyumbang pasangan elektron.', null,
      'Dalam ikatan datif, hanya satu atom menyumbang kedua-dua elektron, bukan sama rata.'
    ],
    b5n5q8: [
      'HF ialah sebatian kovalen molekul, bukan sebatian ion.', null,
      'Ikatan H-F dalam molekul sebenarnya kuat; ia tidak berkaitan dengan takat didih.',
      'Jisim molekul HCl lebih besar daripada HF, dan itu tidak menjelaskan HF cecair.'
    ],
    b5n5q9: [
      'B kekurangan elektron, jadi ia menerima pasangan elektron, bukan menyumbangnya.', null,
      'Dalam ikatan datif, satu atom menyumbang kedua-dua elektron, bukan satu seorang.',
      'Elektron dikongsi dalam ikatan datif, bukan dipindahkan sepenuhnya seperti ikatan ion.'
    ],
    b5n6q1: [
      'Perkongsian pasangan elektron ialah ikatan kovalen, bukan ikatan logam.', null,
      'Pemindahan elektron ke bukan logam ialah ciri ikatan ion.',
      'Daya van der Waals ialah daya lemah antara molekul, bukan ikatan logam.'
    ],
    b5n6q3: [
      'Ion kuprum kekal pada kedudukan tetap dalam kekisi dan tidak bergerak membawa cas.', null,
      'Kuprum ialah logam yang terdiri daripada atom dan ion, bukan molekul.',
      'Proton berada dalam inti dan tidak bergerak bebas dalam logam.'
    ],
    b5n6q5: [
      null,
      'Saiz atom tidak menentukan takat lebur; kekuatan ikatan logam yang menentukan.',
      'Logam tidak terdiri daripada molekul gergasi; ia mempunyai kekisi ion dan lautan elektron.',
      'Daya van der Waals tidak wujud antara atom logam; ia ialah daya antara molekul.'
    ],
    b5n6q6: [
      'Elektron bebas tidak menghalang pergerakan ion; mereka membantu mengikat ion semasa menggelongsor.', null,
      'Ikatan logam sebenarnya kuat; keboleh-tempaan datang daripada susunan lapisan ion.',
      'Ion logam tidak bertukar menjadi atom; ia kekal sebagai ion dalam lautan elektron.'
    ],
    b5n6q8: [
      null,
      'Sebatian ion tidak mengkonduksi ketika pepejal dan rapuh, sedangkan P mengkonduksi dan mulur.',
      'Q mengkonduksi apabila lebur, tetapi sebatian kovalen molekul ringkas tidak mengkonduksi langsung.',
      'P mengkonduksi ketika pepejal, jadi bukan sebatian kovalen; Q bukan logam kerana rapuh.'
    ],
    b5n6q9: [
      'Leburan sebatian ion tidak mempunyai elektron bebas; ion yang bergerak membawa cas.', null,
      'Dalam logam pepejal ion tetap pada kedudukannya, dan elektron membawa cas, bukan sebaliknya.',
      'Dalam logam, ion tidak bergerak membawa cas; hanya elektron yang bergerak.'
    ]
  }
};

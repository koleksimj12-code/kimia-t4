window.KIMIA = window.KIMIA || { chapters: {} };
window.KIMIA.chapters.bab4 = {
  id: 'bab4', no: 4,
  title: 'Jadual Berkala Unsur',
  blurb: 'Memahami bagaimana unsur disusun, menentukan kedudukan unsur daripada susunan elektron, dan menerangkan sifat gas adi serta logam alkali.',
  nodes: [
    {
      id: 'b4n1', title: 'Perkembangan Jadual Berkala', minutes: 7,
      goals: ['Huraikan sumbangan Lavoisier, Döbereiner, Newlands, Mendeleev dan Moseley dalam pengelasan unsur.', 'Nyatakan prinsip penyusunan unsur dalam jadual berkala moden.'],
      learn: [
        { t: 'p', h: 'Jadual berkala tidak dicipta oleh satu orang dalam satu hari. Setiap ahli sains memperbaiki kelemahan kaedah yang terdahulu, sehingga lahir jadual moden.' },
        { t: 'fig', src: 'f4_sejarah.webp', cap: 'Garis masa perkembangan pengelasan unsur.' },
        { t: 'table', head: ['Ahli sains', 'Cara mengelas unsur'], rows: [
          ['<b>Antoine Lavoisier</b>', 'Empat kumpulan: gas, bukan logam, logam dan oksida logam. Kelemahan: cahaya dan haba juga dikira sebagai unsur.'],
          ['<b>Johann Döbereiner</b>', '<b>Triad</b>: tiga unsur bersifat kimia serupa; jisim atom unsur tengah ≈ purata dua unsur lain (contoh: Li, Na, K).'],
          ['<b>John Newlands</b>', '<b>Hukum Oktaf</b>: unsur disusun mengikut jisim atom menaik; sifat berulang pada setiap unsur kelapan. Hanya sesuai untuk unsur awal.'],
          ['<b>Dmitri Mendeleev</b>', 'Disusun mengikut jisim atom; unsur sifat serupa dalam lajur yang sama; meninggalkan ruang kosong untuk unsur belum ditemui dan meramal sifatnya.'],
          ['<b>Henry Moseley</b>', 'Mengkaji sinar-X dan menyusun unsur mengikut <b>nombor proton</b> menaik.']
        ] },
        { t: 'p', h: 'Mendeleev berjaya kerana beliau yakin sifat unsur berulang secara berkala dan sanggup meninggalkan ruang kosong. Namun ada beberapa unsur yang kedudukannya tidak sesuai jika disusun mengikut jisim atom sahaja. Contohnya, telurium (jisim atom 127.6) lebih berat daripada iodin (126.9), tetapi sifat kimianya serupa dengan unsur Kumpulan 16.' },
        { t: 'key', h: '<b>Prinsip jadual berkala moden:</b> unsur disusun mengikut tertib <b>nombor proton</b> yang menaik (1 hingga 118). Unsur yang mempunyai sifat kimia serupa diletakkan dalam lajur menegak yang sama.' },
        { t: 'p', h: 'Penyusunan mengikut nombor proton menyelesaikan masalah Mendeleev: telurium (52 proton) kini terletak sebelum iodin (53 proton), sekali gus dalam kumpulan yang betul.' },
        { t: 'warn', h: 'Moseley menyusun unsur mengikut <b>nombor proton</b>, bukan jisim atom. Jisim atom ialah asas bagi Döbereiner, Newlands dan Mendeleev.' }
      ],
      example: {
        title: 'Contoh: Triad Döbereiner',
        problem: 'Jisim atom litium ialah 7 dan kalium ialah 39. Berdasarkan konsep triad Döbereiner, anggarkan jisim atom natrium dan terangkan mengapa Li, Na dan K membentuk triad.',
        steps: ['Dalam triad, jisim atom unsur tengah ≈ purata jisim atom dua unsur lain.', 'Purata = (7 + 39) ÷ 2 = 23.', 'Li, Na dan K mempunyai sifat kimia yang serupa (logam alkali), jadi ketiga-tiganya membentuk triad.', 'Jawapan: jisim atom natrium ≈ 23']
      },
      questions: [
        { id: 'b4n1q1', t: 'mcq', d: 1, q: 'Siapakah yang mengelaskan unsur kepada empat kumpulan, iaitu gas, bukan logam, logam dan oksida logam?', o: ['John Newlands', 'Antoine Lavoisier', 'Dmitri Mendeleev', 'Henry Moseley'], a: 1, e: 'Lavoisier mengelas bahan kepada empat kumpulan tersebut. Newlands pula terkenal dengan Hukum Oktaf.' },
        { id: 'b4n1q2', t: 'mcq', d: 1, q: 'Hukum Oktaf dikemukakan oleh ...', o: ['Johann Döbereiner', 'Henry Moseley', 'John Newlands', 'Antoine Lavoisier'], a: 2, e: 'Newlands mendapati sifat unsur berulang pada setiap unsur kelapan apabila disusun mengikut jisim atom menaik. Döbereiner pula membina triad.' },
        { id: 'b4n1q3', t: 'tf', d: 1, q: 'Moseley menyusun unsur mengikut nombor proton yang menaik.', a: true, e: 'Benar. Susunan mengikut nombor proton menjadi asas jadual berkala moden.' },
        { id: 'b4n1q4', t: 'fill', d: 1, q: 'Apakah nama bagi kumpulan tiga unsur yang mempunyai sifat kimia serupa dan jisim atom unsur tengah ≈ purata dua unsur lain (cadangan Döbereiner)?', a: ['triad'], e: 'Triad ialah kumpulan tiga unsur serupa sifat kimia, contohnya Li, Na, K.' },
        { id: 'b4n1q5', t: 'num', d: 2, q: 'Jisim atom litium = 7 dan kalium = 39. Berdasarkan triad Döbereiner, berapakah anggaran jisim atom natrium?', a: 23, tol: 0.5, e: '(7 + 39) ÷ 2 = 23, sama dengan jisim atom sebenar natrium.', h: ['Unsur tengah mempunyai jisim atom hampir purata dua unsur lain.'] },
        { id: 'b4n1q6', t: 'mcq', d: 2, q: 'Apakah kelemahan Hukum Oktaf Newlands?', o: ['Tidak menunjukkan sifat unsur berulang', 'Hanya sesuai untuk unsur awal (kira-kira 17 unsur pertama)', 'Menyusun unsur mengikut nombor proton', 'Hanya melibatkan tiga unsur'], a: 1, e: 'Hukum Oktaf hanya berjaya untuk unsur awal. Namun ia berjaya menunjukkan corak sifat berulang, jadi pilihan pertama salah.' },
        { id: 'b4n1q7', t: 'mcq', d: 2, q: 'Apakah sumbangan penting Mendeleev?', o: ['Menyusun unsur mengikut nombor proton', 'Meninggalkan ruang kosong untuk unsur belum ditemui dan meramal sifatnya', 'Membina triad unsur', 'Menemui sinar-X'], a: 1, e: 'Mendeleev meninggalkan ruang kosong dan meramal sifat unsur yang belum ditemui. Penyusunan mengikut nombor proton ialah sumbangan Moseley.' },
        { id: 'b4n1q8', t: 'match', d: 2, q: 'Padankan ahli sains dengan sumbangannya.', pairs: [['Lavoisier', 'Empat kumpulan: gas, bukan logam, logam, oksida logam'], ['Döbereiner', 'Triad'], ['Newlands', 'Hukum Oktaf'], ['Moseley', 'Susunan mengikut nombor proton']], e: 'Lavoisier: empat kumpulan; Döbereiner: triad; Newlands: Hukum Oktaf; Moseley: nombor proton menaik.' },
        { id: 'b4n1q9', t: 'order', d: 2, q: 'Susun ahli sains mengikut urutan sumbangan mereka dalam sejarah pengelasan unsur (paling awal dahulu).', items: ['Lavoisier', 'Döbereiner', 'Newlands', 'Mendeleev', 'Moseley'], e: 'Urutan: Lavoisier, Döbereiner (triad), Newlands (Hukum Oktaf), Mendeleev (jadual berasaskan jisim atom), Moseley (nombor proton).' },
        { id: 'b4n1q10', t: 'mcq', d: 3, q: 'Telurium (jisim atom 127.6) lebih berat daripada iodin (126.9), tetapi sifat kimia telurium serupa dengan Kumpulan 16 dan iodin dengan Kumpulan 17. Bagaimanakah masalah ini diselesaikan dalam jadual moden?', o: ['Dengan menyusun unsur mengikut jisim atom menaik', 'Dengan menyusun unsur mengikut nombor proton menaik', 'Dengan menyusun unsur dalam triad', 'Dengan menyusun unsur mengikut Hukum Oktaf'], a: 1, e: 'Telurium mempunyai 52 proton dan iodin 53 proton, jadi telurium terletak sebelum iodin apabila disusun mengikut nombor proton. Jisim atom tidak sesuai kerana menyebabkan susunan yang salah.', h: ['Fikirkan asas susunan yang bukan jisim atom.'] },
        { id: 'b4n1q11', t: 'mcq', d: 3, q: 'Menurut Hukum Oktaf, unsur disusun mengikut jisim atom menaik: ... F, Na, Mg, Al, Si, P, S, Cl, ... Unsur manakah yang mempunyai sifat serupa dengan fluorin, F?', o: ['Na', 'S', 'Cl', 'Mg'], a: 2, e: 'Sifat berulang pada unsur kelapan. Bermula dengan F sebagai unsur pertama: F(1), Na(2), Mg(3), Al(4), Si(5), P(6), S(7), Cl(8). Jadi Cl ialah unsur kelapan, dan memang sekumpulan dengan F.', h: ['Kira F sebagai unsur pertama, kemudian cari unsur kelapan.'] },
        { id: 'b4n1q12', t: 'mcq', d: 3, q: 'Apakah persamaan antara cara Döbereiner dan Newlands mengelas unsur?', o: ['Kedua-duanya menggunakan nombor proton', 'Kedua-duanya menghubungkan jisim atom dengan sifat kimia unsur', 'Kedua-duanya menyusun unsur dalam kumpulan tiga', 'Kedua-duanya meninggalkan ruang kosong untuk unsur baharu'], a: 1, e: 'Kedua-dua ahli sains menggunakan jisim atom dan menunjukkan perhubungan dengan sifat kimia. Nombor proton ialah cara Moseley, dan ruang kosong ialah cara Mendeleev.' }
      ]
    },
    {
      id: 'b4n2', title: 'Susunan Unsur dalam Jadual Berkala Moden', minutes: 8,
      goals: ['Tentukan kumpulan dan kala sesuatu unsur daripada susunan elektronnya.', 'Bezakan logam, bukan logam dan metaloid berdasarkan kedudukan dalam jadual.'],
      learn: [
        { t: 'fig', src: 'f4_jadual.webp', cap: 'Jadual berkala unsur moden.' },
        { t: 'table', head: ['', 'Kumpulan', 'Kala'], rows: [
          ['Kedudukan', 'Lajur menegak (18 kumpulan)', 'Baris mengufuk (7 kala)'],
          ['Ditentukan oleh', 'Bilangan elektron valens', 'Bilangan petala yang berisi elektron'],
          ['Sifat kimia', 'Serupa dalam satu kumpulan', 'Berubah secara beransur merentasi kala']
        ] },
        { t: 'key', h: '<b>Kala</b> = bilangan petala yang berisi elektron.<br><b>Kumpulan</b>: jika elektron valens 1 atau 2, kumpulan = bilangan elektron valens. Jika elektron valens 3 hingga 8, kumpulan = bilangan elektron valens + 10.' },
        { t: 'p', h: 'Contohnya, fosforus (nombor proton 15) mempunyai susunan elektron 2.8.5. Elektron valens ialah 5, jadi kumpulan = 5 + 10 = 15. Terdapat 3 petala berisi elektron, jadi ia dalam Kala 3.' },
        { t: 'p', h: 'Helium ialah pengecualian: ia hanya ada 2 elektron valens tetapi berada dalam Kumpulan 18 kerana petala pertamanya penuh, sama seperti gas adi lain.' },
        { t: 'h', h: 'Logam, bukan logam dan metaloid' },
        { t: 'list', items: ['<b>Logam</b> berada di sebelah kiri dan tengah jadual (kecuali hidrogen).', '<b>Bukan logam</b> berada di sebelah kanan atas jadual.', '<b>Metaloid</b> (contoh: boron, silikon, germanium) terletak di sempadan antara logam dan bukan logam; ia mempunyai sifat antara kedua-duanya.'] },
        { t: 'warn', h: 'Nitrogen (2.5) berada dalam <b>Kumpulan 15</b>, bukan Kumpulan 5. Kala pula ialah bilangan <b>petala</b> berisi elektron, bukan bilangan elektron valens.' }
      ],
      example: {
        title: 'Contoh: Menentukan kedudukan unsur',
        problem: 'Unsur X mempunyai nombor proton 17. Tentukan susunan elektron, kumpulan dan kala bagi X, dan nyatakan sama ada X logam atau bukan logam.',
        steps: ['Susunan elektron: 2.8.7.', 'Elektron valens = 7, maka kumpulan = 7 + 10 = 17.', 'Bilangan petala berisi elektron = 3, maka Kala 3.', 'X ialah klorin, terletak di sebelah kanan atas jadual: bukan logam.', 'Jawapan: Kumpulan 17, Kala 3, bukan logam']
      },
      questions: [
        { id: 'b4n2q1', t: 'mcq', d: 1, q: 'Apakah yang menentukan kala bagi sesuatu unsur?', o: ['Bilangan elektron valens', 'Bilangan neutron', 'Bilangan petala yang berisi elektron', 'Jisim atom'], a: 2, e: 'Kala = bilangan petala yang berisi elektron. Bilangan elektron valens menentukan kumpulan.' },
        { id: 'b4n2q2', t: 'tf', d: 1, q: 'Atom unsur dalam kumpulan yang sama mempunyai bilangan elektron valens yang sama (kecuali helium).', a: true, e: 'Benar. Bilangan elektron valens yang sama menyebabkan sifat kimia yang serupa.' },
        { id: 'b4n2q3', t: 'mcq', d: 1, q: 'Berapakah bilangan kumpulan dan kala dalam jadual berkala moden?', o: ['8 kumpulan dan 7 kala', '18 kumpulan dan 7 kala', '18 kumpulan dan 8 kala', '7 kumpulan dan 18 kala'], a: 1, e: 'Terdapat 18 lajur menegak (kumpulan) dan 7 baris mengufuk (kala).' },
        { id: 'b4n2q4', t: 'fill', d: 1, q: 'Unsur yang terletak di sempadan antara logam dan bukan logam, dengan sifat antara kedua-duanya, dikenali sebagai ...', a: ['metaloid'], e: 'Metaloid, contohnya silikon, mempunyai sifat antara logam dan bukan logam.' },
        { id: 'b4n2q5', t: 'mcq', d: 2, q: 'Susunan elektron atom Y ialah 2.8.8.2. Di manakah kedudukan Y dalam jadual berkala?', o: ['Kumpulan 2, Kala 4', 'Kumpulan 12, Kala 4', 'Kumpulan 2, Kala 3', 'Kumpulan 4, Kala 2'], a: 0, e: 'Elektron valens 2 maka kumpulan 2 (tiada tambah 10 untuk 1 atau 2). Terdapat 4 petala berisi elektron maka Kala 4. Ini ialah kalsium.', h: ['Elektron valens ialah nombor terakhir; bilangan petala ialah bilangan nombor dalam susunan.'] },
        { id: 'b4n2q6', t: 'mcq', d: 2, q: 'Nitrogen mempunyai nombor proton 7. Di manakah kedudukannya dalam jadual berkala?', o: ['Kumpulan 5, Kala 2', 'Kumpulan 15, Kala 5', 'Kumpulan 15, Kala 2', 'Kumpulan 7, Kala 2'], a: 2, e: 'Susunan elektron 2.5: elektron valens 5, maka kumpulan 5 + 10 = 15; dua petala, maka Kala 2.' },
        { id: 'b4n2q7', t: 'match', d: 2, q: 'Padankan unsur (berdasarkan nombor proton) dengan kedudukannya.', pairs: [['Nombor proton 17', 'Kumpulan 17, Kala 3'], ['Nombor proton 20', 'Kumpulan 2, Kala 4'], ['Nombor proton 13', 'Kumpulan 13, Kala 3'], ['Nombor proton 8', 'Kumpulan 16, Kala 2']], e: '17: 2.8.7; 20: 2.8.8.2; 13: 2.8.3; 8: 2.6. Kumpulan dikira daripada elektron valens (tambah 10 jika 3 hingga 8), kala daripada bilangan petala.' },
        { id: 'b4n2q8', t: 'num', d: 2, q: 'Unsur Q terletak dalam Kumpulan 16, Kala 3. Berapakah nombor proton Q?', a: 16, tol: 0.01, e: 'Kumpulan 16 bermakna 16 − 10 = 6 elektron valens; Kala 3 bermakna 3 petala. Susunan 2.8.6, jadi 2 + 8 + 6 = 16 (sulfur).', h: ['Kurangkan 10 daripada nombor kumpulan untuk mendapat elektron valens.', 'Tulis susunan elektron 3 petala, kemudian jumlahkan.'] },
        { id: 'b4n2q9', t: 'mcq', d: 2, q: 'Helium mempunyai dua elektron valens tetapi berada dalam Kumpulan 18. Mengapa?', o: ['Helium ialah logam', 'Petala pertamanya penuh seperti gas adi lain', 'Helium mempunyai 18 proton', 'Helium mempunyai 18 neutron'], a: 1, e: 'Petala pertama helium penuh dengan 2 elektron (duplet), maka ia sekumpulan dengan gas adi lain yang mempunyai petala valens penuh.' },
        { id: 'b4n2q10', t: 'num', d: 3, q: 'Unsur R berada dalam Kala 4 dan mempunyai 7 elektron valens. Berapakah nombor protonnya? (Petala ketiga mengandungi 18 elektron.)', a: 35, tol: 0.01, e: 'Susunan elektron 2.8.18.7: 2 + 8 + 18 + 7 = 35 (bromin), terletak dalam Kumpulan 17.', h: ['Kala 4 bermakna 4 petala berisi elektron.', 'Tiga petala pertama: 2, 8, 18.'] },
        { id: 'b4n2q11', t: 'mcq', d: 3, q: 'Unsur W mempunyai nombor proton 14. Pernyataan manakah yang benar tentang W?', o: ['W ialah logam dalam Kumpulan 4, Kala 3', 'W ialah metaloid dalam Kumpulan 14, Kala 3', 'W ialah bukan logam dalam Kumpulan 14, Kala 2', 'W ialah metaloid dalam Kumpulan 4, Kala 3'], a: 1, e: 'Susunan 2.8.4: 4 elektron valens, jadi kumpulan 14; 3 petala, jadi Kala 3. W ialah silikon, sebuah metaloid.', h: ['Tulis susunan elektron dahulu.'] },
        { id: 'b4n2q12', t: 'mcq', d: 3, q: 'Atom P mempunyai susunan elektron 2.8.1 dan atom Q mempunyai susunan 2.8.8.1. Pernyataan manakah yang menerangkan mengapa P dan Q mempunyai sifat kimia yang serupa?', o: ['Kedua-duanya mempunyai bilangan petala yang sama', 'Kedua-duanya mempunyai bilangan proton yang sama', 'Kedua-duanya mempunyai 1 elektron valens', 'Kedua-duanya berada dalam kala yang sama'], a: 2, e: 'Sifat kimia ditentukan oleh bilangan elektron valens. P dan Q masing-masing mempunyai 1 elektron valens (Kumpulan 1), tetapi berada dalam kala berbeza (3 dan 4) dengan bilangan petala dan proton berbeza.' }
      ]
    },
    {
      id: 'b4n3', title: 'Kumpulan 18 (Gas Adi)', minutes: 8,
      goals: ['Terangkan mengapa gas adi tidak reaktif berdasarkan susunan elektron duplet dan oktet.', 'Terangkan perubahan sifat fizik menuruni Kumpulan 18 dan kegunaan gas adi.'],
      learn: [
        { t: 'p', h: 'Kumpulan 18 terdiri daripada helium (He), neon (Ne), argon (Ar), kripton (Kr), xenon (Xe) dan radon (Rn), dikenali sebagai <b>gas adi</b>. Atom gas adi wujud sebagai <b>monoatom</b>, iaitu atom tunggal yang tidak berpasangan.' },
        { t: 'fig', src: 'f4_gas.webp', cap: 'Unsur Kumpulan 18 (gas adi).' },
        { t: 'key', h: 'Gas adi <b>tidak reaktif (lengai)</b> kerana petala valens atomnya penuh: <b>duplet</b> (2 elektron, helium) atau <b>oktet</b> (8 elektron, neon, argon dan lain-lain). Susunan ini stabil, jadi atom tidak perlu menderma, menerima atau berkongsi elektron.' },
        { t: 'table', head: ['Unsur', 'Susunan elektron', 'Jenis susunan'], rows: [['He', '2', 'Duplet'], ['Ne', '2.8', 'Oktet'], ['Ar', '2.8.8', 'Oktet']] },
        { t: 'h', h: 'Perubahan sifat fizik menuruni kumpulan' },
        { t: 'table', head: ['Unsur', 'Takat lebur (°C)', 'Takat didih (°C)', 'Ketumpatan (g cm<sup>-3</sup>)'], rows: [['He', '−270', '−269', '0.00017'], ['Ne', '−248', '−246', '0.00080'], ['Ar', '−189', '−186', '0.00170'], ['Kr', '−156', '−152', '0.00350'], ['Xe', '−122', '−108', '0.00550']] },
        { t: 'p', h: 'Menuruni kumpulan, bilangan petala bertambah, jadi saiz atom bertambah. Daya tarikan antara atom menjadi lebih kuat, maka lebih banyak tenaga haba diperlukan untuk mengatasinya. Takat lebur dan takat didih meningkat. Ketumpatan juga meningkat kerana jisim atom bertambah lebih cepat daripada isi padunya.' },
        { t: 'table', head: ['Gas adi', 'Kegunaan'], rows: [['Helium', 'Belon kaji cuaca; tangki oksigen penyelam'], ['Neon', 'Lampu papan iklan'], ['Argon', 'Mentol elektrik; atmosfera lengai semasa mengimpal'], ['Kripton', 'Lampu denyar kamera; laser rawatan retina'], ['Xenon', 'Lampu rumah api; ubat bius'], ['Radon', 'Merawat kanser']] },
        { t: 'warn', h: 'Jangan jelaskan takat didih yang meningkat sebagai "ikatan antara atom semakin kuat". Atom gas adi tidak membentuk ikatan; yang bertambah kuat ialah <b>daya tarikan antara atom</b>.' }
      ],
      example: {
        title: 'Contoh: Kegunaan argon dalam mentol',
        problem: 'Mengapakah gas argon digunakan untuk mengisi mentol elektrik?',
        steps: ['Argon mempunyai susunan elektron oktet (2.8.8) yang stabil.', 'Maka argon lengai dan tidak bertindak balas dengan filamen tungsten yang sangat panas.', 'Filamen tidak terbakar, jadi mentol tahan lama.', 'Jawapan: argon lengai kerana susunan elektron oktet yang stabil']
      },
      questions: [
        { id: 'b4n3q1', t: 'mcq', d: 1, q: 'Apakah nama lain bagi unsur Kumpulan 18?', o: ['Logam alkali', 'Halogen', 'Gas adi', 'Unsur peralihan'], a: 2, e: 'Unsur Kumpulan 18 dikenali sebagai gas adi.' },
        { id: 'b4n3q2', t: 'tf', d: 1, q: 'Atom gas adi wujud sebagai atom tunggal (monoatom).', a: true, e: 'Benar. Gas adi tidak perlu berkongsi elektron, jadi atomnya wujud tunggal.' },
        { id: 'b4n3q3', t: 'mcq', d: 1, q: 'Apakah jenis susunan elektron bagi helium?', o: ['Oktet', 'Duplet', 'Triplet', 'Tiada susunan stabil'], a: 1, e: 'Helium mempunyai 2 elektron dalam petala pertama yang penuh: duplet.' },
        { id: 'b4n3q4', t: 'fill', d: 1, q: 'Gas adi manakah yang digunakan untuk mengisi mentol elektrik?', a: ['argon', 'Ar'], e: 'Argon lengai, jadi tidak bertindak balas dengan filamen tungsten panas.' },
        { id: 'b4n3q5', t: 'mcq', d: 2, q: 'Mengapakah neon tidak bertindak balas dengan unsur lain?', o: ['Neon mempunyai satu elektron valens', 'Neon mempunyai susunan elektron oktet yang stabil', 'Neon ialah logam', 'Neon mempunyai petala yang kosong'], a: 1, e: 'Susunan elektron neon ialah 2.8, oktet yang stabil. Neon tidak perlu menderma, menerima atau berkongsi elektron.' },
        { id: 'b4n3q6', t: 'mcq', d: 2, q: 'Takat didih helium ialah −269 °C dan argon ialah −186 °C. Mengapakah takat didih argon lebih tinggi?', o: ['Atom argon lebih kecil', 'Daya tarikan antara atom argon lebih kuat kerana atomnya lebih besar', 'Ikatan kovalen argon lebih kuat', 'Argon lebih reaktif'], a: 1, e: 'Atom argon lebih besar (lebih banyak petala), maka daya tarikan antara atom lebih kuat dan lebih banyak tenaga haba diperlukan untuk mengatasinya. Gas adi tidak membentuk ikatan, jadi pilihan ikatan kovalen salah.' },
        { id: 'b4n3q7', t: 'match', d: 2, q: 'Padankan gas adi dengan kegunaannya.', pairs: [['Helium', 'Belon kaji cuaca'], ['Neon', 'Lampu papan iklan'], ['Argon', 'Atmosfera lengai semasa mengimpal'], ['Xenon', 'Lampu rumah api'], ['Radon', 'Merawat kanser']], e: 'Helium: belon kaji cuaca; neon: lampu papan iklan; argon: atmosfera lengai semasa mengimpal; xenon: lampu rumah api; radon: merawat kanser.' },
        { id: 'b4n3q8', t: 'mcq', d: 2, q: 'Mengapakah ketumpatan gas adi bertambah apabila menuruni kumpulan?', o: ['Isi padu atom berkurang', 'Pertambahan jisim atom lebih cepat daripada pertambahan isi padu', 'Bilangan elektron valens bertambah', 'Atom menjadi lebih reaktif'], a: 1, e: 'Menuruni kumpulan, jisim atom bertambah lebih cepat berbanding isi padu, jadi ketumpatan (jisim ÷ isi padu) meningkat.' },
        { id: 'b4n3q9', t: 'num', d: 2, q: 'Ketumpatan xenon ialah 0.00550 g cm<sup>-3</sup> dan helium ialah 0.00017 g cm<sup>-3</sup>. Berapa kali ganda ketumpatan xenon berbanding helium? (Beri jawapan kepada 3 angka bererti.)', a: 32.4, tolr: 0.02, e: '0.00550 ÷ 0.00017 = 32.4 kali ganda.', h: ['Bahagikan ketumpatan xenon dengan ketumpatan helium.'] },
        { id: 'b4n3q10', t: 'mcq', d: 3, q: 'Data berikut diberi: neon (takat lebur −248 °C, takat didih −246 °C), argon (−189 °C, −186 °C) dan kripton (−156 °C, −152 °C). Apakah keadaan fizik ketiga-tiga unsur ini pada −170 °C?', o: ['Neon gas, argon gas, kripton cecair', 'Neon gas, argon gas, kripton pepejal', 'Neon gas, argon cecair, kripton pepejal', 'Semuanya gas'], a: 1, e: 'Neon dan argon berada di atas takat didih masing-masing (−246 °C dan −186 °C), jadi kedua-duanya gas. Kripton: −170 °C lebih rendah daripada takat leburnya (−156 °C), jadi kripton pepejal.', h: ['Bandingkan −170 dengan takat lebur dan takat didih setiap unsur.'] },
        { id: 'b4n3q11', t: 'order', d: 3, q: 'Susun rantaian penerangan mengapa takat didih gas adi meningkat apabila menuruni kumpulan.', items: ['Bilangan petala berisi elektron bertambah', 'Saiz atom bertambah', 'Daya tarikan antara atom bertambah kuat', 'Lebih banyak tenaga haba diperlukan untuk mengatasi daya tarikan', 'Takat didih meningkat'], e: 'Petala bertambah, saiz atom bertambah, daya tarikan antara atom lebih kuat, lebih banyak tenaga haba diperlukan, maka takat didih meningkat.' },
        { id: 'b4n3q12', t: 'mcq', d: 3, q: 'Atom Q mempunyai 18 elektron. Manakah pernyataan yang benar tentang Q?', o: ['Q berada dalam Kumpulan 8, Kala 3 dan sangat reaktif', 'Q berada dalam Kumpulan 18, Kala 3, wujud sebagai monoatom dan lengai', 'Q berada dalam Kumpulan 18, Kala 2 dan wujud sebagai molekul dwiatom', 'Q berada dalam Kumpulan 8, Kala 2 dan lengai'], a: 1, e: 'Susunan elektron 2.8.8: 8 elektron valens (oktet), jadi Kumpulan 18; 3 petala, jadi Kala 3. Q ialah argon, gas adi monoatom yang lengai.' }
      ]
    },
    {
      id: 'b4n4', title: 'Kumpulan 1 (Logam Alkali)', minutes: 9,
      goals: ['Terangkan tren sifat fizik logam alkali menuruni kumpulan.', 'Tulis persamaan kimia bagi tindak balas logam alkali dengan air, oksigen dan klorin.', 'Terangkan mengapa kereaktifan bertambah menuruni Kumpulan 1.'],
      learn: [
        { t: 'p', h: 'Kumpulan 1 ialah <b>logam alkali</b>: litium (Li), natrium (Na), kalium (K), rubidium (Rb), sesium (Cs) dan fransium (Fr). Setiap atom mempunyai <b>1 elektron valens</b> yang mudah didermakan untuk membentuk ion +1: M → M<sup>+</sup> + e<sup>−</sup>.' },
        { t: 'fig', src: 'f4_g1.webp', cap: 'Unsur Kumpulan 1 (logam alkali).' },
        { t: 'h', h: 'Sifat fizik dan tren' },
        { t: 'list', items: ['Lembut (boleh dipotong dengan pisau), ketumpatan rendah (Li, Na, K terapung di atas air) dan permukaan berkilat yang cepat malap di udara.', 'Takat lebur dan takat didih rendah berbanding logam lain.'] },
        { t: 'table', head: ['Unsur', 'Jejari atom (nm)', 'Takat lebur (°C)', 'Takat didih (°C)'], rows: [['Li', '0.133', '186', '1342'], ['Na', '0.186', '98', '880'], ['K', '0.203', '64', '760']] },
        { t: 'p', h: 'Menuruni kumpulan, saiz atom bertambah, ikatan logam menjadi lebih lemah, maka kurang haba diperlukan untuk melebur atau mendidihkannya. Takat lebur dan takat didih menurun.' },
        { t: 'h', h: 'Sifat kimia: tindak balas yang serupa' },
        { t: 'table', head: ['Tindak balas', 'Persamaan (M = Li, Na, K)', 'Hasil'], rows: [
          ['Dengan air', '2M + 2H<sub>2</sub>O → 2MOH + H<sub>2</sub>', 'Larutan alkali (litmus merah → biru) dan gas hidrogen'],
          ['Dengan oksigen', '4M + O<sub>2</sub> → 2M<sub>2</sub>O', 'Pepejal putih (oksida logam); larut dalam air membentuk alkali'],
          ['Dengan klorin', '2M + Cl<sub>2</sub> → 2MCl', 'Pepejal putih (klorida logam)']
        ] },
        { t: 'p', h: 'Dengan oksigen, litium terbakar dengan nyalaan merah, natrium nyalaan kuning dan kalium nyalaan ungu. Kereaktifan dengan air juga meningkat: litium bergerak perlahan, natrium lebih cergas dan kalium sangat cergas sehingga terbakar. Logam alkali disimpan dalam minyak parafin kerana sangat reaktif.' },
        { t: 'key', h: '<b>Kereaktifan meningkat menuruni Kumpulan 1 (Li < Na < K):</b> saiz atom bertambah, elektron valens semakin jauh daripada nukleus, daya tarikan nukleus terhadap elektron valens semakin lemah, maka atom lebih mudah menderma elektron valens.' },
        { t: 'warn', h: 'Natrium bertindak balas dengan <b>air</b> menghasilkan natrium <b>hidroksida</b> dan hidrogen, bukan natrium oksida. Oksida terhasil apabila logam bertindak balas dengan <b>oksigen</b>. Jangan lupa seimbangkan persamaan: 4Li + O<sub>2</sub> → 2Li<sub>2</sub>O.' }
      ],
      example: {
        title: 'Contoh: Isi padu hidrogen daripada natrium',
        problem: '2.3 g natrium bertindak balas lengkap dengan air. Hitung isi padu gas hidrogen yang dibebaskan pada keadaan bilik. [Na = 23; isi padu molar = 24 dm<sup>3</sup> mol<sup>-1</sup>]',
        steps: ['Persamaan: 2Na + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub>.', 'Mol Na = 2.3 ÷ 23 = 0.1 mol.', 'Nisbah Na : H<sub>2</sub> = 2 : 1, maka mol H<sub>2</sub> = 0.05 mol.', 'Isi padu H<sub>2</sub> = 0.05 × 24 = 1.2 dm<sup>3</sup>.', 'Jawapan: 1.2 dm<sup>3</sup>']
      },
      questions: [
        { id: 'b4n4q1', t: 'mcq', d: 1, q: 'Berapakah bilangan elektron valens atom logam alkali?', o: ['1', '2', '7', '8'], a: 0, e: 'Logam alkali (Kumpulan 1) mempunyai 1 elektron valens, yang didermakan untuk membentuk ion +1.' },
        { id: 'b4n4q2', t: 'tf', d: 1, q: 'Litium, natrium dan kalium terapung di atas air.', a: true, e: 'Benar. Ketumpatan logam ini lebih rendah daripada air.' },
        { id: 'b4n4q3', t: 'mcq', d: 1, q: 'Apakah hasil tindak balas natrium dengan air?', o: ['Natrium oksida dan hidrogen', 'Natrium hidroksida dan hidrogen', 'Natrium klorida dan oksigen', 'Natrium hidroksida dan oksigen'], a: 1, e: '2Na + 2H₂O → 2NaOH + H₂. Hasilnya ialah natrium hidroksida (alkali) dan gas hidrogen.' },
        { id: 'b4n4q4', t: 'fill', d: 1, q: 'Logam alkali disimpan di dalam cecair ... untuk mengelakkan tindak balas dengan udara dan lembapan.', a: ['minyak parafin', 'parafin'], e: 'Logam alkali sangat reaktif, maka disimpan dalam minyak parafin.' },
        { id: 'b4n4q5', t: 'mcq', d: 2, q: 'Selepas natrium bertindak balas dengan air, kertas litmus merah dicelup ke dalam larutan itu. Apakah pemerhatian dan sebabnya?', o: ['Kekal merah kerana larutan neutral', 'Menjadi biru kerana natrium hidroksida ialah alkali', 'Menjadi biru kerana gas hidrogen bersifat alkali', 'Dilunturkan kerana natrium ialah peluntur'], a: 1, e: 'Tindak balas menghasilkan NaOH, larutan alkali yang menukar litmus merah kepada biru. Gas hidrogen tidak bersifat alkali.' },
        { id: 'b4n4q6', t: 'mcq', d: 2, q: 'Apakah yang berlaku kepada takat lebur logam alkali menuruni kumpulan, dan mengapa?', o: ['Meningkat kerana ikatan logam lebih kuat', 'Menurun kerana ikatan logam semakin lemah apabila saiz atom bertambah', 'Meningkat kerana jisim atom bertambah', 'Tidak berubah kerana elektron valens sama'], a: 1, e: 'Saiz atom bertambah, ikatan logam lebih lemah, maka kurang tenaga haba diperlukan. Takat lebur: Li 186 °C, Na 98 °C, K 64 °C.' },
        { id: 'b4n4q7', t: 'match', d: 2, q: 'Padankan tindak balas dengan hasilnya.', pairs: [['Natrium + air', 'Natrium hidroksida + hidrogen'], ['Natrium + oksigen', 'Natrium oksida'], ['Natrium + klorin', 'Natrium klorida'], ['Natrium oksida + air', 'Natrium hidroksida']], e: '2Na + 2H₂O → 2NaOH + H₂; 4Na + O₂ → 2Na₂O; 2Na + Cl₂ → 2NaCl; Na₂O + H₂O → 2NaOH.' },
        { id: 'b4n4q8', t: 'mcq', d: 2, q: 'Manakah persamaan kimia yang seimbang bagi tindak balas kalium dengan air?', o: ['K + H<sub>2</sub>O → KOH + H<sub>2</sub>', '2K + 2H<sub>2</sub>O → 2KOH + H<sub>2</sub>', '2K + H<sub>2</sub>O → K<sub>2</sub>O + H<sub>2</sub>', '2K + 2H<sub>2</sub>O → 2KOH + 2H<sub>2</sub>'], a: 1, e: 'Sebelah kiri: 2K, 4H, 2O; sebelah kanan: 2K, 2O dan 4H (2KOH + H₂). Persamaan lain tidak seimbang atau menghasilkan oksida yang salah.' },
        { id: 'b4n4q9', t: 'order', d: 2, q: 'Susun langkah yang betul untuk menguji tindak balas logam alkali dengan air.', items: ['Potong sekeping kecil logam', 'Keringkan minyak pada logam dengan kertas turas', 'Masukkan logam perlahan-lahan ke dalam besen berisi air', 'Uji larutan yang terhasil dengan kertas litmus merah'], e: 'Guna kuantiti kecil, keringkan minyak, masukkan dengan berhati-hati ke dalam air, kemudian uji larutan dengan litmus merah.' },
        { id: 'b4n4q10', t: 'num', d: 3, q: '4.6 g natrium bertindak balas lengkap dengan air berlebihan. Hitung isi padu gas hidrogen yang dibebaskan pada keadaan bilik (dalam dm<sup>3</sup>). [Na = 23; isi padu molar = 24 dm<sup>3</sup> mol<sup>-1</sup>]', a: 2.4, tol: 0.05, unit: 'dm³', e: 'Mol Na = 4.6 ÷ 23 = 0.2 mol. 2Na : 1H₂, maka mol H₂ = 0.1. Isi padu = 0.1 × 24 = 2.4 dm³.', h: ['Tulis persamaan: 2Na + 2H₂O → 2NaOH + H₂.', 'Mol H₂ ialah separuh mol Na.'] },
        { id: 'b4n4q11', t: 'mcq', d: 3, q: 'Mengapakah rubidium lebih reaktif daripada natrium?', o: ['Atom rubidium lebih berat', 'Atom rubidium mempunyai lebih banyak elektron valens', 'Elektron valens rubidium lebih jauh daripada nukleus, maka daya tarikan lebih lemah dan elektron lebih mudah didermakan', 'Rubidium mempunyai ketumpatan lebih tinggi'], a: 2, e: 'Rubidium mempunyai lebih banyak petala dan saiz atom lebih besar. Elektron valens yang lebih jauh ditarik lebih lemah, jadi lebih mudah didermakan. Kedua-dua unsur sama-sama mempunyai 1 elektron valens; "lebih berat" bukan sebab kereaktifan.' },
        { id: 'b4n4q12', t: 'mcq', d: 3, q: 'Unsur Y mempunyai susunan elektron 2.8.8.1 dan unsur Z mempunyai susunan 2.8.18.8.1. Manakah pernyataan yang benar?', o: ['Z kurang reaktif dan takat leburnya lebih tinggi daripada Y', 'Z lebih reaktif dan takat leburnya lebih rendah daripada Y', 'Y dan Z berada dalam kumpulan yang berbeza', 'Z mempunyai saiz atom lebih kecil daripada Y'], a: 1, e: 'Kedua-duanya dalam Kumpulan 1 (1 elektron valens). Z mempunyai 5 petala (Y ada 4), jadi atomnya lebih besar, lebih reaktif dan takat leburnya lebih rendah.' }
      ]
    }
  ]
};

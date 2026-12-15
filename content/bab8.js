window.KIMIA = window.KIMIA || { chapters: {} };
window.KIMIA.chapters.bab8 = {
  id: 'bab8', no: 8,
  title: 'Bahan Buatan dalam Industri',
  blurb: 'Menerangkan mengapa aloi lebih kuat daripada logam tulen, serta komposisi, sifat dan kegunaan aloi, kaca, seramik dan bahan komposit.',
  nodes: [
    {
      id: 'b8n1', title: 'Aloi dan Pengaloian', minutes: 9,
      goals: ['Takrifkan aloi dan terangkan, berdasarkan susunan atom, mengapa aloi lebih keras daripada logam tulen.', 'Nyatakan komposisi, sifat dan kegunaan aloi utama.', 'Wajarkan pemilihan aloi untuk sesuatu kegunaan.'],
      learn: [
        { t: 'p', h: 'Logam tulen seperti kuprum, besi dan aluminium mempunyai sifat yang berguna, tetapi sering <b>terlalu lembut</b>, mudah berkarat atau mudah haus. Untuk mengatasinya, industri membuat aloi.' },
        { t: 'key', h: '<b>Aloi</b> ialah campuran dua atau lebih unsur dengan unsur utamanya ialah logam. Proses membuat aloi dipanggil <b>pengaloian</b>.' },
        { t: 'h', h: 'Susunan atom dalam logam tulen dan aloi' },
        { t: 'p', h: 'Dalam logam tulen, semua atom sama saiz. Atom tersusun <b>teratur</b> dalam lapisan-lapisan. Apabila daya dikenakan, lapisan atom mudah <b>menggelongsor</b> di atas satu sama lain. Itulah sebabnya logam tulen <b>mulur</b> (boleh ditarik menjadi dawai) dan <b>boleh ditempa</b>, tetapi lembut.' },
        { t: 'fig', src: 'f8_aloi.webp', cap: 'Susunan atom dalam logam tulen dan aloi.' },
        { t: 'p', h: 'Dalam aloi, atom unsur lain yang <b>berlainan saiz</b> menyelit di antara atom logam utama. Susunan teratur terganggu, jadi lapisan atom <b>sukar menggelongsor</b>. Hasilnya, aloi lebih keras dan lebih kuat. Aloi juga biasanya lebih tahan kakisan dan kelihatan lebih berkilat.' },
        { t: 'warn', h: 'Jangan jawab "aloi kuat kerana atomnya lebih banyak". Jawapan yang betul: atom asing yang berlainan saiz mengganggu susunan teratur atom, maka lapisan atom sukar menggelongsor apabila daya dikenakan. Aloi juga ialah <b>campuran</b>, bukan sebatian.' },
        { t: 'table', head: ['Aloi', 'Komposisi', 'Sifat', 'Kegunaan'], rows: [
          ['Duralumin', '93% Al, 3% Cu, 3% Mg, 1% Mn', 'Kuat, ketumpatan rendah, tidak berkarat', 'Badan kapal terbang, basikal lumba'],
          ['Gangsa', '90% Cu, 10% Sn', 'Lebih keras daripada Cu, tidak berkarat', 'Pingat, tugu, piala'],
          ['Loyang', '70% Cu, 30% Zn', 'Lebih keras daripada Cu, berkilat', 'Alat muzik, kunci, tombol pintu'],
          ['Keluli', '98% Fe, 0.2-2% C', 'Keras, kuat, boleh ditempa', 'Struktur bangunan, landasan kereta api, badan kereta'],
          ['Keluli nirkarat', '73% Fe, 18% Cr, 8% Ni, 1% C', 'Kuat, tahan kakisan', 'Sudu garpu, singki, alat pembedahan'],
          ['Piuter', '95% Sn, 3.5% Sb, 1.5% Cu', 'Lebih keras daripada Sn, berkilat', 'Perhiasan, piala, cenderamata']
        ] },
        { t: 'p', h: 'Daripada Eksperimen 8.1: bebola keluli dijatuhkan ke atas blok gangsa dan blok kuprum. Lekuk pada blok kuprum <b>lebih besar</b>, bermakna kuprum lebih lembut. Dalam eksperimen kakisan pula, besi berkarat tetapi keluli nirkarat tidak (atau kurang) berkarat.' },
        { t: 'warn', h: 'Buku jawapan rasmi menulis "kadar kakisan keluli nirkarat lebih tinggi daripada besi". Ini tidak betul secara sains dan bercanggah dengan hipotesis eksperimen. Keluli nirkarat berkarat <b>lebih perlahan</b> (kadar kakisan lebih rendah).' }
      ],
      example: {
        title: 'Contoh: Peratusan karbon yang disingkirkan',
        problem: 'Besi tuang mengandungi 4.0% karbon. Untuk menghasilkan keluli, kandungan karbon dikurangkan kepada 0.8%. Berapakah peratus karbon yang perlu disingkirkan daripada karbon asal?',
        steps: ['Karbon yang disingkirkan = 4.0 - 0.8 = 3.2 (daripada 4.0 asal).', 'Peratus = (3.2 ÷ 4.0) × 100.', 'Jawapan: 80%']
      },
      questions: [
        { id: 'b8n1q1', t: 'mcq', d: 1, q: 'Apakah takrifan aloi?', o: ['Sebatian antara dua logam', 'Campuran dua atau lebih unsur dengan unsur utamanya logam', 'Logam yang sangat tulen', 'Campuran dua bukan logam'], a: 1, e: 'Aloi ialah campuran dua atau lebih unsur yang unsur utamanya logam. Ia bukan sebatian kerana unsur-unsurnya tidak bergabung secara kimia dalam nisbah tetap.', h: ['Aloi ialah campuran, bukan sebatian.'] },
        { id: 'b8n1q2', t: 'tf', d: 1, q: 'Dalam logam tulen, lapisan atom sukar menggelongsor apabila daya dikenakan.', a: false, e: 'Atom logam tulen sama saiz dan tersusun teratur, jadi lapisan atom mudah menggelongsor. Inilah sebab logam tulen lembut, mulur dan boleh ditempa.' },
        { id: 'b8n1q3', t: 'match', d: 1, q: 'Padankan aloi dengan kegunaannya.', pairs: [['Duralumin', 'Badan kapal terbang'], ['Gangsa', 'Pingat'], ['Loyang', 'Kunci'], ['Keluli nirkarat', 'Sudu garpu']], e: 'Duralumin ringan dan kuat; gangsa untuk pingat dan tugu; loyang untuk kunci dan alat muzik; keluli nirkarat tahan kakisan untuk sudu garpu dan singki.' },
        { id: 'b8n1q4', t: 'mcq', d: 1, q: 'Aloi manakah terdiri daripada kuprum dan stanum?', o: ['Loyang', 'Piuter', 'Gangsa', 'Duralumin'], a: 2, e: 'Gangsa = 90% Cu + 10% Sn. Loyang ialah Cu dan Zn. Piuter ialah Sn, Sb dan Cu (stanum ialah unsur utama, bukan kuprum). Duralumin berasaskan aluminium.', h: ['Stanum ialah nama unsur bagi simbol Sn.'] },
        { id: 'b8n1q5', t: 'mcq', d: 2, q: 'Mengapakah gangsa lebih keras daripada kuprum tulen?', o: ['Atom stanum berlainan saiz mengganggu susunan atom kuprum, jadi lapisan atom sukar menggelongsor', 'Gangsa mengandungi lebih banyak atom kuprum', 'Atom stanum dan kuprum bertindak balas membentuk sebatian', 'Atom dalam gangsa tersusun lebih teratur'], a: 0, e: 'Atom stanum yang saiznya berbeza menyelit dalam susunan atom kuprum dan mengganggu keteraturannya. Lapisan atom sukar menggelongsor. Pilihan terakhir terbalik: susunan dalam aloi kurang teratur.', h: ['Fikirkan saiz atom asing dan pergerakan lapisan atom.'] },
        { id: 'b8n1q6', t: 'mcq', d: 2, q: 'Dalam Eksperimen 8.1, bebola keluli dijatuhkan dari ketinggian yang sama ke atas blok gangsa dan blok kuprum. Diameter lekuk pada blok kuprum lebih besar. Apakah kesimpulannya?', o: ['Kuprum lebih keras daripada gangsa', 'Gangsa lebih keras daripada kuprum', 'Kuprum dan gangsa sama keras', 'Gangsa lebih mulur daripada kuprum'], a: 1, e: 'Lekuk yang lebih kecil bermakna bahan lebih keras. Blok kuprum memberi lekuk lebih besar, maka kuprum lebih lembut dan gangsa (aloi) lebih keras.', h: ['Lebih kecil diameter lekuk, lebih keras bahan.'] },
        { id: 'b8n1q7', t: 'mcq', d: 2, q: 'Keluli nirkarat dipilih untuk membuat singki dapur. Antara sifat berikut, yang manakah menjadi sebab utama?', o: ['Ketumpatan sangat rendah', 'Tahan kakisan oleh air dan oksigen', 'Mudah ditempa menjadi dawai', 'Takat lebur sangat rendah'], a: 1, e: 'Singki sentiasa bersentuhan dengan air dan oksigen. Keluli nirkarat (mengandungi Cr dan Ni) tahan kakisan. Ketumpatan rendah ialah ciri aloi aluminium, bukan sebab utama untuk singki.' },
        { id: 'b8n1q8', t: 'num', d: 2, q: 'Emas 9 karat (9 K) mengandungi 9 bahagian emas dalam 24 bahagian mengikut jisim. Hitung peratus emas mengikut jisim dalam emas 9 K.', a: 37.5, tol: 0.1, unit: '%', e: '(9 ÷ 24) × 100 = 37.5%. Selebihnya (62.5%) ialah logam lain seperti kuprum.', h: ['Peratus = bahagian emas ÷ jumlah bahagian × 100.'] },
        { id: 'b8n1q9', t: 'num', d: 2, q: 'Hitung jisim aluminium dalam 2000 g duralumin yang mengandungi 93% aluminium.', a: 1860, tol: 1, unit: 'g', e: '93 ÷ 100 × 2000 = 1860 g.', h: ['Darabkan peratusan (dalam bentuk pecahan) dengan jisim keseluruhan.'] },
        { id: 'b8n1q10', t: 'num', d: 3, q: 'Besi tuang mengandungi 3.5% karbon. Keluli yang dihasilkan daripadanya mengandungi 0.7% karbon. Berapakah peratus karbon (daripada karbon asal) yang perlu disingkirkan?', a: 80, tol: 0.5, unit: '%', e: '(3.5 - 0.7) ÷ 3.5 × 100 = 80%. Jawapan bukan 2.8% kerana soalan bertanya peratus daripada karbon asal.', h: ['Cari dahulu berapa karbon yang hilang, kemudian bandingkan dengan karbon asal.'] },
        { id: 'b8n1q11', t: 'mcq', d: 3, q: 'Kabel elektrik tegangan tinggi digantung pada tiang yang tinggi. Aloi aluminium lebih sesuai daripada kuprum tulen kerana aloi aluminium...', o: ['mempunyai ketumpatan rendah dan lebih kuat daripada aluminium tulen', 'mengalirkan elektrik lebih baik daripada semua logam', 'mempunyai takat lebur yang lebih rendah', 'lebih lembut dan mudah dipintal'], a: 0, e: 'Kabel yang digantung mesti ringan tetapi cukup kuat. Aloi aluminium berketumpatan rendah dan lebih kuat daripada Al tulen. Aloi bukan lebih lembut; pengaloian menambah kekerasan dan kekuatan.' },
        { id: 'b8n1q12', t: 'order', d: 3, q: 'Susun penerangan mengapa aloi lebih keras daripada logam tulen mengikut urutan yang betul.', items: ['Atom asing yang berlainan saiz ditambah kepada logam utama', 'Atom asing menyelit dan mengganggu susunan teratur atom logam', 'Apabila daya dikenakan, lapisan atom sukar menggelongsor', 'Aloi lebih keras dan lebih kuat daripada logam tulen'], e: 'Urutan sebab-akibat: penambahan atom asing, gangguan susunan, lapisan sukar menggelongsor, aloi lebih keras.' }
      ]
    },
    {
      id: 'b8n2', title: 'Kaca', minutes: 8,
      goals: ['Nyatakan komposisi, sifat dan kegunaan empat jenis kaca.', 'Bezakan jenis kaca berdasarkan komposisi dan sifat khasnya.', 'Hitung jisim komponen dalam sampel kaca.'],
      learn: [
        { t: 'p', h: 'Kaca dibuat dengan memanaskan <b>silika</b> (silikon dioksida, SiO<sub>2</sub>) bersama bahan kimia lain. Silika ialah komponen utama dalam semua jenis kaca.' },
        { t: 'key', h: 'Sifat asas kaca: keras tetapi <b>rapuh</b>, lengai secara kimia, <b>lut sinar</b>, kalis air, serta penebat haba dan elektrik.' },
        { t: 'fig', src: 'f8_kaca.webp', cap: 'Komposisi empat jenis kaca.' },
        { t: 'table', head: ['Jenis kaca', 'Komposisi', 'Sifat khas', 'Kegunaan'], rows: [
          ['Silika terlakur', 'SiO<sub>2</sub> sahaja', 'Takat lebur sangat tinggi (kira-kira 1800 °C); sangat sedikit mengembang atau mengecut apabila suhu berubah', 'Kanta teleskop, radas optik'],
          ['Soda kapur', 'SiO<sub>2</sub>, soda (Na<sub>2</sub>CO<sub>3</sub>), batu kapur (CaCO<sub>3</sub>)', 'Takat lebur lebih rendah (kira-kira 1000 °C), mudah dibentuk, murah; tidak tahan perubahan suhu mendadak', 'Botol, jag, tingkap'],
          ['Borosilikat', 'SiO<sub>2</sub>, Na<sub>2</sub>CO<sub>3</sub>, CaCO<sub>3</sub>, B<sub>2</sub>O<sub>3</sub>, Al<sub>2</sub>O<sub>3</sub>', 'Pekali pengembangan rendah; tahan kejutan haba', 'Radas kaca makmal, pinggan ketuhar'],
          ['Plumbum', 'SiO<sub>2</sub>, Na<sub>2</sub>CO<sub>3</sub>, PbO', 'Tumpat dan berat; indeks pembiasan tinggi (berkilau); lebih lembut', 'Prisma, kristal hiasan']
        ] },
        { t: 'p', h: 'Perhatikan perbezaan komposisi. <b>Natrium karbonat</b> dalam kaca soda kapur menurunkan takat lebur silika, sebab itu kaca ini lebih mudah dibentuk. Dalam kaca plumbum, plumbum(II) oksida menggantikan kalsium karbonat.' },
        { t: 'warn', h: 'Kaca soda kapur <b>bukan</b> kaca tahan haba. Ia mudah retak apabila suhu berubah mendadak. Kaca tahan haba untuk makmal dan ketuhar ialah kaca <b>borosilikat</b> kerana pekali pengembangannya rendah.' },
        { t: 'p', h: 'Bekas kaca plumbum untuk makanan: kelebihannya lut sinar, mudah dibersihkan dan rintangan haba tinggi. Kelemahannya berat (ketumpatan tinggi) dan <b>berisiko keracunan plumbum</b> kerana plumbum boleh meresap ke dalam makanan.' }
      ],
      example: {
        title: 'Contoh: Jisim komponen kaca borosilikat',
        problem: 'Satu sampel kaca borosilikat berjisim 1.0 kg mengandungi 80% silika (SiO<sub>2</sub>), 15% boron oksida (B<sub>2</sub>O<sub>3</sub>) dan 5% alumina (Al<sub>2</sub>O<sub>3</sub>). Hitung jisim setiap komponen.',
        steps: ['Tukar 1.0 kg kepada 1000 g.', 'Silika = 80 ÷ 100 × 1000 = 800 g; boron oksida = 15 ÷ 100 × 1000 = 150 g; alumina = 5 ÷ 100 × 1000 = 50 g.', 'Semak: 800 + 150 + 50 = 1000 g.', 'Jawapan: 800 g, 150 g dan 50 g']
      },
      questions: [
        { id: 'b8n2q1', t: 'mcq', d: 1, q: 'Apakah komponen utama dalam semua jenis kaca?', o: ['Natrium karbonat', 'Silika (silikon dioksida)', 'Plumbum(II) oksida', 'Boron oksida'], a: 1, e: 'Semua jenis kaca mengandungi silika, SiO<sub>2</sub>. Natrium karbonat, PbO dan B<sub>2</sub>O<sub>3</sub> hanya terdapat dalam jenis kaca tertentu.' },
        { id: 'b8n2q2', t: 'tf', d: 1, q: 'Kaca silika terlakur mengandungi silika sahaja.', a: true, e: 'Silika terlakur terdiri daripada SiO<sub>2</sub> sahaja, maka takat leburnya sangat tinggi.' },
        { id: 'b8n2q3', t: 'match', d: 1, q: 'Padankan jenis kaca dengan kegunaannya.', pairs: [['Soda kapur', 'Botol dan jag'], ['Borosilikat', 'Radas kaca makmal'], ['Plumbum', 'Kristal hiasan'], ['Silika terlakur', 'Kanta teleskop']], e: 'Kegunaan setiap kaca mengikut sifat khasnya: soda kapur murah dan mudah dibentuk, borosilikat tahan kejutan haba, plumbum berkilau, silika terlakur tahan suhu tinggi dan stabil.' },
        { id: 'b8n2q4', t: 'mcq', d: 2, q: 'Kaca manakah mengandungi boron oksida dan aluminium oksida selain silika?', o: ['Kaca soda kapur', 'Kaca plumbum', 'Kaca silika terlakur', 'Kaca borosilikat'], a: 3, e: 'B<sub>2</sub>O<sub>3</sub> dan Al<sub>2</sub>O<sub>3</sub> ialah tambahan khas kaca borosilikat.' },
        { id: 'b8n2q5', t: 'mcq', d: 2, q: 'Mengapakah kaca borosilikat digunakan untuk membuat bikar dan kelalang di makmal, tetapi bukan kaca soda kapur?', o: ['Kaca borosilikat lebih murah', 'Kaca borosilikat mempunyai pekali pengembangan rendah dan tidak mudah retak apabila dipanaskan', 'Kaca borosilikat bertindak balas dengan asid', 'Kaca borosilikat mengandungi plumbum'], a: 1, e: 'Pekali pengembangan yang rendah membuat kaca borosilikat tahan kejutan haba. Kaca soda kapur lebih murah, tetapi mudah retak apabila suhu berubah mendadak.', h: ['Fikirkan apa yang berlaku apabila bikar dipanaskan dengan api.'] },
        { id: 'b8n2q6', t: 'mcq', d: 2, q: 'Kaca soda kapur mempunyai takat lebur lebih rendah daripada kaca silika terlakur. Apakah sebabnya?', o: ['Ia mengandungi natrium karbonat yang menurunkan takat lebur silika', 'Ia mengandungi plumbum(II) oksida', 'Ia tidak mengandungi silika', 'Ia mengandungi boron oksida'], a: 0, e: 'Natrium karbonat (soda) menurunkan takat lebur silika. Kaca soda kapur mengandungi silika, tetapi dicampur dengan soda dan batu kapur.' },
        { id: 'b8n2q7', t: 'num', d: 2, q: 'Satu sampel kaca borosilikat berjisim 2.5 kg mengandungi 15% boron oksida. Hitung jisim boron oksida dalam sampel itu.', a: 375, tol: 1, unit: 'g', e: '15 ÷ 100 × 2500 g = 375 g. Ingat tukar kg kepada g dahulu (2.5 kg = 2500 g).', h: ['2.5 kg = 2500 g.'] },
        { id: 'b8n2q8', t: 'fill', d: 2, q: 'Namakan ion logam alkali yang terdapat dalam kaca soda kapur.', a: ['ion natrium', 'natrium', 'Na+', 'ion Na+', 'Na⁺'], e: 'Soda ialah natrium karbonat, Na<sub>2</sub>CO<sub>3</sub>, yang menyumbang ion natrium, Na<sup>+</sup>.' },
        { id: 'b8n2q9', t: 'num', d: 3, q: 'Kaca plumbum berjisim 250 g mengandungi 24% plumbum(II) oksida mengikut jisim. Hitung jisim PbO dalam kaca itu.', a: 60, tol: 0.5, unit: 'g', e: '24 ÷ 100 × 250 = 60 g.' },
        { id: 'b8n2q10', t: 'mcq', d: 3, q: 'Sebuah kedai menjual mangkuk kaca plumbum untuk menyimpan jus buah masam. Apakah risiko utama penggunaannya?', o: ['Kaca menjadi lut cahaya', 'Plumbum boleh meresap ke dalam jus dan mengakibatkan keracunan', 'Mangkuk menjadi terlalu ringan', 'Mangkuk bertindak balas membentuk kaca soda kapur'], a: 1, e: 'Kaca plumbum mengandungi PbO. Plumbum boleh melarut atau meresap ke dalam makanan, terutama yang berasid, dan beracun. Kaca plumbum sebenarnya berat, bukan ringan.' },
        { id: 'b8n2q11', t: 'mcq', d: 3, q: 'Sebuah teleskop memerlukan kanta yang hampir tidak berubah bentuk apabila suhu berubah. Kaca yang paling sesuai ialah...', o: ['kaca soda kapur kerana murah', 'kaca silika terlakur kerana tidak banyak mengembang atau mengecut apabila suhu berubah', 'kaca plumbum kerana tumpat', 'kaca soda kapur kerana takat leburnya rendah'], a: 1, e: 'Silika terlakur sangat kurang mengembang atau mengecut apabila suhu berubah, maka bentuk kanta kekal tepat. Kaca soda kapur mudah retak apabila suhu berubah.' }
      ]
    },
    {
      id: 'b8n3', title: 'Seramik', minutes: 7,
      goals: ['Takrifkan seramik dan terangkan sifat asasnya berdasarkan ikatan.', 'Bezakan seramik tradisional dan seramik termaju.', 'Huraikan kegunaan seramik dalam pelbagai bidang.'],
      learn: [
        { t: 'key', h: '<b>Seramik</b> ialah pepejal bukan organik dan bukan logam yang dibentuk, kemudian dikeraskan dengan pemanasan pada suhu tinggi. Seramik terdiri daripada sebatian logam (contoh Al<sub>2</sub>O<sub>3</sub>), sebatian bukan logam (contoh TiC) atau sebatian separa logam (contoh SiC).' },
        { t: 'p', h: 'Dalam seramik, atom diikat oleh ikatan <b>kovalen dan ion yang kuat</b>. Sifat-sifatnya berpunca daripada ikatan ini.' },
        { t: 'table', head: ['Sifat', 'Sebab'], rows: [
          ['Keras, kuat, takat lebur tinggi, tahan haba', 'Ikatan kovalen dan ion yang kuat; banyak tenaga diperlukan untuk memutuskannya'],
          ['Rapuh', 'Atom tidak boleh menggelongsor; apabila daya kuat dikenakan, ikatan terputus dan seramik pecah'],
          ['Penebat haba dan elektrik', 'Tiada elektron yang bebas bergerak'],
          ['Lengai secara kimia', 'Ikatan kuat menjadikannya tidak mudah bertindak balas']
        ] },
        { t: 'fig', src: 'f8_seramik.webp', cap: 'Pengelasan seramik dan kegunaannya.' },
        { t: 'table', head: ['', 'Seramik tradisional', 'Seramik termaju'], rows: [
          ['Bahan', 'Tanah liat, contoh kaolin (Al<sub>2</sub>O<sub>3</sub>·2SiO<sub>2</sub>·2H<sub>2</sub>O)', 'Oksida, karbida dan nitrida'],
          ['Sifat', 'Keras, rapuh, penebat', 'Rintangan haba dan lelasan lebih tinggi, lebih lengai; ada yang superkonduktor'],
          ['Kegunaan', 'Batu-bata, tembikar, pinggan mangkuk', 'Cakera pemotong dan brek (SiC), komponen enjin jet, implan gigi (zirkonia), tulang lutut (alumina), penebat voltan tinggi']
        ] },
        { t: 'p', h: 'Warna tembikar datang daripada ion logam peralihan. Contohnya, ferum(II) oksida ditambah untuk memberi warna hijau kerana ion Fe<sup>2+</sup> berwarna hijau.' },
        { t: 'warn', h: 'Seramik ialah <b>sebatian</b>, bukan unsur, dan ia <b>penebat</b>, bukan konduktor elektrik yang baik. Seramik juga kuat terhadap mampatan tetapi lemah terhadap regangan, maka ia rapuh.' }
      ],
      example: {
        title: 'Contoh: Wajarkan penggunaan seramik',
        problem: 'Seramik silikon karbida digunakan untuk membuat cakera brek kereta lumba. Terangkan mengapa bahan ini sesuai.',
        steps: ['Silikon karbida mempunyai struktur raksasa; semua atomnya diikat oleh ikatan kovalen yang kuat.', 'Banyak tenaga diperlukan untuk memutuskan ikatan itu, maka bahan ini sangat keras dan mempunyai takat lebur yang tinggi, tahan haba dan lelasan.', 'Jawapan: Cakera brek menjana haba dan geseran yang tinggi; silikon karbida keras dan tahan haba, jadi tidak mudah haus atau cair.']
      },
      questions: [
        { id: 'b8n3q1', t: 'mcq', d: 1, q: 'Seramik ialah pepejal yang...', o: ['bukan organik dan bukan logam', 'organik dan logam', 'logam sahaja', 'organik dan bukan logam'], a: 0, e: 'Seramik ialah pepejal bukan organik dan bukan logam yang dikeraskan dengan pemanasan pada suhu tinggi.' },
        { id: 'b8n3q2', t: 'tf', d: 1, q: 'Seramik ialah konduktor elektrik yang baik.', a: false, e: 'Seramik ialah penebat elektrik kerana tiada elektron bebas bergerak. Kecuali beberapa seramik termaju khas seperti superkonduktor pada suhu sangat rendah.' },
        { id: 'b8n3q3', t: 'match', d: 1, q: 'Padankan bahan seramik dengan jenis sebatiannya.', pairs: [['Aluminium oksida, Al2O3', 'Sebatian logam'], ['Titanium karbida, TiC', 'Sebatian bukan logam'], ['Silikon karbida, SiC', 'Sebatian separa logam']], e: 'Mengikut buku teks: Al<sub>2</sub>O<sub>3</sub> sebatian logam, TiC sebatian bukan logam, SiC sebatian separa logam.' },
        { id: 'b8n3q4', t: 'mcq', d: 2, q: 'Antara berikut, yang manakah seramik tradisional?', o: ['Silikon karbida', 'Batu-bata', 'Zirkonia untuk implan gigi', 'Tungsten karbida'], a: 1, e: 'Seramik tradisional dibuat daripada tanah liat, contohnya batu-bata dan tembikar. Pilihan lain ialah karbida atau oksida, iaitu seramik termaju.' },
        { id: 'b8n3q5', t: 'mcq', d: 2, q: 'Mengapakah seramik bersifat rapuh?', o: ['Atom seramik boleh menggelongsor dengan mudah', 'Atom seramik tidak boleh menggelongsor, jadi apabila daya kuat dikenakan, ikatan terputus dan seramik pecah', 'Seramik mengandungi elektron bebas', 'Seramik mempunyai ikatan logam yang lemah'], a: 1, e: 'Ikatan kovalen dan ion yang kuat dalam susunan tegar membuat atom tidak boleh menggelongsor. Daya yang kuat memutuskan ikatan lalu seramik pecah. Logam yang atomnya boleh menggelongsor pula boleh ditempa.', h: ['Bandingkan dengan logam yang lapisan atomnya menggelongsor.'] },
        { id: 'b8n3q6', t: 'fill', d: 2, q: 'Ion logam peralihan yang memberi warna hijau kepada tembikar apabila ferum(II) oksida ditambah ialah ion ... (tulis formula ion, contoh Cu2+).', a: ['Fe2+', 'Fe²⁺', 'ion Fe2+', 'ion ferum(II)', 'ferum(II)'], e: 'Sebatian ferum(II) mengandungi ion Fe<sup>2+</sup> yang berwarna hijau.' },
        { id: 'b8n3q7', t: 'mcq', d: 2, q: 'Seramik termaju seperti silikon karbida digunakan untuk membuat cakera pemotong. Sifat yang paling relevan ialah...', o: ['Lembut dan mulur', 'Sangat keras dan tahan lelasan', 'Mengalirkan elektrik', 'Ketumpatan sangat rendah'], a: 1, e: 'Cakera pemotong mesti sangat keras dan tahan lelasan. SiC mempunyai struktur raksasa dengan ikatan kovalen yang kuat.' },
        { id: 'b8n3q8', t: 'fill', d: 2, q: 'Nama seramik separa logam yang digunakan untuk membuat cakera pemotong dan brek ialah ... (dua patah perkataan).', a: ['silikon karbida', 'silicon karbida', 'silikon karbid', 'SiC'], e: 'Silikon karbida (SiC) ialah seramik termaju yang sangat keras dan tahan haba.' },
        { id: 'b8n3q9', t: 'mcq', d: 3, q: 'Sebuah syarikat ingin membuat gelas minuman daripada silikon karbida. Pernyataan yang paling tepat ialah...', o: ['Tidak sesuai kerana bahan itu lembut dan tidak tahan haba', 'Boleh dari segi keselamatan (keras, lengai, tahan haba), tetapi tidak sesuai kerana mahal dan tidak lut sinar', 'Sesuai sepenuhnya kerana lut sinar dan murah', 'Tidak boleh kerana bahan itu bertindak balas dengan air'], a: 1, e: 'SiC keras, lengai dan tahan haba, tetapi proses pembuatannya mahal dan ia tidak lut sinar, jadi tidak praktikal untuk gelas minuman.' },
        { id: 'b8n3q10', t: 'mcq', d: 3, q: 'Penebat elektrik voltan tinggi di stesen jana kuasa dibuat daripada seramik. Pilihan sebab yang betul ialah...', o: ['Seramik mempunyai elektron bebas yang banyak', 'Seramik tidak mempunyai elektron bebas bergerak dan tahan cuaca serta kakisan', 'Seramik lembut dan mulur', 'Seramik mempunyai takat lebur rendah'], a: 1, e: 'Tiada elektron bebas bergerak, jadi seramik penebat elektrik; ia juga lengai dan tahan haba.' },
        { id: 'b8n3q11', t: 'order', d: 3, q: 'Susun penerangan sebab seramik mempunyai takat lebur tinggi.', items: ['Atom seramik diikat oleh ikatan kovalen dan ion', 'Ikatan ini sangat kuat', 'Banyak tenaga haba diperlukan untuk mengatasi ikatan', 'Takat lebur seramik tinggi'], e: 'Ikatan kuat memerlukan banyak tenaga untuk dipecahkan, maka takat lebur tinggi.' },
        { id: 'b8n3q12', t: 'tf', d: 3, q: 'Seramik tidak boleh digunakan sebagai implan dalam badan manusia kerana ia bertindak balas dengan mudah.', a: false, e: 'Seramik lengai secara kimia, maka sesetengah seramik termaju seperti zirkonia (implan gigi) dan alumina (tulang lutut) digunakan dalam perubatan.' }
      ]
    },
    {
      id: 'b8n4', title: 'Bahan Komposit', minutes: 9,
      goals: ['Takrifkan bahan komposit dan terangkan peranan matriks dan bahan pengukuhan.', 'Huraikan contoh bahan komposit dan bandingkan sifatnya dengan komponen asal.', 'Wajarkan penggunaan bahan komposit.'],
      learn: [
        { t: 'key', h: '<b>Bahan komposit</b> ialah gabungan dua atau lebih bahan yang <b>bukan homogen</b>. Ia terdiri daripada <b>matriks</b> (bahan yang mengelilingi dan mengikat) dan <b>bahan pengukuhan</b>. Sifat bahan komposit lebih baik daripada sifat komponen asalnya.' },
        { t: 'p', h: 'Komponen bahan komposit kekal berasingan; ia tidak bercampur pada peringkat atom seperti aloi. Alam juga membuat komposit: <b>kayu</b> (gentian selulosa sebagai pengukuhan, lignin sebagai matriks) dan <b>gigi</b> (hidroksiapatit dan kolagen).' },
        { t: 'fig', src: 'f8_komposit.webp', cap: 'Konsep bahan komposit dan contohnya.' },
        { t: 'h', h: 'Konkrit diperkukuh dan kaca gentian' },
        { t: 'p', h: 'Konkrit tahan <b>mampatan</b> tetapi lemah terhadap <b>regangan</b>, jadi ia rapuh. Dengan menanam tetulang keluli di dalam konkrit, kekuatan regangan bertambah. Konkrit diperkukuh digunakan untuk jambatan, empangan dan bangunan.' },
        { t: 'p', h: 'Plastik lembut dan lemah. Apabila ditambah gentian kaca, terhasil <b>kaca gentian</b> yang kuat, tahan lasak, ringan (nisbah kekuatan-berat tinggi) dan lengai. Ia digunakan untuk tangki air, topi keledar dan bampar kereta.' },
        { t: 'h', h: 'Gentian optik, kaca fotokromik dan superkonduktor' },
        { t: 'list', items: [
          '<b>Gentian optik</b>: teras gentian kaca silika, disaluti lapisan kaca atau plastik, dan dilindungi jaket plastik. Maklumat dihantar sebagai cahaya melalui <b>pantulan dalam penuh</b>. Kapasiti dan jalur lebar tinggi, tidak terjejas gangguan elektromagnet. Kegunaan: telekomunikasi, TV kabel.',
          '<b>Kaca fotokromik</b>: kaca dengan argentum klorida (AgCl) dan kuprum(I) klorida (CuCl). Di bawah cahaya matahari, 2AgCl → 2Ag + Cl<sub>2</sub>; atom Ag menghalang cahaya, kaca menjadi gelap. CuCl memangkinkan pembalikan apabila cahaya malap. Kegunaan: cermin mata, tingkap bangunan.',
          '<b>Superkonduktor</b> (contoh seramik YBCO, itrium barium kuprum oksida): rintangan elektrik sifar pada suhu sangat rendah (suhu genting). Digunakan untuk magnet kuat dalam mesin MRI, pemecut zarah dan kereta api Maglev. Bahan disejukkan dengan cecair nitrogen atau helium.'
        ] },
        { t: 'warn', h: 'Bahan komposit <b>bukan</b> aloi dan bukan sebatian. Aloi ialah campuran logam pada peringkat atom; bahan komposit menggabungkan bahan berlainan (contoh konkrit dan keluli) yang masih boleh dibezakan.' }
      ],
      example: {
        title: 'Contoh: Menerangkan konkrit diperkukuh',
        problem: 'Terangkan mengapa konkrit diperkukuh sesuai untuk membina jambatan, tetapi konkrit sahaja tidak sesuai.',
        steps: ['Konkrit sahaja kuat terhadap mampatan tetapi lemah terhadap regangan, maka ia rapuh dan mudah retak.', 'Keluli (tetulang) tahan regangan. Apabila ditanam dalam konkrit (matriks), bahan komposit yang terhasil kuat terhadap mampatan dan regangan.', 'Jawapan: konkrit diperkukuh (matriks konkrit, pengukuhan keluli) lebih kuat dan tidak rapuh, sesuai untuk jambatan.']
      },
      questions: [
        { id: 'b8n4q1', t: 'mcq', d: 1, q: 'Apakah bahan komposit?', o: ['Campuran logam pada peringkat atom', 'Gabungan dua atau lebih bahan bukan homogen dengan sifat lebih baik daripada komponen asal', 'Sebatian yang terbentuk daripada tindak balas kimia dua unsur', 'Pepejal bukan organik yang dikeraskan dengan pemanasan'], a: 1, e: 'Bahan komposit ialah gabungan dua atau lebih bahan bukan homogen. Pilihan pertama ialah aloi dan pilihan terakhir ialah seramik.' },
        { id: 'b8n4q2', t: 'tf', d: 1, q: 'Dalam konkrit diperkukuh, tetulang keluli ialah bahan pengukuhan.', a: true, e: 'Keluli menambah kekuatan regangan; konkrit ialah matriks.' },
        { id: 'b8n4q3', t: 'match', d: 1, q: 'Padankan bahan komposit dengan kegunaannya.', pairs: [['Konkrit diperkukuh', 'Jambatan'], ['Gentian optik', 'Telekomunikasi'], ['Kaca fotokromik', 'Tingkap bangunan'], ['Superkonduktor', 'Magnet mesin MRI']], e: 'Setiap bahan dipilih mengikut sifat khasnya: kekuatan regangan, penghantaran cahaya, perubahan warna, dan rintangan sifar.' },
        { id: 'b8n4q4', t: 'mcq', d: 2, q: 'Dalam kaca gentian, apakah matriks dan bahan pengukuhannya?', o: ['Matriks: gentian kaca; pengukuhan: plastik', 'Matriks: plastik; pengukuhan: gentian kaca', 'Matriks: keluli; pengukuhan: kaca', 'Matriks: silika; pengukuhan: plastik'], a: 1, e: 'Plastik mengikat dan mengelilingi (matriks); gentian kaca menambah kekuatan (pengukuhan).' },
        { id: 'b8n4q5', t: 'mcq', d: 2, q: 'Mengapakah konkrit sahaja tidak sesuai digunakan untuk membina jambatan?', o: ['Konkrit tidak tahan mampatan', 'Konkrit rapuh kerana kekuatan regangannya lemah', 'Konkrit terlalu ringan', 'Konkrit mengalirkan elektrik'], a: 1, e: 'Konkrit kuat terhadap mampatan tetapi lemah terhadap regangan, jadi ia rapuh. Pilihan pertama salah kerana konkrit tahan mampatan.' },
        { id: 'b8n4q6', t: 'mcq', d: 2, q: 'Gentian optik lebih sesuai daripada wayar kuprum untuk menghantar siaran TV kabel berdefinisi tinggi kerana gentian optik...', o: ['menghantar maklumat sebagai arus elektrik yang lebih besar', 'menghantar maklumat sebagai cahaya dengan kapasiti, kelajuan dan jalur lebar yang lebih tinggi', 'lebih murah daripada kuprum sentiasa', 'mengalirkan elektrik dengan rintangan sifar'], a: 1, e: 'Gentian optik menghantar maklumat dalam bentuk cahaya melalui pantulan dalam penuh dan mempunyai kapasiti serta jalur lebar yang lebih tinggi. Ia tidak menghantar arus elektrik.' },
        { id: 'b8n4q7', t: 'fill', d: 2, q: 'Namakan fenomena yang membolehkan cahaya merambat sepanjang teras gentian optik tanpa keluar dari gentian.', a: ['pantulan dalam penuh', 'pantulan penuh dalam', 'pantulan dalam penuh cahaya'], e: 'Cahaya mengalami pantulan dalam penuh pada sempadan antara teras dan salutan.' },
        { id: 'b8n4q8', t: 'fill', d: 3, q: 'Dalam kaca fotokromik, formula bahan yang terurai kepada atom argentum apabila terdedah kepada cahaya matahari ialah ... (tulis formula).', a: ['AgCl', 'argentum klorida'], e: '2AgCl → 2Ag + Cl<sub>2</sub>. Atom Ag menghalang cahaya, jadi kaca menjadi gelap. CuCl hanya memangkinkan pembalikan.' },
        { id: 'b8n4q9', t: 'mcq', d: 3, q: 'Suatu bahan dikaji pada suhu yang menurun. Logam biasa: rintangan menurun tetapi tidak hilang walaupun hampir 0 K. Bahan X: rintangan menurun, kemudian menjadi sifar pada 4 K. Apakah kesimpulan yang betul?', o: ['Bahan X ialah superkonduktor dan 4 K ialah suhu genting', 'Bahan X ialah logam biasa', 'Bahan X ialah penebat', 'Rintangan sifar hanya berlaku pada suhu tinggi'], a: 0, e: 'Superkonduktor kehilangan rintangan elektrik pada suhu genting yang sangat rendah. Logam biasa tidak mencapai rintangan sifar.' },
        { id: 'b8n4q10', t: 'mcq', d: 3, q: 'Sebuah syarikat ingin membina tangki air di kawasan pedalaman. Mengapakah kaca gentian lebih sesuai daripada keluli biasa?', o: ['Kaca gentian lengai (air tidak tercemar), ringan tetapi kuat, dan tidak berkarat', 'Kaca gentian lebih tumpat daripada keluli', 'Kaca gentian mudah berkarat', 'Kaca gentian menukar warna air'], a: 0, e: 'Kaca gentian mempunyai nisbah kekuatan-berat yang tinggi, tahan lasak, lengai terhadap bahan kimia (tidak mencemarkan air) dan tidak berkarat seperti keluli biasa.' },
        { id: 'b8n4q11', t: 'order', d: 3, q: 'Susun langkah mengatasi kelemahan konkrit untuk membuat konkrit diperkukuh.', items: ['Kenal pasti kelemahan konkrit: regangan lemah dan rapuh', 'Pilih bahan yang kuat terhadap regangan, iaitu tetulang keluli', 'Tanam tetulang keluli di dalam konkrit', 'Dapat bahan komposit yang kuat terhadap mampatan dan regangan'], e: 'Kenal pasti kelemahan, pilih pengukuhan, gabungkan, dan sifat lebih baik diperoleh.' }
      ]
    }
  ]
};

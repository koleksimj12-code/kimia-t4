window.KIMIA = window.KIMIA || { chapters: {} };
window.KIMIA.chapters.bab1 = {
  id: 'bab1', no: 1,
  title: 'Pengenalan kepada Kimia',
  blurb: 'Memahami apa itu kimia, menyiasat masalah dengan kaedah saintifik, menggunakan radas dengan betul dan bekerja dengan selamat di makmal.',
  nodes: [
    /* ---------------------------------------------------------------- */
    {
      id: 'b1n1', title: 'Kimia, Bidang Kimia dan Kerjaya', minutes: 6,
      goals: ['Takrifkan kimia dan beri contoh bahan kimia dalam kehidupan harian.', 'Terangkan perkembangan teknologi kimia dengan satu contoh.', 'Kaitkan bidang kimia dengan kerjaya.'],
      learn: [
        { t: 'p', h: 'Garam di dapur, sabun di bilik air, malah warna bunga api semuanya ialah bahan kimia. Kimia bukan hanya sesuatu yang berlaku di dalam makmal.' },
        { t: 'key', h: '<b>Kimia</b> ialah salah satu bidang ilmu sains yang mengkaji <b>struktur, sifat, komposisi</b> dan <b>interaksi</b> antara jirim.' },
        { t: 'table', head: ['Kata kunci', 'Maksud', 'Contoh kajian'], rows: [
          ['Struktur', 'Bagaimana zarah (atom, molekul, ion) tersusun', 'Susunan ion dalam hablur garam'],
          ['Sifat', 'Ciri-ciri bahan', 'Takat lebur, kekonduksian, keasidan'],
          ['Komposisi', 'Apa yang terkandung dalam bahan dan dalam kuantiti berapa', 'Kandungan pewarna dalam minuman'],
          ['Interaksi', 'Bagaimana bahan bertindak balas antara satu sama lain', 'Asid bertindak balas dengan alkali']
        ] },
        { t: 'p', h: 'Perkataan kimia berasal daripada perkataan Arab <i>al-kimiya</i>.' },
        { t: 'h', h: 'Bahan kimia dalam kehidupan harian' },
        { t: 'table', head: ['Bidang', 'Contoh bahan kimia', 'Kegunaan ringkas'], rows: [
          ['Makanan', 'Pengawet, pewarna, perisa, pengantioksida', 'Memanjangkan hayat simpanan, memperbaik rasa dan warna'],
          ['Perubatan', 'Antibiotik, antiseptik, vitamin, analgesik', 'Merawat dan mencegah penyakit, melegakan sakit'],
          ['Pertanian', 'Baja, pestisid, herbisid, fungisid', 'Meningkatkan hasil dan melindungi tanaman'],
          ['Industri', 'Cat, detergen, polimer, kaca, aloi', 'Membuat bahan binaan, pembersih dan barangan harian']
        ] },
        { t: 'p', h: 'Apabila manusia menghadapi masalah baharu, <b>teknologi kimia</b> turut berkembang. Contohnya pengawetan makanan: garam atau gula → pembekuan → nanoteknologi (cth: nanokapsul). Kaedahnya semakin canggih, hayat makanan lebih panjang dan pembaziran berkurang.' },
        { t: 'p', h: '<b>Nanokimia</b> mengkaji bahan pada skala nano (sekecil 10<sup>-9</sup> m) dan dimanfaatkan dalam perubatan, pertanian, elektronik dan tenaga.' },
        { t: 'table', head: ['Bidang', 'Contoh kerjaya'], rows: [
          ['Bioteknologi', 'Penyelidik bioteknologi, jurutera bioperubatan'],
          ['Farmaseutikal', 'Ahli farmasi, doktor'],
          ['Kosmetik', 'Ahli kimia kosmetik, pakar runding kosmetik'],
          ['Teknologi hijau', 'Ahli kimia teknologi hijau, jurutera'],
          ['Nanoteknologi', 'Jurutera nanoteknologi, ahli sains pemakanan']
        ] },
        { t: 'warn', h: 'Dalam jawapan SPM, jangan tulis "bahan kimia" sahaja sebagai contoh. Beri contoh yang spesifik (cth: <b>pengawet</b> dalam makanan) dan satu kegunaannya.' }
      ],
      example: {
        title: 'Contoh: menjawab soalan contoh dan kegunaan',
        problem: 'Namakan tiga bahan kimia yang digunakan dalam kehidupan harian dan nyatakan satu kegunaan setiap satu.',
        steps: ['Pilih bahan yang spesifik daripada bidang berbeza supaya jawapan jelas.', 'Pengawet: mengawet makanan supaya tahan lebih lama.', 'Detergen: menanggalkan kotoran pada pakaian.', 'Baja: menyuburkan tanaman dan meningkatkan hasil.', 'Jawapan: pengawet, detergen dan baja, masing-masing dengan kegunaan di atas.']
      },
      questions: [
        { id: 'b1n1q1', t: 'mcq', d: 1, q: 'Manakah ialah takrif kimia yang betul?', o: ['Kajian tentang hidupan dan persekitarannya', 'Bidang sains yang mengkaji struktur, sifat, komposisi dan interaksi antara jirim', 'Kajian tentang daya dan gerakan jasad', 'Kajian tentang bumi dan atmosfera'], a: 1, e: 'Kimia mengkaji struktur, sifat, komposisi dan interaksi jirim. Pilihan lain menerangkan biologi, fizik dan sains bumi.', h: ['Ingat empat kata kunci dalam takrif kimia.'] },
        { id: 'b1n1q2', t: 'tf', d: 1, q: 'Garam dan sabun bukan bahan kimia kerana ia tidak digunakan di dalam makmal.', a: false, e: 'Semua bahan di sekeliling kita ialah bahan kimia, termasuk garam dan sabun. Kimia tidak terhad kepada makmal.' },
        { id: 'b1n1q3', t: 'mcq', d: 1, q: 'Pengawet dan pewarna ialah contoh bahan kimia dalam bidang ...', o: ['perubatan', 'pertanian', 'makanan', 'pembinaan'], a: 2, e: 'Pengawet dan pewarna ditambah ke dalam makanan untuk memanjangkan hayat simpanan dan memperbaik warna.' },
        { id: 'b1n1q4', t: 'match', d: 1, q: 'Padankan bahan kimia dengan bidang penggunaannya.', pairs: [['Antibiotik', 'Perubatan'], ['Baja', 'Pertanian'], ['Pengawet', 'Makanan'], ['Detergen', 'Industri']], e: 'Antibiotik merawat jangkitan (perubatan), baja menyuburkan tanaman (pertanian), pengawet memanjangkan hayat makanan, detergen ialah produk industri pembersihan.' },
        { id: 'b1n1q5', t: 'mcq', d: 2, q: 'Seorang murid mengukur takat lebur dan kekonduksian elektrik suatu bahan. Aspek kimia yang dikaji ialah ...', o: ['struktur', 'sifat', 'komposisi', 'interaksi'], a: 1, e: 'Takat lebur dan kekonduksian ialah ciri-ciri bahan, iaitu sifat. Struktur ialah susunan zarah; komposisi ialah kandungan bahan.', h: ['Takat lebur ialah ciri sesuatu bahan.'] },
        { id: 'b1n1q6', t: 'mcq', d: 2, q: 'Seorang ahli farmasi dan seorang penyelidik bioteknologi masing-masing bekerja dalam bidang ...', o: ['kosmetik dan teknologi hijau', 'farmaseutikal dan bioteknologi', 'nanoteknologi dan kosmetik', 'bioteknologi dan farmaseutikal'], a: 1, e: 'Ahli farmasi berkait dengan bidang farmaseutikal; penyelidik bioteknologi dalam bidang bioteknologi. Pilihan terakhir menterbalikkan susunan.' },
        { id: 'b1n1q7', t: 'fill', d: 2, q: 'Perkataan kimia berasal daripada perkataan <i>al-kimiya</i> daripada bahasa apa?', a: ['arab', 'bahasa arab'], e: 'Perkataan kimia berasal daripada perkataan Arab <i>al-kimiya</i>.' },
        { id: 'b1n1q8', t: 'mcq', d: 2, q: 'Manakah susunan perkembangan teknologi pengawetan makanan yang betul, daripada yang terawal?', o: ['Pembekuan → garam atau gula → nanoteknologi', 'Garam atau gula → pembekuan → nanoteknologi', 'Nanoteknologi → pembekuan → garam atau gula', 'Garam atau gula → nanoteknologi → pembekuan'], a: 1, e: 'Teknik bermula dengan garam atau gula, kemudian pembekuan, dan kini nanoteknologi (cth: nanokapsul) yang lebih canggih.' },
        { id: 'b1n1q10', t: 'mcq', d: 3, q: 'Pernyataan manakah menerangkan dengan tepat mengapa teknologi kimia sentiasa berkembang?', o: ['Kerana bahan kimia lama tidak lagi wujud', 'Kerana manusia menghadapi masalah baharu yang memerlukan penyelesaian baharu', 'Kerana kimia hanya dikaji di makmal sekolah', 'Kerana semua teknologi lama berbahaya'], a: 1, e: 'Teknologi kimia berkembang sebagai tindak balas kepada masalah baharu, misalnya keperluan memanjangkan hayat makanan dan mengurangkan pembaziran. Teknologi lama mungkin sudah tidak sesuai, tetapi tidak semestinya berbahaya.' },
        { id: 'b1n1q11', t: 'match', d: 3, q: 'Padankan setiap kajian dengan aspek kimia yang dikaji.', pairs: [['Menentukan bagaimana ion natrium dan klorida tersusun dalam hablur', 'Struktur'], ['Mengukur keasidan sebatian', 'Sifat'], ['Mengenal pasti pewarna dan kuantitinya dalam minuman', 'Komposisi'], ['Mengkaji apa yang berlaku apabila asid dicampur dengan alkali', 'Interaksi']], e: 'Susunan zarah = struktur; keasidan = sifat; kandungan dan kuantiti = komposisi; bahan bertindak balas = interaksi.' },
        { id: 'b1n1q12', t: 'mcq', d: 3, q: 'Nanokimia mengkaji bahan yang bersaiz sekitar 10<sup>-9</sup> m dan dapat digunakan dalam perubatan serta pertanian. Antara kerjaya berikut, yang paling berkaitan dengan bidang ini ialah ...', o: ['Jurutera nanoteknologi', 'Pereka fesyen', 'Juruaudit', 'Jurulatih sukan'], a: 0, e: 'Jurutera nanoteknologi bekerja dengan bahan pada skala nano. Kerjaya lain tidak memerlukan pengetahuan khusus tentang bahan nano.' }
      ]
    },
    /* ---------------------------------------------------------------- */
    {
      id: 'b1n2', title: 'Kaedah Saintifik', minutes: 8,
      goals: ['Takrifkan kaedah saintifik dan senaraikan langkahnya mengikut turutan.', 'Bezakan pemerhatian, inferens dan hipotesis.', 'Tafsirkan data mudah untuk membuat kesimpulan.'],
      learn: [
        { t: 'p', h: 'Ketulan garam tidak larut dalam air sejuk, tetapi larut apabila air panas ditambah. Mengapa? Kita boleh menyiasat soalan ini dengan cara yang tersusun.' },
        { t: 'key', h: '<b>Kaedah saintifik</b> ialah kaedah sistematik yang digunakan oleh ahli sains atau penyelidik untuk menyelesaikan masalah berkaitan sains.' },
        { t: 'fig', src: 'f1_kaedah.webp', cap: 'Langkah-langkah kaedah saintifik.' },
        { t: 'table', head: ['Langkah', 'Maksud', 'Contoh (garam dalam air)'], rows: [
          ['1 Membuat pemerhatian', 'Menggunakan deria untuk mengumpul maklumat', 'Garam tidak larut dalam air sejuk, tetapi larut dalam air panas'],
          ['2 Membuat inferens', 'Kesimpulan awal untuk menerangkan pemerhatian', 'Suhu air mungkin mempengaruhi keterlarutan'],
          ['3 Mengenal pasti masalah', 'Mengemukakan soalan berdasarkan inferens', 'Adakah suhu air mempengaruhi keterlarutan garam?'],
          ['4 Membuat hipotesis', 'Pernyataan boleh diuji tentang hubungan antara pemboleh ubah', 'Peningkatan suhu air meningkatkan keterlarutan garam']
        ] },
        { t: 'table', head: ['Langkah', 'Maksud'], rows: [
          ['5 Mengenal pasti pemboleh ubah', 'Tentukan pemboleh ubah dimanipulasikan, bergerak balas dan dimalarkan'],
          ['6 Mengawal pemboleh ubah', 'Ubah satu pemboleh ubah sahaja; yang lain dimalarkan'],
          ['7 Merancang eksperimen', 'Tentukan bahan, radas, prosedur, cara mengumpul dan mentafsir data'],
          ['8 Mengumpul data', 'Membuat pemerhatian atau pengukuran dan merekod secara teratur'],
          ['9 Mentafsir data', 'Mengatur dan mentafsir data (pengiraan, graf, carta) untuk mencari hubungan'],
          ['10 Membuat kesimpulan', 'Menyatakan hipotesis diterima atau ditolak'],
          ['11 Menulis laporan', 'Berkomunikasi secara terperinci tentang semua aspek eksperimen']
        ] },
        { t: 'warn', h: '<b>Inferens</b> dan <b>hipotesis</b> sering dikelirukan. Inferens ialah kesimpulan awal yang menerangkan satu pemerhatian. Hipotesis ialah pernyataan hubungan antara pemboleh ubah dimanipulasikan dengan bergerak balas yang <b>akan diuji</b> melalui eksperimen.' },
        { t: 'p', h: 'Hipotesis tidak semestinya betul. Jika data menyokongnya, kesimpulannya ialah hipotesis <b>diterima</b>. Jika data bercanggah, hipotesis <b>ditolak</b>.' },
        { t: 'p', h: 'Kaedah saintifik membantu ahli kimia kerana setiap masalah diselesaikan melalui langkah yang sistematik, sehingga keputusan boleh disemak dan diulang oleh orang lain.' }
      ],
      example: {
        title: 'Contoh: daripada pemerhatian kepada kesimpulan',
        problem: 'Pada 10 °C, kebanyakan 40 g garam tidak larut dalam 50 cm<sup>3</sup> air. Pada 30 °C, sebahagian besar larut. Pada 80 °C, semua garam larut. Tulis pemerhatian, inferens, hipotesis dan kesimpulan.',
        steps: ['Pemerhatian: lebih banyak garam larut apabila suhu air lebih tinggi.', 'Inferens: suhu air mempengaruhi keterlarutan garam.', 'Hipotesis: peningkatan suhu air meningkatkan keterlarutan garam dalam air.', 'Data menunjukkan semua garam larut pada 80 °C, iaitu suhu tertinggi, jadi hipotesis disokong.', 'Kesimpulan: hipotesis diterima. Peningkatan suhu air meningkatkan keterlarutan garam.']
      },
      questions: [
        { id: 'b1n2q1', t: 'mcq', d: 1, q: 'Apakah kaedah saintifik?', o: ['Kaedah sistematik untuk menyelesaikan masalah berkaitan sains', 'Kaedah menghafal fakta sains', 'Kaedah membuat eksperimen tanpa merancang', 'Kaedah menulis laporan sahaja'], a: 0, e: 'Kaedah saintifik ialah kaedah sistematik yang digunakan oleh ahli sains untuk menyelesaikan masalah sains. Eksperimen hanyalah sebahagian daripada langkahnya.' },
        { id: 'b1n2q2', t: 'mcq', d: 1, q: 'Langkah pertama dalam kaedah saintifik ialah ...', o: ['membuat hipotesis', 'membuat pemerhatian', 'membuat kesimpulan', 'menulis laporan'], a: 1, e: 'Penyiasatan bermula dengan pemerhatian terhadap sesuatu masalah atau fenomena.' },
        { id: 'b1n2q3', t: 'tf', d: 1, q: 'Hipotesis ialah kesimpulan awal untuk menerangkan sesuatu pemerhatian.', a: false, e: 'Itu ialah inferens. Hipotesis ialah pernyataan boleh diuji tentang hubungan antara pemboleh ubah dimanipulasikan dengan bergerak balas.' },
        { id: 'b1n2q4', t: 'order', d: 1, q: 'Susun langkah kaedah saintifik berikut mengikut turutan yang betul.', items: ['Membuat hipotesis', 'Mengenal pasti pemboleh ubah', 'Merancang eksperimen', 'Mengumpul data', 'Mentafsir data', 'Membuat kesimpulan'], e: 'Selepas hipotesis, tentukan pemboleh ubah, rancang eksperimen, kumpul data, tafsir data dan akhirnya buat kesimpulan.' },
        { id: 'b1n2q5', t: 'mcq', d: 2, q: 'Manakah ialah satu <b>pemerhatian</b>?', o: ['Suhu air mempengaruhi keterlarutan garam', 'Garam larut sepenuhnya dalam air panas', 'Semakin tinggi suhu, semakin tinggi keterlarutan garam', 'Adakah suhu mempengaruhi keterlarutan garam?'], a: 1, e: 'Pemerhatian ialah apa yang dikesan dengan deria. Pilihan pertama ialah inferens, ketiga ialah hipotesis dan keempat ialah pernyataan masalah.', h: ['Pemerhatian ialah sesuatu yang anda boleh lihat atau ukur secara langsung.'] },
        { id: 'b1n2q6', t: 'mcq', d: 2, q: 'Kain basah yang dilipat kecil kering lebih lambat daripada kain yang dibentangkan. Antara berikut, manakah ialah <b>inferens</b>?', o: ['Kain yang dibentangkan kering dalam masa yang lebih singkat', 'Luas permukaan kain mungkin mempengaruhi kadar pengeringan', 'Semakin besar luas permukaan kain, semakin cepat kering', 'Berapakah masa untuk kain kering?'], a: 1, e: 'Inferens menerangkan pemerhatian secara awal: luas permukaan mungkin mempengaruhi kadar pengeringan. Pilihan pertama ialah pemerhatian, ketiga hipotesis dan keempat soalan.' },
        { id: 'b1n2q7', t: 'match', d: 2, q: 'Padankan langkah kaedah saintifik dengan maksudnya.', pairs: [['Membuat inferens', 'Kesimpulan awal untuk menerangkan pemerhatian'], ['Mengenal pasti masalah', 'Mengemukakan soalan berdasarkan inferens'], ['Mentafsir data', 'Mengatur data dan mencari hubungan melalui pengiraan, graf atau carta'], ['Membuat kesimpulan', 'Menyatakan hipotesis diterima atau ditolak']], e: 'Setiap langkah mempunyai peranan tersendiri; ingat bahawa kesimpulan sentiasa menyatakan hipotesis diterima atau ditolak.' },
        { id: 'b1n2q8', t: 'mcq', d: 2, q: 'Manakah ialah pernyataan masalah yang betul bagi penyiasatan kesan suhu terhadap keterlarutan garam?', o: ['Peningkatan suhu meningkatkan keterlarutan garam', 'Adakah suhu air mempengaruhi keterlarutan garam?', 'Garam larut dalam air panas', 'Suhu air mungkin mempengaruhi garam'], a: 1, e: 'Pernyataan masalah ditulis dalam bentuk soalan. Pilihan pertama ialah hipotesis, ketiga pemerhatian dan keempat inferens.' },
        { id: 'b1n2q9', t: 'num', d: 2, q: 'Seorang murid menambah 40 g garam kepada 50 cm<sup>3</sup> air. Pada 10 °C, 25 g larut. Pada 30 °C, 33 g larut. Pada 80 °C, semua garam larut. Pada suhu berapakah <b>kesemua</b> garam larut?', a: 80, tol: 0.5, unit: '°C', e: 'Semua 40 g garam larut hanya pada 80 °C, iaitu suhu tertinggi yang diuji.', h: ['Cari suhu apabila jisim larut = 40 g.'] },
        { id: 'b1n2q10', t: 'mcq', d: 3, q: 'Hipotesis: "Peningkatan suhu air meningkatkan keterlarutan garam." Data menunjukkan 25 g, 33 g dan 40 g garam larut masing-masing pada 10 °C, 30 °C dan 80 °C. Kesimpulan yang betul ialah ...', o: ['Hipotesis ditolak kerana semua garam larut pada 80 °C', 'Hipotesis diterima kerana keterlarutan meningkat apabila suhu meningkat', 'Hipotesis diterima kerana 40 g garam digunakan', 'Tiada kesimpulan boleh dibuat kerana hanya tiga suhu digunakan'], a: 1, e: 'Jisim larut bertambah dengan suhu, maka data menyokong hipotesis. Jumlah garam yang dimulakan (40 g) tidak menentukan sama ada hipotesis diterima; corak hubungan itulah yang penting.' },
        { id: 'b1n2q11', t: 'mcq', d: 3, q: 'Dalam penyiasatan, hanya <b>satu</b> pemboleh ubah diubah pada satu-satu masa manakala yang lain dimalarkan. Tujuannya ialah ...', o: ['supaya eksperimen cepat selesai', 'supaya perubahan pada pemboleh ubah bergerak balas boleh dikaitkan dengan satu sebab sahaja', 'supaya hipotesis pasti diterima', 'supaya tidak perlu mencatat data'], a: 1, e: 'Jika dua pemboleh ubah berubah serentak, kita tidak dapat memastikan yang mana satu menyebabkan perubahan. Mengawal pemboleh ubah menjadikan ujian adil.' },
        { id: 'b1n2q12', t: 'mcq', d: 3, q: 'Seorang murid menulis: "Semakin besar luas permukaan kain, semakin cepat kain kering." Pernyataan ini ialah ...', o: ['pemerhatian, kerana ia dilihat semasa eksperimen', 'inferens, kerana ia menerangkan satu pemerhatian', 'hipotesis, kerana ia menghubungkan pemboleh ubah dimanipulasikan dengan bergerak balas dan boleh diuji', 'kesimpulan, kerana ia ditulis selepas eksperimen'], a: 2, e: 'Pernyataan ini menghubungkan luas permukaan (dimanipulasikan) dengan kadar pengeringan (bergerak balas) dan boleh diuji, jadi ia ialah hipotesis. Ia menjadi kesimpulan hanya jika ditulis sebagai keputusan selepas data diperoleh.' }
      ]
    },
    /* ---------------------------------------------------------------- */
    {
      id: 'b1n3', title: 'Pemboleh Ubah, Hipotesis dan Laporan Eksperimen', minutes: 8,
      goals: ['Kenal pasti pemboleh ubah dimanipulasikan, bergerak balas dan dimalarkan.', 'Tulis hipotesis dan rancang jadual data.', 'Susun laporan eksperimen dan tulis kesimpulan.'],
      learn: [
        { t: 'p', h: 'Eksperimen yang baik ialah ujian yang <b>adil</b>. Untuk itu kita perlu tahu apa yang diubah, apa yang diukur dan apa yang dikekalkan.' },
        { t: 'table', head: ['Pemboleh ubah', 'Maksud', 'Cara ingat'], rows: [
          ['Dimanipulasikan', 'Diubah oleh penyiasat', 'Saya ubah'],
          ['Bergerak balas', 'Bergerak balas terhadap perubahan itu; diukur atau diperhatikan', 'Saya ukur'],
          ['Dimalarkan', 'Dikekalkan sama supaya ujian adil', 'Saya kekalkan']
        ] },
        { t: 'key', h: '<b>Hipotesis</b>: pernyataan boleh diuji yang menghubungkan pemboleh ubah dimanipulasikan dengan bergerak balas.<br>Bentuk: "Semakin tinggi/besar [dimanipulasikan], semakin tinggi/rendah [bergerak balas]."' },
        { t: 'fig', src: 'f1_eks11.webp', cap: 'Eksperimen 1.1: kesan suhu terhadap keterlarutan garam.' },
        { t: 'list', items: [
          '<b>Tujuan</b>: mengkaji kesan suhu terhadap keterlarutan garam dalam air.',
          '<b>Dimanipulasikan</b>: suhu air (10.0, 30.0 dan 80.0 °C).',
          '<b>Bergerak balas</b>: keterlarutan garam dalam air.',
          '<b>Dimalarkan</b>: isi padu air (50.0 cm<sup>3</sup>), jisim garam (40.0 g), masa pengacauan.'
        ] },
        { t: 'h', h: 'Jadual data dan graf' },
        { t: 'table', head: ['Suhu / °C', '10.0', '30.0', '80.0'], rows: [['Pemerhatian', '(rekod anda)', '(rekod anda)', '(rekod anda)']] },
        { t: 'p', h: 'Jadual mesti mempunyai tajuk lajur dengan <b>unit</b>. Jika data dilukis sebagai graf, paksi <b>mengufuk</b> untuk pemboleh ubah dimanipulasikan dan paksi <b>mencancang</b> untuk pemboleh ubah bergerak balas. Label paksi dengan unit dan guna skala seragam.' },
        { t: 'fig', src: 'f1_laporan.webp', cap: 'Bahagian-bahagian laporan eksperimen.' },
        { t: 'steps', items: ['Tajuk dan tujuan', 'Pernyataan masalah dan hipotesis', 'Pemboleh ubah', 'Bahan dan radas', 'Prosedur (langkah bernombor, kata kerja perintah)', 'Keputusan (jadual/graf)', 'Perbincangan', 'Kesimpulan (hipotesis diterima atau ditolak)'] },
        { t: 'warn', h: 'Garam dapur (natrium klorida) hampir tidak berubah keterlarutannya dengan suhu. Eksperimen ini lebih jelas dengan garam seperti kalium nitrat. Dalam soalan, jawab mengikut hipotesis dan data yang diberi.' }
      ],
      example: {
        title: 'Contoh: merancang eksperimen pencairan ais',
        problem: 'Seorang murid ingin mengkaji sama ada gula meningkatkan kadar pencairan ais. Nyatakan hipotesis, pemboleh ubah dan prosedur ringkas.',
        steps: ['Hipotesis: penambahan gula meningkatkan kadar pencairan ais.', 'Dimanipulasikan: jisim gula.', 'Bergerak balas: kadar pencairan ais (isi padu air terhasil selepas 5 minit).', 'Dimalarkan: suhu persekitaran, jenis gula, jisim ais.', 'Prosedur: (1) Sukat 200 g ais ke dalam baldi kecil. (2) Tambah gula (0 g, 10 g, 30 g, 50 g) dan letak di tempat teduh 5 minit. (3) Sukat air terhasil dengan silinder penyukat dan catat dalam jadual.']
      },
      questions: [
        { id: 'b1n3q1', t: 'mcq', d: 1, q: 'Pemboleh ubah dimanipulasikan ialah pemboleh ubah yang ...', o: ['diukur sebagai keputusan', 'dikekalkan sama sepanjang eksperimen', 'diubah oleh penyiasat', 'ditentukan oleh guru semasa menulis laporan'], a: 2, e: 'Pemboleh ubah dimanipulasikan diubah oleh penyiasat. Yang diukur ialah bergerak balas; yang dikekalkan ialah dimalarkan.' },
        { id: 'b1n3q2', t: 'match', d: 1, q: 'Padankan jenis pemboleh ubah dengan maksudnya.', pairs: [['Dimanipulasikan', 'Diubah oleh penyiasat'], ['Bergerak balas', 'Diukur atau diperhatikan'], ['Dimalarkan', 'Dikekalkan sama']], e: 'Ingat: saya ubah, saya ukur, saya kekalkan.' },
        { id: 'b1n3q3', t: 'tf', d: 1, q: 'Pemboleh ubah dimalarkan boleh diubah-ubah semasa eksperimen kerana ia tidak mempengaruhi keputusan.', a: false, e: 'Pemboleh ubah dimalarkan mesti dikekalkan supaya ujian adil. Jika ia berubah, keputusan tidak boleh dikaitkan dengan pemboleh ubah dimanipulasikan sahaja.' },
        { id: 'b1n3q4', t: 'order', d: 1, q: 'Susun bahagian laporan eksperimen mengikut turutan yang betul.', items: ['Tujuan', 'Hipotesis', 'Pemboleh ubah', 'Prosedur', 'Keputusan', 'Kesimpulan'], e: 'Laporan bermula dengan tujuan, hipotesis dan pemboleh ubah, kemudian prosedur, keputusan dan akhirnya kesimpulan.' },
        { id: 'b1n3q5', t: 'mcq', d: 2, q: 'Dalam eksperimen kesan suhu terhadap keterlarutan garam, pemboleh ubah bergerak balas ialah ...', o: ['suhu air', 'jisim garam', 'keterlarutan garam dalam air', 'isi padu air'], a: 2, e: 'Keterlarutan garam diperhatikan dan diukur apabila suhu diubah. Suhu ialah pemboleh ubah dimanipulasikan; isi padu air dan jisim garam dimalarkan.' },
        { id: 'b1n3q6', t: 'mcq', d: 2, q: 'Seorang murid mengkaji kesan luas permukaan kain terhadap kadar pengeringan kain basah. Pemboleh ubah dimanipulasikan ialah ...', o: ['masa kain kering', 'jenis kain', 'suhu persekitaran', 'luas permukaan kain'], a: 3, e: 'Luas permukaan kain ialah faktor yang sengaja diubah. Masa kering ialah bergerak balas; jenis kain dan suhu dimalarkan.' },
        { id: 'b1n3q7', t: 'mcq', d: 2, q: 'Manakah hipotesis yang ditulis dengan betul?', o: ['Adakah luas permukaan kain mempengaruhi kadar pengeringan?', 'Luas permukaan kain dan kadar pengeringan', 'Semakin besar luas permukaan kain, semakin cepat kain kering', 'Kain kering dengan cepat'], a: 2, e: 'Hipotesis mesti menyatakan hubungan antara pemboleh ubah dimanipulasikan dan bergerak balas. Pilihan pertama ialah soalan, kedua tiada hubungan dan keempat hanya satu pemerhatian.' },
        { id: 'b1n3q8', t: 'mcq', d: 2, q: 'Dalam eksperimen kesan gula terhadap pencairan ais, manakah ialah pemboleh ubah dimalarkan?', o: ['Jisim gula', 'Kadar pencairan ais', 'Jisim ais', 'Isi padu air yang terhasil'], a: 2, e: 'Jisim ais dikekalkan (cth: 200 g) supaya ujian adil. Jisim gula ialah dimanipulasikan dan kadar pencairan ais ialah bergerak balas.' },
        { id: 'b1n3q9', t: 'fill', d: 2, q: 'Pemboleh ubah dimanipulasikan diplot pada paksi yang mana dalam graf? (mengufuk / mencancang)', a: ['mengufuk', 'paksi mengufuk', 'paksi-x', 'paksi x', 'x'], e: 'Pemboleh ubah dimanipulasikan diplot pada paksi mengufuk (paksi-x); pemboleh ubah bergerak balas pada paksi mencancang (paksi-y).' },
        { id: 'b1n3q10', t: 'num', d: 2, q: '40.0 g garam ditambah ke dalam 50.0 cm<sup>3</sup> air pada 30.0 °C. Selepas dikacau, 12.5 g garam tidak larut. Berapakah jisim garam yang larut?', a: 27.5, tol: 0.05, unit: 'g', e: '40.0 g − 12.5 g = 27.5 g.', h: ['Jisim larut = jisim ditambah − jisim tidak larut.'] },
        { id: 'b1n3q11', t: 'mcq', d: 3, q: 'Seorang murid melarutkan 40 g garam dalam 50 cm<sup>3</sup> air pada 10 °C, tetapi menggunakan 100 cm<sup>3</sup> air pada 80 °C. Kesilapan beliau ialah tidak mengawal ...', o: ['pemboleh ubah dimanipulasikan', 'pemboleh ubah bergerak balas', 'isi padu air sebagai pemboleh ubah dimalarkan', 'tujuan eksperimen'], a: 2, e: 'Isi padu air patut dimalarkan. Jika isi padu berbeza, kita tidak dapat memastikan sama ada suhu atau isi padu air yang menyebabkan lebih banyak garam larut.' },
        { id: 'b1n3q12', t: 'mcq', d: 3, q: 'Dalam eksperimen kalium nitrat, jisim garam yang larut dalam 50 cm<sup>3</sup> air ialah 15 g pada 10 °C, 30 g pada 30 °C dan 40 g pada 80 °C. Manakah ialah kesimpulan yang paling lengkap bagi hipotesis "peningkatan suhu meningkatkan keterlarutan"?', o: ['Hipotesis diterima. Peningkatan suhu air meningkatkan keterlarutan garam dalam air.', 'Hipotesis ditolak. Garam larut dalam air.', 'Hipotesis diterima. Suhu ialah pemboleh ubah dimanipulasikan.', 'Hipotesis ditolak. Suhu 80 °C terlalu tinggi.'], a: 0, e: 'Jisim larut bertambah apabila suhu naik, jadi hipotesis diterima. Kesimpulan yang baik menyatakan penerimaan hipotesis dan mengulangi hubungan yang dikaji.' },
        { id: 'b1n3q13', t: 'mcq', d: 3, q: 'Antara ayat prosedur berikut, manakah ditulis dengan gaya yang betul bagi laporan eksperimen?', o: ['Air suling disukat dan dimasukkan ke dalam bikar oleh murid itu.', 'Sukat 50.0 cm<sup>3</sup> air suling dan masukkan ke dalam bikar.', 'Saya fikir kita perlu sukat air dahulu.', 'Air suling.'], a: 1, e: 'Prosedur ditulis sebagai langkah bernombor yang ringkas dan berurutan menggunakan kata kerja bentuk perintah, serta menyatakan kuantiti dan radas.' }
      ]
    },
    /* ---------------------------------------------------------------- */
    {
      id: 'b1n4', title: 'Radas Makmal dan Kaedah Mengukur', minutes: 8,
      goals: ['Padankan radas makmal lazim dengan kegunaannya.', 'Pilih radas yang sesuai mengikut ketepatan pengukuran.', 'Baca dan kendalikan buret, silinder penyukat, penimbang elektronik dan termometer dengan betul.'],
      learn: [
        { t: 'fig', src: 'f1_radas.webp', cap: 'Radas makmal yang lazim.' },
        { t: 'table', head: ['Radas', 'Kegunaan utama'], rows: [
          ['Tabung uji / tabung didih', 'Tindak balas atau memanaskan sedikit bahan; tabung didih lebih besar dan tahan haba'],
          ['Bikar', 'Mengisi, mencampur dan memanaskan larutan; bacaan isi padu hanya anggaran'],
          ['Kelalang kon', 'Menampung larutan semasa pentitratan; mengelakkan percikan'],
          ['Silinder penyukat', 'Menyukat isi padu cecair dengan agak tepat'],
          ['Kelalang volumetrik', 'Menyediakan larutan dengan isi padu tepat (tanda tera)'],
          ['Pipet dan buret', 'Menyukat atau mengeluarkan isi padu cecair dengan tepat, terutamanya dalam pentitratan'],
          ['Corong dan kertas turas', 'Penurasan: memisahkan pepejal tak larut daripada cecair'],
          ['Penunu Bunsen, tungku kaki tiga, kasa dawai', 'Memanaskan bahan; kasa dawai menyebarkan haba secara sekata'],
          ['Mangkuk pijar', 'Memanaskan pepejal pada suhu tinggi']
        ] },
        { t: 'key', h: 'Ketepatan isi padu (kurang tepat → lebih tepat): <b>bikar</b> → <b>silinder penyukat</b> → <b>buret, pipet dan kelalang volumetrik</b>. Pilih radas mengikut ketepatan yang diperlukan.' },
        { t: 'h', h: 'Kaedah mengukur' },
        { t: 'list', items: [
          '<b>Silinder penyukat, buret dan pipet</b>: letakkan mata sama aras dengan <b>meniskus</b> (permukaan cecair yang melengkung) dan baca pada dasar meniskus bagi cecair akueus.',
          '<b>Buret</b>: bacaan kepada dua tempat perpuluhan (cth: 23.45 cm<sup>3</sup>). Isi padu yang dikeluarkan = bacaan akhir − bacaan awal.',
          '<b>Penimbang elektronik</b>: letakkan bekas, tekan <b>tara</b> supaya bacaan sifar, kemudian tambah bahan dan baca. Atau tolak jisim bekas daripada jisim keseluruhan.',
          '<b>Termometer</b>: celupkan bebuli ke dalam cecair tanpa menyentuh dasar atau dinding bekas, kacau perlahan dan baca pada aras mata setelah bacaan stabil.'
        ] },
        { t: 'fig', src: 'f1_kaedahradas.webp', cap: 'Susunan radas bagi penurasan, penyulingan, pengumpulan gas, pentitratan, elektrolisis dan pemanasan pepejal.' },
        { t: 'table', head: ['Aktiviti', 'Perkara penting'], rows: [
          ['Pemanasan pepejal', 'Panaskan secara berperingkat; jangan halakan mulut tabung ke arah sesiapa; sejukkan sebelum menimbang'],
          ['Penyulingan', 'Memisahkan cecair mengikut takat didih; air sejuk masuk dari <b>bawah</b> kondenser'],
          ['Pentitratan', 'Ulang sehingga sekurang-kurangnya dua bacaan berbeza tidak lebih 0.05 cm<sup>3</sup>'],
          ['Ujian gas oksigen', 'Kayu uji berbara menyala semula'],
          ['Ujian gas hidrogen', 'Kayu uji bernyala menghasilkan bunyi "pop"']
        ] },
        { t: 'warn', h: 'Jangan guna bikar untuk mengukur isi padu dengan tepat, dan jangan guna silinder penyukat untuk menyukat 25.0 cm<sup>3</sup> alkali dalam pentitratan. Pentitratan memerlukan pipet dan buret.' }
      ],
      example: {
        title: 'Contoh: bacaan buret dan purata isi padu',
        problem: 'Dalam satu pentitratan, bacaan awal buret ialah 1.20 cm<sup>3</sup> dan bacaan akhir ialah 26.45 cm<sup>3</sup>. Berapakah isi padu asid yang digunakan?',
        steps: ['Isi padu = bacaan akhir − bacaan awal.', '26.45 − 1.20 = 25.25.', 'Jawapan: 25.25 cm<sup>3</sup>. Ulang pentitratan sehingga dua bacaan berbeza tidak lebih 0.05 cm<sup>3</sup> untuk mendapat bacaan jitu.']
      },
      questions: [
        { id: 'b1n4q1', t: 'mcq', d: 1, q: 'Radas yang digunakan untuk menyediakan larutan dengan isi padu yang tepat ialah ...', o: ['bikar', 'kelalang volumetrik', 'kelalang kon', 'tabung uji'], a: 1, e: 'Kelalang volumetrik mempunyai tanda tera untuk isi padu tepat. Bikar hanya memberi anggaran dan kelalang kon digunakan untuk menampung larutan.' },
        { id: 'b1n4q2', t: 'mcq', d: 1, q: 'Dalam pentitratan, larutan dalam kelalang kon dititrat dengan larutan daripada ...', o: ['corong', 'buret', 'mangkuk pijar', 'kasa dawai'], a: 1, e: 'Buret mengeluarkan isi padu larutan dengan tepat semasa pentitratan.' },
        { id: 'b1n4q3', t: 'tf', d: 1, q: 'Bikar sesuai digunakan untuk mengukur isi padu cecair dengan tepat.', a: false, e: 'Bacaan isi padu pada bikar hanya anggaran. Gunakan silinder penyukat, pipet atau buret untuk ketepatan lebih tinggi.' },
        { id: 'b1n4q4', t: 'match', d: 1, q: 'Padankan radas dengan kegunaannya.', pairs: [['Kasa dawai', 'Menyebarkan haba secara sekata'], ['Mangkuk pijar', 'Memanaskan pepejal pada suhu tinggi'], ['Corong dan kertas turas', 'Memisahkan pepejal tak larut daripada cecair'], ['Kelalang kon', 'Menampung larutan semasa pentitratan']], e: 'Setiap radas mempunyai fungsi khusus seperti dalam jadual radas.' },
        { id: 'b1n4q5', t: 'order', d: 1, q: 'Susun langkah menimbang pepejal menggunakan penimbang elektronik.', items: ['Letakkan bekas kosong pada penimbang', 'Tekan butang tara supaya bacaan menjadi sifar', 'Tambah pepejal ke dalam bekas', 'Baca dan catat jisim pepejal'], e: 'Tara membuang jisim bekas, jadi bacaan akhir ialah jisim pepejal sahaja.' },
        { id: 'b1n4q6', t: 'mcq', d: 2, q: 'Bagaimanakah bacaan isi padu cecair akueus dalam silinder penyukat diambil dengan betul?', o: ['Mata lebih tinggi daripada permukaan, baca puncak meniskus', 'Mata sama aras dengan meniskus, baca pada dasar meniskus', 'Mata lebih rendah daripada permukaan, baca dasar meniskus', 'Mata sama aras, baca tepi bekas'], a: 1, e: 'Mata mesti sama aras dengan meniskus untuk mengelakkan ralat pandangan, dan bacaan diambil pada dasar meniskus.' },
        { id: 'b1n4q7', t: 'fill', d: 2, q: 'Namakan radas yang digunakan untuk memanaskan pepejal pada suhu tinggi.', a: ['mangkuk pijar', 'mangkuk penyejat'], e: 'Mangkuk pijar digunakan untuk memanaskan pepejal pada suhu tinggi.' },
        { id: 'b1n4q8', t: 'num', d: 2, q: 'Dalam satu pentitratan, bacaan awal buret ialah 1.20 cm<sup>3</sup> dan bacaan akhir ialah 26.45 cm<sup>3</sup>. Hitung isi padu larutan yang dikeluarkan.', a: 25.25, tol: 0.01, unit: 'cm³', e: '26.45 − 1.20 = 25.25 cm<sup>3</sup>.', h: ['Isi padu = bacaan akhir − bacaan awal.'] },
        { id: 'b1n4q9', t: 'mcq', d: 2, q: 'Bagaimanakah gas hidrogen diuji?', o: ['Kayu uji berbara menyala semula', 'Kayu uji bernyala menghasilkan bunyi "pop"', 'Kertas litmus biru bertukar merah', 'Air kapur menjadi keruh'], a: 1, e: 'Kayu uji bernyala di mulut tabung menghasilkan bunyi "pop" bagi hidrogen. Pilihan pertama ialah ujian oksigen.' },
        { id: 'b1n4q10', t: 'num', d: 3, q: 'Empat bacaan titratan ialah 24.10, 23.80, 23.85 dan 23.80 cm<sup>3</sup>. Hitung purata isi padu daripada bacaan yang perbezaannya tidak melebihi 0.05 cm<sup>3</sup> (dua dp).', a: 23.82, tol: 0.02, unit: 'cm³', e: 'Bacaan 24.10 terlalu jauh daripada yang lain, jadi diketepikan. Tiga bacaan lain berbeza tidak lebih 0.05: (23.80 + 23.85 + 23.80) ÷ 3 = 23.82 cm<sup>3</sup>.', h: ['Tentukan bacaan yang berbeza lebih 0.05 daripada yang lain dan ketepikannya.'] },
        { id: 'b1n4q11', t: 'mcq', d: 3, q: 'Seorang murid perlu mengambil 25.0 cm<sup>3</sup> larutan natrium hidroksida dengan tepat untuk pentitratan. Radas yang paling sesuai ialah ...', o: ['bikar 50 cm<sup>3</sup>', 'silinder penyukat 50 cm<sup>3</sup>', 'pipet 25 cm<sup>3</sup>', 'tabung didih'], a: 2, e: 'Pentitratan memerlukan isi padu yang tepat, jadi pipet 25 cm<sup>3</sup> dipilih. Bikar kurang tepat dan silinder penyukat kurang tepat berbanding pipet.' },
        { id: 'b1n4q12', t: 'mcq', d: 3, q: 'Seorang murid menyuling campuran dan memasukkan air sejuk ke dalam kondenser dari bahagian <b>atas</b>. Apakah akibatnya dan bagaimana membetulkannya?', o: ['Tiada masalah; arah air tidak penting', 'Kondenser mungkin tidak penuh dengan air sejuk; air patut masuk dari bawah', 'Air kondenser akan mendidih; air patut masuk dari atas', 'Bahan sulingan tidak boleh terbentuk; guna kasa dawai'], a: 1, e: 'Air sejuk mesti masuk dari bawah supaya kondenser penuh dan penyejukan berkesan. Jika dari atas, air mengalir turun dan kondenser tidak penuh.' },
        { id: 'b1n4q13', t: 'mcq', d: 3, q: 'Antara pernyataan berikut tentang penggunaan termometer, manakah <b>salah</b>?', o: ['Bebuli termometer dicelupkan dalam cecair', 'Bebuli menyentuh dasar bikar yang dipanaskan', 'Bacaan diambil pada aras mata', 'Cecair dikacau perlahan sebelum bacaan diambil'], a: 1, e: 'Bebuli yang menyentuh dasar bikar mengukur suhu dasar yang dipanaskan, bukan suhu cecair, jadi bacaan menjadi tidak tepat.' }
      ]
    },
    /* ---------------------------------------------------------------- */
    {
      id: 'b1n5', title: 'Keselamatan Makmal', minutes: 9,
      goals: ['Kenal pasti simbol bahaya, alat pelindung diri dan peralatan keselamatan.', 'Terangkan cara menyimpan dan melupuskan bahan kimia.', 'Nyatakan tindakan apabila berlaku tumpahan bahan kimia atau merkuri.'],
      learn: [
        { t: 'p', h: 'Makmal ialah tempat penting untuk belajar kimia, tetapi juga tempat yang berbahaya. Peraturan dan langkah keselamatan mesti dipatuhi.' },
        { t: 'list', items: [
          'Jangan masuk tanpa kebenaran guru. Jangan bawa makanan atau minuman, dan jangan makan, minum atau berlari.',
          'Jangan rasa atau hidu bahan kimia. Baca label dan simbol pada botol reagen.',
          'Jangan halakan mulut tabung didih ke arah sesiapa. Ikat rambut dan jauhkan bahan kimia daripada api.',
          'Sebelum keluar: tutup air, gas dan elektrik, bersihkan radas, lupuskan sisa mengikut arahan guru dan basuh tangan.'
        ] },
        { t: 'fig', src: 'f1_simbol.webp', cap: 'Simbol bahaya bahan kimia.' },
        { t: 'p', h: 'Sembilan simbol bahaya: mudah meletup, mudah terbakar, pengoksida, mengakis, beracun, membahayakan kesihatan, merengsa, gas bertekanan dan membahayakan persekitaran. <b>CSDS</b> (Chemical Safety Data Sheet) ialah helaian data tentang keracunan, pengurusan risiko, penyimpanan dan tindakan semasa kecemasan.' },
        { t: 'table', head: ['Alat pelindung diri / peralatan', 'Fungsi'], rows: [
          ['Kaca mata keselamatan', 'Mengelakkan debu atau percikan bahan kimia terkena mata'],
          ['Sarung tangan', 'Melindungi tangan daripada tercedera, bahan kimia atau jangkitan'],
          ['Baju makmal', 'Melindungi badan dan pakaian daripada asid, alkali dan pelarut organik'],
          ['Pancuran air', 'Membasuh badan atau memadamkan api pada badan'],
          ['Eyewash', 'Membasuh mata yang terkena bahan kimia'],
          ['Kebuk wasap', 'Eksperimen yang membebaskan wasap beracun, mudah terbakar atau berbau sengit (cth: klorin, ammonia, bromin)']
        ] },
        { t: 'h', h: 'Penyimpanan' },
        { t: 'table', head: ['Bahan', 'Cara penyimpanan', 'Sebab'], rows: [
          ['Li, Na, K', 'Dalam minyak parafin', 'Elak tindak balas dengan air dan udara'],
          ['Hidrokarbon, pelarut organik', 'Tempat teduh, jauh daripada haba', 'Meruap dan mudah terbakar'],
          ['Hidrogen peroksida, AgNO<sub>3</sub>, bromin, asid nitrik pekat', 'Botol gelap', 'Diuraikan oleh cahaya'],
          ['Bahan pH &lt; 5 atau pH &gt; 9', 'Kabinet khas dikunci', 'Mengakis']
        ] },
        { t: 'h', h: 'Pelupusan' },
        { t: 'p', h: 'Sisa kaca dan getah dibuang ke bekas khas. Asid pekat, alkali kuat dan pelarut organik tidak boleh dibuang ke singki; masukkan ke bekas bertutup dan berlabel. Hidrogen peroksida berkepekatan rendah boleh dituang ke singki. Bahan toksik dan logam berat mengikut prosedur khas.' },
        { t: 'key', h: '<b>Tumpahan merkuri</b>: (1) maklumkan guru atau pembantu makmal, (2) jadikan kawasan larangan, (3) taburkan <b>serbuk sulfur</b>, (4) hubungi Jabatan Bomba dan Penyelamat.' },
        { t: 'warn', h: 'Jangan sapu, sedut atau sentuh merkuri yang tumpah; wapnya beracun dan boleh diserap melalui kulit. Jangan juga jawab "buang ke singki" untuk semua sisa kimia.' }
      ],
      example: {
        title: 'Contoh: mengurus sisa makmal',
        problem: 'Sisa berikut terdapat di makmal: kelalang kon pecah, bromin dan asid pekat. Terangkan cara mengendalikan setiap satu.',
        steps: ['Kelalang kon pecah ialah sisa pepejal: buang ke bekas khas.', 'Bromin meruap dan diuraikan cahaya: simpan dalam bekas bertutup, jauh daripada cahaya dan haba.', 'Asid pekat bersifat mengakis: masukkan ke bekas bertutup yang berlabel dan lupuskan; jangan buang ke singki.', 'Jawapan: setiap sisa diasingkan mengikut jenis dan tidak dibuang terus ke singki atau tong sampah biasa.']
      },
      questions: [
        { id: 'b1n5q1', t: 'mcq', d: 1, q: 'Peralatan yang digunakan untuk membasuh mata yang terkena bahan kimia ialah ...', o: ['pancuran air', 'kebuk wasap', 'eyewash', 'alat pemadam kebakaran'], a: 2, e: 'Eyewash digunakan khusus untuk membasuh mata. Pancuran air untuk badan.' },
        { id: 'b1n5q2', t: 'tf', d: 1, q: 'Wasap merkuri beracun dan merkuri boleh diserap melalui kulit.', a: true, e: 'Merkuri meruap pada suhu bilik; wapnya beracun dan ia boleh diserap melalui kulit, maka jangan disentuh.' },
        { id: 'b1n5q3', t: 'mcq', d: 1, q: 'Natrium disimpan dalam minyak parafin kerana ...', o: ['natrium tidak larut dalam air', 'natrium bertindak balas dengan air dan udara', 'minyak parafin menyejukkan natrium', 'natrium diuraikan oleh cahaya'], a: 1, e: 'Logam reaktif seperti Li, Na dan K bertindak balas dengan air dan udara, jadi diasingkan dalam minyak parafin.' },
        { id: 'b1n5q4', t: 'match', d: 1, q: 'Padankan alat pelindung diri dengan fungsinya.', pairs: [['Kaca mata keselamatan', 'Melindungi mata daripada debu atau percikan'], ['Sarung tangan', 'Melindungi tangan daripada tercedera dan bahan kimia'], ['Baju makmal', 'Melindungi badan dan pakaian daripada tumpahan'], ['Topeng muka', 'Melindungi pernafasan daripada serbuk atau wasap']], e: 'Setiap alat melindungi bahagian badan yang berlainan.' },
        { id: 'b1n5q5', t: 'mcq', d: 2, q: 'Simbol bahaya yang sesuai untuk botol asid sulfurik pekat ialah ...', o: ['mudah terbakar', 'mengakis', 'pengoksida', 'gas bertekanan'], a: 1, e: 'Asid sulfurik pekat merosakkan kulit dan logam, jadi ia berlabel mengakis.' },
        { id: 'b1n5q6', t: 'mcq', d: 2, q: 'Mengapakah hidrogen peroksida dan argentum nitrat disimpan dalam botol gelap?', o: ['Supaya tidak mudah pecah', 'Kerana ia diuraikan oleh cahaya', 'Supaya tidak meruap', 'Kerana ia bertindak balas dengan udara'], a: 1, e: 'Bahan yang senang terurai oleh cahaya disimpan dalam botol gelap.' },
        { id: 'b1n5q7', t: 'fill', d: 2, q: 'Namakan bahan yang ditaburkan pada tumpahan merkuri.', a: ['serbuk sulfur', 'sulfur'], e: 'Serbuk sulfur ditaburkan untuk menutup tumpahan merkuri.' },
        { id: 'b1n5q8', t: 'fill', d: 2, q: 'Eksperimen yang membebaskan gas klorin yang beracun dan berbau sengit perlu dijalankan di dalam ...', a: ['kebuk wasap', 'kebuk asap'], e: 'Kebuk wasap direka khas untuk eksperimen yang membebaskan wasap beracun, mudah terbakar atau berbau sengit.' },
        { id: 'b1n5q9', t: 'order', d: 2, q: 'Susun langkah yang betul apabila merkuri daripada termometer yang pecah tumpah.', items: ['Maklumkan guru atau pembantu makmal', 'Jadikan kawasan tumpahan kawasan larangan', 'Taburkan serbuk sulfur', 'Hubungi Jabatan Bomba dan Penyelamat'], e: 'Maklumkan dahulu, sekat kawasan, tutup tumpahan dengan sulfur, kemudian hubungi bomba.' },
        { id: 'b1n5q10', t: 'mcq', d: 2, q: 'Mengapakah pelarut organik seperti etanol tidak boleh dibuang ke dalam singki?', o: ['Ia membuat singki berwarna', 'Ia toksik, meruap dan mudah terbakar', 'Ia terlalu mahal', 'Ia tidak larut dalam air'], a: 1, e: 'Pelarut organik toksik, meruap dan mudah terbakar. Ia disimpan dalam bekas khas.' },
        { id: 'b1n5q11', t: 'mcq', d: 3, q: 'Seorang murid mengumpul merkuri yang tumpah dengan penyapu dan membuangnya ke dalam tong sampah. Apakah kesilapan utama?', o: ['Dia tidak memakai topeng warna', 'Dia tidak menaburkan serbuk sulfur dan memaklumkan guru; wap merkuri beracun', 'Dia terlalu cepat membersihkan', 'Dia tidak menggunakan air'], a: 1, e: 'Merkuri tidak boleh disapu atau dibuang terus. Langkah betul ialah memaklumkan guru, mengasingkan kawasan, menaburkan sulfur dan menghubungi bomba.' },
        { id: 'b1n5q12', t: 'mcq', d: 3, q: 'Seorang murid menuang asid pekat sisa terus ke dalam singki. Alasan yang menjadikan tindakan ini salah ialah ...', o: ['singki perlu dibasuh dengan sabun', 'asid kuat merosakkan singki, membebaskan haba dan gas toksik serta mencemarkan alam sekitar', 'asid pekat tidak boleh bercampur dengan air', 'singki tidak sesuai untuk bahan cecair'], a: 1, e: 'Asid kuat boleh merosakkan singki, membebaskan haba dan gas toksik, dan mencemarkan alam sekitar. Ia dimasukkan ke bekas bertutup berlabel.' },
        { id: 'b1n5q13', t: 'mcq', d: 3, q: 'Manakah kombinasi penyimpanan yang betul?', o: ['Kalium dalam air; bromin dalam botol lutsinar', 'Natrium dalam minyak parafin; hidrogen peroksida dalam botol gelap', 'Etanol dekat api; natrium dalam udara', 'Asid pekat dalam kabinet terbuka; kalium dalam minyak tanah'], a: 1, e: 'Natrium disimpan dalam minyak parafin dan hidrogen peroksida dalam botol gelap. Kalium bertindak balas dengan air; etanol mudah terbakar; asid pekat disimpan dalam kabinet khas yang dikunci.' }
      ]
    }
  ]
};

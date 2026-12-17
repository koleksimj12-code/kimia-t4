window.KIMIA = window.KIMIA || { chapters: {} };
window.KIMIA.extra = window.KIMIA.extra || {};
window.KIMIA.extra.bab7 = {
  mistakes: [
    {w:'Mangkin menambah kuantiti hasil.', r:'Mangkin hanya mengubah kadar. Jisim bahan dan isi padu akhir hasil tetap sama; graf lebih curam tetapi mencapai paras yang sama.'},
    {w:'Suhu tinggi menurunkan tenaga pengaktifan.', r:'E<sub>a</sub> tidak berubah dengan suhu. Suhu menambah tenaga kinetik, jadi lebih banyak zarah mempunyai tenaga ≥ E<sub>a</sub>. Hanya mangkin menurunkan E<sub>a</sub>.'},
    {w:'Kepekatan lebih tinggi menaikkan tenaga kinetik zarah.', r:'Kepekatan menambah bilangan zarah per unit isi padu. Frekuensi perlanggaran dan perlanggaran berkesan meningkat; tenaga kinetik tidak berubah.'},
    {w:'Semua perlanggaran menghasilkan tindak balas.', r:'Hanya perlanggaran berkesan: tenaga ≥ E<sub>a</sub> dan orientasi yang betul.'},
    {w:'Mangkin mengubah ΔH tindak balas.', r:'Aras tenaga bahan tindak balas dan hasil tidak berubah, maka ΔH sama. Hanya puncak E<sub>a</sub> menjadi lebih rendah.'},
    {w:'Kadar purata sama dengan kadar pada masa tertentu.', r:'Kadar purata = jumlah perubahan ÷ jumlah masa. Kadar pada masa tertentu = kecerunan tangen pada titik itu.'},
    {w:'Masa lebih singkat bermakna kadar lebih rendah.', r:'Kadar berkadar songsang dengan masa (1 ÷ masa). Masa singkat bermakna kadar tinggi.'},
    {w:'Memilih "masa" sebagai pemboleh ubah dimanipulasikan dalam eksperimen tiosulfat.', r:'Faktor yang diubah (suhu atau kepekatan) ialah dimanipulasikan. Masa tanda "X" hilang ialah bergerak balas.'},
    {w:'Serbuk lebih pantas kerana jisimnya lebih banyak atau E<sub>a</sub> lebih rendah.', r:'Jisim dimalarkan. Saiz kecil menambah jumlah luas permukaan terdedah, maka perlanggaran lebih kerap. E<sub>a</sub> tidak berubah.'}
  ],
  sheet: {
    terms: [
      ['Kadar tindak balas', 'Perubahan kuantiti bahan tindak balas atau hasil per unit masa.'],
      ['Kadar purata', 'Jumlah perubahan kuantiti dibahagi jumlah masa.'],
      ['Kadar pada masa tertentu', 'Kecerunan tangen pada satu titik pada lengkung kuantiti lawan masa.'],
      ['Kadar awal', 'Kadar pada masa sifar; kecerunan tangen di permulaan lengkung.'],
      ['Pemboleh ubah dimanipulasikan', 'Faktor yang sengaja diubah dalam eksperimen.'],
      ['Pemboleh ubah bergerak balas', 'Kuantiti yang diukur dan bergantung pada faktor yang diubah.'],
      ['Pemboleh ubah dimalarkan', 'Faktor yang dikekalkan sama supaya ujian adil.'],
      ['Jumlah luas permukaan terdedah', 'Luas permukaan zarah pepejal yang boleh dilanggar; bertambah apabila saiz mengecil.'],
      ['Kepekatan', 'Bilangan zarah per unit isi padu; lebih tinggi bermakna perlanggaran lebih kerap.'],
      ['Mangkin', 'Bahan yang mengubah kadar tetapi tidak berubah secara kimia pada akhir tindak balas.'],
      ['Enzim', 'Mangkin biologi (protein); ternyahasli pada suhu terlalu tinggi.'],
      ['Teori perlanggaran', 'Tindak balas berlaku apabila zarah mengalami perlanggaran berkesan.'],
      ['Perlanggaran berkesan', 'Perlanggaran dengan tenaga ≥ E<sub>a</sub> dan orientasi yang betul.'],
      ['Tenaga pengaktifan (E<sub>a</sub>)', 'Tenaga minimum yang diperlukan zarah supaya perlanggaran menghasilkan tindak balas.'],
      ['Frekuensi perlanggaran', 'Bilangan perlanggaran per unit masa.'],
      ['Profil tenaga', 'Gambar rajah aras tenaga lawan lintasan tindak balas, menunjukkan E<sub>a</sub> dan ΔH.'],
      ['Eksotermik', 'Haba dibebaskan; tenaga hasil lebih rendah; ΔH negatif.'],
      ['Endotermik', 'Haba diserap; tenaga hasil lebih tinggi; ΔH positif.']
    ],
    formulas: [
      ['Kadar purata', 'Δkuantiti ÷ Δmasa', 'cth. cm<sup>3</sup> min<sup>-1</sup>'],
      ['Unit kadar', 'g s<sup>-1</sup>, cm<sup>3</sup> s<sup>-1</sup>, mol dm<sup>-3</sup> s<sup>-1</sup>', 'mesti ada "per masa"'],
      ['Kadar daripada masa', 'kadar ∝ 1 ÷ masa', 'masa separuh → kadar dua kali'],
      ['Kadar pada masa tertentu', 'kecerunan tangen = ΔV ÷ Δt', 'lukis tangen pada titik itu'],
      ['Perubahan dalam selang', '(V<sub>2</sub> − V<sub>1</sub>) ÷ (t<sub>2</sub> − t<sub>1</sub>)', 'bukan V<sub>2</sub> ÷ t<sub>2</sub>'],
      ['Tindak balas eksotermik', 'ΔH = H<sub>hasil</sub> − H<sub>bahan</sub> &lt; 0', 'hasil lebih rendah'],
      ['Graf 1 ÷ masa lawan kepekatan', 'garis lurus melalui asalan', 'kadar ∝ kepekatan']
    ],
    tables: [
      {title:'Ringkasan faktor dan sebab', head:['Faktor','Zarah per unit isi padu / tenaga','Kesan pada kadar','E<sub>a</sub>'],
       rows:[
         ['Saiz lebih kecil','Luas permukaan terdedah lebih besar','Meningkat','Tetap'],
         ['Kepekatan lebih tinggi','Lebih banyak zarah per unit isi padu','Meningkat','Tetap'],
         ['Tekanan gas lebih tinggi','Gas termampat, kepekatan naik','Meningkat','Tetap'],
         ['Suhu lebih tinggi','Tenaga kinetik naik','Meningkat','Tetap'],
         ['Mangkin','Lintasan alternatif','Meningkat','Menurun']
       ]}
    ],
    tips: [
      'Terangkan faktor dengan ayat penuh: zarah per unit isi padu → frekuensi perlanggaran → frekuensi perlanggaran berkesan → kadar meningkat.',
      'Bezakan sebab suhu (tenaga kinetik) daripada sebab mangkin (E<sub>a</sub> menurun) dan kepekatan (zarah per unit isi padu).',
      'Dalam graf, kecerunan = kadar; lengkung yang mendatar bermakna tindak balas telah tamat. Lukis tangen dengan pembaris.',
      'Sertakan unit pada setiap jawapan kadar dan nyatakan pemboleh ubah dimanipulasikan, bergerak balas dan dimalarkan.'
    ]
  },
  why: {
    'b7n1q1': ['Ini kuantiti hasil, bukan kadar; kadar mesti dikaitkan dengan masa.', null, 'Masa memanaskan bukan takrif kadar; kadar ialah perubahan kuantiti per masa.', 'Tenaga yang dibebaskan ialah haba tindak balas (ΔH), bukan kadar.'],
    'b7n1q3': ['g s<sup>-1</sup> ialah jisim per masa, maka sah sebagai unit kadar.', 'cm<sup>3</sup> min<sup>-1</sup> ialah isi padu per masa, maka sah sebagai unit kadar.', 'mol dm<sup>-3</sup> s<sup>-1</sup> ialah perubahan kepekatan per masa, maka sah sebagai unit kadar.', null],
    'b7n1q5': ['CaCO<sub>3</sub> ialah pepejal tidak larut dalam air dan melarut bukan sebab jisim berkurang.', null, 'Asid nitrik tidak tersejat dengan ketara pada suhu bilik; jisim hilang kerana gas CO<sub>2</sub>.', 'Hukum keabadian jisim berlaku; jisim hanya berpindah ke udara sebagai gas.'],
    'b7n1q6': [null, 'Termometer mengukur suhu, bukan isi padu gas hidrogen.', 'Litmus hanya menguji sifat asid atau alkali, tidak mengukur isi padu gas.', 'Penitis dan silinder mengukur isi padu cecair, bukan gas yang terbebas.'],
    'b7n1q10': ['Jisim yang berkurang cepat pada mulanya menunjukkan kadar tinggi di awal, bukan perlahan.', null, 'Bacaan tetap menunjukkan tiada gas terhasil lagi, bukan kerosakan alat.', 'Kadar menurun hingga sifar kerana jisim berhenti berubah, jadi ia tidak malar.'],
    'b7n1q11': [null, 'Nisbah ini menterbalikkan jawapan; masa P lebih singkat, maka kadar P lebih tinggi daripada Q.', '5 : 1 ialah nisbah yang salah; nisbah masa 50 : 20 hanya memberi 2.5 : 1, bukan 5 : 1.', 'Masa berbeza (20 s lawan 50 s), maka kadar tidak sama.'],
    'b7n2q1': ['Ini takrif kadar pada masa tertentu, bukan kadar purata.', null, 'Isi padu akhir ialah kuantiti hasil, bukan kadar yang melibatkan masa.', 'Masa permulaan bukan takrif kadar purata.'],
    'b7n2q2': ['Bacaan paksi-y hanya memberi isi padu pada masa itu, bukan kadar.', null, 'Luas di bawah lengkung bukan kadar; kadar ialah kecerunan.', 'Masa maksimum pada paksi-x hanya menunjukkan bila tindak balas tamat.'],
    'b7n2q6': [null, '63 ialah isi padu pada minit ke-5, bukan perubahan antara dua minit itu.', '12.6 ialah 63 ÷ 5 iaitu kadar purata dari awal, bukan kadar antara minit ke-4 dan ke-5.', '121 diperoleh dengan menambah 63 + 58; kadar memerlukan penolakan, bukan penambahan.'],
    'b7n2q8': ['Kecerunan berkurang kerana kepekatan menurun, bukan kerana suhu menurun.', null, 'Mangkin tidak digunakan habis, dan tindak balas ini tiada mangkin.', 'Isi padu gas bertambah, tetapi itu bukan sebab kecerunan menurun.'],
    'b7n2q11': ['Nisbah 2 tidak menepati data; kadar minit pertama 25 dan minit keenam 5, maka nisbahnya 5, bukan 2.', 'Nisbah 3 ialah kadar minit kedua (15) ÷ minit keenam (5), bukan minit pertama.', null, 'Nisbah 8 ialah 40 ÷ 5, iaitu menggunakan isi padu terkumpul pada minit ke-2 bukan perubahan minit pertama.'],
    'b7n3q1': ['Serbuk tidak lebih panas; suhu dimalarkan dalam ujian adil.', null, 'Jisim dimalarkan, jadi bukan jisim yang menyebabkan kadar lebih tinggi.', 'Zink yang sama ialah bahan tindak balas, bukan mangkin, walaupun bersaiz kecil.'],
    'b7n3q3': ['Masa tanda "X" hilang ialah pemboleh ubah bergerak balas, bukan dimanipulasikan.', null, 'Kepekatan tiosulfat dimalarkan apabila suhu yang diubah.', 'Isi padu asid dimalarkan; hanya suhu yang diubah.'],
    'b7n3q7': ['Serbuk menambah kadar tanpa menukar jumlah gas, maka ia mungkin sebab.', 'Suhu tinggi menambah kadar tanpa mengubah jumlah gas, maka ia mungkin sebab.', 'HCl lebih pekat menaikkan kadar; jika CaCO<sub>3</sub> terhad, isi padu akhir sama, maka ia mungkin sebab.', null],
    'b7n3q8': ['Larutan mengandungi zarah (ion atau molekul); masalahnya cecair tidak termampat.', null, 'Larutan tidak berada pada tekanan sifar; tekanan tidak mengubah kepekatan cecair.', 'Tekanan tidak berkaitan dengan mangkin; ia hanya mempengaruhi gas.'],
    'b7n3q9': ['Kadar berkadar terus dengan kepekatan, maka graf bukan lengkung menurun.', null, 'Garis mendatar bermakna kadar tidak bergantung kepada kepekatan, yang tidak benar.', 'Pintasan positif menunjukkan kadar tidak sifar pada kepekatan sifar; sebenarnya garis melalui asalan.'],
    'b7n3q11': ['Suhu malar, maka tenaga kinetik zarah tidak berubah.', 'E<sub>a</sub> hanya berubah dengan mangkin, bukan dengan isi padu bekas.', null, 'Jumlah zarah tidak berubah; yang bertambah ialah zarah per unit isi padu.'],
    'b7n3q12': ['Tablet II dan III memberi masa sama pada isi padu berbeza, maka isi padu tidak mempengaruhi kadar.', null, 'Masa sama (60 s) bermakna kadar sama, maka III tidak lebih reaktif.', 'Masa berbeza (120, 60, 30 s), maka kadar tidak sama.'],
    'b7n4q1': ['Mangkin tidak digunakan habis dan tidak menambah hasil.', null, 'Mangkin tidak menurunkan suhu; ia menyediakan lintasan E<sub>a</sub> lebih rendah.', 'Mangkin kebiasaannya mempercepat tindak balas, dan "hanya memperlahankan" ialah perencat.'],
    'b7n4q4': ['Kuantiti hasil ditentukan oleh jisim bahan tindak balas, bukan mangkin.', null, 'Persamaan kimia tidak berubah dengan penambahan mangkin.', 'Jenis bahan tindak balas tetap sama; mangkin tidak menggantikannya.'],
    'b7n4q5': ['Litmus biru menjadi merah menunjukkan gas berasid, bukan oksigen.', null, 'Air kapur keruh ialah ujian untuk CO<sub>2</sub>.', 'Bunyi "pop" dengan kayu uji menyala ialah ujian untuk H<sub>2</sub>.'],
    'b7n4q6': ['Jika bertindak balas sepenuhnya, jisimnya akan berkurang; ia kekal 0.5 g.', null, 'Mangkin tidak mengubah jisim H<sub>2</sub>O<sub>2</sub>; jisim itu berubah kerana penguraian.', 'Jisim yang kekal bermakna MnO<sub>2</sub> bukan hasil dan tidak terbentuk sebagai bahan baharu.'],
    'b7n4q8': ['Fe mengambil masa paling lama (200 s), jadi paling kurang berkesan.', 'CuO (90 s) lebih perlahan daripada MnO<sub>2</sub> (40 s), jadi bukan paling berkesan.', null, 'Masa berbeza (40, 90, 200 s), maka keberkesanan tidak sama.'],
    'b7n4q9': ['Mangkin tidak menambah kuantiti hasil, maka isi padu akhir tidak lebih tinggi.', null, 'Mangkin menaikkan kadar, jadi lengkung lebih curam, bukan kurang curam.', 'Graf berbeza kerana kadar meningkat dengan mangkin.'],
    'b7n4q10': ['Ammonia terbentuk pada 350 °C malah lebih banyak; masalahnya kadar terlalu perlahan.', null, 'Mangkin tidak mengubah peratusan hasil pada keseimbangan; ia hanya mempercepat tindak balas.', 'Tindak balas eksotermik, jadi suhu tinggi mengurangkan peratusan ammonia pada keseimbangan.'],
    'b7n4q13': ['Enzim ialah mangkin biologi (protein), bukan mangkin tidak organik.', null, 'Suhu tidak mengubah E<sub>a</sub> enzim; suhu tinggi merosakkan struktur protein.', 'Enzim tidak "habis" dengan air; ia ternyahasli oleh haba.'],
    'b7n5q1': ['Tenaga yang dibebaskan ialah haba tindak balas, bukan E<sub>a</sub>.', null, 'Tenaga kinetik purata zarah bukan E<sub>a</sub>; E<sub>a</sub> ialah tenaga minimum tertentu.', 'Perbezaan tenaga bahan tindak balas dan hasil ialah ΔH, bukan E<sub>a</sub>.'],
    'b7n5q4': ['Suhu dan tekanan hanya mempengaruhi kadar; bukan syarat perlanggaran berkesan.', null, 'Mangkin dan kepekatan tinggi menaikkan kadar tetapi bukan syarat perlanggaran berkesan.', 'Jisim dan halaju sama tidak menjamin tenaga cukup dan orientasi betul.'],
    'b7n5q5': ['Hasil lebih tinggi daripada bahan tindak balas ialah profil endotermik.', null, 'Tenaga sama bermakna ΔH = 0, bukan eksotermik.', 'Semua tindak balas mempunyai puncak E<sub>a</sub>, termasuk yang eksotermik.'],
    'b7n5q6': ['ΔH tidak berubah kerana aras bahan dan hasil sama.', null, 'Mangkin menurunkan E<sub>a</sub>, bukan meningkatkannya.', 'Aras hasil tetap; hanya puncak menjadi lebih rendah.'],
    'b7n5q7': ['Suhu tidak menurunkan E<sub>a</sub>; hanya mangkin boleh berbuat demikian.', null, 'Bilangan zarah tidak bertambah dengan suhu; tenaga kinetik yang bertambah.', 'Orientasi tidak bertambah baik dengan suhu; yang bertambah ialah tenaga.'],
    'b7n5q11': ['Ini sebab suhu, bukan kepekatan; kepekatan tidak mengubah tenaga kinetik.', null, 'E<sub>a</sub> menurun hanya dengan mangkin, bukan kepekatan.', 'Kepekatan tidak mempengaruhi orientasi zarah.'],
    'b7n5q12': ['Serbuk dan ketulan zink sama, maka E<sub>a</sub> sama.', null, 'Tenaga kinetik bergantung pada suhu, bukan saiz.', 'Zink yang lebih ringan tidak menjelaskan kadar; faktornya ialah luas permukaan terdedah.']
  }
};

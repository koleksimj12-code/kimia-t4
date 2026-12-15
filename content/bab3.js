window.KIMIA = window.KIMIA || { chapters: {} };
window.KIMIA.chapters.bab3 = {
  id: 'bab3', no: 3,
  title: 'Konsep Mol, Formula dan Persamaan Kimia',
  blurb: 'Menukar antara jisim, bilangan zarah dan isi padu gas menggunakan mol, serta menulis formula dan persamaan kimia.',
  nodes: [
    {
      id: 'b3n1', title: 'Jisim Atom Relatif dan Jisim Molekul Relatif', minutes: 7,
      goals: ['Takrifkan jisim atom relatif (JAR) dan jisim molekul relatif (JMR).', 'Hitung JMR dan jisim formula relatif (JFR) bagi sesuatu bahan.'],
      learn: [
        { t: 'p', h: 'Atom terlalu kecil untuk ditimbang terus. Jadi ahli kimia membandingkan jisim setiap atom dengan satu piawai, iaitu atom <b>karbon-12</b>.' },
        { t: 'key', h: '<b>Jisim atom relatif (JAR)</b> = jisim purata satu atom unsur ÷ (<sup>1</sup>/<sub>12</sub> × jisim satu atom karbon-12)' },
        { t: 'p', h: 'JAR tidak mempunyai unit kerana ia ialah nisbah. Contohnya JAR bagi O = 16 bermakna satu atom oksigen 16 kali lebih berat daripada <sup>1</sup>/<sub>12</sub> atom karbon-12.' },
        { t: 'table', head: ['Unsur', 'H', 'C', 'N', 'O', 'Na', 'Mg', 'Al', 'S', 'Cl', 'Ca', 'Fe', 'Cu'], rows: [['JAR', '1', '12', '14', '16', '23', '24', '27', '32', '35.5', '40', '56', '64']] },
        { t: 'key', h: '<b>Jisim molekul relatif (JMR)</b> = jumlah JAR semua atom dalam satu molekul.<br><b>Jisim formula relatif (JFR)</b> digunakan untuk sebatian ion (tiada molekul tunggal), dikira dengan cara yang sama.' },
        { t: 'steps', items: ['Tulis formula kimia yang betul.', 'Kira bilangan setiap atom (kembangkan kurungan).', 'Darabkan bilangan atom dengan JAR masing-masing.', 'Jumlahkan semua hasil darab.'] },
        { t: 'warn', h: 'Untuk formula berkurungan seperti Mg(OH)<sub>2</sub>, nombor subskrip di luar kurungan mendarab <b>semua</b> atom di dalamnya: Mg(OH)<sub>2</sub> mempunyai 1 Mg, 2 O dan 2 H.' }
      ],
      example: {
        title: 'Contoh: JFR bagi aluminium sulfat, Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>',
        problem: 'Hitung jisim formula relatif Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>. [JAR: Al = 27, S = 32, O = 16]',
        steps: ['Bilangan atom: Al = 2, S = 1 × 3 = 3, O = 4 × 3 = 12.', 'Jisim: (2 × 27) + (3 × 32) + (12 × 16) = 54 + 96 + 192.', 'Jawapan: JFR = 342']
      },
      questions: [
        { id: 'b3n1q1', t: 'mcq', d: 1, q: 'Apakah piawai yang digunakan untuk membandingkan jisim atom dalam skala jisim atom relatif?', o: ['Atom hidrogen-1', 'Atom karbon-12', 'Atom oksigen-16', 'Satu gram hidrogen'], a: 1, e: 'Skala JAR menggunakan <sup>1</sup>/<sub>12</sub> jisim satu atom karbon-12 sebagai piawai.', h: ['Ingat nama isotop yang menjadi rujukan antarabangsa.'] },
        { id: 'b3n1q2', t: 'tf', d: 1, q: 'Jisim atom relatif mempunyai unit gram.', a: false, e: 'JAR ialah nisbah antara dua jisim, jadi ia tidak mempunyai unit.' },
        { id: 'b3n1q3', t: 'mcq', d: 1, q: 'Apakah jisim molekul relatif bagi air, H<sub>2</sub>O? [H = 1, O = 16]', o: ['17', '18', '16', '34'], a: 1, e: '(2 × 1) + 16 = 18. Pilihan 17 mengira hanya satu atom H.', h: ['Air mempunyai 2 atom H dan 1 atom O.'] },
        { id: 'b3n1q4', t: 'num', d: 2, q: 'Hitung JMR karbon dioksida, CO<sub>2</sub>. [C = 12, O = 16]', a: 44, tol: 0.01, e: '12 + (2 × 16) = 44.', h: ['Satu atom C dan dua atom O.'] },
        { id: 'b3n1q5', t: 'num', d: 2, q: 'Hitung JFR kalsium karbonat, CaCO<sub>3</sub>. [C = 12, O = 16, Ca = 40]', a: 100, tol: 0.01, e: '40 + 12 + (3 × 16) = 100.', h: ['Kira atom Ca, C dan O dahulu.'] },
        { id: 'b3n1q6', t: 'mcq', d: 2, q: 'Berapakah bilangan atom oksigen dalam formula Mg(OH)<sub>2</sub>?', o: ['1', '2', '3', '4'], a: 1, e: 'Subskrip 2 di luar kurungan mendarab O dan H, jadi ada 2 atom O dan 2 atom H. Mereka yang menjawab 1 terlupa mendarab dengan 2.', h: ['Subskrip di luar kurungan mendarab semua yang ada di dalamnya.'] },
        { id: 'b3n1q7', t: 'mcq', d: 2, q: 'Manakah ialah JFR bagi natrium sulfat, Na<sub>2</sub>SO<sub>4</sub>? [O = 16, Na = 23, S = 32]', o: ['119', '142', '126', '71'], a: 1, e: '(2 × 23) + 32 + (4 × 16) = 46 + 32 + 64 = 142.', h: ['Ada 2 atom Na, 1 atom S dan 4 atom O.'] },
        { id: 'b3n1q8', t: 'match', d: 2, q: 'Padankan setiap sebatian dengan jisim formula/molekul relatifnya. [H = 1, C = 12, N = 14, O = 16]', pairs: [['NH<sub>3</sub>', '17'], ['CH<sub>4</sub>', '16'], ['HNO<sub>3</sub>', '63'], ['C<sub>2</sub>H<sub>5</sub>OH', '46']], e: 'NH₃ = 14 + 3 = 17; CH₄ = 12 + 4 = 16; HNO₃ = 1 + 14 + 48 = 63; C₂H₅OH = 24 + 5 + 16 + 1 = 46.' },
        { id: 'b3n1q9', t: 'num', d: 3, q: 'Hitung JFR bagi ammonium sulfat, (NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub>. [H = 1, N = 14, O = 16, S = 32]', a: 132, tol: 0.01, e: 'N = 2, H = 8, S = 1, O = 4: 28 + 8 + 32 + 64 = 132.', h: ['Kembangkan kurungan: 2 N dan 8 H.', 'Jumlah = 2(14) + 8(1) + 32 + 4(16).'] },
        { id: 'b3n1q10', t: 'num', d: 3, q: 'Hitung JFR kuprum(II) sulfat terhidrat, CuSO<sub>4</sub>·5H<sub>2</sub>O. [H = 1, O = 16, S = 32, Cu = 64]', a: 250, tol: 0.01, e: 'CuSO₄ = 64 + 32 + 64 = 160; 5H₂O = 5 × 18 = 90; jumlah = 250.', h: ['Kira CuSO₄ dan 5H₂O secara berasingan, kemudian jumlahkan.'] },
        { id: 'b3n1q11', t: 'mcq', d: 3, q: 'Suatu sebatian X<sub>2</sub>O<sub>3</sub> mempunyai JFR 160. Apakah JAR bagi X? [O = 16]', o: ['112', '56', '28', '48'], a: 1, e: '2X + 3(16) = 160, jadi 2X = 112 dan X = 56 (besi). Pilihan 112 lupa membahagi dengan 2.', h: ['Tolak jisim oksigen daripada 160 dahulu.', '160 − 48 = 112 ialah jisim untuk 2 atom X.'] },
        { id: 'b3n1q12', t: 'order', d: 1, q: 'Susun langkah mengira jisim molekul relatif dengan betul.', items: ['Tulis formula kimia', 'Kira bilangan setiap atom', 'Darab bilangan atom dengan JAR', 'Jumlahkan semua hasil darab'], e: 'Mulakan dengan formula, kira atom, darab dengan JAR, kemudian jumlahkan.' }
      ]
    }
  ]
};

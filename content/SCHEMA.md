# Content format (one file per chapter: `content/babN.js`)

All learning text is in **Bahasa Melayu**. Each file is plain JavaScript (works when opened from a folder, no server needed).

```js
window.KIMIA = window.KIMIA || { chapters: {} };
window.KIMIA.chapters.bab3 = {
  id: 'bab3', no: 3,
  title: 'Konsep Mol, Formula dan Persamaan Kimia',
  blurb: 'Satu ayat tentang apa yang akan dikuasai.',
  nodes: [ NODE, NODE, ... ]          // 4 to 6 nodes
};
```

## NODE
```js
{
  id: 'b3n1',                          // unique, pattern bNnM
  title: 'Jisim Atom Relatif dan Jisim Molekul Relatif',
  minutes: 7,                          // estimated study time (5-9)
  goals: ['Takrifkan JAR ...', '...'], // 2-3 short learning outcomes
  learn: [ BLOCK, ... ],               // 5-10 blocks, short and clear
  example: {                           // ONE worked example
    title: 'Contoh: ...',
    problem: 'Soalan (html).',
    steps: ['Langkah 1 ...', 'Langkah 2 ...', 'Jawapan: ...']
  },
  questions: [ Q, ... ]                // 10-14 questions
}
```

## BLOCK (inline HTML allowed: `<b>`, `<i>`, `<sub>`, `<sup>`, `<br>`)
| block | fields | use |
|---|---|---|
| `{t:'p', h:'...'}` | h = html | normal paragraph (max ~60 words) |
| `{t:'key', h:'...'}` | | highlighted key idea / definition |
| `{t:'warn', h:'...'}` | | common mistake (kesilapan lazim) |
| `{t:'list', items:['..','..']}` | | bullet list |
| `{t:'steps', items:['..','..']}` | | numbered procedure |
| `{t:'table', head:['A','B'], rows:[['..','..']]}` | | comparison table (<= 6 columns) |
| `{t:'fig', src:'f3_x.webp', cap:'...'}` | | figure from `assets/fig/` (use only names that exist, see list below) |
| `{t:'h', h:'Sub-tajuk'}` | | small sub-heading |

Rules of style: explain like an excellent teacher; short sentences; one idea per block; define terms in bold the first time; no padding. Keep **formulae with `<sub>`/`<sup>`** (e.g. `H<sub>2</sub>O`, `Fe<sup>3+</sup>`, `mol dm<sup>-3</sup>`). Nuclide notation (perwakilan piawai): write `[[nuc 12 6 C]]` (nucleon number, proton number, symbol) and the app renders it stacked correctly.

## Q (questions) — common fields
`id` unique (e.g. `b3n1q4`), `t` type, `d` difficulty 1 (recall) / 2 (apply) / 3 (multi-step, SPM-like), `q` question (html), `e` explanation shown after answering (why the correct answer is right; also address the likely wrong choice), `h` optional array of 1-2 progressive hints (first nudges, second nearly gives the step).

Types:
* `mcq`  : `o:[4 options]`, `a:index of correct option (0-3)`.
* `tf`   : `a:true|false`.
* `num`  : numeric answer. `a:number`, `tol:absolute tolerance` (e.g. 0.05) OR `tolr:relative tolerance` (e.g. 0.01 = 1%), `unit:'g'` (display only), `dp` optional. Students type a number; accept `,` as decimal point and `x10^` forms in the app.
* `fill` : short text answer. `a:['jawapan1','jawapan2']` all accepted variants (case/space-insensitive; write plain text without html, e.g. `H2O` and `H₂O` both listed if needed).
* `match`: `pairs:[['kiri','kanan'], ...]` 3-5 pairs. Correct matching = same row.
* `order`: `items:['langkah 1','langkah 2',...]` in the CORRECT order (4-6 items); app shuffles.

Mix per node: at least 3 `d:1`, 4 `d:2`, 3 `d:3`; at least 5 `mcq`, 1 `tf`, 2 `num`/`fill` (use `num` for any calculation node), and 1 `match` or `order`.

## Accuracy rules (important)
* Follow the KSSM Chemistry Form 4 textbook / DSKP content and notation. Relative atomic masses used: H 1, He 4, Li 7, C 12, N 14, O 16, F 19, Na 23, Mg 24, Al 27, Si 28, P 31, S 32, Cl 35.5, K 39, Ca 40, Mn 55, Fe 56, Cu 64, Zn 65, Br 80, Ag 108, I 127, Ba 137, Pb 207. Avogadro constant 6.02 × 10<sup>23</sup> mol<sup>-1</sup>. Molar volume 24 dm<sup>3</sup> mol<sup>-1</sup> at room conditions, 22.4 dm<sup>3</sup> mol<sup>-1</sup> at STP.
* Every numeric answer MUST be computed with Python/JS and checked, never by hand. Put the final answer to a sensible number of significant figures and set tolerance accordingly.
* Exactly one correct MCQ option; distractors should be plausible mistakes, not silly.
* No question may depend on a figure the student cannot see (describe the data in the question text).
* Do not copy long passages from the textbook; write in your own words.

## Figures available in `assets/fig/` (use exact names)
Bab1: f1_eks11 f1_kaedah f1_kaedahradas f1_laporan f1_radas f1_simbol
Bab2: f2_atom20 f2_ion f2_isotop f2_keadaan f2_lengkung f2_model f2_notasi f2_radas
Bab3: molmap
Bab4: f4_g1 f4_g17 f4_g1app f4_gas f4_jadual f4_oksida f4_p3 f4_sejarah f4_tren f4_warna
Bab5: f5_datif f5_gergasi f5_hidrogen f5_ionik f5_konduksi f5_kovalen1 f5_kovalen2 f5_larut f5_logam f5_radas
Bab6: f6_air f6_alkali f6_anion f6_asid f6_cair f6_cv f6_haba f6_kaedah f6_kation f6_kuat f6_neut f6_nilai f6_ph f6_piawai f6_segitiga f6_titrasi
Bab7: f7_faktor f7_graf f7_profil f7_radas f7_tiosulfat f7_zarah
Bab8: f8_aloi f8_kaca f8_komposit f8_seramik
(all are `.webp`; the text inside the figures is already in Bahasa Melayu)

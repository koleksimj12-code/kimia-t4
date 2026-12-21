// Main tab screens: Home (today), Learn, Practise, Labs and Me. One layout language: hero, tile grids, compact lists.
// Interface text follows the EN/MS switch; learning content stays in Bahasa Melayu.
(function () {
  'use strict';
  const K = () => window.UIKit, C = () => window.Core, S = () => C().S;
  const tr = (en, ms) => (S().lang === 'ms' ? ms : en);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const GOAL = 10;
  const tile = (href, ico, title, sub, o) => { o = o || {}; return '<a class="tile' + (o.wide ? ' wide' : '') + '" href="' + href + '" style="--ac:' + (o.c || 'var(--pri)') + '"><span class="ti" aria-hidden="true">' + ico + '</span><span class="tt"><b>' + title + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</span>' + (o.badge ? '<span class="tbadge" aria-label="' + esc(o.badge) + '">' + o.badge + '</span>' : '') + '</a>'; };
  const sec = (title, sub, more) => '<div class="sec"><h2>' + title + '</h2>' + (more ? '<a class="seeall" href="' + more[0] + '">' + more[1] + ' ›</a>' : '') + '</div>' + (sub ? '<p class="secsub">' + sub + '</p>' : '');
  const head = (title) => K().topbar(title);
  const chRow = (ch, big) => { const p = C().chapterProgress(ch); return '<a class="chrow' + (big ? ' chbig' : '') + '" style="' + K().chs(ch) + '" href="#/ch/' + ch.id + '"><span class="chn">' + K().ico(ch) + '</span><span class="grow"><small class="bno">' + tr('Chapter ', 'Bab ') + ch.no + '</small><b>' + esc(ch.title) + '</b>' + (big ? '<span class="chb">' + esc(ch.blurb) + '</span>' : '') + K().bar(p.pct, 'ac') + '<small>' + p.done + '/' + p.total + ' ' + tr('topics at 60%+', 'topik 60%+') + '</small></span><span class="go">›</span></a>'; };

  // ---------- HOME ----------
  function home() {
    const U = K(), s = S(), lv = C().levelOf(s.xp), lo = C().levelFloor(lv), hi = C().levelFloor(lv + 1), today = C().todayCount();
    const due = C().dueIds().length, srs = window.Cards ? Cards.dueCount() : 0, name = s.name, cont = s.last && C().nodeMap[s.last] ? s.last : C().chapters[0].nodes[0].id, cm = C().nodeMap[cont];
    const goalPct = Math.min(100, Math.round(100 * today / GOAL));
    U.setNav('home');
    U.view().innerHTML = '<header class="top home"><div class="logo" aria-hidden="true"></div><div class="grow"><h1>Kimia T4</h1><p class="sub">' + tr('Form 4 Chemistry · KSSM', 'Kimia Tingkatan 4 · KSSM') + '</p></div><button class="chip sm" data-act="lang" aria-label="' + tr('Switch language', 'Tukar bahasa') + '">' + (s.lang === 'en' ? 'MS' : 'EN') + '</button></header>' +
      '<section class="card hero2"><a class="h2who" href="#/profile" aria-label="' + tr('Open my profile', 'Buka profil saya') + '"><span class="pfav">' + (s.avatar || (name ? esc(name.trim().charAt(0).toUpperCase()) : '👤')) + '</span><span class="grow"><b>' + (name ? tr('Hi, ', 'Hai, ') + esc(name) : tr('Welcome', 'Selamat datang')) + '</b><small>' + (name ? tr('Tap to open your profile', 'Ketik untuk buka profil anda') : tr('Create your profile to keep progress', 'Cipta profil untuk simpan kemajuan')) + '</small></span><span class="lvlb"><small>' + tr('Level', 'Tahap') + '</small><b>' + lv + '</b></span></a>' +
      '<div class="between xpl"><span>' + s.xp + ' XP</span><span>' + (hi - s.xp) + ' ' + tr('to level', 'ke tahap') + ' ' + (lv + 1) + '</span></div>' + U.bar(100 * (s.xp - lo) / (hi - lo), 'ac') +
      '<div class="stats3"><div><b>🔥 ' + C().currentStreak() + '</b><small>' + tr('day streak', 'hari berturut') + '</small></div><div><b>🎯 ' + Math.min(today, GOAL) + '/' + GOAL + '</b><small>' + tr('daily goal', 'sasaran harian') + '</small></div><div><b>🧠 ' + Object.keys(s.cards).length + '</b><small>' + tr('questions learned', 'soalan dipelajari') + '</small></div></div>' + U.bar(goalPct, 'ac') +
      (window.Profile && Profile.needBackup() ? '<button class="pfnudge" data-pf="backup">💾 ' + tr('Back up your progress', 'Sandar kemajuan anda') + '</button>' : '') + '</section>' +
      (window.Rewards ? Rewards.weeklyCard() : '') +
      '<a class="card cta go1" style="' + U.chs(cm.ch) + '" href="#/node/' + cont + '"><div class="ctaic">' + U.ico(cm.ch) + '</div><div class="grow"><small>' + (s.last ? tr('Pick up where you left off', 'Sambung dari tempat anda berhenti') : tr('Start with Chapter 1 or jump to any chapter.', 'Mulakan dengan Bab 1 atau pilih mana-mana bab.')) + '</small><b>' + U.rich(cm.node.title) + '</b><span class="go">' + tr('Continue', 'Teruskan') + ' ›</span></div></a>' +
      sec(tr('Today', 'Hari ini')) + '<div class="tiles">' + tile('#/srs', '🧠', tr('Smart review', 'Ulang kaji pintar'), srs ? srs + ' ' + tr('cards due', 'kad perlu diulang') : tr('All caught up', 'Semua selesai'), { c: '#d0457b', badge: srs || '' }) + tile('#/review', '🔁', tr('Review questions', 'Ulang kaji soalan'), due ? due + ' ' + tr('due', 'perlu diulang') : tr('None due', 'Tiada'), { c: '#2f8f6b', badge: due || '' }) + '</div>' +
      sec(tr('Quick practice', 'Latihan pantas'), null, ['#/practise', tr('All practice', 'Semua latihan')]) + '<div class="tiles">' + tile('#/challenge', '⚡', tr('60-second challenge', 'Cabaran 60 saat'), (s.chal && s.chal.best ? tr('Best ', 'Terbaik ') + s.chal.best : tr('Beat the clock', 'Lawan masa')), { c: '#b4470f' }) +
      tile('#/struct', '✍️', tr('Structured questions', 'Soalan struktur'), tr('Step marking', 'Pemarkahan langkah'), { c: '#8a4fbf' }) + tile('#/cards', '🗂️', tr('Flashcards', 'Kad imbas'), tr('Terms and symbols', 'Istilah dan simbol'), { c: '#7b4fd0' }) + tile('#/lab', '🧪', tr('Labs', 'Makmal'), tr('Try it yourself', 'Cuba sendiri'), { c: '#1f7a7a' }) + '</div>' +
      sec(tr('Chapters', 'Bab'), null, ['#/learn', tr('Open Learn', 'Buka Belajar')]) + '<div class="chlist">' + C().chapters.map((ch) => chRow(ch, false)).join('') + '</div>';
  }

  // ---------- LEARN ----------
  function learn() {
    K().setNav('learn');
    K().view().innerHTML = head(tr('Learn', 'Belajar')) + '<div class="pad">' + sec(tr('Chapters', 'Bab'), tr('Study each topic, then practise it. Topics unlock as you master the one before.', 'Pelajari setiap topik, kemudian berlatih. Topik dibuka apabila anda menguasai topik sebelumnya.')) + '<div class="chlist">' + C().chapters.map((ch) => chRow(ch, true)).join('') + '</div>' +
      sec(tr('Study aids', 'Bahan bantu belajar')) + '<div class="tiles">' + tile('#/explain', '🎬', tr('Animated explainers', 'Penerangan beranimasi'), '30 ' + tr('short animations', 'animasi ringkas'), { c: '#1f7a7a' }) + tile('#/sheets', '📄', tr('One-page sheets', 'Helaian satu halaman'), tr('Terms, formulas, tips', 'Istilah, rumus, tip'), { c: '#2f4a82' }) + tile('#/pack', '🖨️', tr('Revision packs', 'Pek ulang kaji'), tr('Print or save offline', 'Cetak atau simpan luar talian'), { c: '#2f4a82' }) + tile('#/lab/ptable', '🧬', tr('Periodic table', 'Jadual berkala'), tr('Explore every element', 'Terokai setiap unsur'), { c: '#1f7a7a' }) + '</div></div>';
  }

  // ---------- PRACTISE ----------
  function practise() {
    const s = S(), due = C().dueIds().length, srs = window.Cards ? Cards.dueCount() : 0, tot = window.Struct ? Struct.data.length : 0;
    K().setNav('practise');
    K().view().innerHTML = head(tr('Practise', 'Berlatih')) + '<div class="pad">' + sec(tr('Daily habit', 'Rutin harian'), tr('A few minutes every day beats a long session once a week.', 'Beberapa minit setiap hari lebih baik daripada sesi panjang seminggu sekali.')) + '<div class="tiles">' +
      tile('#/srs', '🧠', tr('Smart review', 'Ulang kaji pintar'), tr('Symbols, ions, terms', 'Simbol, ion, istilah'), { c: '#d0457b', badge: srs || '' }) + tile('#/review', '🔁', tr('Review questions', 'Ulang kaji soalan'), due ? due + ' ' + tr('due', 'perlu diulang') : tr('None due', 'Tiada'), { c: '#2f8f6b', badge: due || '' }) + '</div>' +
      sec(tr('Test yourself', 'Uji diri')) + '<div class="tiles">' + tile('#/challenge', '⚡', tr('60-second challenge', 'Cabaran 60 saat'), s.chal && s.chal.best ? tr('Best ', 'Terbaik ') + s.chal.best : tr('Quickfire true/false and MCQ', 'Soalan pantas'), { c: '#b4470f' }) + tile('#/struct', '✍️', tr('Structured questions', 'Soalan struktur'), tot + ' ' + tr('SPM-style questions', 'soalan gaya SPM'), { c: '#8a4fbf' }) + '</div>' +
      '<div class="card"><b>🎓 ' + tr('Chapter exams', 'Peperiksaan bab') + '</b><p class="muted"><small>' + tr('15 minutes, mixed questions, best score saved.', '15 minit, soalan campuran, skor terbaik disimpan.') + '</small></p><div class="vlind">' + C().chapters.map((ch) => { const e = s.exams[ch.id]; return '<a class="chip" href="#/exam/' + ch.id + '">' + tr('Ch ', 'Bab ') + ch.no + (e ? ' · ' + e.best + '%' : '') + '</a>'; }).join('') + '</div></div>' +
      sec(tr('Memorise', 'Hafal')) + '<div class="tiles">' + tile('#/cards', '🗂️', tr('Flashcards and matching', 'Kad imbas dan padanan'), tr('Terms and definitions', 'Istilah dan takrifan'), { c: '#7b4fd0' }) + tile('#/lab/dotcross', '⚛️', tr('Dot-and-cross builder', 'Pembina titik dan silang'), tr('Build 15 compounds', 'Bina 15 sebatian'), { c: '#1f7a7a' }) + '</div></div>';
  }

  // ---------- LABS ----------
  function labs() {
    const lang = S().lang, M = window.SimsMeta || {}, T = window.UI.t;
    const legacy = (k, ico, sub) => tile('#/lab/' + k, ico, T(k), T(sub), { c: '#1f7a7a' });
    const sm = (k) => { const m = M[k]; return m ? tile('#/lab/' + k, m.ico, lang === 'ms' ? m.ms : m.en, lang === 'ms' ? m.dms : m.den, { c: '#1f7a7a', wide: true }) : ''; };
    K().setNav('lab');
    K().view().innerHTML = head(tr('Labs', 'Makmal')) + '<div class="pad"><p class="muted">' + tr('Interactive simulations to see the chemistry, not just read it. Turn on 🔮 Predict first inside a lab to test your thinking.', 'Simulasi interaktif untuk melihat kimia, bukan sekadar membaca. Hidupkan 🔮 Ramal dahulu dalam makmal untuk menguji pemikiran anda.') + '</p>' +
      sec(tr('Virtual labs', 'Makmal maya')) + '<div class="tiles one">' + ['phlab', 'titrlab', 'ratelab', 'saltlab'].map(sm).join('') + '</div>' +
      sec(tr('Chemical bonds', 'Ikatan kimia')) + '<div class="tiles one">' + ['dotcross', 'bondlab'].map(sm).join('') + '</div>' +
      sec(tr('Simulations and tools', 'Simulasi dan alat')) + '<div class="tiles one">' + sm('ptable') + legacy('balance', '⚖️', 'balanceD') + legacy('shells', '⚛️', 'shellsD') + legacy('collide', '💥', 'collideD') + legacy('mole', '🧮', 'moleD') + '</div></div>';
  }

  // ---------- ME ----------
  function me() {
    const s = S(), U = K(), T = window.UI.t, ex = window.Extra.meCards(), acc = s.stats.answered ? Math.round(100 * s.stats.correct / s.stats.answered) : 0, ach = Object.keys(s.ach).length, opts = [0, 30, 60, 100, 200];
    U.setNav('me');
    U.view().innerHTML = head(tr('Me', 'Saya')) + '<div class="pad">' + Profile.meCard() +
      '<div class="card"><div class="stats3"><div><b>' + s.stats.answered + '</b><small>' + tr('answered', 'dijawab') + '</small></div><div><b>' + acc + '%</b><small>' + tr('accuracy', 'ketepatan') + '</small></div><div><b>' + s.stats.sessions + '</b><small>' + tr('sessions', 'sesi') + '</small></div></div><div class="stats3"><div><b>' + s.xp + '</b><small>XP</small></div><div><b>' + C().currentStreak() + '</b><small>' + tr('day streak', 'hari berturut') + '</small></div><div><b>' + ((s.streak && s.streak.best) || 0) + '</b><small>' + tr('best streak', 'streak terbaik') + '</small></div></div></div>' +
      sec(tr('My progress', 'Kemajuan saya')) + '<div class="tiles">' + tile('#/cert', '🎖️', tr('Certificate', 'Sijil'), tr('Download or print', 'Muat turun atau cetak'), { c: '#a8791d' }) + tile('#/pack', '🖨️', tr('Revision packs', 'Pek ulang kaji'), tr('Includes my weak questions', 'Termasuk soalan lemah saya'), { c: '#2f4a82' }) + '</div>' +
      '<details class="card fold"><summary>🏅 ' + tr('Chapter badges', 'Lencana bab') + '</summary>' + C().chapters.map((ch) => '<div class="between brow" style="' + U.chs(ch) + '"><span class="bn"><b class="bno">' + ch.no + '</b><span class="bt2">' + esc(ch.title) + '</span></span>' + Rewards.badgeRow(ch) + '</div>').join('') + '<p class="muted"><small>🥉 ' + tr('Every topic at Familiar (60%+)', 'Setiap topik Biasa (60%+)') + ' · 🥈 ' + tr('Every topic Mastered', 'Setiap topik Mahir') + ' · 🥇 ' + tr('Chapter exam 80%+', 'Peperiksaan bab 80%+') + '</small></p></details>' +
      '<details class="card fold"><summary>🏆 ' + tr('Achievements', 'Pencapaian') + ' (' + ach + '/' + C().ACH.length + ')</summary><div class="ach">' + C().ACH.map((a) => '<div class="a ' + (s.ach[a[0]] ? 'on' : '') + '"><div class="ic">' + (s.ach[a[0]] ? a[1] : '🔒') + '</div><b>' + T('ach_' + a[0]) + '</b><small>' + T('ach_' + a[0] + '_d') + '</small></div>').join('') + '</div></details>' +
      '<div class="card set"><div class="between"><span>🗓️ ' + tr('Weekly goal (questions)', 'Sasaran mingguan (soalan)') + '</span></div><div class="seg wgseg" role="group">' + opts.map((o) => '<button data-wg="' + o + '" class="' + ((s.wg || 0) === o ? 'on' : '') + '">' + (o || tr('Off', 'Mati')) + '</button>').join('') + '</div></div>' +
      sec(tr('Settings', 'Tetapan')) + '<div class="card set"><div class="between"><span>' + T('language') + '</span><span class="seg"><button data-act="setlang" data-v="en" class="' + (s.lang === 'en' ? 'on' : '') + '">English</button><button data-act="setlang" data-v="ms" class="' + (s.lang === 'ms' ? 'on' : '') + '">Melayu</button></span></div>' +
      '<div class="between"><span>' + T('theme') + '</span><span class="seg">' + ['auto', 'light', 'dark'].map((x) => '<button data-act="settheme" data-v="' + x + '" class="' + (s.theme === x ? 'on' : '') + '">' + T('theme' + x[0].toUpperCase() + x.slice(1)) + '</button>').join('') + '</span></div>' + ex.size +
      '<label class="between"><span>' + T('openAll') + '</span><input type="checkbox" data-act="openall" ' + (s.openAll ? 'checked' : '') + '></label></div>' +
      sec(tr('Data and account', 'Data dan akaun')) + ex.account + '<a class="card cta" href="#/profile"><div class="ctaic" style="--ac:#2f8f6b">🛡️</div><div class="grow"><b>' + tr('Backup, restore and safety', 'Sandaran, pemulihan dan keselamatan') + '</b><small>' + tr('Keep your progress safe across updates and devices', 'Pastikan kemajuan selamat merentas kemas kini dan peranti') + '</small></div></a>' +
      '<div class="card"><b>' + T('install') + '</b><p class="muted">' + T('installHint') + ' ' + T('offlineReady') + '</p><p class="muted"><small>' + T('contentNote') + '</small></p><button class="btn danger" data-act="reset">' + T('resetP') + '</button></div>' + ex.links + '</div>';
  }
  window.Hubs = { home, learn, practise, labs, me };
})();

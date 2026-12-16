// Extra pages: About/credits & disclaimer, Privacy, Account (login + sync). Uses helpers exposed by ui.js as window.UIKit.
(function () {
  'use strict';
  const X = {
    en: {
      about: 'About & credits', privacy: 'Privacy', account: 'Account & sync', back: 'Back',
      aboutH: 'Unofficial study aid', aboutP: 'Kimia T4 is a free, unofficial study aid for Form 4 Chemistry (KSSM), based on the Dokumen Standard Kurikulum dan Pentaksiran (DSKP) Kimia Tingkatan 4 KSSM.',
      disc: ['Not affiliated with, approved or endorsed by the Ministry of Education Malaysia (KPM), the Curriculum Development Division (BPK), the Malaysian Examinations Syndicate (LP) or any textbook publisher.', 'Notes, worked examples, questions and diagrams were written or drawn for this app. They may contain mistakes. Always check with your textbook and teacher; your teacher’s answer in class and the official examination scheme come first.', 'Not intended as an official examination resource. Provided free, “as is”, without warranty.', 'All trademarks and names belong to their owners.'],
      credH: 'Credits', cred: ['Curriculum: DSKP Kimia Tingkatan 4 KSSM (Bahagian Pembangunan Kurikulum, KPM).', 'Content and app: prepared with the help of Claude (AI) and reviewed by the site owner.', 'Open web technology only: HTML, CSS and JavaScript. No ads, no payments.'],
      reportH: 'Found a mistake?', reportP: 'Tell us which topic and question, and what you think the answer should be.', reportB: 'Report an error or bug',
      ver: 'Version', pLink: 'Privacy', aLink: 'About & disclaimer',
      privH: 'Your privacy', priv: ['Without an account, your progress is saved only in this browser on this device. Nothing is sent anywhere.', 'If you create an account (optional), your email and your progress are stored securely with Google Firebase so you can continue on another device. Only you can read your data. It is used for nothing else, never sold or shown to others.', 'You can delete your cloud data or your whole account at any time in Account & sync. You can also export your progress as a file.', 'If the site owner turned on visit counts, only anonymous page counts are collected (GoatCounter): no cookies, no personal data. You can switch this off in Account & sync, or by using Do Not Track in your browser.', 'There are no ads and no trackers. If you are under 18, please use an account only with a parent or teacher’s knowledge.'],
      accH: 'Account & sync', accOff: 'Login and sync are not switched on for this site. Your progress stays on this device. Use Export / Import (on the Me page) to move it to another device.',
      accIntro: 'Sign in to keep your progress safe and continue on any phone or computer. This is optional and free.', email: 'Email', pass: 'Password (6+ characters)', signin: 'Sign in', signup: 'Create account', google: 'Continue with Google', forgot: 'Forgot password?', or: 'or',
      signedAs: 'Signed in as', lastSync: 'Last synced', never: 'not yet', syncNow: 'Sync now', signout: 'Sign out', delData: 'Delete my cloud data', delAcc: 'Delete my account', syncing: 'Syncing…', synced: 'Progress synced.', merged: 'Your progress on this device and in the cloud was combined; the best result of each is kept.',
      confDelData: 'Delete the progress copy stored in the cloud? Progress on this device stays.', confDelAcc: 'Delete your account and cloud data permanently? Progress on this device stays.', done: 'Done.',
      resetSent: 'Password reset email sent (check spam too).', needEmail: 'Type your email first.', loading: 'Connecting…',
      err: { 'auth/invalid-email': 'That email address is not valid.', 'auth/user-not-found': 'No account with that email.', 'auth/wrong-password': 'Wrong password.', 'auth/invalid-credential': 'Wrong email or password.', 'auth/email-already-in-use': 'That email already has an account. Try Sign in.', 'auth/weak-password': 'Password must be at least 6 characters.', 'auth/network-request-failed': 'No internet connection.', 'network': 'No internet connection.', 'auth/popup-closed-by-user': 'Sign-in window was closed.', 'auth/too-many-requests': 'Too many tries. Wait a moment.', 'auth/requires-recent-login': 'Sign out, sign in again, then retry.', 'permission-denied': 'Cloud rules refused the save (see setup guide).', 'auth/unauthorized-domain': 'This website address is not authorised in Firebase (see setup guide).', 'auth/operation-not-allowed': 'This sign-in method is not enabled in Firebase.' }, errDef: 'Something went wrong: ',
      stats: 'Anonymous visit counts (no cookies)', textSize: 'Text size', sizeM: 'Normal', sizeL: 'Large', sizeXL: 'XL', skip: 'Skip to content'
    },
    ms: {
      about: 'Perihal & kredit', privacy: 'Privasi', account: 'Akaun & segerak', back: 'Kembali',
      aboutH: 'Bahan belajar tidak rasmi', aboutP: 'Kimia T4 ialah bahan belajar percuma dan tidak rasmi untuk Kimia Tingkatan 4 (KSSM), berdasarkan Dokumen Standard Kurikulum dan Pentaksiran (DSKP) Kimia Tingkatan 4 KSSM.',
      disc: ['Tiada kaitan dengan, dan tidak diluluskan atau disahkan oleh, Kementerian Pendidikan Malaysia (KPM), Bahagian Pembangunan Kurikulum (BPK), Lembaga Peperiksaan (LP) atau mana-mana penerbit buku teks.', 'Nota, contoh berpandu, soalan dan rajah ditulis atau dilukis khas untuk aplikasi ini. Kesilapan mungkin ada. Sentiasa semak dengan buku teks dan guru; jawapan guru di kelas dan skema peperiksaan rasmi diutamakan.', 'Bukan sumber peperiksaan rasmi. Disediakan percuma, “seadanya”, tanpa jaminan.', 'Semua tanda dagangan dan nama adalah milik pemiliknya.'],
      credH: 'Kredit', cred: ['Kurikulum: DSKP Kimia Tingkatan 4 KSSM (Bahagian Pembangunan Kurikulum, KPM).', 'Kandungan dan aplikasi: disediakan dengan bantuan Claude (AI) dan disemak oleh pemilik laman.', 'Teknologi web terbuka sahaja: HTML, CSS dan JavaScript. Tiada iklan, tiada bayaran.'],
      reportH: 'Jumpa kesilapan?', reportP: 'Beritahu topik dan soalan yang berkenaan, serta jawapan yang anda fikir betul.', reportB: 'Lapor kesilapan atau pepijat',
      ver: 'Versi', pLink: 'Privasi', aLink: 'Perihal & penafian',
      privH: 'Privasi anda', priv: ['Tanpa akaun, kemajuan anda disimpan dalam pelayar ini sahaja pada peranti ini. Tiada apa-apa dihantar ke mana-mana.', 'Jika anda membuat akaun (pilihan), emel dan kemajuan anda disimpan dengan selamat di Google Firebase supaya anda boleh sambung di peranti lain. Hanya anda boleh membaca data anda. Ia tidak digunakan untuk apa-apa lain, tidak dijual dan tidak dikongsi.', 'Anda boleh memadam data awan atau seluruh akaun pada bila-bila masa di Akaun & segerak. Anda juga boleh mengeksport kemajuan sebagai fail.', 'Jika pemilik laman menghidupkan kiraan lawatan, hanya kiraan halaman tanpa nama dikumpul (GoatCounter): tiada kuki, tiada data peribadi. Anda boleh mematikannya di Akaun & segerak, atau dengan Do Not Track pada pelayar.', 'Tiada iklan dan tiada penjejak. Jika anda di bawah 18 tahun, gunakan akaun dengan pengetahuan ibu bapa atau guru.'],
      accH: 'Akaun & segerak', accOff: 'Log masuk dan segerak belum dihidupkan untuk laman ini. Kemajuan anda kekal pada peranti ini. Gunakan Eksport / Import (di halaman Saya) untuk memindahkannya ke peranti lain.',
      accIntro: 'Log masuk untuk menyimpan kemajuan dengan selamat dan sambung di mana-mana telefon atau komputer. Pilihan dan percuma.', email: 'Emel', pass: 'Kata laluan (6+ aksara)', signin: 'Log masuk', signup: 'Cipta akaun', google: 'Teruskan dengan Google', forgot: 'Lupa kata laluan?', or: 'atau',
      signedAs: 'Log masuk sebagai', lastSync: 'Disegerak terakhir', never: 'belum', syncNow: 'Segerak sekarang', signout: 'Log keluar', delData: 'Padam data awan saya', delAcc: 'Padam akaun saya', syncing: 'Menyegerak…', synced: 'Kemajuan disegerakkan.', merged: 'Kemajuan pada peranti ini dan di awan telah digabungkan; keputusan terbaik bagi setiap satu dikekalkan.',
      confDelData: 'Padam salinan kemajuan di awan? Kemajuan pada peranti ini kekal.', confDelAcc: 'Padam akaun dan data awan secara kekal? Kemajuan pada peranti ini kekal.', done: 'Selesai.',
      resetSent: 'Emel tetapan semula kata laluan telah dihantar (semak juga spam).', needEmail: 'Taip emel anda dahulu.', loading: 'Menyambung…',
      err: { 'auth/invalid-email': 'Alamat emel tidak sah.', 'auth/user-not-found': 'Tiada akaun dengan emel itu.', 'auth/wrong-password': 'Kata laluan salah.', 'auth/invalid-credential': 'Emel atau kata laluan salah.', 'auth/email-already-in-use': 'Emel itu sudah ada akaun. Cuba Log masuk.', 'auth/weak-password': 'Kata laluan mesti sekurang-kurangnya 6 aksara.', 'auth/network-request-failed': 'Tiada sambungan internet.', 'network': 'Tiada sambungan internet.', 'auth/popup-closed-by-user': 'Tetingkap log masuk ditutup.', 'auth/too-many-requests': 'Terlalu banyak percubaan. Tunggu sebentar.', 'auth/requires-recent-login': 'Log keluar, log masuk semula, kemudian cuba lagi.', 'permission-denied': 'Peraturan awan menolak simpanan (lihat panduan persediaan).', 'auth/unauthorized-domain': 'Alamat laman ini belum dibenarkan dalam Firebase (lihat panduan persediaan).', 'auth/operation-not-allowed': 'Kaedah log masuk ini belum dihidupkan dalam Firebase.' }, errDef: 'Ada masalah: ',
      stats: 'Kiraan lawatan tanpa nama (tiada kuki)', textSize: 'Saiz teks', sizeM: 'Biasa', sizeL: 'Besar', sizeXL: 'XL', skip: 'Langkau ke kandungan'
    }
  };
  const K = () => window.UIKit, lang = () => (K().S().lang === 'ms' ? 'ms' : 'en'), x = (k) => X[lang()][k], esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const errText = (e) => { const c = (e && (e.code || e.message)) || ''; return (x('err')[c]) || (x('errDef') + (c || '')); };
  const ul = (a) => '<ul class="pts">' + a.map((i) => '<li>' + esc(i) + '</li>').join('') + '</ul>';
  const v = () => window.APP_VERSION || '';

  function about() {
    const cfg = window.KIMIA_CONFIG || {};
    K().setNav('me');
    K().view().innerHTML = K().topbar(x('about'), '#/me') + '<div class="pad doc"><div class="card"><h2>' + x('aboutH') + '</h2><p>' + esc(x('aboutP')) + '</p>' + ul(x('disc')) + '</div>' +
      '<div class="card"><h2>' + x('credH') + '</h2>' + ul(x('cred')) + '</div>' +
      '<div class="card"><h2>' + x('reportH') + '</h2><p>' + esc(x('reportP')) + '</p>' + (cfg.reportUrl ? '<a class="btn" target="_blank" rel="noopener" href="' + esc(cfg.reportUrl) + '">' + x('reportB') + '</a>' : '') + '</div>' +
      '<p class="muted"><small>' + x('ver') + ' ' + esc(v()) + ' · <a href="#/privacy">' + x('pLink') + '</a></small></p></div>';
  }
  function privacy() {
    K().setNav('me');
    K().view().innerHTML = K().topbar(x('privacy'), '#/me') + '<div class="pad doc"><div class="card"><h2>' + x('privH') + '</h2>' + ul(x('priv')) + '</div><p class="muted"><small><a href="#/about">' + x('aLink') + '</a></small></p></div>';
  }
  let msg = '', busy = false;
  const fmt = (ts) => ts ? new Date(ts).toLocaleString(lang() === 'ms' ? 'ms-MY' : 'en-GB') : x('never');
  function accountHTML() {
    const C = window.Cloud;
    if (!C.configured) return '<div class="card"><h2>' + x('accH') + '</h2><p class="muted">' + esc(x('accOff')) + '</p></div>';
    const u = C.user, i = C.info;
    const m = msg ? '<p class="fb ' + (/^!/.test(msg) ? 'bad' : 'good') + '" role="status">' + esc(msg.replace(/^!/, '')) + '</p>' : '';
    if (u) return '<div class="card"><h2>' + x('accH') + '</h2><p>' + x('signedAs') + ' <b>' + esc(u.email || '') + '</b></p><p class="muted">' + x('lastSync') + ': ' + (i.busy ? x('syncing') : fmt(i.last)) + '</p>' + (i.error ? '<p class="fb bad">' + esc(errText({ code: i.error })) + '</p>' : '') + m +
      '<div class="actions row"><button class="btn" data-x="sync"' + (busy ? ' disabled' : '') + '>' + x('syncNow') + '</button><button class="btn ghost" data-x="signout">' + x('signout') + '</button></div>' +
      '<div class="actions row"><button class="btn danger" data-x="deldata">' + x('delData') + '</button><button class="btn danger" data-x="delacc">' + x('delAcc') + '</button></div>' + statsRow() + '</div>';
    return '<div class="card"><h2>' + x('accH') + '</h2><p class="muted">' + esc(x('accIntro')) + '</p>' + m +
      '<form class="auth" data-x="form" novalidate><label>' + x('email') + '<input type="email" name="e" autocomplete="email" inputmode="email" required></label><label>' + x('pass') + '<input type="password" name="p" autocomplete="current-password" minlength="6" required></label>' +
      '<div class="actions row"><button class="btn" type="submit" data-x="in"' + (busy ? ' disabled' : '') + '>' + x('signin') + '</button><button class="btn ghost" type="button" data-x="up"' + (busy ? ' disabled' : '') + '>' + x('signup') + '</button></div></form>' +
      '<p class="center muted">' + x('or') + '</p><button class="btn ghost wide" data-x="google"' + (busy ? ' disabled' : '') + '>' + x('google') + '</button><p><button class="link" data-x="forgot">' + x('forgot') + '</button></p>' + statsRow() + '</div>';
  }
  const statsRow = () => window.Cloud.cfg.goatcounter ? '<label class="between"><span>' + x('stats') + '</span><input type="checkbox" data-x="stats" ' + (window.Cloud.statsOn() ? 'checked' : '') + '></label>' : '';
  function account() {
    K().setNav('me');
    K().view().innerHTML = K().topbar(x('account'), '#/me') + '<div class="pad doc" id="acc">' + accountHTML() + '<p class="muted"><small><a href="#/privacy">' + x('pLink') + '</a></small></p></div>';
    if (window.Cloud.configured && !window.Cloud.user) { window.Cloud.init(); }
  }
  function refresh() { const el = document.getElementById('acc'); if (el && (location.hash || '').indexOf('#/account') === 0) { const a = document.activeElement, keep = a && a.name; const vals = {}; el.querySelectorAll('input[name]').forEach((i) => { vals[i.name] = i.value; }); el.firstElementChild.outerHTML = accountHTML(); el.querySelectorAll('input[name]').forEach((i) => { if (vals[i.name] != null) i.value = vals[i.name]; }); if (keep) { const n = el.querySelector('[name="' + keep + '"]'); if (n) n.focus(); } } }
  function run(p, ok) { busy = true; msg = ''; refresh(); return p.then((r) => { busy = false; msg = ok ? ok : ''; refresh(); return r; }).catch((e) => { busy = false; msg = '!' + errText(e); refresh(); }); }
  function creds(form) { const f = form || document.querySelector('form.auth'); return [f.elements.e.value.trim(), f.elements.p.value]; }
  document.addEventListener('submit', (e) => { if (e.target.matches('form.auth')) { e.preventDefault(); const [em, pw] = creds(e.target); run(window.Cloud.signIn(em, pw)); } });
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-x]'); if (!el || !window.Cloud) return; const a = el.dataset.x, C = window.Cloud;
    if (a === 'up') { const [em, pw] = creds(); run(C.signUp(em, pw)); }
    else if (a === 'google') run(C.google());
    else if (a === 'forgot') { const f = document.querySelector('form.auth'); const em = f && f.elements.e.value.trim(); if (!em) { msg = '!' + x('needEmail'); refresh(); } else run(C.resetPassword(em), x('resetSent')); }
    else if (a === 'sync') run(C.syncNow(), x('synced'));
    else if (a === 'signout') run(C.signOut());
    else if (a === 'deldata') { if (confirm(x('confDelData'))) run(C.deleteCloudData(), x('done')); }
    else if (a === 'delacc') { if (confirm(x('confDelAcc'))) run(C.deleteAccount(), x('done')); }
  });
  document.addEventListener('change', (e) => { if (e.target.dataset && e.target.dataset.x === 'stats') window.Cloud.setStats(e.target.checked); });
  if (window.Cloud) window.Cloud.on(refresh);
  window.addEventListener('kimia-synced', () => { msg = x('merged'); refresh(); });

  // Cards shown on the "Me" page
  function meCards() {
    const C = window.Cloud, u = C && C.user;
    const st = ['m', 'l', 'xl'].map((k) => '<button data-fs="' + k + '" class="' + ((K().S().fs || 'm') === k ? 'on' : '') + '">' + x('size' + k.toUpperCase()) + '</button>').join('');
    return { account: '<a class="card cta" href="#/account"><div class="ctaic" style="--ac:#1f3a5f">' + (u ? '☁️' : '🔐') + '</div><div class="grow"><b>' + x('account') + '</b><small>' + (C && C.configured ? (u ? esc(u.email || '') : esc(x('accIntro'))) : esc(x('accOff')).slice(0, 70) + '…') + '</small></div></a>',
      size: '<div class="between"><span>' + x('textSize') + '</span><span class="seg" role="group" aria-label="' + x('textSize') + '">' + st + '</span></div>',
      links: '<p class="center muted"><a href="#/about">' + x('aLink') + '</a> · <a href="#/privacy">' + x('pLink') + '</a> · ' + x('ver') + ' ' + esc(v()) + '</p>' };
  }
  window.Extra = { about, privacy, account, meCards, skipText: () => x('skip') };
})();

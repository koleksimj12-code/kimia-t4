// Student profiles, first-run welcome, and "keep my progress safe" (backup, restore, recovery copies).
// Interface text follows the EN/MS switch; progress is stored on this device and survives app updates.
(function () {
  'use strict';
  const K = () => window.UIKit, C = () => window.Core, S = () => C().S;
  const lang = () => (K().S().lang === 'ms' ? 'ms' : 'en');
  const tr = (en, ms) => (lang() === 'ms' ? ms : en);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const AV = ['🧪', '⚗️', '🔬', '🧬', '⚛️', '🚀', '🦊', '🐼', '🐯', '🦉', '🐬', '🌟', '🔥', '🍀', '🎯', '📚'];
  const TARGETS = ['', 'A+', 'A', 'A-', 'B+', 'B', 'C+', 'C', 'D', 'E'];
  const DAY = 86400000;
  let pendingAv = '', editing = null; // editing = null (own profile) | 'new'

  const me = () => { const s = S(); return { n: s.name || '', av: s.avatar || '' }; };
  const avatar = (a, n, big) => '<span class="pfav' + (big ? ' big' : '') + '" aria-hidden="true">' + (a || (n ? esc(n.trim().charAt(0).toUpperCase()) : '👤')) + '</span>';
  const daysAgo = (t) => (t ? Math.floor((Date.now() - t) / DAY) : null);
  function fmtDate(t) { if (!t) return '—'; const d = new Date(t); return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(); }
  function download(name, text) { const b = new Blob([text], { type: 'application/json' }), u = URL.createObjectURL(b), l = document.createElement('a'); l.href = u; l.download = name; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000); }
  function doBackup() { download('kimia-t4-backup-' + C().dayKey() + '.json', C().exportAll()); C().markBackup(); K().toast('✅ ' + tr('Backup saved to your downloads.', 'Sandaran disimpan dalam muat turun anda.')); }
  const needBackup = () => { const s = S(); return s.xp >= 300 && (!s.bk || Date.now() - s.bk > 14 * DAY); };

  // ---------- Home bar ----------
  function homeBar() {
    const m = me(), s = S();
    if (!m.n) {
      return '<a class="card cta pfcta" href="#/profile"><div class="ctaic" style="--ac:#2f8f6b">👤</div><div class="grow"><b>' + tr('Create your profile', 'Cipta profil anda') + '</b><small>' + tr('Add your name so your progress, badges and certificate are yours.', 'Tambah nama anda supaya kemajuan, lencana dan sijil adalah milik anda.') + '</small></div><span class="go">›</span></a>';
    }
    const lv = C().levelOf(s.xp);
    return '<div class="card pfbar"><a class="pfwho" href="#/profile" aria-label="' + tr('Open my profile', 'Buka profil saya') + '">' + avatar(m.av, m.n) + '<span class="grow"><b>' + tr('Hi, ', 'Hai, ') + esc(m.n) + '</b><small>' + tr('Level ', 'Tahap ') + lv + ' · ' + s.xp + ' XP' + (s.target ? ' · ' + tr('Goal ', 'Sasaran ') + esc(s.target) : '') + '</small></span><span class="go">' + tr('Profile', 'Profil') + ' ›</span></a>' +
      (needBackup() ? '<button class="pfnudge" data-pf="backup">💾 ' + (s.bk ? tr('Last backup ' + daysAgo(s.bk) + ' days ago. Back up now', 'Sandaran terakhir ' + daysAgo(s.bk) + ' hari lalu. Sandar sekarang') : tr('You have progress worth saving. Back it up', 'Kemajuan anda perlu disimpan. Sandar sekarang')) + '</button>' : '') + '</div>';
  }
  function meCard() {
    const m = me(), s = S();
    return '<a class="card cta pfcta" href="#/profile"><div class="ctaic" style="--ac:#2f8f6b">' + (m.av || '👤') + '</div><div class="grow"><b>' + (m.n ? esc(m.n) : tr('Create your profile', 'Cipta profil anda')) + '</b><small>' + (m.n ? tr('Profile, backup and safety of your progress', 'Profil, sandaran dan keselamatan kemajuan anda') : tr('Takes 10 seconds. Keeps your progress yours.', 'Hanya 10 saat. Kemajuan anda kekal milik anda.')) + '</small></div><span class="go">›</span></a>';
  }

  // ---------- Welcome dialog ----------
  function dlgHTML(title, sub, withSkip, extra) {
    return '<div class="pfmodal" role="dialog" aria-modal="true" aria-labelledby="pfT"><div class="card pfbox"><h2 id="pfT">' + title + '</h2><p class="muted">' + sub + '</p>' + editor(extra || {}) +
      '<div class="actions row"><button class="btn" data-pf="savenew">' + tr('Start learning', 'Mula belajar') + '</button>' + (withSkip ? '<button class="btn ghost" data-pf="skip">' + tr('Skip for now', 'Langkau dahulu') + '</button>' : '<button class="btn ghost" data-pf="cancel">' + tr('Cancel', 'Batal') + '</button>') + '</div></div></div>';
  }
  function editor(o) {
    const av = pendingAv;
    return '<label class="fld"><b>' + tr('Your name or nickname', 'Nama atau nama panggilan anda') + '</b><input id="pfName" type="text" maxlength="30" autocomplete="nickname" value="' + esc(o.n || '') + '" placeholder="' + tr('e.g. Aisyah', 'cth. Aisyah') + '"></label>' +
      '<div class="fld"><b>' + tr('Pick an avatar', 'Pilih avatar') + '</b><div class="pfgrid" role="radiogroup">' + AV.map((a) => '<button type="button" role="radio" aria-checked="' + (a === av) + '" class="pfpick' + (a === av ? ' on' : '') + '" data-pf="av" data-v="' + a + '">' + a + '</button>').join('') + '</div></div>';
  }
  function showWelcome(forNew, claim) {
    if (document.querySelector('.pfmodal')) return; pendingAv = pendingAv || AV[Math.floor(Math.random() * AV.length)];
    const d = document.createElement('div'); d.innerHTML = claim ? dlgHTML(tr('Name your profile', 'Namakan profil anda'), tr('You already have progress on this device. It becomes the first profile and stays yours. After this you can add more students.', 'Anda sudah mempunyai kemajuan pada peranti ini. Ia menjadi profil pertama dan kekal milik anda. Selepas ini anda boleh menambah pelajar lain.'), false) : forNew ? dlgHTML(tr('Add a profile', 'Tambah profil'), tr('Each student gets their own progress on this device.', 'Setiap pelajar mendapat kemajuan sendiri pada peranti ini.'), false) : dlgHTML('👋 ' + tr('Welcome to Kimia T4', 'Selamat datang ke Kimia T4'), tr('Create your profile. Your progress, badges and certificate are saved under your name on this device.', 'Cipta profil anda. Kemajuan, lencana dan sijil disimpan atas nama anda pada peranti ini.'), true);
    d.dataset.mode = forNew ? 'new' : 'first'; document.body.appendChild(d.firstChild); const inp = document.getElementById('pfName'); if (inp) setTimeout(() => inp.focus(), 50);
  }
  function closeDlg() { const m = document.querySelector('.pfmodal'); if (m) m.remove(); }
  function maybeWelcome() {
    const s = S(); s.ex = s.ex || { done: {}, q: {} };
    if (!s.name && !s.ex.done.onb && C().profiles.list().length === 1) showWelcome(false);
  }

  // ---------- Profile page ----------
  const gradeOpts = (cur) => TARGETS.map((g) => '<option value="' + g + '"' + (g === cur ? ' selected' : '') + '>' + (g || tr('Not set', 'Belum ditetapkan')) + '</option>').join('');
  function page() {
    K().setNav('me'); const s = S(), m = me(); if (!pendingAv) pendingAv = m.av || AV[0]; const list = C().profiles.list();
    const rec = C().recovery(), ach = Object.keys(s.ach).length, cl = window.Cloud && Cloud.configured;
    const persist = C().persisted;
    K().view().innerHTML = K().topbar(tr('My profile', 'Profil saya'), '#/me') + '<div class="pad">' +
      '<div class="card pfhead">' + avatar(pendingAv, m.n, true) + '<div class="grow"><h2>' + (m.n ? esc(m.n) : tr('Your profile', 'Profil anda')) + '</h2><small class="muted">' + tr('Level ', 'Tahap ') + C().levelOf(s.xp) + ' · ' + s.xp + ' XP · 🔥 ' + C().currentStreak() + ' · 🏅 ' + ach + '</small></div></div>' +
      '<div class="card"><h3>' + tr('About me', 'Tentang saya') + '</h3>' + editor({ n: m.n }) +
      '<label class="fld"><b>' + tr('School or class (optional)', 'Sekolah atau kelas (pilihan)') + '</b><input id="pfSchool" type="text" maxlength="40" value="' + esc(s.school || '') + '" placeholder="4 Sains 1"></label>' +
      '<label class="fld"><b>' + tr('My SPM Chemistry goal', 'Sasaran Kimia SPM saya') + '</b><select id="pfTarget">' + gradeOpts(s.target || '') + '</select></label>' +
      '<div class="actions row"><button class="btn" data-pf="save">💾 ' + tr('Save profile', 'Simpan profil') + '</button></div></div>' +
      '<h2>' + tr("Who's studying?", 'Siapa yang belajar?') + '</h2><div class="card pflist">' + list.map((p) => '<div class="pfrow' + (p.active ? ' act' : '') + '">' + avatar(p.av, p.n) + '<span class="grow"><b>' + (p.n ? esc(p.n) : tr('Unnamed profile', 'Profil tanpa nama')) + '</b>' + (p.active ? '<small class="muted"> · ' + tr('studying now', 'sedang belajar') + '</small>' : '') + '</span>' +
        (p.active ? '' : '<button class="chip sm" data-pf="switch" data-id="' + p.id + '">' + tr('Switch', 'Tukar') + '</button>') + (list.length > 1 ? '<button class="chip sm danger" data-pf="del" data-id="' + p.id + '" aria-label="' + tr('Delete profile', 'Padam profil') + '">🗑</button>' : '') + '</div>').join('') +
      '<button class="btn ghost wide" data-pf="add">➕ ' + tr('Add another student', 'Tambah pelajar lain') + '</button><p class="muted"><small>' + tr('Every profile keeps its own XP, streak, badges and review schedule.', 'Setiap profil menyimpan XP, streak, lencana dan jadual ulang kaji sendiri.') + '</small></p></div>' +
      '<h2 id="safe">🛡️ ' + tr('Keep my progress safe', 'Pastikan kemajuan saya selamat') + '</h2><div class="card pfsafe">' +
      '<ul class="pfst"><li class="ok">✓ ' + tr('Saved automatically on this device after every answer.', 'Disimpan secara automatik pada peranti ini selepas setiap jawapan.') + '</li>' +
      '<li class="ok">✓ ' + tr('App updates never erase your progress. A safety copy is made before each update.', 'Kemas kini aplikasi tidak pernah memadam kemajuan anda. Salinan keselamatan dibuat sebelum setiap kemas kini.') + '</li>' +
      '<li class="' + (persist ? 'ok">✓ ' + tr('This browser will not clear your data to free space.', 'Pelayar ini tidak akan mengosongkan data anda untuk ruang storan.') : 'warn">⚠️ ' + tr('The browser may clear data if the phone is very low on space. Install the app and keep a backup.', 'Pelayar mungkin mengosongkan data jika ruang telefon sangat rendah. Pasang aplikasi dan simpan sandaran.')) + '</li>' +
      '<li class="' + (s.bk ? 'ok">✓ ' + tr('Last backup: ', 'Sandaran terakhir: ') + fmtDate(s.bk) : 'warn">⚠️ ' + tr('You have not made a backup yet.', 'Anda belum membuat sandaran.')) + '</li></ul>' +
      '<div class="actions row"><button class="btn" data-pf="backup">⬇️ ' + tr('Download backup', 'Muat turun sandaran') + '</button><label class="btn ghost">⬆️ ' + tr('Restore from file', 'Pulihkan daripada fail') + '<input type="file" accept="application/json,.json" data-pf="restore" hidden></label></div>' +
      '<p class="muted"><small>' + tr('The backup file holds every profile on this device. Restoring only adds or raises progress, so it can never make you lose anything. Keep the file on Google Drive or WhatsApp to yourself.', 'Fail sandaran mengandungi semua profil pada peranti ini. Pemulihan hanya menambah atau menaikkan kemajuan, jadi anda tidak akan kehilangan apa-apa. Simpan fail di Google Drive atau WhatsApp kepada diri sendiri.') + '</small></p>' +
      (cl ? '<a class="btn ghost wide" href="#/account">☁️ ' + tr('Sign in to sync across devices', 'Log masuk untuk segerak antara peranti') + '</a>' : '') +
      (rec.length ? '<details class="pfrec"><summary>🕘 ' + tr('Recover an earlier copy', 'Pulihkan salinan terdahulu') + '</summary>' + rec.map((r) => '<div class="between"><span>' + (r.kind === 'update' ? tr('Before the last update', 'Sebelum kemas kini terakhir') : r.kind === 'copy' ? tr('Automatic copy', 'Salinan automatik') : tr('Unreadable data (rescued)', 'Data tidak boleh dibaca (diselamatkan)')) + ' · ' + r.xp + ' XP · ' + fmtDate(r.at) + '</span><button class="chip sm" data-pf="recover" data-k="' + esc(r.k) + '">' + tr('Restore', 'Pulihkan') + '</button></div>').join('') + '</details>' : '') + '</div>' +
      (window.Pack ? Pack.offlineCard() : '') + '</div>';
    if (window.Pack) setTimeout(Pack.fillOffline, 60);
  }

  // ---------- events ----------
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pf]'); if (!b) return; const a = b.dataset.pf;
    if (a === 'av') { pendingAv = b.dataset.v; document.querySelectorAll('.pfpick').forEach((x) => { const on = x.dataset.v === pendingAv; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); }); const big = document.querySelector('.pfhead .pfav'); if (big) big.textContent = pendingAv; return; }
    if (a === 'backup') { doBackup(); if (location.hash.indexOf('#/profile') === 0) page(); else if ((location.hash || '#/') === '#/') window.UI.route(); return; }
    if (a === 'skip') { S().ex.done.onb = 1; C().save(); closeDlg(); return; }
    if (a === 'cancel') { closeDlg(); return; }
    if (a === 'savenew') {
      const mode = document.querySelector('.pfmodal'); const n = (document.getElementById('pfName').value || '').trim();
      if (!n) { document.getElementById('pfName').focus(); K().toast(tr('Type a name first.', 'Taip nama dahulu.')); return; }
      const isNew = editing === 'new' && !!S().name; if (isNew) { const id = C().profiles.create(n, pendingAv); closeDlg(); editing = null; C().profiles.switchTo(id); return; }
      const claimed = editing === 'new' && S().xp > 0; editing = null; S().ex.done.onb = 1; C().profiles.set(n, pendingAv); closeDlg(); K().toast(claimed ? '✅ ' + tr('Your existing progress is now saved under ', 'Kemajuan sedia ada anda kini disimpan atas nama ') + n : '👋 ' + tr('Welcome, ', 'Selamat datang, ') + n + '!'); void mode; window.UI.route(); return;
    }
    if (a === 'add') { editing = 'new'; if (!S().name) { showWelcome(true, true); return; } pendingAv = AV[Math.floor(Math.random() * AV.length)]; showWelcome(true); return; }
    if (a === 'save') {
      const n = (document.getElementById('pfName').value || '').trim(); if (!n) { document.getElementById('pfName').focus(); K().toast(tr('Type a name first.', 'Taip nama dahulu.')); return; }
      C().profiles.set(n, pendingAv, { school: document.getElementById('pfSchool').value, target: document.getElementById('pfTarget').value }); S().ex.done.onb = 1; C().save(); K().toast('✅ ' + tr('Profile saved.', 'Profil disimpan.')); page(); return;
    }
    if (a === 'switch') { C().profiles.switchTo(b.dataset.id); return; }
    if (a === 'del') {
      const p = C().profiles.list().find((x) => x.id === b.dataset.id); if (!p) return;
      if (confirm(tr('Delete the profile "', 'Padam profil "') + (p.n || tr('Unnamed', 'Tanpa nama')) + tr('" and ALL of its progress from this device? This cannot be undone. Make a backup first if unsure.', '" dan SEMUA kemajuannya daripada peranti ini? Tindakan ini tidak boleh diundur. Buat sandaran dahulu jika ragu.'))) { C().profiles.remove(p.id); if (!p.active) page(); }
      return;
    }
    if (a === 'recover') { if (C().recover(b.dataset.k)) { K().toast('✅ ' + tr('Earlier copy restored.', 'Salinan terdahulu dipulihkan.')); page(); } return; }
  });
  document.addEventListener('change', (e) => {
    const f = e.target; if (!(f && f.dataset && f.dataset.pf === 'restore')) return; const file = f.files[0]; if (!file) return;
    const r = new FileReader(); r.onload = () => { if (C().importData(String(r.result))) { K().toast('✅ ' + tr('Progress restored.', 'Kemajuan dipulihkan.')); window.UI.route(); } else K().toast('⚠️ ' + tr('That file is not a valid Kimia T4 backup.', 'Fail itu bukan sandaran Kimia T4 yang sah.')); }; r.readAsText(file);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'pfName' && document.querySelector('.pfmodal')) { const b = document.querySelector('[data-pf="savenew"]'); if (b) b.click(); } if (e.key === 'Escape') { const m = document.querySelector('.pfmodal'); if (m && editing === 'new') { closeDlg(); editing = null; } } });

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      const u = C().upgraded; if (u && u.from && u.to && u.from !== u.to) K().toast('✅ ' + tr('Updated to version ', 'Dikemas kini ke versi ') + u.to + '. ' + tr('Your progress is safe.', 'Kemajuan anda selamat.'));
      else if (C().recovered) K().toast('🛟 ' + tr('Your progress was restored from a safety copy.', 'Kemajuan anda dipulihkan daripada salinan keselamatan.'));
      maybeWelcome();
    }, 600);
  });
  window.Profile = { homeBar, meCard, page, showWelcome, doBackup, needBackup };
})();

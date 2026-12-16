// Optional free login + progress sync (Firebase Spark plan) and optional anonymous visit counts (GoatCounter).
// Everything is OFF until js/config.js is filled in. The Firebase SDK is loaded only when needed.
(function () {
  'use strict';
  const cfg = window.KIMIA_CONFIG || {}, fb = cfg.firebase || {};
  const configured = !!(fb.apiKey && fb.projectId);
  const FLAG = 'kimiaT4:cloud', NOSTATS = 'kimiaT4:nostats';
  const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  let auth = null, db = null, user = null, ready = null, timer = null, applying = false, listeners = [], info = { last: null, error: null, busy: false };
  const lsGet = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* ignore */ } };
  const emit = () => listeners.forEach((f) => { try { f(); } catch (e) { /* ignore */ } });
  const loadJs = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('network')); document.head.appendChild(s); });

  function init() {
    if (!configured) return Promise.resolve(false);
    if (ready) return ready;
    ready = (window.firebase ? Promise.resolve() : loadJs(SDK + 'firebase-app-compat.js').then(() => loadJs(SDK + 'firebase-auth-compat.js')).then(() => loadJs(SDK + 'firebase-firestore-compat.js')))
      .then(() => {
        const app = window.firebase.apps.length ? window.firebase.app() : window.firebase.initializeApp(fb);
        auth = window.firebase.auth(app); db = window.firebase.firestore(app);
        auth.onAuthStateChanged((u) => { user = u; if (u) { lsSet(FLAG, '1'); pullThenPush(); } emit(); });
        return true;
      }).catch((e) => { ready = null; info.error = e.message || 'error'; emit(); return false; });
    return ready;
  }
  const ref = () => db.collection('users').doc(user.uid);
  function pullThenPush() {
    if (!user) return Promise.resolve();
    info.busy = true; info.error = null; emit();
    return ref().get().then((snap) => {
      if (snap.exists) { const d = snap.data(); let o = null; try { o = JSON.parse(d.data); } catch (e) { /* ignore */ } applying = true; try { window.Core.merge(o); } finally { applying = false; } }
      return push(true);
    }).then(() => { info.last = Date.now(); info.busy = false; emit(); window.dispatchEvent(new Event('kimia-synced')); })
      .catch((e) => { info.busy = false; info.error = e.code || e.message || 'error'; emit(); });
  }
  function push(now) {
    if (!user || applying) return Promise.resolve();
    clearTimeout(timer);
    const run = () => ref().set({ data: window.Core.exportData(), updated: Date.now() }).then(() => { info.last = Date.now(); info.error = null; emit(); });
    if (now) return run();
    timer = setTimeout(() => { run().catch((e) => { info.error = e.code || 'error'; emit(); }); }, 4000);
    return Promise.resolve();
  }
  const wrap = (fn) => init().then((ok) => { if (!ok) throw new Error(info.error || 'network'); return fn(); });
  const api = {
    configured, cfg,
    get user() { return user; }, get info() { return info; },
    on(fn) { listeners.push(fn); }, off(fn) { listeners = listeners.filter((f) => f !== fn); },
    init,
    signIn: (e, p) => wrap(() => auth.signInWithEmailAndPassword(e, p)),
    signUp: (e, p) => wrap(() => auth.createUserWithEmailAndPassword(e, p)),
    google: () => wrap(() => auth.signInWithPopup(new window.firebase.auth.GoogleAuthProvider())),
    resetPassword: (e) => wrap(() => auth.sendPasswordResetEmail(e)),
    signOut: () => wrap(() => auth.signOut()).then(() => { lsSet(FLAG, null); user = null; emit(); }),
    syncNow: () => wrap(() => pullThenPush()),
    deleteCloudData: () => wrap(() => ref().delete()).then(() => { info.last = null; emit(); }),
    deleteAccount: () => wrap(() => ref().delete().then(() => user.delete())).then(() => { lsSet(FLAG, null); user = null; emit(); }),
    statsOn: () => !!cfg.goatcounter && lsGet(NOSTATS) !== '1',
    setStats(on) { lsSet(NOSTATS, on ? null : '1'); emit(); }
  };
  window.Cloud = api;
  if (window.Core && window.Core.onSave) window.Core.onSave(() => { if (user && !applying) push(false); });
  if (configured && lsGet(FLAG) === '1') init(); // returning user: reconnect quietly in the background

  // Anonymous, cookie-free visit counts (GoatCounter) - only if you set a code, and never if the visitor opted out / sends Do-Not-Track.
  if (cfg.goatcounter && navigator.doNotTrack !== '1' && lsGet(NOSTATS) !== '1' && location.protocol.startsWith('http') && !/^(localhost|127\.)/.test(location.hostname)) {
    window.goatcounter = { no_onload: true, endpoint: 'https://' + cfg.goatcounter + '.goatcounter.com/count' };
    const count = () => { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: '/' + (location.hash || '#/').replace(/^#\/?/, '') }); };
    loadJs('https://gc.zgo.at/count.js').then(() => { count(); window.addEventListener('hashchange', count); }).catch(() => {});
  }
})();

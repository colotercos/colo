// Firebase compartilhado pelo site do Colo (banco + login anônimo/Google).
const C = window.COLO || {};
const G = 'https://www.gstatic.com/firebasejs/10.12.2/';
export let db = null, F = null, A = null, auth = null;
if (C.firebase && C.firebase.apiKey) {
  try {
    const m = await import(G + 'firebase-app.js');
    F = await import(G + 'firebase-database.js');
    A = await import(G + 'firebase-auth.js');
    const app = m.initializeApp(C.firebase);
    db = F.getDatabase(app);
    auth = A.getAuth(app);
  } catch (e) { db = null; }
}
// usuário (anônimo por padrão; vira conta Google se a pessoa quiser)
export const usuario = new Promise(res => {
  if (!auth) return res(null);
  let feito = false;
  A.onAuthStateChanged(auth, u => {
    if (u) { if (!feito) { feito = true; res(u); } }
    else A.signInAnonymously(auth).catch(() => { if (!feito) { feito = true; res(null); } });
  });
  setTimeout(() => { if (!feito) { feito = true; res(null); } }, 8000);
});

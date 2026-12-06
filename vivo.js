// Parte "ao vivo" da página do Colo.
// mural.json: intenções já cuidadas pela Íris (atualizado de hora em hora).
// Firebase: só o contador "Rezei por você" e quem está com o terço aberto agora.
const C = window.COLO || {};
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const G = 'https://www.gstatic.com/firebasejs/10.12.2/';

// links do Tally
document.querySelectorAll('a.tally').forEach(a => { if (C.amigo) { a.href = C.amigo; a.target = '_blank'; a.rel = 'noopener'; } else a.hidden = true; });
$('#abrir').onclick = () => {
  if (!C.intencao) return;
  if (window.Tally) window.Tally.openPopup(C.intencao, {layout: 'modal', width: 560, overlay: true, autoClose: 0});
  else location.href = 'https://tally.so/r/' + C.intencao;
};

// Firebase (opcional: sem ele a página funciona, só sem contadores)
let db = null, F = null;
if (C.firebase && C.firebase.apiKey) {
  try {
    const app = await import(G + 'firebase-app.js');
    F = await import(G + 'firebase-database.js');
    db = F.getDatabase(app.initializeApp(C.firebase));
  } catch (e) { db = null; }
}

// quem está com o terço aberto agora (número real)
function live(n) {
  const el = $('#live'); el.hidden = false;
  el.querySelector('span').textContent = n <= 1
    ? 'Você está com o terço aberto agora'
    : `Você e mais ${n - 1} ${n - 1 == 1 ? 'pessoa estão' : 'pessoas estão'} com o terço aberto agora`;
}
if (!db) live(1);
else {
  const me = F.push(F.ref(db, 'presenca'));
  F.onValue(F.ref(db, '.info/connected'), s => { if (s.val() === true) F.onDisconnect(me).remove().then(() => F.set(me, true)); });
  F.onValue(F.ref(db, 'presenca'), s => live(Math.max(1, s.size)));
}

// mural
const feitos = (() => { try { return JSON.parse(localStorage.getItem('colo-rezei') || '[]'); } catch (e) { return []; } })();
let itens = [], rezas = {};
function render() {
  const box = $('#mlist');
  if (!itens.length) {
    box.innerHTML = `<div class="empty" style="grid-column:1/-1"><b>O mural está esperando a primeira intenção</b>Seja a primeira pessoa a deixar a sua. Quem passar por aqui vai rezar por você.</div>`;
    return;
  }
  box.innerHTML = itens.map(it => {
    const quem = it.nome ? `${esc(it.nome)}, ${esc(it.cidade)}` : `Alguém de ${esc(it.cidade)}`;
    const n = rezas[it.id] || 0, f = feitos.includes(it.id);
    return `<article class="int"><q>${esc(it.texto)}</q><span class="who">${quem}</span>
      <button class="${f ? 'feito' : 'sec'}" data-id="${esc(it.id)}" ${f ? 'disabled' : ''}>${f ? 'Você rezou' : 'Rezei por você'}${db ? ' · ' + n : ''}</button></article>`;
  }).join('');
}
try {
  const r = await fetch('mural.json?v=' + Math.floor(Date.now() / 300000), {cache: 'no-store'});
  const a = r.ok ? await r.json() : [];
  itens = (Array.isArray(a) ? a : []).filter(x => x && /^[\w-]{1,40}$/.test(x.id) && x.texto).slice(0, 90);
} catch (e) { itens = []; }
render();
if (db) F.onValue(F.ref(db, 'rezas'), s => { rezas = s.val() || {}; render(); });

$('#mlist').addEventListener('click', async e => {
  const b = e.target.closest('button[data-id]'); if (!b || b.disabled) return;
  const id = b.dataset.id; b.disabled = true;
  try {
    if (db) await F.runTransaction(F.ref(db, 'rezas/' + id), v => (v || 0) + 1);
    feitos.push(id); try { localStorage.setItem('colo-rezei', JSON.stringify(feitos.slice(-300))); } catch (e) {}
    b.className = 'feito'; b.textContent = 'Você rezou' + (db ? ' · ' + ((rezas[id] || 0)) : '');
  } catch (err) { b.disabled = false; }
});

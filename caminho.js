// "Meu caminho": terços no ano, sequências, medalhas, pontos e o contador de todos.
import { db, F, A, auth, usuario } from './fb.js';
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dia = d => d.toLocaleDateString('sv-SE');
const ANO = new Date().getFullYear();
const MIN = {terco: 8 * 60e3, dezena: 90e3};
const K = {terco: 't', dezena: 'd'};

// ---------- dados: no aparelho e, com consentimento, na conta ----------
const vazio = () => ({dias: {}, tot: {t: 0, d: 0}, m: {}});
let local = (() => { try { return Object.assign(vazio(), JSON.parse(localStorage.getItem('colo-caminho') || '{}')); } catch (e) { return vazio(); } })();
let dados = local, user = null, nuvem = false;
const consent = () => { try { return localStorage.getItem('colo-consent'); } catch (e) { return null; } };
const salvarLocal = () => { try { localStorage.setItem('colo-caminho', JSON.stringify(local)); } catch (e) {} };

function somar(obj, tipo, misterio, d) {
  const k = K[tipo];
  obj.dias[d] = obj.dias[d] || {};
  obj.dias[d][k] = (obj.dias[d][k] || 0) + 1;
  obj.tot[k] = (obj.tot[k] || 0) + 1;
  if (tipo === 'terco') obj.m[misterio] = (obj.m[misterio] || 0) + 1;
}

// ---------- cálculos ----------
const semana = s => { const d = new Date(s + 'T12:00'); const w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return dia(d); };
const mes = s => s.slice(0, 7);
function seguidos(chaves, atual, anterior) {
  let n = 0, k = chaves.has(atual) ? atual : anterior(atual);
  while (chaves.has(k)) { n++; k = anterior(k); }
  return n;
}
function calcula(D) {
  const dias = Object.entries(D.dias || {});
  const comTerco = new Set(dias.filter(([, v]) => (v.t || 0) > 0).map(([k]) => k));
  const hoje = dia(new Date());
  const ontem = s => { const d = new Date(s + 'T12:00'); d.setDate(d.getDate() - 1); return dia(d); };
  const semAnt = s => { const d = new Date(s + 'T12:00'); d.setDate(d.getDate() - 7); return dia(d); };
  const mesAnt = s => { const [y, m] = s.split('-').map(Number); return m == 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, '0')}`; };
  const seqDias = seguidos(comTerco, hoje, ontem);
  let melhor = 0; [...comTerco].sort().forEach((k, i, a) => { let n = 1; let p = k; while (comTerco.has(ontem(p))) { n++; p = ontem(p); } melhor = Math.max(melhor, n); });
  const semanas = seguidos(new Set([...comTerco].map(semana)), semana(hoje), semAnt);
  const meses = seguidos(new Set([...comTerco].map(mes)), mes(hoje), mesAnt);
  const ano = dias.filter(([k]) => k.startsWith(ANO)).reduce((a, [, v]) => ({t: a.t + (v.t || 0), d: a.d + (v.d || 0)}), {t: 0, d: 0});
  const t = D.tot?.t || 0, dz = D.tot?.d || 0, mist = [0, 1, 2, 3].filter(k => (D.m || {})[k] > 0).length;
  const med = MEDALHAS.map(m => ({...m, ok: m.v({t, dz, melhor, semanas, meses, mist}) >= m.meta, prog: Math.min(m.meta, m.v({t, dz, melhor, semanas, meses, mist}))}));
  const pontos = 10 * t + 2 * dz + 50 * med.filter(m => m.ok).length;
  const nivel = NIVEIS.filter(n => pontos >= n[0]).pop(), prox = NIVEIS.find(n => n[0] > pontos);
  return {seqDias, melhor, semanas, meses, ano, t, dz, med, pontos, nivel, prox, hoje: D.dias?.[hoje] || {}};
}
const MEDALHAS = [
  {n: 'Primeiro terço', d: 'Rezou o primeiro terço completo', meta: 1, v: s => s.t},
  {n: 'Uma semana', d: '7 dias seguidos com terço', meta: 7, v: s => s.melhor},
  {n: 'Novena', d: '9 dias seguidos com terço', meta: 9, v: s => s.melhor},
  {n: 'Um mês de colo', d: '30 dias seguidos com terço', meta: 30, v: s => s.melhor},
  {n: 'Novena de 54 dias', d: '54 dias seguidos, a novena mais bonita', meta: 54, v: s => s.melhor},
  {n: 'Quatro semanas', d: '4 semanas seguidas rezando', meta: 4, v: s => s.semanas},
  {n: 'Três meses', d: '3 meses seguidos rezando', meta: 3, v: s => s.meses},
  {n: 'Todos os mistérios', d: 'Gozosos, dolorosos, gloriosos e luminosos', meta: 4, v: s => s.mist},
  {n: '50 terços', d: 'Cinquenta terços rezados', meta: 50, v: s => s.t},
  {n: '100 terços', d: 'Cem terços rezados', meta: 100, v: s => s.t},
];
const NIVEIS = [[0, 'Conta'], [100, 'Dezena'], [300, 'Mistério'], [700, 'Terço'], [1500, 'Rosário'], [3000, 'Santo Rosário']];

// ---------- desenho ----------
function render() {
  const s = calcula(dados);
  $('#cm-seq').textContent = s.seqDias;
  $('#cm-seq-l').textContent = s.seqDias == 1 ? 'dia seguido' : 'dias seguidos';
  $('#cm-ano').textContent = s.ano.t;
  $('#cm-sem').textContent = s.semanas;
  $('#cm-mes').textContent = s.meses;
  $('#cm-dz').textContent = s.dz;
  $('#cm-sem-l').textContent = s.semanas == 1 ? 'semana seguida' : 'semanas seguidas';
  $('#cm-mes-l').textContent = s.meses == 1 ? 'mês seguido' : 'meses seguidos';
  $('#cm-dz-l').textContent = s.dz == 1 ? 'dezena avulsa' : 'dezenas avulsas';
  $('#cm-ano-l').textContent = (s.ano.t == 1 ? 'terço em ' : 'terços em ') + ANO;
  $('#cm-pts').textContent = s.pontos.toLocaleString('pt-BR');
  $('#cm-nivel').textContent = s.nivel[1];
  const falta = s.prox ? s.prox[0] - s.pontos : 0, base = s.nivel[0];
  $('#cm-prox').textContent = s.prox ? `Faltam ${falta} pontos para ${s.prox[1]}` : 'Nível máximo. Que bênção!';
  $('#cm-bar').style.width = s.prox ? (100 * (s.pontos - base) / (s.prox[0] - base)).toFixed(1) + '%' : '100%';
  $('#cm-hoje').textContent = s.hoje.t ? (s.hoje.t == 1 ? 'Hoje você já rezou um terço.' : `Hoje você já rezou ${s.hoje.t} terços.`) : s.seqDias ? 'Reze um terço hoje para não perder a sequência.' : 'Comece hoje a sua sequência.';
  $('#cm-med').innerHTML = s.med.map(m => `<li class="${m.ok ? 'ok' : ''}"><span class="md" aria-hidden="true"></span><div><b>${esc(m.n)}</b><small>${m.ok ? esc(m.d) : `${m.prog} de ${m.meta} · ${esc(m.d)}`}</small></div></li>`).join('');
  // mapa das últimas 20 semanas
  const cel = [], hoje = new Date(), ini = new Date(); ini.setDate(hoje.getDate() - 139 - ((hoje.getDay() + 6) % 7));
  for (let d = new Date(ini); d <= hoje; d.setDate(d.getDate() + 1)) {
    const v = dados.dias[dia(d)] || {}, n = v.t ? Math.min(3, v.t) : v.d ? 0.5 : 0;
    cel.push(`<i class="h${n == 0.5 ? 'd' : n}" title="${d.toLocaleDateString('pt-BR')}: ${v.t || 0} terço(s), ${v.d || 0} dezena(s)"></i>`);
  }
  $('#cm-mapa').innerHTML = cel.join('');
}

// ---------- consentimento e conta ----------
function painelConta() {
  const c = consent();
  $('#cm-pede').hidden = c !== null;
  $('#cm-conta').hidden = c !== 'sim' || !nuvem;
  if (user) {
    const google = user.providerData.some(p => p.providerId === 'google.com');
    const temGoogle = !!(window.COLO || {}).loginGoogle;
    $('#cm-google').hidden = google || !temGoogle;
    $('#cm-quem').textContent = google ? `Seu caminho está salvo na conta ${user.displayName || user.email || 'Google'}.` : temGoogle ? 'Seu caminho está salvo neste aparelho. Entre com o Google para não perder se trocar de celular e participar das campanhas.' : 'Seu caminho está salvo com segurança neste aparelho e no nosso banco, sem nome e sem telefone.';
  }
}
async function ligarNuvem() {
  if (!db || !user || consent() !== 'sim') { nuvem = false; painelConta(); return; }
  nuvem = true;
  const ref = F.ref(db, 'u/' + user.uid);
  const snap = await F.get(ref).catch(() => null);
  const remoto = snap && snap.val();
  if (!remoto?.perfil) await F.update(ref, {perfil: {criado: F.serverTimestamp(), consentimento: true}}).catch(() => {});
  F.onValue(F.ref(db, 'u/' + user.uid), s => { const v = s.val() || {}; dados = Object.assign(vazio(), {dias: v.dias || {}, tot: Object.assign({t: 0, d: 0}, v.tot), m: v.m || {}}); render(); });
  painelConta();
}
$('#cm-sim').onclick = () => { try { localStorage.setItem('colo-consent', 'sim'); } catch (e) {} ligarNuvem(); painelConta(); };
$('#cm-nao').onclick = () => { try { localStorage.setItem('colo-consent', 'nao'); } catch (e) {} painelConta(); };
$('#cm-google').onclick = async () => {
  if (!auth) return;
  const prov = new A.GoogleAuthProvider();
  try { await A.linkWithPopup(auth.currentUser, prov); }
  catch (e) {
    if (e.code === 'auth/credential-already-in-use') {
      const cred = A.GoogleAuthProvider.credentialFromError(e);
      if (cred) await A.signInWithCredential(auth, cred).catch(() => {});
    } else if (e.code !== 'auth/popup-closed-by-user') $('#cm-quem').textContent = 'Não deu para entrar agora. Tente de novo em instantes.';
  }
  user = auth.currentUser; await ligarNuvem();
};
$('#cm-apagar').onclick = async () => {
  if (!confirm('Apagar todo o seu caminho de oração? Isso não pode ser desfeito.')) return;
  local = vazio(); salvarLocal(); dados = local;
  if (db && user) await F.remove(F.ref(db, 'u/' + user.uid)).catch(() => {});
  try { localStorage.removeItem('colo-consent'); } catch (e) {}
  nuvem = false; render(); painelConta();
};

// ---------- eventos do terço ----------
addEventListener('colo:inicio', () => { if (db && user) F.set(F.ref(db, `u/${user.uid}/inicio`), F.serverTimestamp()).catch(() => {}); });
addEventListener('colo:fim', async e => {
  const {tipo, misterio, ms, comecou} = e.detail, d = dia(new Date());
  const msg = $('#festa-msg');
  if (!comecou || ms < MIN[tipo]) {
    msg.textContent = tipo === 'terco' ? 'Para contar no seu caminho, o terço precisa de pelo menos 8 minutos de oração, conta por conta.' : 'Para contar no seu caminho, a dezena precisa de pelo menos 1 minuto e meio de oração.';
    return;
  }
  somar(local, tipo, misterio, d); salvarLocal();
  if (!nuvem) { dados = local; render(); }
  if (db && user) {
    const k = K[tipo], inc = F.increment(1), up = {[`u/${user.uid}/inicio`]: F.serverTimestamp(), [`g/${ANO}/${k}`]: inc};
    if (nuvem) { up[`u/${user.uid}/dias/${d}/${k}`] = inc; up[`u/${user.uid}/tot/${k}`] = inc; if (tipo === 'terco') up[`u/${user.uid}/m/${misterio}`] = inc; }
    await F.update(F.ref(db), up).catch(() => {});
  }
  const s = calcula(nuvem ? dados : local);
  msg.textContent = tipo === 'terco' ? `+10 pontos · ${s.seqDias} ${s.seqDias == 1 ? 'dia seguido' : 'dias seguidos'} rezando` : '+2 pontos no seu caminho';
});

// ---------- contador de todos ----------
if (db) F.onValue(F.ref(db, 'g/' + ANO), s => { const v = s.val() || {}; $('#juntos').textContent = (v.t || 0).toLocaleString('pt-BR'); $('#juntos-d').textContent = (v.d || 0).toLocaleString('pt-BR'); });

render(); painelConta();
user = await usuario;
if (user) ligarNuvem(); else painelConta();

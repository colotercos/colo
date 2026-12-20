/* Medição de audiência do Condado (PostHog · projeto Condado LGF).
   Nada é registrado antes do aceite. Sem gravação de sessão; textos da página e campos de formulário são mascarados.
   Uso: <script src="analytics.js" data-marca="colo" data-site="colo" data-cor="#F5A524" data-tinta="#24324A" data-fundo="#F3EEE4" data-texto="#24324A" data-privacidade="#dados" defer></script> */
(function () {
  var me = document.currentScript || document.querySelector('script[data-marca]');
  var cfg = me ? me.dataset : {};
  var KEY = 'ck-condado';
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing identify reset get_distinct_id".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  /* o PostHog só é carregado depois do aceite: antes disso, nenhum script de medição nem cookie */
  var ligado = false;
  function ligar() {
    if (ligado) return; ligado = true;
    posthog.init('phc_CGeBRGz89bcjWdh7uf5gtExu5dpBMn2884DcDdriq6m2', {
      api_host: 'https://us.i.posthog.com',
      disable_session_recording: true,
      mask_all_text: true,
      mask_all_element_attributes: true,
      persistence: 'localStorage+cookie'
    });
    posthog.register({ marca: cfg.marca || 'condado', site: cfg.site || cfg.marca || 'condado' });
  }
  /* evento próprio: window.medir('nome_do_evento', {propriedade: 'valor'}) — só registra depois do aceite */
  window.medir = function (nome, props) { if (!ligado) return; try { posthog.capture(nome, props || {}); } catch (e) {} };

  var v = null; try { v = localStorage.getItem(KEY); } catch (e) {}
  if (v === 'sim') { ligar(); return; }
  if (v === 'nao') return;

  function banner() {
    var cor = cfg.cor || '#0B5FFF', tinta = cfg.tinta || '#fff', fundo = cfg.fundo || '#fff', texto = cfg.texto || '#111';
    var b = document.createElement('div');
    b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Aviso de cookies');
    b.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));max-width:560px;margin:0 auto;padding:14px 16px;border-radius:16px;background:' + fundo + ';color:' + texto + ';box-shadow:0 12px 32px rgba(0,0,0,.25);font:15px/1.45 system-ui,sans-serif;z-index:2147483000';
    var p = document.createElement('p'); p.style.margin = '0';
    p.appendChild(document.createTextNode('Usamos cookies de medição para entender como o site é usado e melhorá-lo. Nada é registrado sem o seu aceite. '));
    var a = document.createElement('a'); a.href = cfg.privacidade || 'privacidade.html'; a.textContent = 'Saiba mais'; a.style.color = 'inherit'; p.appendChild(a);
    var row = document.createElement('div'); row.style.cssText = 'display:flex;gap:8px;margin-top:10px';
    function btn(t, primario) {
      var x = document.createElement('button'); x.type = 'button'; x.textContent = t;
      x.style.cssText = 'flex:1;min-height:44px;border-radius:12px;font:600 15px system-ui,sans-serif;cursor:pointer;border:2px solid ' + cor + ';' + (primario ? 'background:' + cor + ';color:' + tinta : 'background:transparent;color:' + texto);
      return x;
    }
    var nao = btn('Recusar', false), sim = btn('Aceitar', true);
    nao.onclick = function () { try { localStorage.setItem(KEY, 'nao'); } catch (e) {} b.remove(); };
    sim.onclick = function () { try { localStorage.setItem(KEY, 'sim'); } catch (e) {} ligar(); b.remove(); };
    row.appendChild(nao); row.appendChild(sim); b.appendChild(p); b.appendChild(row);
    document.body.appendChild(b);
  }
  if (document.body) banner(); else document.addEventListener('DOMContentLoaded', banner);
})();
/* rever a escolha de cookies (link "Cookies" no rodapé) */
window.revisarCookies = function () { try { localStorage.removeItem('ck-condado'); } catch (e) {} location.reload(); };

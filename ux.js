/* Pacote de interações (padrão Landgraf): barra com indicador que desliza, cabeçalho que encolhe,
   ondinha no toque, pulso de confirmação, entrada em cascata, revelar com máscara e ícone com desfoque. */
(function(C){
 const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.documentElement.classList.add('ux-js');
 // 1. barra de navegação com indicador que desliza entre as abas
 const nav=document.querySelector(C.nav);
 if(nav){
  nav.classList.add('ux-nav');const ind=document.createElement('span');ind.className='ux-ind';nav.prepend(ind);
  let atual=null;
  const mover=()=>{const a=[...nav.querySelectorAll('a')].find(C.ativo);nav.querySelectorAll('a').forEach(x=>x.classList.toggle('ux-on',x===a));
   if(!a){ind.style.opacity=0;return}ind.style.opacity=1;
   ind.style.width=a.offsetWidth+'px';ind.style.height=a.offsetHeight+'px';ind.style.transform=`translate(${a.offsetLeft}px,${a.offsetTop}px)`;
   if(a!==atual){atual=a}};
  new MutationObserver(mover).observe(nav,{subtree:true,attributes:true,attributeFilter:['class','aria-current']});
  addEventListener('resize',mover);addEventListener('load',mover);mover();setTimeout(mover,300);
 }
 // 2. cabeçalho que encolhe ao rolar
 const hd=document.querySelector(C.header);
 if(hd){hd.classList.add('ux-hd');let t=false;addEventListener('scroll',()=>{if(t)return;t=true;requestAnimationFrame(()=>{hd.classList.toggle('ux-min',scrollY>30);t=false})},{passive:true})}
 // 3. ondinha que nasce no ponto do toque (origem do toque)
 if(!rm)document.addEventListener('pointerdown',e=>{const b=e.target.closest(C.botoes);if(!b||b.disabled)return;
  b.classList.add('ux-rp');const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,s=document.createElement('span');
  s.className='ux-r';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),520)});
 // 4. pulso pra confirmar (a pessoa sente que deu certo)
 document.addEventListener('click',e=>{const b=e.target.closest(C.confirmar);if(!b)return;
  const chave=[...b.attributes].find(a=>a.name.startsWith('data-')&&a.value);
  setTimeout(()=>{let alvo=b;if(!b.isConnected&&chave)alvo=document.querySelector(`[${chave.name}="${CSS.escape(chave.value)}"]`);if(!alvo)return;
   alvo.classList.remove('ux-pulse');void alvo.offsetWidth;alvo.classList.add('ux-pulse');setTimeout(()=>alvo.classList.remove('ux-pulse'),500)},40)});
 // 5. entrada em cascata e revelar com máscara
 const io='IntersectionObserver' in window?new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('ux-in');io.unobserve(en.target)}})},{rootMargin:'0px 0px -8% 0px'}):null;
 const vistos=new Set();const chaveDe=el=>{const p=el.closest('[data-id]');return p?p.dataset.id:null};
 const marcar=()=>{if(!io)return;
  document.querySelectorAll(C.cascata).forEach(el=>{if(el.dataset.ux)return;el.dataset.ux=1;const k=chaveDe(el);if(k&&vistos.has(k))return;if(k)vistos.add(k);const irmaos=[...el.parentElement.children].filter(x=>x.matches(C.cascata));
   el.style.transitionDelay=Math.min(irmaos.indexOf(el),8)*60+'ms';el.classList.add('ux-rv');io.observe(el)});
  document.querySelectorAll(C.mascara).forEach(el=>{if(el.dataset.ux)return;el.dataset.ux=1;const k=chaveDe(el);if(k&&vistos.has(k+'m'))return;if(k)vistos.add(k+'m');el.classList.add('ux-mk');io.observe(el)})};
 marcar();new MutationObserver(marcar).observe(document.body,{childList:true,subtree:true});
 setTimeout(()=>document.querySelectorAll('.ux-rv,.ux-mk').forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)el.classList.add('ux-in')}),1600);
 // 6. ícone com desfoque quando troca (play/pausa)
 (C.icones||[]).forEach(sel=>{const el=document.querySelector(sel);if(!el)return;new MutationObserver(()=>{el.classList.remove('ux-blur');void el.offsetWidth;el.classList.add('ux-blur')}).observe(el,{childList:true,subtree:true,attributes:true,attributeFilter:['d']})});
})(window.UX_CFG||{});

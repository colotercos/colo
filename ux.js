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

 // 7. segurar pra atalhos (menu rápido ao segurar o dedo)
 const sheet=document.createElement('div');sheet.className='ux-sheet';sheet.hidden=true;sheet.innerHTML='<div class="ux-box" role="menu"></div>';document.body.appendChild(sheet);
 const fechar=()=>{sheet.hidden=true};sheet.addEventListener('click',e=>{if(e.target===sheet)fechar()});addEventListener('keydown',e=>{if(e.key==='Escape')fechar()});
 window.UX={menu:(titulo,acoes)=>{const bx=sheet.firstChild;bx.innerHTML='';const t=document.createElement('div');t.className='ux-t';t.textContent=titulo;bx.appendChild(t);
  acoes.forEach(([rot,fn])=>{const b=document.createElement('button');b.textContent=rot;b.onclick=()=>{fechar();fn()};bx.appendChild(b)});
  const x=document.createElement('button');x.className='ux-x';x.textContent='Fechar';x.onclick=fechar;bx.appendChild(x);sheet.hidden=false;(bx.querySelector('button')||x).focus()}};
 if(C.segurar){let tm=null,el0=null,x0=0,y0=0;
  const marcarHold=()=>document.querySelectorAll(C.segurar.sel).forEach(el=>el.classList.add('ux-hold'));marcarHold();new MutationObserver(marcarHold).observe(document.body,{childList:true,subtree:true});
  const cancela=()=>{clearTimeout(tm);tm=null;if(el0)el0.classList.remove('ux-holding');el0=null};
  document.addEventListener('pointerdown',e=>{const el=e.target.closest(C.segurar.sel);if(!el)return;el0=el;x0=e.clientX;y0=e.clientY;el.classList.add('ux-holding');
   tm=setTimeout(()=>{const a=C.segurar.acoes(el);el.classList.remove('ux-holding');tm=null;if(navigator.vibrate)try{navigator.vibrate(12)}catch(_){};
    if(a&&a.itens&&a.itens.length){UX.menu(a.titulo,a.itens);el.dataset.uxSegurou=Date.now()}},520)});
  document.addEventListener('pointermove',e=>{if(tm&&(Math.abs(e.clientX-x0)>10||Math.abs(e.clientY-y0)>10))cancela()},{passive:true});
  ['pointerup','pointercancel','scroll'].forEach(t=>document.addEventListener(t,()=>{if(tm)cancela()},{passive:true}));
  document.addEventListener('click',e=>{const el=e.target.closest(C.segurar.sel);if(el&&el.dataset.uxSegurou&&Date.now()-el.dataset.uxSegurou<800){e.preventDefault();e.stopPropagation()}},true);
  document.addEventListener('contextmenu',e=>{if(e.target.closest(C.segurar.sel))e.preventDefault()});
 }
 // 8. deslizar o dedo para trocar de aba
 if(nav&&C.deslizar!==false){let sx=0,sy=0,ok=false;
  document.addEventListener('touchstart',e=>{const t=e.target;ok=!t.closest(C.semDeslizar||'input,textarea,select')&&!sheet.offsetParent&&!t.closest('.ux-sheet');
   let p=t;while(p&&p!==document.body){if(p.scrollWidth>p.clientWidth+4&&/(auto|scroll)/.test(getComputedStyle(p).overflowX)){ok=false;break}p=p.parentElement}
   sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
  document.addEventListener('touchend',e=>{if(!ok)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;
   if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.8)return;const ls=[...nav.querySelectorAll('a')],i=ls.findIndex(C.ativo);if(i<0)return;
   const n=ls[i+(dx<0?1:-1)];if(n)n.click()},{passive:true});
 }
 // 9. efeito elástico no começo e no fim da página (Android; o iPhone já faz sozinho)
 const iOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const mainEl=C.elastico&&document.querySelector(C.elastico);
 if(mainEl&&!iOS&&!rm){mainEl.classList.add('ux-elas');let y0=0,puxa=0,ativo=false;
  document.addEventListener('touchstart',e=>{y0=e.touches[0].clientY;const fim=innerHeight+scrollY>=document.documentElement.scrollHeight-2;ativo=(scrollY<=0||fim)&&!e.target.closest('.ux-sheet,input,textarea')},{passive:true});
  document.addEventListener('touchmove',e=>{if(!ativo)return;const d=e.touches[0].clientY-y0,fim=innerHeight+scrollY>=document.documentElement.scrollHeight-2;
   if((scrollY<=0&&d>0)||(fim&&d<0)){puxa=Math.sign(d)*Math.min(70,Math.sqrt(Math.abs(d))*5);mainEl.classList.add('ux-pux');mainEl.style.transform=`translateY(${puxa}px)`}},{passive:true});
  document.addEventListener('touchend',()=>{if(!puxa)return;mainEl.classList.remove('ux-pux');mainEl.style.transform='';puxa=0},{passive:true});
 }

 // 10. expandir o cartão: cresce de onde estava até a tela cheia e volta para o mesmo lugar
 UX.expandir=(origem,conteudo)=>{const r=origem.getBoundingClientRect(),br=getComputedStyle(origem).borderRadius;
  const ov=document.createElement('div');ov.className='ux-exp';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
  const pos=(x)=>{ov.style.top=x.top+'px';ov.style.left=x.left+'px';ov.style.width=x.width+'px';ov.style.height=x.height+'px'};
  pos(r);ov.style.borderRadius=br;const fx=document.createElement('button');fx.className='ux-fecha';fx.setAttribute('aria-label','Fechar');fx.textContent='×';
  const ct=document.createElement('div');ct.className='ux-cont';ct.appendChild(conteudo);ov.append(fx,ct);document.body.appendChild(ov);
  const html=document.documentElement,ov0=html.style.overflow;html.style.overflow='hidden';
  requestAnimationFrame(()=>requestAnimationFrame(()=>{pos({top:0,left:0,width:innerWidth,height:innerHeight});ov.style.borderRadius='0px';ov.classList.add('ux-cheio');fx.focus()}));
  const fechar=()=>{ov.classList.remove('ux-cheio');ov.scrollTop=0;const r2=origem.isConnected?origem.getBoundingClientRect():r;pos(r2);ov.style.borderRadius=br;html.style.overflow=ov0;
   setTimeout(()=>ov.remove(),rm?0:440);removeEventListener('keydown',esc);removeEventListener('popstate',volta)};
  const esc=e=>{if(e.key==='Escape')fechar()};addEventListener('keydown',esc);
  history.pushState({ux:1},'');const volta=()=>fechar();addEventListener('popstate',volta);
  fx.onclick=()=>history.back();ov.fechar=()=>history.back();return ov};
})(window.UX_CFG||{});

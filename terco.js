// Terço guiado do Colo: contas que saltam e acendem, luz pelo fio, festa no fim.
{
const OR={
cruz:['Sinal da Cruz e Creio','Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai, e do Filho, e do Espírito Santo. Amém.<br><br>Creio em Deus Pai todo-poderoso, criador do céu e da terra; e em Jesus Cristo, seu único Filho, nosso Senhor, que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria; padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado; desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus, está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo, na santa Igreja Católica, na comunhão dos santos, na remissão dos pecados, na ressurreição da carne, na vida eterna. Amém.'],
pn:'Pai nosso que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino; seja feita a vossa vontade, assim na terra como no céu. O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.',
am:'Ave Maria, cheia de graça, o Senhor é convosco; bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora de nossa morte. Amém.',
gl:'Glória ao Pai, ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.',
oj:'Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno, levai as almas todas para o céu e socorrei principalmente as que mais precisarem.',
sr:'Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva; a vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei; e, depois deste desterro, mostrai-nos Jesus, bendito fruto do vosso ventre, ó clemente, ó piedosa, ó doce sempre Virgem Maria.<br><em>Rogai por nós, santa Mãe de Deus. Para que sejamos dignos das promessas de Cristo.</em> Amém.'};
const MY=[['Gozosos',['a Anunciação do Anjo a Nossa Senhora','a Visitação de Nossa Senhora a Santa Isabel','o Nascimento de Jesus em Belém','a Apresentação do Menino Jesus no Templo','a perda e o encontro do Menino Jesus no Templo']],
['Dolorosos',['a agonia de Jesus no Horto','a flagelação de Jesus','a coroação de espinhos','Jesus carregando a cruz até o Calvário','a crucifixão e morte de Jesus']],
['Gloriosos',['a Ressurreição de Jesus','a Ascensão de Jesus ao céu','a vinda do Espírito Santo','a Assunção de Nossa Senhora','a coroação de Nossa Senhora no céu']],
['Luminosos',['o Batismo de Jesus no rio Jordão','Jesus se revela nas Bodas de Caná','o anúncio do Reino de Deus','a Transfiguração de Jesus','a instituição da Eucaristia']]];
const DIA=[2,0,1,2,3,1,0];// dom..sáb
const ord=['1º','2º','3º','4º','5º'];
const $=s=>document.querySelector(s);
const NS='http://www.w3.org/2000/svg';
const reduz=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hoje=()=>new Date().toLocaleDateString('sv-SE');
let modo='terco', M=DIA[new Date().getDay()], i=0, S=[], pos={}, path=[], cum=[], total=1, inicio=0, comecou=false;

// ---------- passos ----------
function stepsTerco(){const s=[],m=MY[M][1];
 s.push(['x','Sinal da Cruz e Creio','Na cruz',OR.cruz[1]]);
 s.push(['p0','Pai-Nosso','Primeira conta grande',OR.pn]);
 ['pela fé','pela esperança','pela caridade'].forEach((k,j)=>s.push(['a'+j,'Ave-Maria',`${j+1} de 3 · ${k}`,OR.am,j,3]));
 for(let d=0;d<5;d++){
  const big=d==0?'p1':'g'+(d-1);
  s.push([big,`${ord[d]} mistério`,'Anuncie e reze o Pai-Nosso',`<em>Contemplamos ${m[d]}.</em><br><br>`+(d==0?OR.gl+'<br><br>':'')+OR.pn]);
  for(let k=0;k<10;k++)s.push([`d${d}_${k}`,'Ave-Maria',`${ord[d]} mistério`,OR.am+(k==9?`<br><br>${OR.gl}<br><br>${OR.oj}`:''),k,10]);
 }
 s.push(['md','Salve Rainha','Na medalha, para encerrar',OR.sr]);
 return s}
function misterioDezena(){try{const v=JSON.parse(localStorage.getItem('colo-dez')||'{}');return v.d==hoje()?v.n%5:0}catch(e){return 0}}
function stepsDezena(){const s=[],k0=misterioDezena(),m=MY[M][1][k0];
 s.push(['x','Sinal da Cruz','No crucifixo','Pelo sinal da Santa Cruz, livrai-nos, Deus, Nosso Senhor, dos nossos inimigos. Em nome do Pai, e do Filho, e do Espírito Santo. Amém.']);
 s.push(['p1',`${ord[k0]} mistério`,'Anuncie e reze o Pai-Nosso',`<em>Contemplamos ${m}.</em><br><br>`+OR.pn]);
 for(let k=0;k<10;k++)s.push([`d0_${k}`,'Ave-Maria',`${ord[k0]} mistério`,OR.am+(k==9?`<br><br>${OR.gl}<br><br>${OR.oj}`:''),k,10]);
 return s}

// ---------- geometria (viewBox 400 x 540) ----------
function geom(){pos={};
 if(modo=='terco'){
  const cx=200,cy=178,rx=150,ry=140,seq=[];
  for(let d=0;d<5;d++){for(let k=0;k<10;k++)seq.push(`d${d}_${k}`);if(d<4)seq.push('g'+d)}
  const a0=104,a1=436;
  seq.forEach((id,k)=>{const a=(a0+(a1-a0)*k/(seq.length-1))*Math.PI/180;pos[id]=[cx+rx*Math.cos(a),cy+ry*Math.sin(a),id[0]=='g'?11:7.4]});
  pos.md=[cx,cy+ry+4,0];let y=cy+ry+36;
  pos.p1=[cx,y,11];y+=27;for(let j=2;j>=0;j--){pos['a'+j]=[cx,y,7.4];y+=20}y+=6;pos.p0=[cx,y,11];pos.x=[cx,y+46,0];
 }else{
  const cx=200,cy=200,r=128;
  for(let k=0;k<10;k++){const a=(118+k*30.4)*Math.PI/180;pos[`d0_${k}`]=[cx+r*Math.cos(a),cy+r*Math.sin(a),11]}
  pos.p1=[cx,cy+r,15];pos.x=[cx,cy+r+62,0];
 }
 // fio de luz: ordem dos passos (medalha entra entre p1 e a 1ª dezena)
 path=[];S.forEach((s,k)=>{if(modo=='terco'&&s[0]=='d0_0')path.push(pos.md);const p=pos[s[0]];path.push(s[0]=='x'?[p[0],p[1]-18]:p)});
 if(modo=='terco')path.push(pos.md);
 cum=[0];for(let k=1;k<path.length;k++)cum.push(cum[k-1]+Math.hypot(path[k][0]-path[k-1][0],path[k][1]-path[k-1][1]));total=cum[cum.length-1]||1;
}
function bead(id,x,y,r){const big=r>9;return `<g class="b${big?' big':''}" data-id="${id}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="an">
 <circle class="halo" r="${(r*2.6).toFixed(1)}" fill="url(#halo)"/><circle class="st" r="${r}" fill="url(#${big?'gold':'stone'})"/><circle class="lt" r="${r}" fill="url(#lit)"/>
 <ellipse class="sh" cx="${(-r*.32).toFixed(1)}" cy="${(-r*.38).toFixed(1)}" rx="${(r*.38).toFixed(1)}" ry="${(r*.24).toFixed(1)}" fill="#fff" transform="rotate(-30 ${(-r*.32).toFixed(1)} ${(-r*.38).toFixed(1)})"/></g></g>`}
function draw(){
 const svg=$('#ros');geom();
 let o=`<defs>
 <radialGradient id="stone" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fbf7ef"/><stop offset=".55" stop-color="#d9d0c1"/><stop offset="1" stop-color="#9c9384"/></radialGradient>
 <radialGradient id="gold" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#f3dcae"/><stop offset=".5" stop-color="#c49a5c"/><stop offset="1" stop-color="#7c5a2c"/></radialGradient>
 <radialGradient id="lit" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#fff6dc"/><stop offset=".45" stop-color="#f0c674"/><stop offset="1" stop-color="#b7832f"/></radialGradient>
 <radialGradient id="halo"><stop offset="0" stop-color="#ffd98a" stop-opacity=".85"/><stop offset=".45" stop-color="#f0c674" stop-opacity=".28"/><stop offset="1" stop-color="#f0c674" stop-opacity="0"/></radialGradient>
 </defs>`;
 // fio
 const d=path.map((p,k)=>(k?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
 if(modo=='terco')o+=`<ellipse cx="200" cy="178" rx="150" ry="140" fill="none" class="fio"/><line x1="200" y1="${pos.md[1]}" x2="200" y2="${pos.x[1]-18}" class="fio"/>`;
 else o+=`<circle cx="200" cy="200" r="128" fill="none" class="fio"/><line x1="200" y1="${pos.p1[1]}" x2="200" y2="${pos.x[1]-18}" class="fio"/>`;
 o+=`<path id="luz" d="${d}" fill="none" stroke-dasharray="${total.toFixed(1)}" stroke-dashoffset="${total.toFixed(1)}"/>`;
 if(modo=='terco'){const [mx,my]=pos.md;o+=`<g class="b med" data-id="md" transform="translate(${mx} ${my})"><g class="an"><circle class="halo" r="30" fill="url(#halo)"/><path d="M0 -15 C10 -15 13 -6 13 2 C13 11 7 17 0 17 C-7 17 -13 11 -13 2 C-13 -6 -10 -15 0 -15Z" fill="url(#gold)" class="st"/><path d="M0 -15 C10 -15 13 -6 13 2 C13 11 7 17 0 17 C-7 17 -13 11 -13 2 C-13 -6 -10 -15 0 -15Z" fill="url(#lit)" class="lt"/><path d="M0 -7v14M-5 -1h10" stroke="#5a4020" stroke-width="2" stroke-linecap="round"/></g></g>`}
 for(const id in pos){if(id=='x'||id=='md')continue;const [x,y,r]=pos[id];o+=bead(id,x,y,r)}
 const [xx,xy]=pos.x;o+=`<g class="b cruz" data-id="x" transform="translate(${xx} ${xy})"><g class="an"><circle class="halo" r="44" fill="url(#halo)"/><rect x="-26" y="-22" width="52" height="64" fill="transparent"/>
 <path class="st" d="M-4 -20h8v14h14v8h-14v34h-8v-34h-14v-8h14z" fill="url(#gold)"/><path class="lt" d="M-4 -20h8v14h14v8h-14v34h-8v-34h-14v-8h14z" fill="url(#lit)"/></g></g>`;
 svg.setAttribute('viewBox',modo=='terco'?'0 0 400 540':'0 40 400 380');
 svg.innerHTML=o;
 show(false);
}

// ---------- estado ----------
function show(anim=true){
 const s=S[i],svg=$('#ros');
 $('#myst').textContent=modo=='terco'?`Mistérios ${MY[M][0]}`:'Uma dezena · terço de pulso';
 $('#st').textContent=s[1];$('#cnt').textContent=s[2];$('#txt').innerHTML=s[3];
 const dots=$('#dots');
 if(s[5]){dots.hidden=false;dots.innerHTML=Array.from({length:s[5]},(_,k)=>`<i class="${k<s[4]?'ok':k==s[4]?'now':''}"></i>`).join('')+`<b>${s[4]+1}<small>/${s[5]}</small></b>`}else dots.hidden=true;
 $('#pb').style.width=(100*i/(S.length-1))+'%';
 $('#prev').disabled=i==0;
 $('#next').textContent=i==S.length-1?(modo=='terco'?'Terminar o terço':'Terminar a dezena'):'Próxima conta';
 svg.querySelectorAll('.b').forEach(g=>{const id=g.dataset.id;const k=S.findIndex(t=>t[0]==id);
  g.classList.toggle('done',k>-1&&k<i&&!(id=='x'&&i==0));g.classList.remove('cur')});
 const cur=svg.querySelector(`.b[data-id="${s[0]}"]`);if(cur){if(anim&&!reduz){cur.classList.remove('cur');cur.getBoundingClientRect()}cur.classList.add('cur')}
 // luz até a conta atual
 let pk=0;{let n=0;for(let k=0;k<=i;k++){if(modo=='terco'&&S[k][0]=='d0_0')n++;n++}pk=Math.min(n-1,cum.length-1)}
 const luz=$('#luz');if(luz)luz.setAttribute('stroke-dashoffset',(total-cum[Math.max(0,pk)]).toFixed(1));
 try{localStorage.setItem('colo-terco2',JSON.stringify({modo,M,i,d:hoje(),inicio}))}catch(e){}
}
function avancar(){
 if(i==S.length-1){concluir();return}
 if(!comecou){comecou=true;inicio=Date.now();dispatchEvent(new CustomEvent('colo:inicio',{detail:{tipo:modo}}))}
 i++;show();
 if(navigator.vibrate&&!reduz)try{navigator.vibrate(S[i][5]?8:22)}catch(e){}
}
function concluir(){
 const ms=Date.now()-(inicio||Date.now());
 if(modo=='dezena')try{const v=JSON.parse(localStorage.getItem('colo-dez')||'{}');localStorage.setItem('colo-dez',JSON.stringify({d:hoje(),n:(v.d==hoje()?v.n:0)+1}))}catch(e){}
 dispatchEvent(new CustomEvent('colo:fim',{detail:{tipo:modo,misterio:M,ms,comecou}}));
 festa(modo=='terco'?'Terço rezado':'Dezena rezada');
 comecou=false;inicio=0;
}
function reiniciar(){i=0;comecou=false;inicio=0;S=modo=='terco'?stepsTerco():stepsDezena();draw()}

// ---------- festa ----------
function festa(t){
 const box=$('#festa');box.querySelector('h3').textContent=t;box.hidden=false;
 {let u=0;try{u=+localStorage.getItem('coloAvaliou')||0}catch(e){}const av=$('#festa-av');if(av){av.hidden=Date.now()-u<30*864e5;$('#festa-avb').onclick=e=>{e.preventDefault();try{localStorage.setItem('coloAvaliou',Date.now())}catch(_){}av.hidden=true;const m=t==='Terço rezado'?'terco':'dezena';if(window.Tally&&Tally.openPopup)Tally.openPopup('q5bvxk',{layout:'modal',width:520,autoClose:2500,hiddenFields:{momento:m}});else location.href='https://tally.so/r/q5bvxk?momento='+m}}}
 const cv=box.querySelector('canvas'),W=cv.width=cv.clientWidth*devicePixelRatio,H=cv.height=cv.clientHeight*devicePixelRatio,c=cv.getContext('2d');
 if(reduz)return;
 const P=Array.from({length:90},()=>({x:W/2,y:H*.42,vx:(Math.random()-.5)*9*devicePixelRatio,vy:(-Math.random()*9-2)*devicePixelRatio,r:(Math.random()*3+1.5)*devicePixelRatio,a:1}));
 let n=0;(function f(){c.clearRect(0,0,W,H);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.22*devicePixelRatio;p.a*=.985;c.globalAlpha=p.a;c.fillStyle=Math.random()<.5?'#f0c674':'#fff2cf';c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill()});if(++n<140&&!box.hidden)requestAnimationFrame(f)})();
}

// ---------- ligações ----------
$('#next').onclick=avancar;
$('#prev').onclick=()=>{if(i>0){i--;show()}};
$('#reset').onclick=reiniciar;
$('#sel').onchange=e=>{M=+e.target.value;if(modo=='terco'){S=stepsTerco();show(false)}else reiniciar()};
document.querySelectorAll('[data-modo]').forEach(b=>b.onclick=()=>{if(modo==b.dataset.modo)return;modo=b.dataset.modo;document.querySelectorAll('[data-modo]').forEach(x=>x.setAttribute('aria-pressed',x==b));reiniciar()});
$('#festa-ok').onclick=()=>{$('#festa').hidden=true;reiniciar()};
$('#ros').addEventListener('click',e=>{
 const g=e.target.closest('.b');
 if(g){const id=g.dataset.id;const k=S.findIndex((s,n)=>s[0]==id&&(id!='x'||n==0));if(k>=0&&k!=i){if(k==i+1){avancar();return}i=k;show();return}}
 avancar();
});
$('#ocultar').onclick=()=>{const f=document.body.classList.toggle('sem-texto');$('#ocultar').textContent=f?'Mostrar as orações':'Esconder as orações';try{localStorage.setItem('colo-semtexto',f?'1':'')}catch(e){}};
try{if(localStorage.getItem('colo-semtexto')){document.body.classList.add('sem-texto');$('#ocultar').textContent='Mostrar as orações'}}catch(e){}
addEventListener('keydown',e=>{if(/SELECT|INPUT|TEXTAREA|BUTTON/.test(e.target.tagName))return;if(e.key=='ArrowRight'||e.key==' '){e.preventDefault();avancar()}if(e.key=='ArrowLeft')$('#prev').click()});

// retomar de onde parou hoje
try{const v=JSON.parse(localStorage.getItem('colo-terco2')||'null');if(v&&v.d==hoje()){modo=v.modo;M=v.M;inicio=v.inicio||0;comecou=!!inicio;document.querySelectorAll('[data-modo]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.modo==modo))}
 S=modo=='terco'?stepsTerco():stepsDezena();if(v&&v.d==hoje())i=Math.min(v.i,S.length-1)}catch(e){S=stepsTerco()}
$('#sel').value=M;
draw();
window.COLO_TERCO={avancar,concluir};
}

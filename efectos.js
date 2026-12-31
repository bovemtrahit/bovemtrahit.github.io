/* ============================================================
   MOVIMIENTO DE LA PAGINA (corre despues de sitio.js)
   ============================================================ */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],raiz=document.documentElement;
const lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mez=(a,b,t)=>a+(b-a)*t,fino=matchMedia('(hover:hover) and (pointer:fine)').matches,P=window.PIEZAS;
raiz.classList.add('js2');

/* ---------- titulos por letras ---------- */
$$('.et').forEach(h=>{h.setAttribute('aria-label',[...h.querySelectorAll('i')].map(i=>i.textContent).join(' '));let n=0;h.querySelectorAll('i').forEach(i=>{const t=i.textContent;i.setAttribute('aria-hidden','true');i.innerHTML=[...t].map(c=>c===' '?' ':`<b style="--l:${n++}">${c}</b>`).join('')})});
$$('#menu .gr a').forEach((a,i)=>a.style.setProperty('--i',i));

/* ---------- pared de sets: dos filas ---------- */
const pared=$('.pared'),tira=$('.tira');
if(tira){const L=[...tira.children],m=Math.ceil(L.length/2),f=[0,1].map(()=>{const d=document.createElement('div');d.className='fila';return d});L.forEach((c,i)=>f[i<m?0:1].append(c));tira.append(...f)}

/* ---------- baraja ---------- */
$$('.hojas,.cartas').forEach(g=>g.classList.add('baraja'));

{

/* ---------- scroll suave (Lenis, licencia MIT) ---------- */
let lenis=null;try{lenis=new Lenis({lerp:.11,wheelMultiplier:1,autoRaf:false,anchors:false})}catch{}
const libre=()=>{const p=document.body.style.overflow==='hidden';if(!lenis)return;p?lenis.stop():lenis.start()};
new MutationObserver(libre).observe(document.body,{attributes:true,attributeFilter:['style']});

/* ---------- cinta de trabajos ---------- */
const cinta=$('#cinta'),bandas=[];
if(cinta){const foto=p=>p.i||(p.m?Mesa.portada(p):p.g?p.g[0]:p.v+'.jpg'),U=P.filter(p=>p.sub!=='cartas'&&!p.f&&p.s!=='personajes'),S=U.filter((p,i)=>i%2===0),T=U.filter((p,i)=>i%2);
 [S,T].forEach((L,k)=>{const d=cinta.children[k],h=L.map(p=>`<button tabindex="-1" data-p="${P.indexOf(p)}" style="--a:${p.v||p.sub==='escenarios'?1.6:p.s==='ilustracion'?.86:1.1}"><img loading="lazy" decoding="async" src="${foto(p)}" alt=""></button>`).join('');d.innerHTML=h+h;bandas.push({d,x:0,s:k?1:-1,w:0})})}

/* ---------- indice: la pieza se asoma junto al puntero ---------- */
$$('#secciones li').forEach((l,i)=>{l.style.setProperty('--i',i%4);l.classList.add('pe2')});
let asoma=null;
if(fino){asoma=document.createElement('div');asoma.id='asoma';asoma.setAttribute('aria-hidden','true');asoma.innerHTML='<img alt="" src="data:,"><img alt="" src="data:,">';document.body.append(asoma);
 const F=s=>P.filter(p=>p.s===s&&p.sub!=='tiktok').map(p=>p.i||(p.m?Mesa.portada(p):p.g?p.g[0]:p.v+'.jpg')).slice(0,9);let t=null,k=0,q=0;
 const pon=L=>{const im=asoma.children;q=1-q;im[q].src=L[k++%L.length];im[q].className='on';im[1-q].className=''};
 $$('#indice a').forEach(a=>{const L=F(a.dataset.s);a.addEventListener('pointerenter',()=>{k=0;pon(L);asoma.classList.add('on');clearInterval(t);t=setInterval(()=>pon(L),620)});a.addEventListener('pointerleave',()=>{asoma.classList.remove('on');clearInterval(t)})})}

/* ---------- entradas: indice, hojas y cartas ---------- */
const abajo=e=>e.getBoundingClientRect().top>innerHeight*.9;
$$('.baraja').forEach(g=>{const w=g.clientWidth;[...g.children].forEach((c,i)=>{if(!abajo(c))return;const r=c.offsetLeft+c.offsetWidth/2;c.style.setProperty('--bx',(w/2-r)*.7+'px');c.style.setProperty('--br',(i%2?-1:1)*(6+i%5*3)+'deg');c.classList.add('pe2')})});
const entra=new IntersectionObserver(L=>{let k=0;L.filter(i=>i.isIntersecting).forEach(i=>{const e=i.target;entra.unobserve(e);if(e.parentNode.classList.contains('baraja'))e.style.setProperty('--k',k++);requestAnimationFrame(()=>e.classList.remove('pe2'))})},{rootMargin:'0px 0px -6% 0px',threshold:0});
$$('.pe2').forEach(e=>{const o=e.closest('.baraja')?e:e;entra.observe(o)});
setTimeout(()=>$$('.baraja .pe2').forEach(e=>{if(!abajo(e))e.classList.remove('pe2')}),2500);

/* ---------- inclinacion y dioramas ---------- */
if(fino){$$('.g:not(.tira) .ca:not(.fic) .mm').forEach(m=>m.classList.add('inc'));
 document.addEventListener('pointermove',e=>{const m=e.target.closest&&e.target.closest('.mm.inc');if(!m)return;const r=m.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;m.classList.add('vivo');m.style.setProperty('--ry',(x-.5)*13+'deg');m.style.setProperty('--rx',(.5-y)*11+'deg');m.style.setProperty('--px',x*100+'%');m.style.setProperty('--py',y*100+'%');const d=m.querySelector('[data-dio]');if(d){d.style.setProperty('--dx',(x-.5)*22);d.style.setProperty('--dy',(y-.5)*16)}},{passive:true});
 document.addEventListener('pointerout',e=>{const m=e.target.closest&&e.target.closest('.mm.inc');if(!m||m.contains(e.relatedTarget))return;m.classList.remove('vivo');m.style.setProperty('--ry','0deg');m.style.setProperty('--rx','0deg');const d=m.querySelector('[data-dio]');if(d){d.style.setProperty('--dx',0);d.style.setProperty('--dy',0)}})}

/* ---------- puntero con etiqueta ---------- */
let cur=null;
if(fino){cur=document.createElement('div');cur.id='cur';cur.setAttribute('aria-hidden','true');document.body.append(cur);
 document.addEventListener('pointerover',e=>{const t=e.target,c=t.closest&&t.closest('[data-p],[data-ver],#jugar,#giro');let s='';if(c&&!t.closest('dialog,#menu')){if(c.id==='jugar')s=window.T('Jugar');else if(c.id==='giro')s=window.T('Arrastra');else if(!c.classList.contains('btn')&&!c.classList.contains('ir')){const p=c.dataset.p?P[+c.dataset.p]:P.find(p=>p.k===c.dataset.ver);s=p.m?'':window.T(p.c?'Ver video':p.g?'Gira o abre':'Ver')}}if(s)cur.textContent=s;cur.classList.toggle('on',!!s)})}

/* ---------- cielo de Varado ---------- */
const cont=$('#videojuegos .cont'),cielo=document.createElement('div');cielo.className='cielo';cielo.innerHTML='<canvas aria-hidden="true"></canvas>';cont.prepend(cielo);
const cz=cielo.firstChild,cx=cz.getContext('2d');let est=[],estr='#fff';
{const l=()=>{estr=getComputedStyle(document.documentElement).getPropertyValue('--est').trim()};l();matchMedia('(prefers-color-scheme:dark)').addEventListener('change',l)}
const siembra=()=>{cz.width=innerWidth;cz.height=innerHeight;est=Array.from({length:Math.round(innerWidth*innerHeight/9000)},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,z:.15+Math.random()**2*.85,f:Math.random()*6}))};siembra();

/* ---------- palabras de Sobre mi ---------- */
const luz=$('#sobre-mi .txto p');if(luz){luz.innerHTML=luz.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');luz.classList.add('luz')}
const pal=luz?[...luz.children]:[];

/* ---------- medidas ---------- */
const caps=$$('.cap').map(c=>({c,s:c.parentElement,im:[...c.querySelectorAll('.rc')].map(e=>({e,v:+e.dataset.v,g:+e.dataset.g||0})),et:c.querySelector('.et'),li:[...c.querySelectorAll('.et i')],tx:c.querySelector('.in'),h:0,mx:62,u:0}));
const cab=$('header'),n1=$('.n1'),n2=$('.n2'),n3=$('.n3'),gi=$('#giro'),pres=$('.pres'),pista=$('.pista'),reel=$('#v'),varado=$('#varado'),capas=$$('.jg .cp').map(e=>({e,z:+e.dataset.z})),flot=$$('.ad img'),dios=$$('[data-dio]'),pie=$('footer');
let W,H,pin=false,largo=0,topP=0;
const mide=()=>{W=raiz.clientWidth;H=innerHeight;caps.forEach(o=>{o.h=o.c.offsetHeight;o.et.style.fontStretch='';const w=Math.max(...o.li.map(i=>i.getBoundingClientRect().width)),d=o.tx.clientWidth-2*parseFloat(getComputedStyle(o.tx).paddingLeft);o.mx=Math.min(108,62*d*.97/w);o.u=0});
 bandas.forEach(b=>b.w=b.d.scrollWidth/2);
 if(pared){pin=W>=860&&H>=600;pared.classList.toggle('pin',pin);if(pin){const f=[...tira.children];largo=Math.max(...f.map(x=>x.scrollWidth))-W;pared.style.setProperty('--alto',Math.round(H+largo/1.7)+'px')}else tira.querySelectorAll('.fila').forEach(f=>f.style.transform='')}
 pie.classList.toggle('debajo',pie.offsetHeight<=H)};
mide();addEventListener('resize',()=>{siembra();mide()});addEventListener('load',mide);if(document.fonts)document.fonts.ready.then(mide);
if(pared)pared.addEventListener('focusin',e=>{if(!pin||!e.target.matches(':focus-visible'))return;const c=e.target.closest('.ca'),f=c&&c.parentNode;if(!f)return;const x=lim((c.offsetLeft-W*.3)/(f.scrollWidth-W));scrollTo({top:pared.getBoundingClientRect().top+scrollY+x*(pared.offsetHeight-H),behavior:'instant'})});

/* ---------- puntero suavizado ---------- */
let tx=0,ty=0,mx=0,my=0,cxp=-200,cyp=-200,ax=0,ay=0,av=0;
addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;cxp=e.clientX;cyp=e.clientY},{passive:true});
let kx=-200,ky=-200;

/* ---------- lo que queda debajo: no gasta y sigue al teclado ---------- */
const vpie=$('footer video');let dentro=null;
pie.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))scrollTo({top:raiz.scrollHeight,behavior:'instant'})});
cab.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')&&scrollY>innerHeight*.3)scrollTo({top:0,behavior:'instant'})});

/* ---------- cuadro ---------- */
const pon=(e,x,y,r=0,s=1)=>{e.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)${r?` rotate(${r.toFixed(2)}deg)`:''}${s!==1?` scale(${s.toFixed(4)})`:''}`};
let yAnt=scrollY,vel=0,tAnt=performance.now();
const cuadro=t=>{requestAnimationFrame(cuadro);if(lenis)lenis.raf(t);const dt=Math.min(50,t-tAnt);tAnt=t;const y=scrollY;vel=mez(vel,(y-yAnt)/Math.max(1,dt)*16,.18);yAnt=y;
 mx=mez(mx,tx,.07);my=mez(my,ty,.07);
 if(cur){kx=mez(kx,cxp,.24);ky=mez(ky,cyp,.24);cur.style.transform=`translate(${kx+18}px,${ky+20}px)`}
 if(asoma){const px=ax;ax=mez(ax,cxp,.13);ay=mez(ay,cyp,.13);av=mez(av,ax-px,.2);asoma.style.transform=`translate(${Math.min(ax+26,W-asoma.offsetWidth-16)}px,${ay-asoma.offsetHeight/2}px) rotate(${lim(av*.9,-12,12).toFixed(2)}deg)`}
 /* portada */
 const hh=cab.offsetHeight,p0=lim(y/hh,0,1.2);cab.classList.toggle('tap',p0>1.08);
 if(p0<=1.08){pon(n1,mx*-10,-p0*H*.34+my*-6);pon(n2,mx*-16-p0*W*.2,-p0*H*.12);pon(n3,mx*-16+p0*W*.2,-p0*H*.12);gi.style.transform=`translateX(-50%) translate3d(${(mx*14).toFixed(1)}px,${(my*8-p0*H*.05).toFixed(1)}px,0) scale(${(1+p0*.16).toFixed(3)})`;pon(pres,0,p0*H*.16);if(pista)pon(pista,0,p0*H*.16)}
 {const v=raiz.scrollHeight-y-H<pie.offsetHeight+60;if(v!==dentro){dentro=v;if(vpie)v?(vpie.src||(vpie.src=vpie.dataset.src),vpie.play().catch(()=>{})):vpie.pause()}}
 /* cinta */
 bandas.forEach(b=>{if(!b.w)return;b.x+=b.s*(.55+Math.min(9,Math.abs(vel)*.32))*dt/16;if(b.x<=-b.w)b.x+=b.w;if(b.x>0)b.x-=b.w;b.d.style.transform=`translate3d(${b.x.toFixed(1)}px,0,0) skewX(${lim(-vel*.16*b.s,-7,7).toFixed(2)}deg)`});
 /* cabezas */
 for(const o of caps){const r=o.s.getBoundingClientRect(),p=-r.top/o.h,ver=r.top<H&&p<1.03;o.c.classList.toggle('tap',p>=1.03);if(!ver)continue;
  for(const i of o.im)pon(i.e,mx*-9*i.v,-p*i.v*o.h*.16+my*-5*i.v,i.g*p*1.3);
  pon(o.tx,0,p>0?p*o.h*.2:0);
  const u=Math.round(mez(62,o.mx,lim(p/.62))*2)/2;if(u!==o.u){o.u=u;o.et.style.fontStretch=u+'%'}}
 /* reel y Varado crecen al llegar */
 if(reel){const r=reel.getBoundingClientRect();if(r.top<H*1.2&&r.bottom>-50){const q=lim((H-r.top)/(H*.62)),s=mez(.8,1,1-(1-q)**2);reel.style.transform=s<.999?`scale(${s.toFixed(4)})`:''}}
 if(varado){const r=varado.getBoundingClientRect();if(r.top<H*1.2&&r.bottom>-50){const q=lim((H-r.top)/(H*.7)),s=mez(.86,1,1-(1-q)**2);varado.style.transform=s<.999?`scale(${s.toFixed(4)})`:'';const c=(r.top+r.height/2-H/2)/H;for(const k of capas)pon(k.e,mx*-k.z*.5,c*k.z*1.5+my*-k.z*.3)}}
 for(const e of flot){const r=e.parentNode.getBoundingClientRect();if(r.top<H+80&&r.bottom>-80)pon(e,mx*-14,((r.top-H/2)/H)*46)}
 for(const d of dios){const r=d.parentNode.getBoundingClientRect();if(r.top<H&&r.bottom>0)d.style.setProperty('--sy',(((r.top+r.height/2)-H/2)/H*30).toFixed(1))}
 /* pared de sets */
 if(pin){const r=pared.getBoundingClientRect();if(r.top<H&&r.bottom>0){const q=lim(-r.top/(r.height-H));[...tira.children].forEach((f,i)=>{const l=f.scrollWidth-W;f.style.transform=`translate3d(${(i?-l*(1-(1-q)**1.12):-l*q).toFixed(1)}px,0,0)`});pared.style.setProperty('--av',q.toFixed(4))}}
 /* estrellas */
 {const r=cont.getBoundingClientRect();if(r.top<H&&r.bottom>0){cx.clearRect(0,0,cz.width,cz.height);cx.fillStyle=estr;for(const e of est){let q=(e.y-y*e.z*.35)%H;if(q<0)q+=H;const a=.28+.5*e.z+.2*Math.sin(t/700+e.f);cx.globalAlpha=lim(a);const z=.6+e.z*1.7;cx.fillRect(e.x-mx*22*e.z,q,z,z+Math.min(16,Math.abs(vel)*e.z*.35))}}}
 /* sobre mi */
 if(pal.length){const r=luz.getBoundingClientRect();if(r.top<H&&r.bottom>0){const q=lim((H*.92-r.top)/(H*.5));pal.forEach((s,i)=>s.style.setProperty('--o',lim(q*(pal.length+8)-i,.22,1).toFixed(2)))}}
};
requestAnimationFrame(cuadro);

/* ---------- luces de cine al reproducir un video ---------- */
const sala=$$('#v,#entremedios video,#diablo video');sala.forEach(v=>{v.addEventListener('play',()=>{sala.forEach(o=>o.classList.toggle('sala',o===v));document.body.classList.add('cine')});for(const n of['pause','ended'])v.addEventListener(n,()=>{if(v.seeking)return;v.classList.remove('sala');document.body.classList.remove('cine')})});

/* ---------- correo ---------- */
const co=$('.correo');if(co&&fino){co.setAttribute('aria-label',co.textContent);co.innerHTML=[...co.textContent].map(c=>`<span aria-hidden="true">${c}</span>`).join('');const L=[...co.children];co.addEventListener('pointermove',e=>L.forEach(s=>{const r=s.getBoundingClientRect(),d=Math.abs(e.clientX-r.left-r.width/2);s.style.transform=d<90?`translateY(${-(1-d/90)*15}px)`:''}));co.addEventListener('pointerleave',()=>L.forEach(s=>s.style.transform=''))}
}
}

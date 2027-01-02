/* Extras: sonidos cortitos (apagados al entrar), "Lo mejor en 1 minuto" y un secreto. */
(()=>{
const $=s=>document.querySelector(s),P=window.PIEZAS,T=window.T,lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));

/* ---------- sonidos: todos se generan aqui, sin archivos ---------- */
let on=false,ac=null,sal=null,rui=null;try{on=localStorage.getItem('sonido')==='1'}catch{}
const motor=()=>{if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ac=new A();sal=ac.createGain();sal.gain.value=.5;const c=ac.createDynamicsCompressor();sal.connect(c);c.connect(ac.destination);rui=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=rui.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(ac.state==='suspended')ac.resume();return ac};
const nota=(f,t,d,tipo='triangle',g=.25,f2=0)=>{const o=ac.createOscillator(),v=ac.createGain(),a=ac.currentTime+t;o.type=tipo;o.frequency.setValueAtTime(f,a);if(f2)o.frequency.exponentialRampToValueAtTime(f2,a+d);v.gain.setValueAtTime(.0001,a);v.gain.exponentialRampToValueAtTime(g,a+.008);v.gain.exponentialRampToValueAtTime(.0001,a+d);o.connect(v);v.connect(sal);o.start(a);o.stop(a+d+.03)};
const soplo=(t,d,f1,f2,g=.2,q=1)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter(),v=ac.createGain(),a=ac.currentTime+t;s.buffer=rui;s.loop=true;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f1,a);b.frequency.exponentialRampToValueAtTime(f2,a+d);v.gain.setValueAtTime(.0001,a);v.gain.exponentialRampToValueAtTime(g,a+d*.35);v.gain.exponentialRampToValueAtTime(.0001,a+d);s.connect(b);b.connect(v);v.connect(sal);s.start(a,Math.random());s.stop(a+d+.03)};
const campana=t=>[[1,.3],[2.01,.16],[2.76,.12],[5.4,.06]].forEach(([k,g])=>nota(690*k,t,1.5/k+.25,'sine',g));
const SON={
 abre(){nota(392,0,.1);nota(587,.06,.18)},cierra(){nota(587,0,.09,'triangle',.2);nota(392,.05,.16,'triangle',.2)},
 cajon(){soplo(0,.3,420,1500,.3,1.3);nota(170,.28,.12,'sine',.5,70)},guarda(){soplo(0,.24,1500,420,.26,1.3);nota(150,.2,.12,'sine',.5,60)},
 trama(){soplo(0,.75,240,2800,.2,.8)},toca(){nota(880,0,.05,'square',.05)},ojo(f=1){nota(1500+Math.random()*700,0,.035,'triangle',.05+.14*f,900);soplo(0,.03,3800,2600,.08*f,2)},firma(i=0){nota(262*2**(i*3/12),0,.2,'triangle',.3)},
 fiesta(){campana(0);campana(.24);campana(.48);for(let b=0;b<18;b++){const t=.9+b*.5;nota(130,t,.16,'sine',.6,45);soplo(t+.25,.2,5200,6800,.1,.7);soplo(t+.375,.07,6000,6000,.08,.7);nota([110,110,147,165][(b>>1)%4],t+(b%2?.25:0),.2,'triangle',.22);if(b%2)nota([440,554,587,659][(b>>1)%4],t+.12,.2,'square',.05)}},
};
window.SUENA=(n,x)=>{if(on&&SON[n]&&motor())SON[n](x)};
const bs=$('#son'),pinta=()=>{if(!bs)return;bs.setAttribute('aria-pressed',on);bs.setAttribute('aria-label',T(on?'Apagar sonidos':'Prender sonidos'))};
if(bs){bs.onclick=()=>{on=!on;try{localStorage.setItem('sonido',on?'1':'0')}catch{}pinta();if(on)window.SUENA('abre');else if(ac)ac.suspend()};pinta()}
document.addEventListener('click',e=>{if(e.target.closest('.modos button,.saltos button,.tirap button,.mbar button'))window.SUENA('toca')});

/* ---------- lo mejor en 1 minuto ---------- */
const sec=$('#mejor');if(sec&&window.MEJOR){
const M=window.MEJOR.map(m=>({...m,p:P.find(p=>p.k===m.t&&p.s===m.s)})).filter(m=>m.p),DUR=10,ver=$('#mver'),bar=$('#mbar'),pau=$('#mpausa');
bar.innerHTML=M.map((m,i)=>`<button aria-label="${T('Pieza')} ${i+1}: ${m.p.t.replace(/"/g,'&quot;')}"><i></i></button>`).join('');const B=[...bar.children];
const capas=M.map(m=>{const c=document.createElement('div'),v=m.v||m.p.v;c.className='mi';c.style.background=m.fo||'#17101a';if(m.con)c.classList.add('con');const fon=m.con&&v?`<span class="fon" style="background-image:url(${v}.jpg)"></span>`:'';if(m.gi)c.classList.add('gi');c.innerHTML=m.gi?m.gi.map((i,n)=>`<img src="${i}" alt="" draggable="false" style="--n:${n}">`).join(''):fon+(v?`<video muted loop playsinline preload="none" poster="${v}.jpg" data-de="${v}.mp4"></video>`:`<img loading="lazy" src="${m.p.i}" alt="" draggable="false">`);ver.append(c);return c});
let k=-1,t=0,vis=false,pausa=false,toca=false,fin=false;
const carga=i=>{const v=capas[i]&&capas[i].querySelector('video');if(v&&!v.src){v.src=v.dataset.de+(M[i].seg?'#t='+M[i].seg:'');v.preload='auto'}return v};
const junta=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' '+T('%y')+' '+L[L.length-1];
const boton=()=>{ver.classList.toggle('qt',pausa);pau.textContent=T(fin?'Otra vez':pausa?'Seguir':'Pausa')};
const pon=(i,seco)=>{if(i===k)return;const a=capas[k],c=capas[i],m=M[i];k=i;t=0;fin=false;
 capas.forEach(x=>{if(x!==c&&x!==a)x.className=x.className.replace(/ ?\b(on|pre|ya|bajo)\b/g,'')});if(a){a.classList.remove('on','pre','ya');a.classList.add('bajo')}
 c.classList.remove('bajo');c.classList.add('on');if(!seco&&a){c.classList.add('pre');requestAnimationFrame(()=>requestAnimationFrame(()=>{c.classList.add('ya');setTimeout(()=>{c.classList.remove('pre','ya');if(a&&capas[k]!==a)a.classList.remove('bajo')},1000)}))}else if(a)a.classList.remove('bajo');
 capas.forEach((x,j)=>{const v=x.querySelector('video');if(v&&j!==i)v.pause()});const v=carga(i);if(v&&vis)v.play().catch(()=>{});setTimeout(()=>carga((i+1)%M.length),2500);
 const tx=$('#mtxt');tx.classList.remove('sale');void tx.offsetWidth;tx.classList.add('sale');
 $('#msec').textContent=`${i+1}/${M.length}  ${T({modelado:'Modelado 3D',animacion3d:'Animación 3D',animacion2d:'Animación 2D',ilustracion:'Ilustración 2D',personajes:'Diseño de personajes',plasticas:'Artes plásticas',videojuegos:'Videojuegos',repentinas:'Repentinas'}[m.s])}`;
 $('#mtit').textContent=m.p.t;$('#mtit').classList.toggle('lar',m.p.t.length>16);$('#mdes').textContent=m.d;$('#mhc').innerHTML=m.p.w?`<b>${T('Hecho con')}</b> ${junta(m.p.w)}`:'';
 const ab=$('#mabre'),ju=$('#mjuega');ab.hidden=!!m.ir;ju.hidden=!m.ir;ab.dataset.p=P.indexOf(m.p);if(m.ir)ju.setAttribute('href',m.ir);
 B.forEach((b,j)=>{b.setAttribute('aria-current',j===i);b.firstChild.style.transform=`scaleX(${j<i?1:0})`});boton()};
const quieto=()=>pausa||toca||!vis||document.hidden||document.querySelector('dialog[open],#menu.on');
let u=performance.now();const paso=a=>{requestAnimationFrame(paso);const d=Math.min(.1,(a-u)/1000);u=a;if(k<0||fin||quieto())return;t+=d;B[k].firstChild.style.transform=`scaleX(${lim(t/DUR).toFixed(4)})`;if(t>=DUR){if(k<M.length-1)pon(k+1);else{fin=true;boton()}}};requestAnimationFrame(paso);
new IntersectionObserver(L=>{vis=L[0].isIntersecting;if(k<0){if(vis)pon(0,true);return}const v=capas[k].querySelector('video');if(v)vis&&!pausa?v.play().catch(()=>{}):v.pause()},{threshold:.35}).observe(ver);
B.forEach((b,i)=>b.onclick=()=>{if(i===k){t=0;fin=false;boton()}else pon(i)});
pau.onclick=()=>{if(fin){pausa=false;k=-1;capas.forEach(c=>c.className=c.className.replace(/ ?\b(on|pre|ya|bajo)\b/g,''));pon(0,true);return}pausa=!pausa;const v=capas[k]&&capas[k].querySelector('video');if(v)pausa?v.pause():v.play().catch(()=>{});boton()};
let x0=null,h=0;ver.addEventListener('pointerdown',e=>{x0=e.clientX;h=performance.now();toca=true;try{ver.setPointerCapture(e.pointerId)}catch{}});
const suelta=e=>{if(x0==null)return;const d=e.clientX-x0,r=ver.getBoundingClientRect(),corto=performance.now()-h<350;x0=null;toca=false;if(e.type==='pointercancel')return;const va=Math.abs(d)>40?(d<0?1:-1):corto&&Math.abs(d)<8?((e.clientX-r.left)/r.width<.3?-1:1):0;if(va)pon((k+va+M.length)%M.length)};ver.addEventListener('pointerup',suelta);ver.addEventListener('pointercancel',suelta);
}

/* ---------- el secreto: cinco toques a la firma, o escribir bovem ---------- */
const REC=['rec_bovem','rec_lata','rec_maul','rec_santaclaus','rec_simio','rec_mama','rec_gaten5','rec_tiktok','rec_astronauta','rec_io','rec_mago','rec_dino','rec_avion','bootlem','giro1'].map(n=>'img/'+n+'.webp');
let dibujos=null,viva=false;const trae=()=>dibujos||(dibujos=Promise.all(REC.map(s=>{const i=new Image();i.src=s;return i.decode().then(()=>i,()=>null)})).then(L=>L.filter(Boolean)));
const fiesta=async()=>{if(viva||document.querySelector('dialog[open]'))return;viva=true;
 const D=document.createElement('dialog');D.id='fiesta';D.setAttribute('aria-label','Bovem Trahit');D.innerHTML='<b class="k" aria-hidden="true"><span>Bovem</span> <span>Trahit</span></b><video muted loop playsinline autoplay src="clip/toro.mp4" poster="clip/toro.jpg"></video><canvas aria-hidden="true"></canvas><button aria-label="'+T('Cerrar')+'">×</button>';document.body.append(D);D.showModal();const antes=document.body.style.overflow;document.body.style.overflow='hidden';window.SUENA('fiesta');
 const cierra=()=>{if(!viva)return;D.classList.add('fuera');setTimeout(()=>{D.close();D.remove();document.body.style.overflow=antes;viva=false;if(ac&&on){ac.close();ac=null}},450)};
 D.querySelector('button').onclick=cierra;D.addEventListener('cancel',e=>{e.preventDefault();cierra()});D.querySelector('video').play().catch(()=>{});
 const L=await trae(),c=D.querySelector('canvas'),x=c.getContext('2d'),q=Math.min(devicePixelRatio||1,2);let W,H;const mide=()=>{W=c.clientWidth;H=c.clientHeight;c.width=W*q;c.height=H*q};mide();addEventListener('resize',mide);
 const base=lim(Math.min(W,H)*.27,92,230),mini=L.map(i=>{const e=base/Math.max(i.naturalWidth,i.naturalHeight),o=document.createElement('canvas');o.width=Math.round(i.naturalWidth*e*q);o.height=Math.round(i.naturalHeight*e*q);const y=o.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(i,0,0,o.width,o.height);return o});
 const S=[];let sale=0,n=0,u=performance.now();const t0=u,TOT=W<700?26:42;
 const cae=()=>{const m=mini[n%mini.length],e=.72+Math.random()*.5;n++;S.push({m,e,w:m.width/q*e,h:m.height/q*e,x:Math.random()*W,y:-base,vx:(Math.random()-.5)*160,vy:Math.random()*120,r:(Math.random()-.5)*.9,vr:(Math.random()-.5)*3.4})};
 D.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const r=c.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;for(const s of S){const dx=s.x-px,dy=s.y-py,d=Math.hypot(dx,dy);if(d<base*1.5){s.vy=-650-Math.random()*350;s.vx+=dx*4;s.vr=(Math.random()-.5)*9}}window.SUENA('toca')});
 const f=a=>{if(!D.isConnected){removeEventListener('resize',mide);return}requestAnimationFrame(f);const d=Math.min(.033,(a-u)/1000),t=(a-t0)/1000;u=a;if(n<TOT&&t>sale&&t<8){cae();sale=t+(W<700?.26:.16)}
  x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,W,H);for(const s of S){s.vy+=1500*d;s.x+=s.vx*d;s.y+=s.vy*d;s.r+=s.vr*d;const piso=H-s.h*.42;if(t<9.2&&s.y>piso){s.y=piso;if(s.vy>90)s.vy*=-.46;else s.vy=0;s.vx*=.82;s.vr*=.55}if(s.x<s.w*.3||s.x>W-s.w*.3){s.x=lim(s.x,s.w*.3,W-s.w*.3);s.vx*=-.6}
   x.save();x.translate(s.x,s.y);x.rotate(s.r);x.drawImage(s.m,-s.w/2,-s.h/2,s.w,s.h);x.restore()}if(t>10.4)cierra()};requestAnimationFrame(f)};
const fir=$('.firma');if(fir){const z=document.createElement('span');z.className='fir';fir.before(z);z.append(fir);let c=0,q=0;z.addEventListener('click',()=>{const a=performance.now();c=a-q<1600?c+1:1;q=a;if(c===2)trae();window.SUENA('firma',c-1);fir.style.setProperty('--gira',(c%2?-1:1)*(6+c*4)+'deg');fir.classList.remove('salta');void fir.getBoundingClientRect();fir.classList.add('salta');if(c>=5){c=0;fiesta()}})}
{let s='';addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA)$/.test(e.target.nodeName))return;s=(s+e.key.toLowerCase()).slice(-5);if(s==='bovem'){s='';fiesta()}})}
})();

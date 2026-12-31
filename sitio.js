{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const P=window.PIEZAS,T=window.T,SUENA=(...a)=>window.SUENA&&window.SUENA(...a),SEC={modelado:['Modelado','3D'],animacion3d:['Animación','3D'],animacion2d:['Animación','2D'],ilustracion:['Ilustración','2D'],personajes:['Diseño de','personajes'],plasticas:['Artes','plásticas'],videojuegos:['Videojuegos'],repentinas:['Repentinas']};
if(window.IDIOMA==='en')for(const k in SEC)SEC[k]=[T(SEC[k].join(' '))];
const foto=p=>p.i||(p.m?Mesa.portada(p):p.g?p.g[0]:p.v+'.jpg'),esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cuenta=(s,b)=>{const L=P.filter(p=>p.s===s&&(!b||p.sub===b)),n=s==='personajes'?new Set(L.map(p=>p.sub)).size:s==='repentinas'||s==='videojuegos'?L.filter(p=>!p.sub).length:L.length,[u,v]={personajes:['personaje','%personajes'],videojuegos:['juego','juegos'],repentinas:['proyecto','proyectos']}[s]||['pieza','piezas'];return n+' '+T(n===1?u:v)};
const bucle=(v,a)=>`<video muted loop playsinline preload="none" poster="${v}.jpg" data-src="${v}.mp4" aria-label="${a}"></video>`;

/* ---------- piezas en su seccion ---------- */
const medio=p=>p.v?bucle(p.v,esc(p.t)):p.g?p.g.map((g,i)=>`<img${i?'':' class="on"'} loading="lazy" src="${g}" alt="${i?'':esc(p.t)}" draggable="false">`).join(''):`<img loading="lazy" src="${p.i}" alt="${esc(p.t)}"${p.pos?` style="object-position:${p.pos}"`:''}>`;
const eq=p=>p.e?`<span class="eq"><b>${T('Con')}</b> ${esc(p.e)}</span>`:'';
/* programas: en la tarjeta solo los nombres, en grande "Hecho con" */
const junta=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+(window.IDIOMA==='en'?' and ':/^I(?!o)/.test(L[L.length-1])?' e ':' y ')+L[L.length-1];
const prog=p=>p.w?`<span class="sw">${junta(p.w)}</span>`:'';
const hecho=p=>p.w?`<span class="hc"><b>${T('Hecho con')}</b> ${junta(p.w)}</span>`:'';
const cajonero=p=>p.cr?`<button class="crb" data-cr="${p.cr}"><i></i>${T('Créditos')}</button>`:'';
const mazo=p=>p.sub==='cartas'||(p.s==='personajes'&&p.f!=='ancha');
/* modelos 3D: mesa de giro con sus vistas */
const chips=p=>p.m.length>1?`<div class="modos" role="group" aria-label="${T('Vistas de')} ${esc(p.t)}">${p.m.map((m,i)=>`<button data-k="${i}" aria-pressed="${!i}">${m[0]}</button>`).join('')}</div>`:'';
const mesa3=p=>`<span class="m tr mesa"><img loading="lazy" decoding="async" src="${foto(p)}" alt="${esc(p.t)}" draggable="false"></span>`;
const fic=p=>`<div class="ca fic${p.gr?' gr':''}"${p.fo?` style="--fo:${p.fo}"`:''}><button class="cb" data-p="${P.indexOf(p)}" aria-label="${T('Abrir')} ${esc(p.t)}${window.IDIOMA==='en'?', full size':' en grande'}"><span class="mm">${mesa3(p)}<span class="paso3" hidden></span></span></button>${chips(p)}<span class="nt">${esc(p.t)}</span><span class="ds">${esc(p.d)}</span>${prog(p)}${p.m.length>1?`<span class="trae">${junta(p.m.map((m,i)=>i?m[0].toLowerCase():m[0]))}</span>`:''}</div>`;
const enchufa=(e,p,o)=>{const B=[...e.querySelectorAll('.modos button')],m=Mesa.crea(e.querySelector('.mesa'),p,{...o,etiqueta:e.querySelector('.paso3'),alCambiar:M=>{B.forEach((b,i)=>b.setAttribute('aria-pressed',i===M.k));o&&o.al&&o.al(M)}});B.forEach((b,i)=>b.onclick=()=>m.pon(i));return m};
const tarjeta=p=>p.m?fic(p):`<div class="ca${p.an?' an':''}"><button class="cb" data-p="${P.indexOf(p)}"><span class="mm">${p.h?`<span class="m tr dio" style="background:${p.col}"><img loading="lazy" src="${p.h}" alt="${esc(p.t)}" data-dio></span>`:`<span class="m${mazo(p)?'':' tr'}${p.g?' gx':''}">${medio(p)}</span>`}${p.sub==='cartas'?'<span class="dorso" aria-hidden="true"><b class="k">¡Dibúja-me esta!</b></span>':''}${p.dur?`<span class="du">${p.dur}</span>`:''}</span><span class="nt">${esc(p.t)}</span><span class="ds">${esc(p.d)}</span>${prog(p)}${eq(p)}</button>${cajonero(p)}</div>`;
$$('[data-l]').forEach(e=>{const [s,b,f]=e.dataset.l.split('/'),L=P.filter(p=>p.s===s&&p.sub===b&&p.f===f&&!p.propio);
 if(!L.length){e.remove();return}
 if(e.className==='g'&&L.length%3===2)e.classList.add('cinco');
 if(e.classList.contains('uno')&&L.length===8)e.classList.add('ocho');
 e.innerHTML=L.map(tarjeta).join('');[...e.children].forEach((c,i)=>{if(L[i].m)enchufa(c,L[i])})});
$('#gagiro').innerHTML=medio(P.find(p=>p.k==='Gaten, giro completo'));
$$('[data-n]').forEach(e=>{const [s,b]=e.dataset.n.split('/');e.textContent=cuenta(s,b)});
$('#indice').innerHTML=Object.entries(SEC).map(([s,n])=>`<li><a href="#${s}" data-s="${s}"><span class="nm">${n.join(' ')}</span><span class="ct">${cuenta(s)}</span><span class="mini"><img loading="lazy" src="${foto(P.find(p=>p.s===s))}" alt=""></span></a></li>`).join('');

/* ---------- grano ---------- */
{const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d'),d=x.createImageData(160,160);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()<.5?0:255;d.data[i+3]=Math.random()*190}x.putImageData(d,0,0);$('#grano').style.background=`url(${c.toDataURL()})`}

/* ---------- bordes de trama: los puntos crecen con el scroll ---------- */
const bordes=$$('[data-c]').map(s=>{const c=document.createElement('canvas');c.className='borde';c.setAttribute('aria-hidden','true');s.append(c);return{s,c,x:c.getContext('2d'),p:-1,w:0,col:'#000'}});
const pintaBordes=()=>{const vh=innerHeight,q=Math.min(devicePixelRatio||1,2);for(const b of bordes){const top=b.s.getBoundingClientRect().top;if(top<-20||top>vh+260)continue;
 const p=lim(1-top/vh),w=b.c.clientWidth,h=b.c.clientHeight;if(Math.abs(p-b.p)<.008&&w===b.w)continue;if(w!==b.w||b.c.height!==Math.round(h*q)){b.c.width=w*q;b.c.height=h*q;b.w=w}
 b.p=p;const g=Math.max(13,w/84),x=b.x,e=3.4-2.5*p;x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,w,h);x.fillStyle=b.col;x.beginPath();
 for(let j=0,y=h;y>-g;y-=g/2,j++)for(let i=(j%2)*g/2;i<w+g;i+=g){const r=g*.56*Math.pow(lim(y/h),e);if(r>.35){x.moveTo(i+r,y);x.arc(i,y,r,0,7)}}
 x.fill();x.fillRect(0,h-2,w,2)}};

/* ---------- texturas vivas: trama, liquido y nube, un solo contexto WebGL ---------- */
const tex=$$('.tex').map(e=>{const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');e.append(c);return{e,c,x:c.getContext('2d'),m:+e.dataset.m,a:[0,0,0],b:[0,0,0],v:false,k:Math.random()*40}});
/* modo luminoso u obscuro: los lienzos toman sus colores de tema.css y se repintan si el aparato cambia de modo */
const obscuro=matchMedia('(prefers-color-scheme:dark)'),color=(e,k)=>getComputedStyle(e).getPropertyValue(k).trim(),tema=()=>{const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);for(const b of bordes){b.col=color(b.s,'--c');b.p=-1}for(const o of tex){o.a=rgb(color(o.e,'--a'));o.b=rgb(color(o.e,'--b'))}};
tema();obscuro.addEventListener('change',tema);
const lienzo=document.createElement('canvas'),gl=lienzo.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:true});
let pintaTex=()=>{};
if(gl){
const F=`precision highp float;uniform float T,M,C,S,D,Y;uniform vec3 A,B;
float r(float a){a-=289.*floor((a+.5)/289.);return a-289.*floor((a+.5)/289.);}
float h(vec2 p){p-=289.*floor((p+.5)/289.);float a=r((34.*p.x+1.)*p.x)+p.y;return r((34.*a+1.)*a)/288.;}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float w(vec2 p){vec2 q=vec2(n(p+T*.13),n(p+vec2(5.2,1.3)-T*.11));return n(p+2.4*q+T*.06);}
float sube(){return smoothstep(0.,C*9.,D+Y-gl_FragCoord.y);}
float puntos(vec2 f,float k){mat2 r=mat2(.7071,-.7071,.7071,.7071);vec2 g=r*f/C,c=floor(g)+.5;float v=w((c*C*r).xy/S);float t=smoothstep(.28,.86,v)*k*sube();return t<.05?0.:1.-smoothstep(t-1./C,t+1./C,length(g-c));}
void main(){vec2 f=gl_FragCoord.xy,p=f/S;vec3 c;
if(M<.5)c=mix(A,B,puntos(f,.78));
else if(M<1.5){float v=sin(w(p*.95)*19.);c=mix(A,B,smoothstep(-.09,.09,v-.12-1.4*(1.-sube())));}
else if(M<2.5)c=mix(A,B,smoothstep(.15,.85,w(p*.55)));
else{float v=w(p*.6);c=mix(A,B,smoothstep(.2,.8,v)*sube());c=mix(c,dot(A,vec3(.333))>.5?B:A*.72,puntos(f,.6));}
gl_FragColor=vec4(c,1);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},R=gl.createProgram();
gl.attachShader(R,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'));gl.attachShader(R,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(R);
if(gl.getProgramParameter(R,gl.LINK_STATUS)){gl.useProgram(R);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(R,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
const U={};for(const k of'TMCSABDY')U[k]=gl.getUniformLocation(R,k);
pintaTex=(t,todo)=>{for(const o of tex){if((!o.v&&!todo)||o.e.parentNode.classList.contains('tap'))continue;const w=o.c.clientWidth,h=o.c.clientHeight;if(!w||!h)continue;const q=Math.min(devicePixelRatio||1,2,Math.sqrt(1.5e6/(w*h))),W=Math.round(w*q),H=Math.round(h*q);
 if(o.c.width!==W||o.c.height!==H){o.c.width=W;o.c.height=H}if(lienzo.width<W)lienzo.width=W;if(lienzo.height<H)lienzo.height=H;
 gl.viewport(0,0,W,H);gl.uniform1f(U.T,t/1000+o.k);gl.uniform1f(U.M,o.m);gl.uniform1f(U.Y,H);gl.uniform1f(U.D,(o.c.getBoundingClientRect().top-o.e.getBoundingClientRect().top)*q);gl.uniform1f(U.C,Math.max(9,w/110)*q);gl.uniform1f(U.S,Math.max(210,w*.26)*q);gl.uniform3fv(U.A,o.a);gl.uniform3fv(U.B,o.b);gl.drawArrays(gl.TRIANGLES,0,3);
 o.x.drawImage(lienzo,0,lienzo.height-H,W,H,0,0,W,H)}}}
}
const vt=new IntersectionObserver(L=>L.forEach(i=>{tex.find(o=>o.e===i.target).v=i.isIntersecting}),{rootMargin:'60px'});tex.forEach(o=>vt.observe(o.e));

/* ---------- ciclo ---------- */
{let u=0;const f=t=>{requestAnimationFrame(f);pintaBordes();if(t-u>31){u=t;pintaTex(t)}};requestAnimationFrame(f)}

/* ---------- barra ---------- */
let ya0=0;const barra=$('#barra'),tono=()=>{const y=scrollY,ab=$('#menu').classList.contains('on');barra.classList.toggle('fija',y>60);if(ab||y<120||y<ya0-6)barra.classList.remove('fuera');else if(y>ya0+6)barra.classList.add('fuera');ya0=y};
const menu=$('#menu');addEventListener('scroll',tono,{passive:true});

/* ---------- aparicion en trama, titulos y firma ---------- */
{
const io=new IntersectionObserver(L=>{let k=0;L.forEach(i=>{if(!i.isIntersecting)return;const e=i.target;io.unobserve(e);if(e.matches('.et,.firma')){e.classList.add('va');return}setTimeout(()=>{e.classList.add('ya');setTimeout(()=>e.classList.remove('pre','ya'),1100)},70*k++)})},{threshold:.12});
$$('.tr,.et,.firma').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight*.92){e.classList.add(e.matches('.et,.firma')?'pe':'pre');io.observe(e)}})}

/* ---------- clips: solo corre lo que se ve ---------- */
const ic=new IntersectionObserver(L=>L.forEach(i=>{const v=i.target;if(i.isIntersecting){if(!v.src)v.src=v.dataset.src;v.play().catch(()=>{})}else v.pause()}),{threshold:.25});
$$('video[data-src]').forEach(v=>{if(!v.closest('footer'))ic.observe(v)});

/* ---------- cortina de trama ---------- */
const paso=$('#paso'),px=paso.getContext('2d'),tintas=['#f5c400','#b3193a','#f7c9c3','#43163a'];let nt=0,ocupado=false;
const puntos=(k,W,H,g)=>{px.clearRect(0,0,W,H);px.beginPath();for(let j=0,y=0;y<H+g;y+=g/2,j++)for(let i=(j%2)*g/2;i<W+g;i+=g){const r=g*.56*k((i+y)/(W+H)*.65);if(r>.4){px.moveTo(i+r,y);px.arc(i,y,r,0,7)}}px.fill()};
const letrero=$('#paso-t'),trama=(hacer,desde=0,txt='')=>{if(ocupado){hacer();return}ocupado=true;const W=paso.width=innerWidth,H=paso.height=innerHeight,g=Math.max(24,W/30),A=desde?0:txt?560:430,B=txt?620:560;if(txt)SUENA('trama');if(txt){letrero.firstChild.textContent=txt;letrero.style.color=({'#f5c400':'#1d0c16','#b3193a':'#f7c9c3','#f7c9c3':'#43163a','#43163a':'#f5c400'})[tintas[(nt)%4]];letrero.className='';void letrero.offsetWidth;letrero.className='va';setTimeout(()=>letrero.className='',1050)}let ok=false;const ya=()=>{if(!ok){ok=true;hacer()}};px.fillStyle=desde||tintas[nt++%4];if(!desde)paso.style.display='block';const t0=performance.now();setTimeout(ya,A+160);
 const f=()=>{const t=performance.now()-t0;if(t>=A)ya();if(t>A+B){paso.style.display='none';ocupado=false;return}puntos(d=>t<A?lim(t/A*1.65-d):1-lim((t-A)/B*1.65-d),W,H,g);requestAnimationFrame(f)};f()};
/* entrada */
{const raiz=document.documentElement,abre=()=>{paso.style.display='block';trama(()=>{},color(raiz,'--telon'));raiz.classList.remove('js')};const gi=$('#giro img');Promise.race([gi.decode().catch(()=>{}),new Promise(r=>setTimeout(r,1500))]).then(abre)}

/* ---------- navegacion ---------- */
const llega=h=>{if(h==='#inicio')scrollTo({top:0,behavior:'instant'});else $(h).scrollIntoView({behavior:'instant'});tono()};
const cierra=()=>{menu.classList.remove('on');menu.inert=true;$('#abre').setAttribute('aria-expanded','false');$('#abre').setAttribute('aria-label',T('Abrir menú'));document.body.style.overflow='';tono()};
$('#abre').onclick=()=>{if(menu.classList.contains('on')){cierra();return}menu.classList.add('on');menu.inert=false;$('#abre').setAttribute('aria-expanded','true');$('#abre').setAttribute('aria-label',T('Cerrar menú'));document.body.style.overflow='hidden';
 let act='modelado';for(const s of Object.keys(SEC))if($('#'+s).getBoundingClientRect().top<innerHeight*.5)act=s;$$('#menu .gr a').forEach(a=>a.setAttribute('aria-current',a.dataset.s===act&&$('#modelado').getBoundingClientRect().top<innerHeight*.5));fotos(act);tono();$('#menu .gr a').focus({preventScroll:true})};
addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('on')){cierra();$('#abre').focus()}});
const fotos=s=>{const L=P.filter(p=>p.s===s).map(foto),X=s==='plasticas'?['img/b5.jpg','img/b4.jpg','img/bootlem.webp','img/b3.jpg']:s==='videojuegos'?['img/v0.jpg','clip/racoon.jpg','clip/mateo.jpg','clip/blue.jpg']:s==='personajes'?['img/ga_poses.jpg','img/tk_aventura.jpg','img/gag0.jpg','img/tk_final.jpg']:s==='repentinas'?['clip/jam24h.jpg','img/jam_vaquero.jpg','img/jam_infrable.jpg','img/jam_mago.jpg']:L;$$('#menu .fotos img').forEach((e,i)=>{e.src=X[i%X.length]})};
$$('#menu .gr a').forEach(a=>{a.addEventListener('pointerenter',()=>fotos(a.dataset.s));a.addEventListener('focus',()=>fotos(a.dataset.s))});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const h=a.getAttribute('href'),k=h.slice(1);trama(()=>{if(menu.classList.contains('on'))cierra();if(location.hash!==h)try{history.pushState(null,'',h)}catch{}llega(h)},0,SEC[k]?SEC[k].join(' '):T(({mejor:'Lo mejor',reel:'Demo reel',entremedios:'Entremedios',otros:'Otros proyectos','sobre-mi':'Sobre mí',contacto:'Contacto'})[k]||''))});
addEventListener('popstate',()=>llega(location.hash&&$(location.hash)?location.hash:'#inicio'));
if(location.hash&&location.hash!=='#inicio'){const h=location.hash;addEventListener('load',()=>setTimeout(()=>{try{$(h)&&llega(h)}catch{}},60))}

/* ---------- reel ---------- */
const v=$('#v'),caps=$$('#cap button'),alReel=s=>{const r=v.getBoundingClientRect(),cerca=r.top>-40&&r.bottom<innerHeight+40;v.currentTime=s;v.play().catch(()=>{});if(!cerca)trama(()=>v.scrollIntoView({block:'center',behavior:'instant'}))};
$$('[data-t]').forEach(b=>b.addEventListener('click',()=>alReel(+b.dataset.t)));
v.addEventListener('timeupdate',()=>{let k=-1;caps.forEach((b,i)=>{if(v.currentTime>=+b.dataset.t-.05&&v.currentTime<84.6)k=i});caps.forEach((b,i)=>b.setAttribute('aria-current',i===k))});

/* ---------- vistas que giran ---------- */
const gira=(e,im)=>{let k=0,a=null,movio=false,t=null;const pon=n=>{k=((n%im.length)+im.length)%im.length;im.forEach((i,j)=>i.classList.toggle('on',j===k))};
 e.addEventListener('pointerdown',ev=>{a={x:ev.clientX,k};movio=false});e.addEventListener('pointermove',ev=>{if(!a)return;const d=ev.clientX-a.x;if(Math.abs(d)>8){movio=true;try{e.setPointerCapture(ev.pointerId)}catch{}}if(movio)pon(a.k-Math.round(d/(e.clientWidth/4)))});
 for(const n of['pointerup','pointercancel'])e.addEventListener(n,()=>{a=null});e.addEventListener('click',ev=>{if(movio){ev.stopPropagation();ev.preventDefault();movio=false}},true);
 t=setInterval(()=>{if(!e.isConnected){clearInterval(t);return}if(!a)pon(k+1)},900)};
$$('.gx').forEach(e=>gira(e,[...e.querySelectorAll('img')]));

/* ---------- visor ---------- */
/* ---------- cajon de creditos ---------- */
const cajon=$('#cajon'),yo=t=>t.replace(/Fernando del Río( Camacho)?/g,'<b>$&</b>');
const saca=k=>{SUENA('cajon');const c=window.CREDITOS[k];let i=0;$('#cjn').textContent=c.n;$('#cjt').textContent=c.t;$('#cjl').innerHTML=c.l.map(([r,q])=>`<div class="ficha" style="--i:${i++}"><span>${esc(r)}</span><strong>${yo(esc(q))}</strong></div>`).join('')+(c.m?`<div class="ficha mas3" style="--i:${i++}"><h3 class="k">${esc(c.m.t)}</h3><p>${c.m.p}</p><ul>${c.m.l.map(([t,a,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a><span>${esc(a)}</span></li>`).join('')}</ul></div>`:'');
 cajon.classList.remove('cierra');cajon.showModal();cajon.scrollTop=$('#cjl').scrollTop=0;document.body.style.overflow='hidden'};
const guarda=()=>{if(!cajon.open||cajon.classList.contains('cierra'))return;const fin=()=>{cajon.close();cajon.classList.remove('cierra')};SUENA('guarda');cajon.classList.add('cierra');setTimeout(fin,330)};
$('#cjx').onclick=guarda;cajon.addEventListener('cancel',e=>{e.preventDefault();guarda()});cajon.addEventListener('click',e=>{if(e.target===cajon)guarda()});cajon.addEventListener('close',()=>{if(!visor.open)document.body.style.overflow=''});
{let y=null;const f=$('.frente');f.addEventListener('pointerdown',e=>{if(e.target.closest('a'))return;y=[e.clientX,e.clientY]});addEventListener('pointerup',e=>{if(y&&(e.clientX-y[0]>70||e.clientY-y[1]>70))guarda();y=null})}

const visor=$('#visor');let lista=[],n=0,taller=null;
const muestra=morf=>{const p=lista[n];$('#vs').textContent=SEC[p.s].join(' ')+(p.sub?', '+T({escenarios:'escenarios',props:'props',propios:'%personajes',fanart:'fan art','m-varado':'personajes de Varado',dibujo:'dibujo',motion:'motion graphics',gaten:'Gaten',tiktok:'TikTok',cartas:'¡Dibúja-me esta!','va-personajes':'personajes de Varado','va-locaciones':'locaciones de Varado','va-escenas':'escenas de Varado'}[p.sub]||p.sub):'');$('#vt').textContent=p.t;$('#vd').innerHTML=esc(p.x||p.d)+hecho(p)+eq(p)+cajonero(p);$('#vr').hidden=p.r==null;
 const m=$('#vm');if(taller){taller.fin();taller=null}m.innerHTML=p.m?`<div class="taller"><div class="mm">${mesa3(p)}<span class="paso3" hidden></span></div><div class="lado3">${chips(p)}<ol class="tirap" hidden></ol><p class="gira3">${T('Arrástralo para girarlo.')}</p></div></div>`:p.c?`<video class="co${p.alto?' alto':''}" controls autoplay playsinline poster="${p.v}.jpg" src="${p.c}" aria-label="${esc(p.t)}"></video>`:p.v?`<video muted loop playsinline autoplay poster="${p.v}.jpg" src="${p.v}.mp4" aria-label="${esc(p.t)}"></video>`:p.g?`<div class="gx">${medio(p)}</div>`:`<img class="pe" src="${p.i}" alt="${esc(p.t)}">`;
 if(p.m){const T=m.querySelector('.tirap'),G=m.querySelector('.gira3');let kt=-1;const al=M=>{const d=p.m[M.k][1],f=Array.isArray(d);G.hidden=typeof d!=='number';T.hidden=!f;if(f&&kt!==M.k){kt=M.k;T.innerHTML=d.map(([i,t],j)=>`<li><button aria-label="${T('Paso')} ${j+1}, ${esc(t)}"><img src="${i}" alt=""></button></li>`).join('');[...T.children].forEach((l,j)=>l.firstChild.onclick=()=>{taller.pon(M.k,j);taller.auto=false})}
  if(f)[...T.children].forEach((l,j)=>{l.firstChild.setAttribute('aria-current',j===M.paso);if(j===M.paso)T.scrollTo({left:l.offsetLeft-T.clientWidth/2+38,behavior:'smooth'})})};taller=enchufa(m,p,{grande:true,al});al(taller)}
 const e=m.firstElementChild;if(p.g)gira(e,[...e.children]);if(!morf&&!p.m){e.classList.add('pre');requestAnimationFrame(()=>requestAnimationFrame(()=>{e.classList.add('ya');setTimeout(()=>e.classList.remove('pre','ya'),1050)}))}visor.scrollTop=0};
const abre=(p,de)=>{SUENA('abre');const va=()=>{lista=P.filter(q=>q.s===p.s&&q.sub===p.sub);n=lista.indexOf(p);muestra(morf);visor.showModal();document.body.style.overflow='hidden'},mm=de&&de.querySelector('.mm'),morf=mm&&!!document.startViewTransition;
 if(!morf){va();return}mm.style.viewTransitionName='pieza';const t=document.startViewTransition(()=>{mm.style.viewTransitionName='';va();$('#vm').firstElementChild.style.viewTransitionName='pieza'});t.finished.finally(()=>{mm.style.viewTransitionName='';const e=$('#vm').firstElementChild;if(e)e.style.viewTransitionName=''})};
document.addEventListener('click',e=>{const cr=e.target.closest('[data-cr]');if(cr){saca(cr.dataset.cr);return}const c=e.target.closest('[data-p],[data-ver]');if(c)abre(c.dataset.p?P[+c.dataset.p]:P.find(p=>p.k===c.dataset.ver),c)});
const otra=d=>{n=(n+d+lista.length)%lista.length;muestra()};$('#va').onclick=()=>otra(-1);$('#vn').onclick=()=>otra(1);$('#vx').onclick=()=>visor.close();visor.addEventListener('close',()=>SUENA('cierra'));
visor.addEventListener('close',()=>{if(visor.open)return;document.body.style.overflow='';if(taller){taller.fin();taller=null}$('#vm').innerHTML=''});visor.addEventListener('keydown',e=>{if(e.key==='ArrowRight')otra(1);if(e.key==='ArrowLeft')otra(-1)});
$('#vr').onclick=()=>{const s=lista[n].r;visor.close();alReel(s)};

/* ---------- Varado: se juega en la pagina; en celular abre a pantalla completa ---------- */
{const caja=$('#varado .jg'),por=$('#jugar'),nota=$('#nota'),ctl=$('#ctl'),U='varado/index.html',ua=navigator.userAgent||'',movil=/Android|iPhone|iPad|iPod|Mobile|Silk/i.test(ua)||(/Macintosh/i.test(ua)&&navigator.maxTouchPoints>1);let f=null;
if(movil)nota.textContent=T('Se abre a pantalla completa, con el celular en horizontal. Son 65 MB: mejor con wifi.');
$('#aparte').href=U;
por.onclick=()=>{if(movil){location.href=U;return}$$('video').forEach(v=>v.controls&&v.pause());f=document.createElement('iframe');f.src=U;f.title='Varado';f.allow='fullscreen; autoplay; gamepad';f.allowFullscreen=true;f.onload=()=>f.focus();por.hidden=true;caja.append(f);nota.hidden=true;ctl.hidden=false};
$('#completa').onclick=()=>{const q=f.requestFullscreen||f.webkitRequestFullscreen;q?q.call(f):open(U,'_blank');f.focus()};
$('#salir').onclick=()=>{f.remove();f=null;por.hidden=false;ctl.hidden=true;nota.hidden=false;por.focus()}}

/* ---------- Bamorcito: gira al arrastrar y revela su boceto ---------- */
{const g=$('#giro'),im=[...g.querySelectorAll('img')],N=im.length,cv=$('#boceto'),x=cv.getContext('2d'),W=cv.width,H=cv.height,dib=new Image();dib.src='img/dibujo.webp';
let base=0,ar=null,vis=-1,intro=0,rastro=[],pt=null,ult=0;
const ve=()=>{const k=(((Math.round(base+intro)+Math.floor(scrollY/170))%N)+N)%N;if(k!==vis){vis=k;im.forEach((e,i)=>e.classList.toggle('on',i===k));if(k)x.clearRect(0,0,W,H)}};
g.addEventListener('pointerdown',e=>{ar={x:e.clientX,b:base};intro=0;try{g.setPointerCapture(e.pointerId)}catch{}});
g.addEventListener('pointermove',e=>{if(ar&&Math.abs(e.clientX-ar.x)>10){base=ar.b-(e.clientX-ar.x)/(g.clientWidth/9);ve()}});
for(const t of['pointerup','pointercancel'])g.addEventListener(t,()=>{ar=null;base=Math.round(base)});
g.addEventListener('keydown',e=>{const d={ArrowRight:-1,ArrowLeft:1}[e.key];if(d){e.preventDefault();base+=d;ve()}});addEventListener('scroll',ve,{passive:true});ve();
{
$('header').addEventListener('pointermove',e=>{const r=g.getBoundingClientRect();pt={x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H};ult=performance.now()},{passive:true});
Promise.all(im.map(i=>i.decode().catch(()=>{}))).then(()=>{const t0=performance.now(),D=1500,f=()=>{if(ar)return;const t=lim((performance.now()-t0)/D);intro=-14*Math.pow(1-t,2.4);ve();if(t<1)requestAnimationFrame(f);else{intro=0;ve()}};f()});
const c=W/44;let limpio=true;const f=t=>{requestAnimationFrame(f);if(scrollY>innerHeight||vis!==0||ar||!dib.complete||!dib.naturalWidth)return;
 let p=pt;if(!p||performance.now()-ult>2200){const a=t/1000;p={x:W*(.5+.3*Math.sin(a*.9)),y:H*(.45+.33*Math.sin(a*1.37+1))}}
 const u=rastro[rastro.length-1]||p;rastro.push({x:u.x+(p.x-u.x)*.2,y:u.y+(p.y-u.y)*.2});if(rastro.length>22)rastro.shift();
 x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.beginPath();const R=W*.27;
 for(let j=0,y=0;y<H+c;y+=c/2,j++)for(let i=(j%2)*c/2;i<W+c;i+=c){let k=0;for(let q=0;q<rastro.length;q+=3){const o=rastro[q],d=1-Math.hypot(i-o.x,y-o.y)/(R*(.45+.55*q/21));if(d>k)k=d}if(k>.03){const r=c*.58*Math.min(1,k*2.1);x.moveTo(i+r,y);x.arc(i,y,r,0,7)}}
 x.fill();x.globalCompositeOperation='source-in';x.drawImage(dib,0,0,W,H)};requestAnimationFrame(f)}}

const c=$('#copiar');c.onclick=async()=>{try{await navigator.clipboard.writeText('fernando.delrioc@outlook.com');c.textContent=T('Correo copiado')}catch{c.textContent=T('Cópialo de arriba')}setTimeout(()=>c.textContent=T('Copiar correo'),2200)};
tono();
}

/* un solo video con sonido a la vez */
document.addEventListener('play',e=>{if(e.target.controls)document.querySelectorAll('video[controls]').forEach(o=>{if(o!==e.target)o.pause()})},true);

/* la vista previa de Instagram avisa cuanto mide */
addEventListener('message',e=>{if(e.origin!=='https://www.instagram.com')return;let d=e.data;try{if(typeof d==='string')d=JSON.parse(d)}catch{return}
const f=[...document.querySelectorAll('iframe.ig')].find(i=>i.contentWindow===e.source),h=d&&d.type==='MEASURE'&&d.details&&+d.details.height;if(f&&h>200&&h<1400){f.style.height=Math.ceil(h)+'px';f.parentNode.classList.add('ok')}});

/* un video que esta corriendo se pausa cuando lo dejas atras al deslizar */
{const vistos=new WeakSet(),parte=v=>{const r=v.getBoundingClientRect(),a=Math.min(r.bottom,innerHeight)-Math.max(r.top,0);return a/Math.max(1,Math.min(r.height,innerHeight))};
let pend=0;const mira=()=>{pend=0;document.querySelectorAll('video[controls]').forEach(v=>{if(v.paused){vistos.delete(v);return}
 if(document.fullscreenElement||v.webkitDisplayingFullscreen||document.pictureInPictureElement===v)return;
 const p=parte(v);if(p>=.6)vistos.add(v);else if(p<.4&&vistos.has(v)){vistos.delete(v);v.pause()}})},pide=()=>{pend||(pend=requestAnimationFrame(mira))};
addEventListener('scroll',pide,{passive:true});addEventListener('resize',pide);document.addEventListener('play',e=>{if(e.target.controls)pide()},true)}

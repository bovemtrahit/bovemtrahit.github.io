/* La Lata Ansiosa, para agarrarla y agitarla.
   Son 25 renders del modelo (de -35 a 35 grados) sin pupilas ni manecillas; eso se dibuja aqui encima:
   las pupilas tienen inercia, gravedad y rebote, y las manecillas marcan la hora del aparato. */
(()=>{
const B=document.getElementById('lata');if(!B)return;
const cv=B.querySelector('.lcv'),c=cv.getContext('2d'),bo=B.querySelector('.lag'),hue=B.querySelector('.lst'),PI=Math.PI,lim=(x,a,b)=>Math.min(b,Math.max(a,x));
/* ---------- medidas del render (pixeles del cuadro original de 1920x1080) ---------- */
const E=800/968,X0=500,Y0=68,AN=754,AL=800,CX=959.47,Q=1/4848,PASO=2*1.44*PI/180,N=25,MED=12,PX=(CX-X0)*E,PY=(552-Y0)*E;
const OJOS=[{f:-32.12*PI/180,R:184.54,du:-6,y:291,rw:97,rp:48.5},{f:30.47*PI/180,R:200.18,du:-5.5,y:295,rw:81,rp:39.5}],REL={f:-.0079,R:177.1,y:654.6,n:-.0478};
/* hasta donde llegan la lata y el reloj en cada angulo: de ahi para afuera son los brazos */
const EXT=[[169,521],[169,521],[170,521],[171,521],[173,521],[174,521],[177,521],[179,522],[183,531],[187,539],[192,546],[196,554],[202,561],[207,567],[214,574],[221,579],[228,583],[236,588],[239,592],[239,595],[239,598],[239,600],[239,602],[239,602],[239,603]],CORTE=268;
/* punto de la superficie -> pixel de la imagen */
const punto=(f,R,y,k,u=0,v=0,h=0)=>{const t=f+k*PASO,X=(R+h)*Math.sin(t)+u*Math.cos(t),Z=(R+h)*Math.cos(t)-u*Math.sin(t),s=1/(1-Q*Z);return[(CX+s*X-X0)*E,(540+s*(y+v-540)-Y0)*E,s*E]};
/* ---------- imagenes: primero la de frente ---------- */
const S=Array(N).fill(null);let ceja=null,pedi=false;
const trae=async u=>{const i=new Image();i.src=u;await i.decode();return window.createImageBitmap?createImageBitmap(i).catch(()=>i):i};
const pide=async()=>{if(pedi)return;pedi=true;try{[S[MED],ceja]=await Promise.all([trae('lata/l12.webp'),trae('lata/ceja.webp')])}catch{pedi=false;return}
 B.classList.add('puesta');sucio=true;const o=[...S.keys()].filter(i=>i!==MED).sort((a,b)=>Math.abs(a-MED)-Math.abs(b-MED));for(let i=0;i<o.length;i+=4)await Promise.all(o.slice(i,i+4).map(async n=>{S[n]=await trae(`lata/l${String(n).padStart(2,'0')}.webp`).catch(()=>null)}))};
const cerca=n=>{for(let d=0;d<N;d++){if(S[n-d])return n-d;if(S[n+d])return n+d}return-1};
/* ---------- cuerpo ---------- */
let W=0,H=0,D=1,es=1,hx=0,hy=0,x=0,y=0,vx=0,vy=0,g=0,vg=0,k=0,vk=0,bz=0,vbz=0,bl=0,vbl=0,tx=0,ty=0,ag=null,tem=0,sig=2.2,tocada=false,vis=false,sucio=true,reloj=0;
const P=OJOS.map(()=>({x:0,y:0,vx:0,vy:0,u:0,v:0,cx:0,cy:0,ya:false}));
const mide=()=>{const r=B.getBoundingClientRect(),q=hue.getBoundingClientRect();W=r.width;H=r.height;D=Math.min(2,devicePixelRatio||1);cv.width=Math.round(W*D);cv.height=Math.round(H*D);es=q.height/AL;hx=q.left-r.left+q.width/2;hy=q.top-r.top+q.height/2;bo.style.width=Math.min(q.width,AN*es*.82)+'px';bo.style.height=q.height+'px';P.forEach(p=>p.ya=false);sucio=true};
const mundo=(a,b)=>{const X=(a-PX)*es,Y=(b-PY)*es,C=Math.cos(g),s=Math.sin(g);return[hx+x+X*C-Y*s,hy+y+X*s+Y*C]};
const cuerpo=h=>{
 let ox=tx,oy=ty,og,ok;
 if(ag){og=lim(vx*.00042+ag.dx*.0006,-.62,.62);ok=MED*Math.tanh(tx/(W<700?95:210)+vx*.00022)}
 else{ox=oy=0;og=0;ok=0;if(tem>0){tem-=h;const t=performance.now()/1000;ox=7*es*1.6*Math.sin(t*78);og=.05*Math.sin(t*67);ok=1.5*Math.sin(t*41)}}
 const K=ag?520:tem>0?900:70,Z=ag?30:tem>0?26:4.2;
 vx+=((ox-x)*K-vx*Z)*h;vy+=((oy-y)*K-vy*Z)*h;x+=vx*h;y+=vy*h;
 vg+=((og-g)*(ag?260:95)-vg*(ag?17:4.4))*h;g+=vg*h;vk+=((ok-k)*(ag?170:60)-vk*(ag?20:7))*h;k=lim(k+vk*h,-MED,MED);
 vbz+=((-vy*.085/es*.6-bz)*150-vbz*6)*h;bz=lim(bz+vbz*h,-95,95);vbl+=((vx*.06/es*.6-bl)*150-vbl*6)*h;bl=lim(bl+vbl*h,-95,95);
};
/* ---------- pupilas: se mueven por su cuenta y el ojo las alcanza ---------- */
let ult=0;
const ojo=(o,p,h)=>{
 const[a,b,s]=punto(o.f,o.R-16,o.y,k,o.du),C=mundo(a,b),co=Math.max(.3,Math.cos(o.f+k*PASO)),e=s*es,ca=Math.cos(g),sa=Math.sin(g),L=o.rw-o.rp-5;
 if(!p.ya){p.ya=true;p.u=0;p.v=L;p.vx=p.vy=0;p.cx=C[0];p.cy=C[1];p.x=C[0]-sa*L*e;p.y=C[1]+ca*L*e}
 const ex=(C[0]-p.cx)/h,ey=(C[1]-p.cy)/h;p.cx=C[0];p.cy=C[1];
 p.vy+=4.2*AL*es*h;p.x+=p.vx*h;p.y+=p.vy*h;
 const dx=p.x-C[0],dy=p.y-C[1];let u=(dx*ca+dy*sa)/(co*e),v=(-dx*sa+dy*ca)/e,r=Math.hypot(u,v),ru=(p.vx-ex)*ca+(p.vy-ey)*sa,rv=-(p.vx-ex)*sa+(p.vy-ey)*ca;const fr=Math.exp(-1.7*h);ru*=fr;rv*=fr;
 if(r>L){const nx=u/r,ny=v/r,vn=ru*nx+rv*ny;u=nx*L;v=ny*L;if(vn>0){const re=vn>60*es*4?.56:0;ru-=(1+re)*vn*nx;rv-=(1+re)*vn*ny;const t=(-ru*ny+rv*nx)*.012;ru+=t*ny;rv-=t*nx;if(vn>900*es&&performance.now()-ult>45){ult=performance.now();window.SUENA&&window.SUENA('ojo',Math.min(1,vn/(5000*es)))}}}
 p.u=u;p.v=v;p.x=C[0]+ca*u*co*e-sa*v*e;p.y=C[1]+sa*u*co*e+ca*v*e;p.vx=ex+ru*ca-rv*sa;p.vy=ey+ru*sa+rv*ca;
};
/* ---------- dibujo ---------- */
const ova=(a,b,rx,ry)=>{c.beginPath();c.ellipse(a,b,Math.max(.5,rx),ry,0,0,2*PI)};
const flecha=(t,b)=>{c.beginPath();c.moveTo(0,-t);c.lineTo(43,-b);c.lineTo(24,-b);c.lineTo(24,24);c.lineTo(-24,24);c.lineTo(-24,-b);c.lineTo(-43,-b);c.closePath()};
const mano=(a,t,b,h,K)=>{const co=Math.cos(REL.n+K*PASO),pon=(h,ox,oy)=>{const[X,Y,s]=punto(REL.f,REL.R,REL.y,K,0,0,h);c.save();c.translate(X+ox,Y+oy);c.scale(co*s,s);c.rotate(a);flecha(t,b)};
 c.fillStyle='#0000001c';for(const q of[3,6,9]){pon(h-8,q*.7,q);c.fill();c.restore()}
 c.fillStyle='#7d0a02';for(let q=-7;q<0;q+=1.5){pon(h+q,0,-q*.28);c.fill();c.restore()}
 pon(h,0,0);const d=c.createLinearGradient(-43,-t,43,24);d.addColorStop(0,'#e01f08');d.addColorStop(.55,'#cb1402');d.addColorStop(1,'#b00f01');c.fillStyle=d;c.fill();c.strokeStyle='#ff5a3c55';c.lineWidth=1.4;c.stroke();c.restore()};
const pinta=()=>{
 c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);const n=cerca(Math.round(k)+MED);if(n<0)return;const K=n-MED,im=S[n],[ea,eb]=EXT[n];
 /* sombra en el piso */
 const alto=lim(1-Math.max(0,-y)/(H*.5),.15,1),pis=hy+(778-PY)*es;c.save();c.translate(hx+x,Math.max(pis,pis+y));c.scale(1,.13);const so=c.createRadialGradient(0,0,0,0,0,190*es*(1.9-alto*.6));so.addColorStop(0,`rgba(40,12,20,${.5*alto})`);so.addColorStop(.55,`rgba(40,12,20,${.28*alto})`);so.addColorStop(1,'rgba(40,12,20,0)');c.fillStyle=so;c.beginPath();c.arc(0,0,190*es*1.9,0,7);c.fill();c.restore();
 c.translate(hx+x,hy+y);c.rotate(g);c.scale(es,es);c.translate(-PX,-PY);
 /* brazos: columnas que suben y bajan mas mientras mas lejos estan del cuerpo */
 const paso=4,f=(d,m)=>Math.pow(d/m,1.5),col=(a,w,d)=>c.drawImage(im,a,CORTE,w,AL-CORTE,a,CORTE+d,w+.6,AL-CORTE);
 for(let a=0;a<ea;a+=paso){const w=Math.min(paso,ea-a);col(a,w,(bz-bl)*f(ea-a,190))}
 for(let a=eb;a<AN;a+=paso)col(a,Math.min(paso,AN-a),(bz+bl)*f(a-eb,190));
 c.drawImage(im,ea,CORTE,eb-ea,AL-CORTE,ea,CORTE,eb-ea,AL-CORTE);c.drawImage(im,0,0,AN,CORTE+1,0,0,AN,CORTE+1);
 /* reloj con la hora de quien lo ve */
 const t=new Date(),mi=t.getMinutes()+(t.getSeconds()+t.getMilliseconds()/1000)/60;
 mano(mi/60*2*PI,189,104,-9,K);mano((t.getHours()%12+mi/60)/12*2*PI,155,70,-1,K);
 {const[X,Y,s]=punto(REL.f,REL.R,REL.y,K,0,0,0),r=21.3*s;c.fillStyle='#00000026';ova(X+4,Y+6,r,r);c.fill();const d=c.createRadialGradient(X-r*.3,Y-r*.4,r*.1,X,Y,r);d.addColorStop(0,'#fff');d.addColorStop(.6,'#e4e3e1');d.addColorStop(1,'#9c9a97');c.fillStyle=d;ova(X,Y,r,r);c.fill()}
 /* ojos */
 OJOS.forEach((o,i)=>{const p=P[i],co=Math.max(.05,Math.cos(o.f+K*PASO)),[a0,b0,s]=punto(o.f,o.R,o.y,K,o.du+p.u,p.v,-19),[a1,b1]=punto(o.f,o.R,o.y,K,o.du+p.u,p.v,1),r=o.rp*s,w=r*co;
  for(const[q,al]of[[1.16,.1],[1.08,.14],[1,.2]]){c.fillStyle=`rgba(20,16,18,${al})`;ova(a0+5*s,b0+9*s,w*q,r*q);c.fill()}
  c.fillStyle='#0b0b0c';for(let q=0;q<=1;q+=.2){ova(a0+(a1-a0)*q,b0+(b1-b0)*q,w,r);c.fill()}
  const d=c.createLinearGradient(a1-w,b1-r,a1+w*.5,b1+r);d.addColorStop(0,'#48484a');d.addColorStop(.35,'#272728');d.addColorStop(1,'#131314');c.fillStyle=d;ova(a1,b1,w*.97,r*.97);c.fill();c.fillStyle='#1b1b1c';ova(a1,b1,w*.84,r*.84);c.fill();
  /* brillo del domo, encima de todo */
  const[x2,y2]=punto(o.f,o.R,o.y,K,o.du-o.rw*.36,-o.rw*.42,8);c.save();c.translate(x2,y2);c.scale(co,1);c.rotate(-.72);const e=c.createLinearGradient(0,-o.rw*.16,0,o.rw*.16);e.addColorStop(0,'#ffffffa6');e.addColorStop(1,'#ffffff38');c.fillStyle=e;ova(0,0,o.rw*.27*E,o.rw*.13*E);c.fill();c.restore()});
 if(ceja)c.drawImage(ceja,n%5*463,(n/5|0)*160,463,160,200*E,0,463,160);
 bo.style.transform=`translate(${(hx+x).toFixed(1)}px,${(hy+y).toFixed(1)}px) translate(-50%,-50%) rotate(${g.toFixed(3)}rad)`;
};
/* ---------- ciclo ---------- */
let u=0;const quieta=()=>!ag&&tem<=0&&Math.abs(vx)+Math.abs(vy)+Math.abs(x)+Math.abs(y)<.6&&Math.abs(vg)+Math.abs(g)<.003&&Math.abs(vk)+Math.abs(k)<.02&&P.every((p,i)=>p.ya&&Math.hypot(p.vx,p.vy)<2&&Math.abs(p.v-(OJOS[i].rw-OJOS[i].rp-5))<.4);
const ciclo=t=>{if(!vis){u=0;return}requestAnimationFrame(ciclo);if(!u){u=t;return}const d=Math.min(.05,(t-u)/1000);u=t;if(!ag&&!tocada){sig-=d;if(sig<0){sig=5;tem=.55}}
 if(!quieta()||sucio){const m=Math.max(1,Math.ceil(d/.004)),h=d/m;if(h>0)for(let i=0;i<m;i++){cuerpo(h);OJOS.forEach((o,j)=>ojo(o,P[j],h))}sucio=false;pinta();reloj=t}else if(t-reloj>500){reloj=t;pinta()}};
/* ---------- agarre ---------- */
const brinca=()=>{vy-=1500*es*1.5;vg+=(Math.random()<.5?-1:1)*7;vk+=(Math.random()-.5)*160;tocada=true;sucio=true};
bo.addEventListener('pointerdown',e=>{if(e.button)return;const q=B.getBoundingClientRect();ag={id:e.pointerId,x:e.clientX,y:e.clientY,ox:x,oy:y,dx:0,t:performance.now(),mov:0,izq:q.left,arr:q.top};tx=x;ty=y;tocada=true;tem=0;B.classList.add('agarrada');try{bo.setPointerCapture(e.pointerId)}catch{}});
bo.addEventListener('pointermove',e=>{if(!ag||e.pointerId!==ag.id)return;const a=e.clientX-ag.x,b=e.clientY-ag.y;ag.mov=Math.max(ag.mov,Math.hypot(a,b));tx=lim(ag.ox+a,W*.08-hx,W*.92-hx);ty=lim(ag.oy+b,H*.16-hy,H*.9-hy)});
const suelta=e=>{if(!ag||e.pointerId!==ag.id)return;const a=ag;ag=null;B.classList.remove('agarrada');if(e.type==='pointerup'&&a.mov<6)brinca()};
bo.addEventListener('pointerup',suelta);bo.addEventListener('pointercancel',suelta);bo.addEventListener('click',e=>{if(e.detail===0)brinca()});bo.addEventListener('dragstart',e=>e.preventDefault());bo.addEventListener('contextmenu',e=>e.preventDefault());
/* con el dedo: de lado o sosteniendola un instante se agita; un deslizon hacia arriba sigue bajando la pagina */
let t0=null;bo.addEventListener('touchstart',e=>{const q=e.touches[0];t0={x:q.clientX,y:q.clientY,t:performance.now(),m:null}},{passive:true});
bo.addEventListener('touchmove',e=>{if(!t0||!e.cancelable)return;if(t0.m==null){const q=e.touches[0],a=Math.abs(q.clientX-t0.x),b=Math.abs(q.clientY-t0.y);t0.m=a>=b||performance.now()-t0.t>170}if(t0.m)e.preventDefault()},{passive:false});
new ResizeObserver(mide).observe(B);mide();
new IntersectionObserver(L=>{if(L[0].isIntersecting)pide()},{rootMargin:'900px'}).observe(B);
new IntersectionObserver(L=>{const v=L[0].isIntersecting;if(v&&!vis){vis=true;u=0;sucio=true;requestAnimationFrame(ciclo)}vis=v}).observe(B);
window.LATA={estado:()=>({x,y,g,k,listas:S.filter(Boolean).length,ojos:P.map(p=>[p.u,p.v])})};
})();

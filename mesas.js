/* ============================================================
   MESA DE GIRO: cada modelo 3D gira en vivo.
   Un solo video trae las vistas apiladas (render, malla, clay), asi
   todas van en el mismo angulo y se puede pasar de una a otra.
   Se arrastra para girar; con mouse, un circulo deja ver la malla.
   ============================================================ */
window.Mesa=(()=>{
const lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),suave=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const todas=new Set(),fino=matchMedia('(hover:hover) and (pointer:fine)').matches,ORO='#f5c400',DUR=620,PASO=1700;
const ve=new IntersectionObserver(L=>L.forEach(i=>{const m=i.target._mesa;if(m)m.ver=i.isIntersecting}),{threshold:.15});

const crea=(caja,p,{grande=false,etiqueta=null,alCambiar=()=>{}}={})=>{
 const lz=document.createElement('canvas'),x=lz.getContext('2d'),vids={},fotos={};
 lz.width=lz.height=grande?864:576;lz.setAttribute('aria-hidden','true');caja.append(lz);
 const N=p.m.filter(m=>typeof m[1]==='number').length;
 const video=s=>{if(vids[s])return vids[s];const v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.setAttribute('aria-hidden','true');v.tabIndex=-1;v.preload='auto';v.src=s;caja.append(v);return vids[s]=v};
 const foto=s=>{if(fotos[s])return fotos[s];const i=new Image();i.decoding='async';i.src=s;return fotos[s]=i};
 const tipo=k=>{const d=p.m[k][1];return typeof d==='number'?'giro':Array.isArray(d)?'pasos':/\.mp4$/.test(d)?'video':'foto'};
 const vid=k=>{const t=tipo(k);return t==='giro'?video(p.a+'.mp4'):t==='video'?video(p.m[k][1]):null};
 const M={ver:false,grande,k:0,paso:0,p,va:null,auto:true};
 /* que se pinta en cada vista: null mientras no carga */
 const toma=(k,i=0)=>{const t=tipo(k),d=p.m[k][1];
  if(t==='giro'||t==='video'){const v=vid(k);if(v.readyState<2||!v.videoWidth)return null;const w=v.videoWidth,h=v.videoHeight;if(t==='giro')return[v,0,d*w,w,w];const s=Math.min(w,h);return[v,(w-s)/2,(h-s)/2,s,s]}
  const im=foto(t==='pasos'?d[i][0]:d);if(!im.complete||!im.naturalWidth)return null;const w=im.naturalWidth,h=im.naturalHeight,s=Math.min(w,h);return[im,(w-s)/2,(h-s)/2,s,s]};
 const W=lz.width,pinta=t=>x.drawImage(t[0],t[1],t[2],t[3],t[4],0,0,W,W);
 let antes=null,t0=0,listo=false,ult=-1,lupa=0,lx=0,ly=0,tx=0,ty=0,encima=false,sucio=true,tp=0;
 const rotulo=()=>{if(!etiqueta)return;const d=p.m[M.k][1];if(tipo(M.k)==='pasos'){etiqueta.hidden=false;etiqueta.textContent=`${M.paso+1}/${d.length} ${d[M.paso][1]}`}else etiqueta.hidden=true};
 M.pon=(k,i=0,mano=true)=>{if(k===M.k&&i===M.paso&&listo)return;antes=[M.k,M.paso];const cambia=k!==M.k;M.k=k;M.paso=i;t0=0;tp=performance.now();sucio=true;if(mano&&!cambia)M.auto=false;if(cambia)M.auto=true;rotulo();alCambiar(M)};
 /* lente: muestra la malla sobre el render, o al reves */
 const otra=()=>{if(tipo(M.k)!=='giro'||N<2)return-1;const a=p.m[M.k][1];return p.m.findIndex(m=>m[1]===(a===1?0:1))};
 M.cuadro=t=>{
  const act=vid(M.k),quiere=M.ver&&(grande||!document.querySelector('#visor[open]'));
  for(const s in vids){const v=vids[s];if(v===act&&quiere&&!ar){if(v.paused&&v._t!==t){v._t=t;v.play().catch(()=>{})}}else if(!v.paused)v.pause()}
  if(!quiere)return;
  if(tipo(M.k)==='pasos'){const d=p.m[M.k][1];if(M.auto&&!antes&&t-tp>PASO&&d.length>1){const i=(M.paso+1)%d.length;if(foto(d[i][0]).complete)M.pon(M.k,i,false)}else foto(d[(M.paso+1)%d.length][0])}
  const B=toma(M.k,M.paso);if(!B)return;
  const mv=act?act.currentTime:0;lupa+=((encima&&otra()>=0&&!ar?1:0)-lupa)*.2;if(lupa<.004)lupa=0;lx+=(tx-lx)*.35;ly+=(ty-ly)*.35;
  if(antes&&!t0)t0=t;const q=antes?lim((t-t0)/DUR):1;
  if(!sucio&&q===1&&!antes&&mv===ult&&!lupa)return;ult=mv;sucio=false;
  const A=antes&&toma(...antes);
  if(antes&&q<1&&A){pinta(A);const c=suave(q)*W*1.02;x.save();x.beginPath();x.rect(0,0,c,W);x.clip();pinta(B);x.restore();x.fillStyle=ORO;x.fillRect(c-W*.006,0,W*.012,W)}
  else{antes=null;pinta(B);
   if(lupa){const oi=otra(),o=oi<0?null:toma(oi),r=W*(grande?.2:.25)*lupa;if(o){x.save();x.beginPath();x.arc(lx*W,ly*W,r,0,7);x.clip();pinta(o);x.restore();x.lineWidth=W*.009;x.strokeStyle=ORO;x.beginPath();x.arc(lx*W,ly*W,r,0,7);x.stroke()}}}
  if(!listo){listo=true;caja.classList.add('corre')}
 };
 /* arrastrar gira */
 let ar=null,movio=false,pend=null;
 const busca=(v,s)=>{pend=s;if(!v.seeking){v.currentTime=pend;pend=null}};
 const sitio=e=>{const r=caja.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height};
 caja.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&fino){sitio(e);lx=tx;ly=ty;encima=true}});
 caja.addEventListener('pointerleave',()=>{encima=false});
 caja.addEventListener('dragstart',e=>e.preventDefault());
 caja.addEventListener('pointerdown',e=>{movio=false;const v=tipo(M.k)==='giro'&&vid(M.k);if(!v||!v.duration||e.button)return;ar={x:e.clientX,t:v.currentTime,v,ya:false};if(!v._b){v._b=1;v.addEventListener('seeked',()=>{sucio=true;if(pend!=null)busca(v,pend)})}});
 caja.addEventListener('pointermove',e=>{if(encima)sitio(e);if(!ar)return;const d=e.clientX-ar.x;if(!ar.ya){if(Math.abs(d)<7)return;ar.ya=movio=true;caja.classList.add('gira');try{caja.setPointerCapture(e.pointerId)}catch{}}const D=ar.v.duration;busca(ar.v,(((ar.t+d/caja.clientWidth*D*.55)%D)+D)%D)});
 const suelta=()=>{ar=null;caja.classList.remove('gira')};for(const n of['pointerup','pointercancel'])caja.addEventListener(n,suelta);
 caja.addEventListener('click',e=>{if(movio){e.stopPropagation();e.preventDefault();movio=false}},true);
 M.fin=()=>{ve.unobserve(caja);todas.delete(M);for(const s in vids){const v=vids[s];v.pause();v.removeAttribute('src');v.load()}};
 caja._mesa=M;todas.add(M);ve.observe(caja);rotulo();return M};

const ciclo=t=>{requestAnimationFrame(ciclo);for(const m of todas)m.cuadro(t)};requestAnimationFrame(ciclo);
return{crea,portada:p=>{const d=p.m[0][1];return typeof d==='number'?p.a+'.jpg':Array.isArray(d)?d[0][0]:d.replace(/\.mp4$/,'.jpg')}}})();

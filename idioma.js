/* Idioma: español si el navegador esta en español, ingles en los demas.
   Se puede forzar con ?lang=es o ?lang=en, y el enlace del menu recuerda lo elegido.
   Los buscadores ven español en la direccion normal e ingles en ?lang=en. */
(()=>{
const lee=()=>{try{return localStorage.getItem('idioma')}catch{return null}},pide=new URLSearchParams(location.search).get('lang'),ok=x=>x==='es'||x==='en'?x:null;
const robot=/bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp/i.test(navigator.userAgent),nav=((navigator.languages&&navigator.languages[0])||navigator.language||'es').toLowerCase();
const L=window.IDIOMA=ok(pide)||ok(lee())||(robot||nav.startsWith('es')?'es':'en'),EN=window.EN||{},FALTA=window.FALTA=new Set();
const fin=' El diseño, el modelado low poly, el color y el rig son míos.';
window.T=L==='es'?s=>String(s).replace(/^%/,''):s=>{s=String(s);const t=s.trim();if(!t||!/[a-zA-Zñáéíóú]/.test(t))return s;if(t in EN)return s.replace(t,()=>EN[t]);
 if(t.endsWith(fin)){const a=t.slice(0,-fin.length).replace(/\.$/,'');if(a in EN)return EN[a]+'. '+EN['%varado']}
 FALTA.add(t);return s};
const T=window.T,nombres=s=>EN[s]||s.replace(/ y (?=[A-ZÁÉÍÓÚ])/g,' and ');
/* k guarda el titulo original: con el se buscan las piezas */
for(const p of window.PIEZAS)p.k=p.t;
if(L==='en'){
 for(const p of window.PIEZAS){for(const c of['t','d','x'])if(p[c])p[c]=T(p[c]);if(p.e)p.e=nombres(p.e);if(p.m)p.m=p.m.map(([n,v])=>[T(n),Array.isArray(v)?v.map(([f,t])=>[f,T(t)]):v])}
 for(const m of window.MEJOR||[])m.d=T(m.d);
 for(const c of Object.values(window.CREDITOS)){c.n=T(c.n);c.l=c.l.map(([r,q])=>[T(r),nombres(q)]);if(c.m){c.m.t=T(c.m.t);c.m.p=T(c.m.p)}}
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)||n.parentNode.closest('[data-idi]')?2:1}),N=[];while(w.nextNode())N.push(w.currentNode);
 for(const n of N){const s=n.data;/^\s*[\wáéíóúñ ,.&]+ y [\w ]+\s*$/i.test(s)&&!(s.trim()in EN)&&n.previousSibling&&n.previousSibling.nodeName==='B'?n.data=s.replace(/ y (?=\w+\s*\w*\s*$)/,' and '):n.data=T(s)}
 for(const a of['aria-label','alt','title'])document.querySelectorAll('['+a+']').forEach(e=>{const s=e.getAttribute(a);if(s&&!e.closest('[data-idi]'))e.setAttribute(a,T(s))});
 document.querySelectorAll('[data-cv]').forEach(e=>e.href='cv/Fernando_del_Rio_CV_'+e.dataset.cv+'.pdf');
 document.documentElement.lang='en';document.title='Fernando del Río (Bovem Trahit), multimedia designer and 3D artist';
 const d=document.querySelector('meta[name=description]');if(d)d.content='Portfolio of Fernando del Río (Bovem Trahit), multimedia designer in Puebla, Mexico: 3D modeling, 3D and 2D animation, character design, illustration and video games.';
 if(pide==='en'){const c=document.querySelector('link[rel=canonical]');if(c)c.href='https://bovemtrahit.github.io/?lang=en'}
}
document.querySelectorAll('[data-idi]').forEach(a=>{const o=L==='es'?'en':'es';a.textContent=o==='en'?'English':'Español';a.lang=a.hreflang=o;a.href='?lang='+o;a.addEventListener('click',()=>{try{localStorage.setItem('idioma',o)}catch{}a.href='?lang='+o+location.hash})});
})();

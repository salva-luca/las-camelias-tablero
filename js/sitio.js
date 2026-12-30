/* navegación común + carruseles */
(function(){
const P=[['index.html','Tablero'],['manual.html','Manual de marca'],['plantillas.html','Plantillas'],['calendario.html','Diciembre y enero'],['reels.html','Reels'],['linkedin.html','LinkedIn'],['comercial.html','Comercial'],['verificaciones.html','Verificaciones'],['metricas.html','Métricas']];
const here=location.pathname.split('/').pop()||'index.html';
// Métricas se actualiza sola los lunes en GitHub Pages: fuera de ahí (Artifact) el link lleva a esa copia.
const GH='https://salva-luca.github.io/las-camelias-tablero/';const fuera=!/github\.io$/.test(location.hostname)&&!/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const href=p=>p[0]==='metricas.html'&&fuera?`${GH}metricas.html" target="_blank" rel="noopener`:p[0];
const n=document.createElement('nav');n.className='nav';
n.innerHTML=`<div class="wrap"><a class="home" href="index.html"><img src="brand/isotipo.png" alt="">Las Camelias · Redes</a><div class="links">${P.map(p=>`<a href="${href(p)}"${p[0]===here?' aria-current="page"':''}>${p[1]}</a>`).join('')}</div></div>`;
document.body.prepend(n);
window.carrusel=function(el){
  const trk=el.querySelector('.trk'),dots=el.querySelector('.dots'),items=[...trk.children];
  if(dots)dots.innerHTML=items.map(()=>'<i></i>').join('');
  const at=()=>Math.round(trk.scrollLeft/(trk.clientWidth+12));
  const paint=()=>{const i=at();dots&&[...dots.children].forEach((d,j)=>d.classList.toggle('on',i===j));const c=el.querySelector('.cnt');if(c)c.textContent=`${i+1} / ${items.length}`};
  const go=d=>{const i=Math.max(0,Math.min(items.length-1,at()+d));trk.scrollTo({left:i*(trk.clientWidth+12),behavior:'smooth'})};
  el.querySelector('.prev')?.addEventListener('click',()=>go(-1));
  el.querySelector('.next')?.addEventListener('click',()=>go(1));
  trk.tabIndex=0;trk.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});
  trk.addEventListener('scroll',()=>requestAnimationFrame(paint),{passive:true});paint();
};
window.carHTML=(slides,fmt)=>`<div class="car"><div class="trk">${slides.map(s=>LC.pieza(s,fmt)).join('')}</div>${slides.length>1?`<div class="nv"><button class="ab prev" aria-label="Anterior">‹</button><div class="dots"></div><span class="small cnt"></span><button class="ab next" aria-label="Siguiente">›</button></div>`:''}</div>`;
})();

/* Las Camelias · motor de piezas. Cada pieza es un objeto {t:'plantilla', ...} que se dibuja a 1080 de ancho. */
(function(){
const IC={
  reloj:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  freezer:'<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>',
  airfryer:'<rect x="5" y="3.5" width="14" height="17" rx="4"/><path d="M5 11h14M9.5 15.5h5"/><circle cx="12" cy="7.2" r="1.3"/>',
  sarten:'<circle cx="9.5" cy="12.5" r="6"/><path d="M15.2 10.6 21.5 8.4"/>',
  horno:'<rect x="3.5" y="4" width="17" height="16" rx="2.5"/><path d="M3.5 8.5h17"/><rect x="7" y="11.5" width="10" height="5.5" rx="1"/><path d="M7 6.2h.01M10 6.2h.01"/>',
  fuego:'<path d="M12 21c-3.9 0-6.5-2.6-6.5-6 0-3.3 2.4-5 3.4-8 .3-.9 1.4-1 1.9-.2.5.8.6 2 .5 3 1-.6 1.7-1.8 1.9-3 .1-.8 1.1-1.1 1.6-.4C16.6 9 18.5 11.4 18.5 15c0 3.4-2.6 6-6.5 6z"/><path d="M12 21c-1.5 0-2.6-1.1-2.6-2.6 0-1.6 1.3-2.4 2.6-3.9 1.3 1.5 2.6 2.3 2.6 3.9 0 1.5-1.1 2.6-2.6 2.6z"/>',
  cubiertos:'<path d="M7 3v7a2 2 0 0 0 2 2v9M11 3v7a2 2 0 0 1-2 2M9 3v6M17 21V3c-2 1.5-3 4-3 7v3h3"/>',
  gallina:'<path d="M6 12.5C6 9 8.4 7 11.3 7c.9 0 1.4-.5 1.5-1.3l.2-1.6c.1-.8 1.2-1 1.6-.3l.3.6.9-.7c.6-.4 1.4.1 1.2.8l-.3 1 1.6.6c.7.3.6 1.3-.1 1.5l-1.2.3c.6 1 1 2.2 1 3.6 0 4-2.9 6.5-6.7 6.5C8.6 18 6 15.8 6 12.5z"/><path d="M6.2 11.5 3.5 9.5M10.5 18v3M13.5 18v3M9 12.5c1.4 1.4 3.6 1.4 5 0M15.6 8.4h.01"/>',
  huevo:'<path d="M12 3.5c3.2 0 6 5 6 9.3A6 6 0 0 1 6 12.8C6 8.5 8.8 3.5 12 3.5z"/>',
  galpon:'<path d="M2.5 19h19M4 19v-7.5L9 7h11v12M9 7l-5 4.5M9 12h11M9 15.5h11"/>',
  molino:'<path d="M12 10 9 21M12 10l3 11M10.2 17h3.6M12 10V3M12 10l6.5-2M12 10l4 5.5M12 10 5.5 8M12 10l-4 5.5"/><circle cx="12" cy="10" r="1.2"/>',
  tractor:'<circle cx="7" cy="16" r="4"/><circle cx="18" cy="17.5" r="2.5"/><path d="M11 16h4.5M4.5 12.3V6h6l1.5 6h6.5v3.2M10.5 6v6"/>',
  surcos:'<path d="M3 19c3-2 6-9 9-14M8 20c2-3 4-9 4-15M13 20c0-4 .5-10-1-15M18 20c-1-4-3-10-6-15M21 18c-2-4-5-9-9-13"/>',
  pin:'<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  local:'<path d="M4 10v10h16V10M3 5.5 4.5 3h15L21 5.5V7a2.5 2.5 0 0 1-4.5 1.5 2.5 2.5 0 0 1-4.5 0 2.5 2.5 0 0 1-4.5 0A2.5 2.5 0 0 1 3 7zM10 20v-5h4v5"/>',
  camion:'<path d="M2.5 6.5h11v10h-11zM13.5 10h4l3 3.2v3.3h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  familia:'<circle cx="8" cy="7" r="2.6"/><circle cx="16.5" cy="9" r="2"/><path d="M3.5 20v-2.5a4.5 4.5 0 0 1 9 0V20M13.5 20v-1.8a3.3 3.3 0 0 1 6.5 0V20"/>',
  sello:'<circle cx="12" cy="9.5" r="6"/><path d="M8.5 14.5 7 21l5-2.5 5 2.5-1.5-6.5M9.5 9.5l1.8 1.8 3.4-3.4"/>',
  hoja:'<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19l8-8"/>',
  pack:'<path d="M5 4h14l-1.2 16H6.2zM5.4 8h13.2M9.5 13h5"/>',
  calendario:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>',
  telefono:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
  chispa:'<path d="M12 3.5c.6 4.4 2.1 5.9 6.5 6.5-4.4.6-5.9 2.1-6.5 6.5-.6-4.4-2.1-5.9-6.5-6.5 4.4-.6 5.9-2.1 6.5-6.5zM18.5 15.5c.3 1.9.9 2.5 2.8 2.8-1.9.3-2.5.9-2.8 2.8-.3-1.9-.9-2.5-2.8-2.8 1.9-.3 2.5-.9 2.8-2.8z"/>',
  camara:'<path d="M3.5 8h3l1.5-2.5h8L17.5 8h3v11h-17z"/><circle cx="12" cy="13.3" r="3.5"/>',
  mate:'<path d="M7 9h10v3a5 5 0 0 1-10 0zM8 9c0-2 1.5-3 4-3s4 1 4 3M14 6l3-4M9.5 17 8.5 20h7l-1-3"/>',
  link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  compartir:'<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>'
};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
const AR={gente:{n:'Gente real',c:'menta'},comida:{n:'Comida real',c:'yema'},lugares:{n:'Lugares reales',c:'lima'},calidad:{n:'Calidad real',c:'lino'}};
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const br=s=>esc(s).replace(/\n/g,'<br>');
const I=n=>`img/${n}`, B=n=>`brand/${n}`;
// borde dentado como las etiquetas de los packs
function zig(n=16,m=3,dv=12,dh=2.2){
  const p=[];
  for(let i=0;i<n;i++){p.push(`${i*100/n}% 0%`,`${(i+.5)*100/n}% ${dv}%`)}
  for(let j=0;j<m;j++){p.push(`100% ${j*100/m}%`,`${100-dh}% ${(j+.5)*100/m}%`)}
  for(let i=n;i>0;i--){p.push(`${i*100/n}% 100%`,`${(i-.5)*100/n}% ${100-dv}%`)}
  for(let j=m;j>0;j--){p.push(`0% ${j*100/m}%`,`${dh}% ${(j-.5)*100/m}%`)}
  return `clip-path:polygon(${p.join(',')})`;
}
const tag=(t,c='lino',x='')=>`<span class="tag ${c} ${x}" style="${zig(Math.max(8,Math.round(String(t).length*.9)),2,10,1.6)}">${esc(t)}</span>`;
const ph=(f,pos='center')=>`<img class="ph" src="${I(f)}" alt="" loading="lazy" style="object-position:${pos}">`;

const T={
  // T1 · Familias Las Camelias (portada)
  familia:d=>`<div class="s t1">${ph(d.foto,d.pos)}<div class="sb"></div><div class="stp"></div>
    <div class="pad top"><div class="brand"><img src="${B('isotipo-blanco.png')}" alt=""><span class="kick">Familias Las Camelias</span></div></div>
    <div class="num">${tag(d.num||'N.º 1','menta')}</div>
    <div class="pad bot"><div class="ser los">${esc(d.los||'Los')}</div><div class="hx w" style="font-size:calc(${Math.min(190,Math.floor(936/(0.66*(d.apellido||"").length)))}*var(--k))">${esc(d.apellido)}</div><p>${br(d.linea)}</p></div></div>`,
  // T1 · interior del carrusel
  familia2:d=>`<div class="s t1b"><div class="phb">${ph(d.foto,d.pos)}</div>
    <div class="pan"><span class="kick">${esc(d.serie||'Familias Las Camelias')}</span><div class="hm">${esc(d.titulo)}</div><p>${br(d.texto)}</p></div></div>`,
  // T2 · Receta de todos los días
  receta:d=>`<div class="s t2"><div class="phb">${ph(d.foto,d.pos)}</div>
    <div class="pan">${tag(AR[d.area||'comida'].n,AR[d.area||'comida'].c)}<div class="hl">${esc(d.titulo)}</div><div class="ser sub">${esc(d.sub)}</div>
    <div class="meta">${(d.meta||[]).map(m=>`<span>${ic(m[0])}${esc(m[1])}</span>`).join('')}</div></div>
    <img class="iso" src="${B('isotipo.png')}" alt=""></div>`,
  // T2 · portada de reel
  portada:d=>`<div class="s t2p">${ph(d.foto,d.pos)}<div class="velo"></div>
    <div class="mid">${tag(AR[d.area||'comida'].n,AR[d.area||'comida'].c)}<div class="hl">${esc(d.titulo)}</div><div class="ser sub">${esc(d.sub||'')}</div></div>
    <img class="isob" src="${B('isotipo-blanco.png')}" alt=""></div>`,
  // T3 · Paso a paso
  paso:d=>`<div class="s t3 p-surcos ${d.foto?'':'solo'}">
    <div class="pad top hd"><span class="kick">${esc(d.serie)}</span><span class="cnt">${esc(d.cnt||'')}</span></div>
    ${d.foto?`<div class="fb">${ph(d.foto,d.pos)}</div>`:`<img class="gal" src="${B('grabado-gallina-rojo.png')}" alt="">`}
    <div class="pad bot bd">${d.num?`<div class="ser num">${esc(d.num)}</div>`:(d.icon?`<div>${ic(d.icon)}</div>`:'<div></div>')}<div><div class="hm">${esc(d.titulo)}</div><p>${br(d.texto)}</p></div></div></div>`,
  // T4 · Frase de marca
  frase:d=>{const cr=d.fondo==='crema';return `<div class="s t4 ${cr?'cr f-crema':'f-trama'}">
    <img class="gal" src="${B(cr?'grabado-gallina-rojo.png':'grabado-gallina-blanco.png')}" alt="">
    <div class="pad top">${tag(d.kicker||'Calidad desde 1936',cr?'rojo':'lino')}</div>
    <div class="pad mid"><div class="hf">${esc(d.titulo)}</div>${d.texto?`<p>${br(d.texto)}</p>`:''}</div>
    <div class="pad bot"><img class="lg" src="${B(cr?'logo-h.png':'logo-h-blanco.png')}" alt="Las Camelias"><img class="sel" src="${B(cr?'sello-rojo.png':'sello-blanco.png')}" alt=""></div></div>`},
  // T4 · cierre de carrusel
  cierre:d=>`<div class="s t4c f-trama"><div class="cen"><img class="l90" src="${B('logo-90-blanco.png')}" alt="Las Camelias 90 años"><div class="hm">${esc(d.texto)}</div>${d.firma?`<div class="fm">${esc(d.firma)}</div>`:''}</div>
    <div class="pad bot"><span class="kick">@pollolascamelias</span></div></div>`,
  // T5 · Hora y lugar
  lugar:d=>`<div class="s t5">${ph(d.foto,d.pos)}<div class="stp" style="background:linear-gradient(to bottom,rgba(20,9,7,.5),rgba(20,9,7,0) 40%)"></div><div class="sb"></div><div class="marco"></div>
    <div class="pad top"><div class="ser hora">${esc(d.hora)}</div><div class="kick">${esc(d.lugar)}</div></div>
    <div class="pad bot"><p>${br(d.texto)}</p><img src="${B('isotipo-blanco.png')}" alt=""></div></div>`,
  // T6 · Producto en primer plano
  producto:d=>`<div class="s t6 p-mantel">
    <div class="pad top"><div class="hl">${esc(d.titulo)}</div><div class="ser sub">${esc(d.sub||'')}</div></div>
    <div class="fo"><img src="${I(d.foto)}" alt=""></div>
    ${(d.tags||[]).map(g=>`<div class="tg" style="left:${g[2]}%;top:${g[3]}%;transform:rotate(${g[4]||0}deg)">${tag(g[0],g[1])}</div>`).join('')}
    <div class="pad bot"><img src="${B('logo-h-blanco.png')}" alt="Las Camelias"></div></div>`,
  // T6 · un pack, con su etiqueta
  pack:d=>`<div class="s t6p f-crema"><div class="phb">${ph(d.foto,d.pos)}</div>
    <div class="lw"><div class="lab" style="background:var(--${d.color||'yema'});${zig(18,3,5,1.4)}"><div class="hm">${esc(d.nombre)}</div><hr><div class="kick">${esc(d.desc)}</div></div>
    <p>${br(d.texto)}</p></div><img class="iso" src="${B('isotipo.png')}" alt="" style="position:absolute;left:50%;bottom:calc(64*var(--k));width:calc(60*var(--k));transform:translateX(-50%)"></div>`,
  // Fiestas: foto arriba, paño rojo con camelias abajo
  fiesta:d=>`<div class="s tfi"><div class="phb">${ph(d.foto,d.pos)}</div>
    <div class="pan f-trama"><div class="pt"></div>${tag(d.kicker,'lino')}<div class="hm">${br(d.titulo)}</div><div class="ser sub">${esc(d.sub)}</div>
    <img class="lg" src="${B('logo-h-blanco.png')}" alt="Las Camelias"></div></div>`,
  // foto con texto
  foto:d=>`<div class="s tf">${ph(d.foto,d.pos)}<div class="sb"></div>
    <div class="pad bot">${d.area?tag(AR[d.area].n,AR[d.area].c):''}<div class="hm">${esc(d.texto)}</div>${d.firma?`<div class="fm">${esc(d.firma)}</div>`:''}</div></div>`,
  // stories
  encuesta:d=>`<div class="s ts ${d.foto?'':'f-trama'}">${d.foto?ph(d.foto,d.pos)+'<div class="velo" style="background:rgba(20,9,7,.45)"></div>':''}
    <div class="mid">${d.correcta!=null?`<span class="kick w">La respuesta</span>`:''}<div class="q"${d.correcta!=null?' style="font-size:calc(64*var(--k))"':''}>${esc(d.pregunta)}</div><div class="stk"${(d.opciones||[]).length?'':' style="display:none"'}>${(d.opciones||[]).map((o,i)=>`<div class="op${d.correcta==null?'':i===d.correcta?' ok':' no'}">${d.quiz?`<b>${'ABC'[i]}</b>`:''}${esc(o)}${i===d.correcta?' ✓':''}</div>`).join('')}</div>${d.dato?`<div class="dato">${esc(d.dato)}</div>`:''}</div></div>`,
  pregunta:d=>`<div class="s ts">${ph(d.foto,d.pos)}<div class="velo" style="background:rgba(20,9,7,.4)"></div>
    <div class="mid"><div class="qb"><div class="qh">${esc(d.pregunta)}</div><div class="qi">Escribí tu respuesta</div></div></div></div>`,
  repost:d=>`<div class="s ts f-trama"><div class="mid"><span class="kick w">${esc(d.kicker||'Nuevo reel')}</span><img class="mini" src="${I(d.foto)}" alt="" style="aspect-ratio:4/5;object-fit:cover;object-position:${d.pos||'center'}">
    <div class="q" style="font-size:calc(70*var(--k))">${esc(d.titulo)}</div><span class="lk">${ic('compartir')}${esc(d.boton||'Ver receta')}</span></div></div>`,
  creador:d=>`<div class="s ts f-crema"><div class="mid"><span class="kick" style="color:var(--rojo)">${esc(d.kicker)}</span>
    <div class="ph-ph">${ic('camara')}<span>${esc(d.marco)}</span></div><div class="hm">${esc(d.titulo)}</div></div></div>`,
  donde:d=>`<div class="s ts">${ph(d.foto,d.pos)}<div class="velo" style="background:linear-gradient(to bottom,rgba(20,9,7,.2),rgba(20,9,7,.8))"></div>
    <div class="mid"><div class="q">${esc(d.titulo)}</div><div class="lst">${(d.items||[]).map(x=>`<span>${ic(x[0])}${esc(x[1])}</span>`).join('')}</div><span class="lk">${ic('link')}${esc(d.link)}</span></div></div>`,
  // cuadros de reel
  cuadro:d=>d.foto?`<div class="s tr">${ph(d.foto,d.pos)}${d.pantalla?`<div class="tx ${d.serif?'ser':''}"><span>${br(d.pantalla)}</span></div>`:''}</div>`
    :`<div class="s tr gr"><img class="gal" src="${B('grabado-granja.png')}" alt=""><div class="grb">${ic(d.ico||'camara')}<b>${esc(d.lbl||'A grabar')}</b><p>${esc(d.desc)}</p></div>${d.pantalla?`<div class="tx" style="top:76%"><span>${br(d.pantalla)}</span></div>`:''}</div>`,
  placa:d=>`<div class="s tpl f-trama"><div class="cen"><img class="iso" src="${B('isotipo-blanco.png')}" alt=""><div class="hf">${br(d.texto||FIRMA(d.area))}</div></div>
    <div class="pad bot"><img src="${B('logo-h-blanco.png')}" alt="Las Camelias"></div></div>`
};
// Dos firmas: recetas y producto llevan «Puro sabor, puro pollo»; gente, lugares, calidad e institucional, «Hacer las cosas bien lleva tiempo».
function FIRMA(a){return a==='comida'?'Puro sabor,\npuro pollo.':'Hacer las cosas bien lleva tiempo.'}
function pieza(d,fmt){const f=fmt||d.fmt||'feed';return `<div class="pz ${f==='story'?'st':f==='sq'?'sq':''}">${(T[d.t]||T.foto)(d)}</div>`}
window.LC={FIRMA,pieza,ic,tag,esc,br,AR,zig,IC};
})();

/* ═══════════════════════════════════════════════════════
   Rudy's Bar — Digital Menu with Admin
   ═══════════════════════════════════════════════════════ */
const PW='rudys_bar2026',SK='rudys_menu_v1';
const DEFS=[
{id:'clasicos',name:'Cócteles Clásicos',icon:'🍹',items:[
// Ron
{id:'c1',name:'Smoked Mojito',price:29000,desc:'El clásico reinventado y ahumado. Ron, hierbabuena, zumo de limón y soda',tags:['ron']},
{id:'c2',name:'Basil & Passion Daiquiri',price:32000,desc:'Refrescante, herbal y tropical. Ron, hierbabuena, zumo de limón y soda',tags:['ron']},
{id:'c3',name:'Cuba Lite',price:29000,desc:'Ligero, chispeante y listo para la rumba. Ron, hierbabuena, zumo de limón y soda',tags:['ron']},
// Tequila
{id:'c4',name:'Margarita',price:29000,desc:'La infaltable. Ácida, salada y perfecta. Tequila, triple sec, zumo de limón y tajín',tags:['tequila']},
{id:'c5',name:'Paloma Rosa',price:32000,desc:'Refrescante, herbal y tropical. Tequila, toronja, miel y limón',tags:['tequila']},
{id:'c6',name:'El Diablo',price:32000,desc:'Picoso y oscuro, con alma mexicana. Tequila, cassis, limón y jengibre',tags:['tequila']},
// Ginebra
{id:'c7',name:'Gin Tonic',price:29000,desc:'Clásico, aromático y elegante. Ginebra, especias y tónica',tags:['ginebra']},
{id:'c8',name:'Negroni',price:29000,desc:'Bitter, equilibrado y con estilo. Ginebra, vermut rosso y campari',tags:['ginebra']},
{id:'c9',name:'Martini',price:29000,desc:'Ligero, chispeante y listo para la rumba. Ginebra, vermut seco y aceitunas',tags:['ginebra']},
// Whisky
{id:'c10',name:'New Old Fashion',price:29000,desc:'El clásico del sur, con un twist a la naranja. Whiskey, twist de naranja, gotas de angostura',tags:['whisky']},
{id:'c11',name:'Mint Julep',price:29000,desc:'Menta fresca y whisky para calmar el calor. Whisky bourbon, miel y menta',tags:['whisky']},
{id:'c12',name:'Whisky Red Sour',price:32000,desc:'Cítrico, dulce y coronado con vino tinto. Whisky, miel, triple sec y vino tinto',tags:['whisky']},
// Vodka
{id:'c13',name:'Moscow Mule',price:29000,desc:'Refrescante, picante y servido con estilo. Vodka, jengibre, limón',tags:['vodka']},
{id:'c14',name:'Cosmopolitan Rosé',price:29000,desc:'Frutal, floral y muy chic. Vodka, triple sec, zumo de arándanos',tags:['vodka']},
{id:'c15',name:'Sex on the Beach',price:29000,desc:'Juguetón y tropical. Un clásico de fiesta. Vodka, triple sec, maracuyá, arándanos',tags:['vodka']},
// Jäger
{id:'c16',name:'Black Forest Spark',price:32000,desc:'Intensidad herbal + Red Bull: boom. Jägermeister, cassis, Red Bull, jengibre',tags:['jäger']},
{id:'c17',name:'Black Mule',price:29000,desc:'Jäger y jengibre: una mezcla electrizante. Jägermeister, jengibre, limón',tags:['jäger']},
{id:'c18',name:'Smoked Jager Mojito',price:29000,desc:'Un mojito oscuro y ahumado. Jägermeister, hierbabuena, zumo de limón y soda',tags:['jäger']},
]},

{id:'autor',name:'Cócteles de Autor',icon:'✨',items:[
{id:'a1',name:'A Message to You, Rudy',price:32000,desc:'Refrescante, ácido y tropical, con el alma de un escocés rebelde. Scotch whisky, triple sec, sirope artesanal de lulo, zumo de limón, gotas de angostura',tags:[]},
{id:'a2',name:'Black Leather Jacket',price:32000,desc:'Intenso, herbal y oscuro. El cóctel que entra con actitud y deja huella. Ginebra, vodka infusionado con romero y carbón activado, sirope artesanal de mora y zumo de limón',tags:[]},
{id:'a3',name:'Pacific York',price:32000,desc:'Tradición del Pacífico con un giro cosmopolita. Dulce, especiado y burbujeante. Licor de viche, vermut seco, sirope artesanal de panela y especias, zumo de limón, coronado con tónica',tags:[]},
{id:'a4',name:'Midnight Groove',price:32000,desc:'Cítrico, vibrante y con el fuego de la noche. Ideal para entrar en ritmo. Aguardiente, vodka, sirope artesanal de maracuyá y jengibre, zumo de limón',tags:[]},
]},

{id:'shots',name:'Shots del Rudy',icon:'🔥',items:[
{id:'s1',name:'Cocaína Rusa',price:22000,desc:'Directo y sin escalas. Un shot que no pide permiso. Vodka, slide de limón con azúcar y café',tags:[]},
{id:'s2',name:'York Knockout',price:22000,desc:'Un derechazo potente con sabor criollo y picante final. Ron, aguardiente, jengibre y maracuyá',tags:[]},
{id:'s3',name:'Veneno del Rudy',price:22000,desc:'Oscuro, ardiente y letal. Se sirve encendido… Tequila, Jägermeister y licor de café',tags:[]},
]},

{id:'sinlicor',name:'Cócteles Sin Licor',icon:'🍹',items:[
{id:'sl1',name:'Lulo Sour',price:22000,desc:'Lulo fresco, limón y espuma suave. Tropical, ácido y vibrante',tags:[]},
{id:'sl2',name:'Ginger Twist',price:22000,desc:'Jengibre, limón, soda y un toque herbal. Refrescante y con un picante elegante',tags:[]},
{id:'sl3',name:'Mora Tonic',price:22000,desc:'Mora, tónica y romero. Burbujeante, botánico y sofisticado',tags:[]},
{id:'sl4',name:'Passion Smoke',price:22000,desc:'Maracuyá, albahaca y hielo ahumado. Exótico y profundo',tags:[]},
]},

{id:'cervezas',name:'Cervezas',icon:'🍺',items:[
{id:'b1',name:'Club Colombia Dorada',price:8000,desc:'',tags:['nacional']},
{id:'b2',name:'Club Colombia Negra',price:8000,desc:'',tags:['nacional']},
{id:'b3',name:'Club Colombia Roja',price:8000,desc:'',tags:['nacional']},
{id:'b4',name:'Águila Light',price:8000,desc:'',tags:['nacional']},
{id:'b5',name:'Budweiser',price:8000,desc:'',tags:['nacional']},
{id:'b6',name:'Stella Artois',price:10000,desc:'',tags:['importada']},
{id:'b7',name:'Corona',price:10000,desc:'',tags:['importada']},
{id:'b8',name:'Weidmann 12',price:20000,desc:'',tags:['importada']},
]},

{id:'espirituosos',name:'Bebidas Espirituosas',icon:'🥃',items:[
// Whiskies
{id:'e1',name:'Johnnie Walker Red Label',price:18000,desc:'Shot $18mil · Caneca $90mil · Botella $150mil',tags:['whisky']},
{id:'e2',name:'Johnnie Walker Black Label',price:25000,desc:'Shot $25mil · Caneca $150mil · Botella $280mil',tags:['whisky']},
{id:'e3',name:'Jack Daniel\'s No.7',price:20000,desc:'Shot $20mil · Caneca $150mil · Botella $230mil',tags:['whisky']},
{id:'e4',name:'Jack Daniel\'s Tennessee Honey',price:20000,desc:'Shot $20mil · Caneca $150mil · Botella $230mil',tags:['whisky']},
{id:'e5',name:'Jack Daniel\'s Tennessee Fire',price:20000,desc:'Shot $20mil · Caneca $150mil · Botella $230mil',tags:['whisky']},
{id:'e6',name:'Jameson Irish Whiskey',price:20000,desc:'Shot $20mil · Caneca $120mil · Botella $200mil',tags:['whisky']},
{id:'e7',name:'Baileys Irish Cream',price:18000,desc:'Shot $18mil · Caneca $90mil · Botella $150mil',tags:['whisky']},
// Tequila
{id:'e8',name:'Olmeca Reposado',price:18000,desc:'Shot $18mil · Caneca $100mil · Botella $190mil',tags:['tequila']},
{id:'e9',name:'Centenario Reposado',price:20000,desc:'Shot $20mil · Botella $200mil',tags:['tequila']},
{id:'e10',name:'Jimador Reposado',price:20000,desc:'Shot $20mil · Caneca $100mil · Botella $200mil',tags:['tequila']},
{id:'e11',name:'1800 Reposado',price:35000,desc:'Shot $35mil · Botella $400mil',tags:['tequila']},
// Ginebra
{id:'e12',name:'Gordon\'s London Dry Gin',price:18000,desc:'Shot $18mil · Botella $150mil',tags:['ginebra']},
{id:'e13',name:'Bombay Sapphire',price:22000,desc:'Shot $22mil · Botella $230mil',tags:['ginebra']},
{id:'e14',name:'Beefeater London Dry Gin',price:22000,desc:'Shot $22mil · Botella $230mil',tags:['ginebra']},
// Ron
{id:'e15',name:'Caldas 3 Años',price:18000,desc:'Shot $18mil · Caneca $60mil · Botella $100mil',tags:['ron']},
{id:'e16',name:'Caldas 8 Años',price:20000,desc:'Shot $20mil · Caneca $90mil · Botella $160mil',tags:['ron']},
{id:'e17',name:'Havana Club 3 Años',price:18000,desc:'Shot $18mil · Botella $130mil',tags:['ron']},
{id:'e18',name:'Havana Club 7 Años',price:22000,desc:'Shot $22mil · Botella $220mil',tags:['ron']},
{id:'e19',name:'Zacapa 12 Años',price:25000,desc:'Shot $25mil · Botella $260mil',tags:['ron']},
{id:'e20',name:'Zacapa 23 Años',price:40000,desc:'Shot $40mil · Botella $450mil',tags:['ron']},
// Otros
{id:'e21',name:'Aguardiente Blanco del Valle',price:15000,desc:'Shot $15mil · Caneca $50mil · Botella $80mil',tags:['otro']},
{id:'e22',name:'Jägermeister',price:18000,desc:'Shot $18mil · Caneca $100mil · Botella $200mil',tags:['otro']},
]},

{id:'bebidas',name:'Bebidas',icon:'🥤',items:[
{id:'d1',name:'Soda Bretaña',price:8000,desc:'',tags:[]},
{id:'d2',name:'Coca-Cola',price:8000,desc:'',tags:[]},
{id:'d3',name:'Canada Dry',price:8000,desc:'',tags:[]},
{id:'d4',name:'Agua Tónica',price:8000,desc:'',tags:[]},
{id:'d5',name:'Ginger Beer',price:8000,desc:'',tags:[]},
{id:'d6',name:'Red Bull',price:8000,desc:'',tags:[]},
]},
];

let D=[],curCat=null,dTag=null;
const $=s=>document.getElementById(s);
const uid=()=>Math.random().toString(36).slice(2,8);
const fmt=n=>new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',minimumFractionDigits:0}).format(n);
const save=()=>{try{localStorage.setItem(SK,JSON.stringify(D))}catch(e){}};
const load=()=>{try{const r=localStorage.getItem(SK);if(r){const p=JSON.parse(r);if(Array.isArray(p)&&p.length)return p}}catch(e){}return JSON.parse(JSON.stringify(DEFS))};
function toast(m){const t=$('toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',2600)}

/* ═══════ VIEWS ═══════ */
function go(v){
  document.querySelectorAll('.view').forEach(e=>e.classList.remove('active'));
  $('view-'+v).classList.add('active');window.scrollTo(0,0);
  if(v==='landing')document.body.style.background='#0a0a0a';
  else if(v==='menu'){document.body.style.background='#0e0e0e';curCat=null;dTag=null;showHome()}
  else if(v==='login'){document.body.style.background='#0a0a0a';$('lp').value='';$('le').style.display='none';$('lp').classList.remove('err','shk')}
  else if(v==='admin'){document.body.style.background='#111';renderAdmin()}
}

/* ═══════ MODALS ═══════ */
function openSocials(){$('social-modal').classList.add('open');document.body.style.overflow='hidden'}
function closeSocials(){$('social-modal').classList.remove('open');document.body.style.overflow=''}

function openProduct(catId,itemId){
  const c=D.find(x=>x.id===catId),i=c?.items.find(x=>x.id===itemId);
  if(!i)return;
  const tgs=(i.tags||[]).map(t=>`<span class="pm__tag">${t}</span>`).join('');
  $('product-modal-content').innerHTML=`
    <button class="modal__close" onclick="closeProduct()"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    <div class="pm__cat">${c.icon} ${c.name}</div>
    <h2 class="pm__name">${i.name}</h2>
    <div class="pm__price">${fmt(i.price)}</div>
    ${i.desc?`<div class="pm__divider"></div><p class="pm__desc">${i.desc}</p>`:''}
    ${tgs?`<div class="pm__tags">${tgs}</div>`:''}`;
  $('product-modal').classList.add('open');document.body.style.overflow='hidden';
}
function closeProduct(){$('product-modal').classList.remove('open');document.body.style.overflow=''}

document.addEventListener('click',e=>{if(e.target.id==='social-modal')closeSocials();if(e.target.id==='product-modal')closeProduct()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeSocials();closeProduct()}});

/* ═══════ LOGIN ═══════ */
function tryLogin(){const i=$('lp');if(i.value===PW)go('admin');else{$('le').style.display='block';i.classList.add('err','shk');setTimeout(()=>i.classList.remove('shk'),500)}}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&$('view-login').classList.contains('active'))tryLogin()});

/* ═══════ MENU HOME ═══════ */
function showHome(){$('home-screen').style.display='block';$('detail-screen').style.display='none';renderCatCards()}
function renderCatCards(){
  let h='';D.forEach((c,i)=>{
    h+=`<div class="cat-card" onclick="openCat('${c.id}')" style="animation:rise .4s var(--ease) ${i*0.05}s both">
      <span class="cat-card__emoji">${c.icon}</span>
      <div class="cat-card__text"><div class="cat-card__title">${c.name.toUpperCase()}</div>
      <div class="cat-card__count">${c.items.length} producto${c.items.length!==1?'s':''}</div></div>
      <span class="cat-card__arrow">→</span></div>`;
  });$('cat-cards').innerHTML=h;
}

/* ═══════ MENU DETAIL ═══════ */
function openCat(id){curCat=id;dTag=null;$('home-screen').style.display='none';$('detail-screen').style.display='block';window.scrollTo(0,0);renderDetail()}
function backToHome(){curCat=null;dTag=null;showHome();window.scrollTo(0,0)}
function renderDetail(){
  const c=D.find(x=>x.id===curCat);if(!c)return backToHome();
  $('detail-head').innerHTML=`<div class="detail__head"><span class="detail__icon">${c.icon}</span><div><div class="detail__title">${c.name}</div><div class="detail__line"></div></div></div>`;

  const allT=new Set();c.items.forEach(i=>(i.tags||[]).forEach(t=>allT.add(t)));
  $('detail-tags').innerHTML=allT.size?`<div class="detail__tags">${[...allT].map(t=>`<button class="dtag ${dTag===t?'on':''}" data-t="${t}" onclick="dTag=dTag==='${t}'?null:'${t}';renderDetail()">${t}</button>`).join('')}</div>`:'';
  const items=c.items.filter(i=>!dTag||(i.tags||[]).includes(dTag));
  if(!items.length){$('detail-items').innerHTML=`<div class="icard__empty"><h3>Sin productos con este filtro</h3><button onclick="dTag=null;renderDetail()">Ver todos</button></div>`;return}
  let h='';items.forEach((i,x)=>{
    const hasDetail=i.desc||(i.tags&&i.tags.length);
    h+=`<div class="icard ${hasDetail?'icard--clickable':''}" onclick="${hasDetail?`openProduct('${c.id}','${i.id}')`:''}" style="animation:rise .35s var(--ease) ${Math.min(x,10)*0.025}s both">
      <div class="icard__left"><div class="icard__name">${i.name}</div>${i.desc?`<div class="icard__desc">${i.desc}</div>`:''}</div>
      <div class="icard__right"><div class="icard__price">${fmt(i.price)}</div>
      ${hasDetail?'<div class="icard__chevron"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="9 18 15 12 9 6"/></svg></div>':''}</div></div>`;
  });$('detail-items').innerHTML=h;
}

/* ═══════ ADMIN ═══════ */
const EJ=['🍹','✨','🔥','🍺','🥃','🥤','🍷','🫧','🍻','🧊','🍸','🪣','🎯','➕'];
const IE=`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`;
const IX=`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>`;
const IP=`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
function renderAdmin(){
  const tot=D.reduce((a,c)=>a+c.items.length,0),avg=tot?Math.round(D.reduce((a,c)=>a+c.items.reduce((s,i)=>s+i.price,0),0)/tot):0;
  let h=`<div class="admin__welcome"><div class="admin__welcome-title">Panel de Administración</div><div class="admin__welcome-sub">Gestiona las categorías y productos de tu carta</div></div><div class="stats"><div class="stat"><div class="stat__n">${D.length}</div><div class="stat__l">Categorías</div></div><div class="stat"><div class="stat__n">${tot}</div><div class="stat__l">Productos</div></div><div class="stat"><div class="stat__n">${fmt(avg)}</div><div class="stat__l">Precio Prom.</div></div></div><div class="admin__section-label">Categorías del Menú</div>`;
  D.forEach(c=>{h+=`<div class="ac" id="ac-${c.id}"><div class="ac__h"><div class="ac__hl"><span class="ac__ic">${c.icon}</span><span class="ac__nm">${c.name}</span><span class="ac__ct">${c.items.length}</span></div><div class="ac__btns"><button class="ib" onclick="ecF('${c.id}')">${IE}</button><button class="ib x" onclick="dc('${c.id}')">${IX}</button></div></div>`;c.items.forEach(i=>{const tg=(i.tags||[]).map(t=>`<span class="ai__tg">${t}</span>`).join('');h+=`<div class="ai" id="ai-${i.id}"><div class="ai__i"><div><span class="ai__n">${i.name}</span>${tg}</div><div class="ai__d">${i.desc||''}</div></div><div class="ai__r"><span class="ai__p">${fmt(i.price)}</span><button class="ib" onclick="eiF('${c.id}','${i.id}')">${IE}</button><button class="ib x" onclick="di('${c.id}','${i.id}')">${IX}</button></div></div>`});h+=`<button class="addr" onclick="aiF('${c.id}')">${IP} Agregar producto</button></div>`});
  h+=`<button class="addc" onclick="acF()">${IP} Nueva categoría</button>`;$('ab').innerHTML=h;
}
function cfH(n,ic,sA,cA){return `<div class="af"><div class="ejs">${EJ.map(e=>`<button class="${e===ic?'on':''}" onclick="this.parentElement.querySelectorAll('button').forEach(b=>b.classList.remove('on'));this.classList.add('on');this.parentElement.dataset.s='${e}'">${e}</button>`).join('')}</div><div class="af__g"><input class="af__in" id="cn" value="${n}" placeholder="Nombre de categoría"/></div><div class="af__a"><button class="bs" onclick="${sA}">Guardar</button><button class="bc" onclick="${cA}">Cancelar</button></div></div>`}
function acF(){const b=document.querySelector('.addc'),w=document.createElement('div');w.className='ac';w.id='ncf';w.innerHTML=cfH('','🍹',"aC()","document.getElementById('ncf').remove();document.querySelector('.addc').style.display=''");b.before(w);b.style.display='none';$('cn').focus()}
function aC(){const n=$('cn').value.trim(),pk=document.querySelector('#ncf .ejs'),ic=pk.dataset.s||'🍹';if(!n)return;D.push({id:uid(),name:n,icon:ic,items:[]});save();toast('Categoría creada ✓');renderAdmin()}
function ecF(id){const c=D.find(x=>x.id===id),el=$('ac-'+id).querySelector('.ac__h');el.outerHTML=cfH(c.name,c.icon,`uC('${id}')`,'renderAdmin()');$('cn').focus()}
function uC(id){const n=$('cn').value.trim(),pk=document.querySelector('.ejs'),ic=pk.dataset.s||D.find(x=>x.id===id).icon;if(!n)return;D=D.map(c=>c.id===id?{...c,name:n,icon:ic}:c);save();toast('Actualizada ✓');renderAdmin()}
function dc(id){if(!confirm('¿Eliminar categoría y productos?'))return;D=D.filter(c=>c.id!==id);save();toast('Eliminada');renderAdmin()}
function ifH(n,p,d,tg,sA,cA){return `<div class="af"><div class="af__g duo"><input class="af__in" id="in" value="${n}" placeholder="Nombre"/><input class="af__in" id="ip" value="${p}" placeholder="Precio" inputmode="numeric" oninput="this.value=this.value.replace(/\\D/g,'')"/></div><div class="af__g"><input class="af__in" id="id" value="${d}" placeholder="Descripción (opcional)"/></div><div class="af__a"><button class="bs" onclick="${sA}">Guardar</button><button class="bc" onclick="${cA}">Cancelar</button></div></div>`}
function gD(){const n=$('in').value.trim(),p=parseInt($('ip').value)||0,d=$('id').value.trim();return{name:n,price:p,desc:d,tags:[]}}
function aiF(cid){const cat=$('ac-'+cid),btn=cat.querySelector('.addr'),w=document.createElement('div');w.id='nif';w.innerHTML=ifH('','','',[],"aI('"+cid+"')","document.getElementById('nif').remove()");btn.before(w);$('in').focus()}
function aI(cid){const d=gD();if(!d.name||!d.price)return;D.find(c=>c.id===cid).items.push({...d,id:uid()});save();toast('Agregado ✓');renderAdmin()}
function eiF(cid,iid){const c=D.find(x=>x.id===cid),i=c.items.find(x=>x.id===iid),el=$('ai-'+iid);el.outerHTML=`<div id="eif">${ifH(i.name,i.price,i.desc||'',i.tags||[],"uI('"+cid+"','"+iid+"')",'renderAdmin()')}</div>`;$('in').focus()}
function uI(cid,iid){const d=gD();if(!d.name||!d.price)return;D=D.map(c=>c.id===cid?{...c,items:c.items.map(i=>i.id===iid?{...i,...d}:i)}:c);save();toast('Actualizado ✓');renderAdmin()}
function di(cid,iid){D=D.map(c=>c.id===cid?{...c,items:c.items.filter(i=>i.id!==iid)}:c);save();toast('Eliminado');renderAdmin()}

/* ═══════ INIT ═══════ */
document.addEventListener('DOMContentLoaded',()=>{D=load();go('landing');setTimeout(()=>{const s=$('splash');if(s){s.classList.add('bye');setTimeout(()=>s.remove(),800)}},900)});

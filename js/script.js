/* ═══════════════════════════════════════════════════════════════
   CATÁLOGO  —  Edita este objeto para personalizar la tienda
   ═══════════════════════════════════════════════════════════════

   Estructura:
   CATALOG = {
     "id_categoria": {
       label : "Nombre visible",
       brands: [
         {
           id    : "id_marca",          // único, sin espacios
           name  : "Nombre de marca",
           banner: "ruta/imagen.jpg",   // imagen del mini-banner (16:7)
                                        // → déjalo "" para mostrar placeholder
           products: [
             {
               id   : 101,             // número único global
               name : "Nombre",
               img  : "ruta/prod.jpg", // imagen del producto → "" = placeholder
               price: 25.50,
               old  : 30,             // precio tachado, null si no aplica
               unit : "pieza",
               tag  : "oferta"        // "oferta" | "nuevo" | null
             }
           ]
         }
       ]
     }
   }
   ═══════════════════════════════════════════════════════════════ */
const CATALOG = {
  abarrotes: {
    label: "Abarrotes",
    brands: [
      {
        id: "semigranel", name: "Semillas y A Granel", banner: "resources/images/sections/abarrotes/semillas_y_a_granel/banner/semillas_y_a_granel_banner.jpg",
        products: [
          { id:101, name:"Huevo ½ kg",    img:"resources/images/sections/abarrotes/semillas_y_a_granel/productos/huevo_500gr_producto.png", price:25,   old:null, unit:"bolsa",   tag:null },
          { id:102, name:"Huevo 1 kg",    img:"resources/images/sections/abarrotes/semillas_y_a_granel/productos/huevo_1kg_producto.jpg", price:25,   old:null, unit:"bolsa",   tag:null },
          { id:103, name:"Azúcar ½ kg",   img:"resources/images/sections/abarrotes/semillas_y_a_granel/productos/azucar_500gr_producto.jpg", price:14,   old:null, unit:"bolsa",   tag:null},
          { id:104, name:"Azúcar 1 kg",   img:"resources/images/sections/abarrotes/semillas_y_a_granel/productos/azucar_1kg_producto.jpg", price:22,   old:null, unit:"bolsa",   tag:null},
          { id:105, name:"Frijol ½ kg",   img:"", price:25,   old:null, unit:"bolsa",   tag:"nuevo" },
          { id:106, name:"Frijol 1 kg",   img:"", price:25,   old:null, unit:"bolsa",   tag:"nuevo" },
          { id:107, name:"Arroz ½ kg",    img:"resources/images/sections/abarrotes/semillas_y_a_granel/productos/arroz_500g_producto.png", price:25,   old:null, unit:"bolsa",   tag:"nuevo" },
          { id:108, name:"Arroz 1 kg",    img:"resources/images/sections/abarrotes/semillas_y_a_granel/productos/arroz_1kg_producto.png", price:25,   old:null, unit:"bolsa",   tag:"nuevo" }
        ]
      },
      {
        id: "limpiadores", name: "Cloro, Limpiadores y Jabones", banner: "resources/images/sections/abarrotes/cloro_limpiadores_jabones/banner/cloro_limpiadores_jabones.png",
        products: [
          { id:107, name:"Patitos 1 L",    img:"resources/images/sections/abarrotes/cloro_limpiadores_jabones/productos/patitos_1l_producto.jpg", price:28,   old:null,unit:"bolsa",   tag:null },
          { id:108, name:"Fabuloso 900ml", img:"", price:28,   old:null,unit:"bolsa",   tag:null },
          { id:109, name:"Roma ½ kg",      img:"resources/images/sections/abarrotes/cloro_limpiadores_jabones/productos/roma_500gr_producto.jpg", price:28,   old:null,unit:"bolsa",   tag:null },
          { id:110, name:"Roma 1 kg",      img:"resources/images/sections/abarrotes/cloro_limpiadores_jabones/productos/roma_1kg_producto.jpg", price:88,   old:95,  unit:"bolsa",   tag:"oferta" },
          { id:111, name:"Ariel 1 kg",     img:"resources/images/sections/abarrotes/cloro_limpiadores_jabones/productos/ariel_1kg_producto.jpg", price:88,   old:95,  unit:"bolsa",   tag:"oferta" },
          { id:112, name:"Ariel ½ kg",     img:"resources/images/sections/abarrotes/cloro_limpiadores_jabones/productos/ariel_500gr_producto.jpg", price:88,   old:95,  unit:"bolsa",   tag:"oferta" },
        ]
      },
      {
        id: "costeña", name: "La Costeña", banner: "resources/images/sections/abarrotes/costeña/banner/costeña_banner.jpg",
        products: [
          { id:113, name:"Frijoles Bayos ½ kg",    img:"", price:14,   old:null, unit:"bolsa",   tag:null},
        ]
      },
      {
        id: "clemente", name: "Clemente Jacques", banner: "resources/images/sections/abarrotes/clemente/banner/clemente_banner.jpg",
        products: [
          { id:121, name:"pendi",     img:"", price:22,   old:26,  unit:"lata",    tag:"oferta" },
          { id:122, name:"Atún en aceite 175 g",   img:"", price:22,   old:null,unit:"lata",    tag:null },
          { id:123, name:"Chiles jalapeños 220 g", img:"", price:18,   old:null,unit:"lata",    tag:null }
        ]
      },
      {
        id: "lamoderna", name: "La Moderna", banner: "resources/images/sections/abarrotes/moderna/banner/moderna_banner.jpg",
        products: [
          { id:136, name:"Sopa de codito 200 g",   img:"", price:14,   old:null,unit:"pieza",   tag:null },
          { id:137, name:"Sopa de fideo 200 g",    img:"", price:13,   old:null,unit:"pieza",   tag:null },
          { id:138, name:"Arroz Extra 1 kg",       img:"", price:28,   old:null,unit:"bolsa",   tag:"nuevo" }
        ]
      }
    ]
  },
  cremeria: {
    label: "Cremería",
    brands: [
      {
        id: "alpura", name: "Alpura", banner: "resources/images/sections/cremería/alpura/banner/alpura_banner.jpg",
        products: [
          { id:201, name:"Leche Alpura entera 1L",  img:"resources/images/sections/cremería/alpura/productos/leche_alpura_1l_producto.jpg",    price:20,   old:22,  unit:"pieza",   tag:null },
          { id:202, name:"Crema Alpura 450ml",      img:"resources/images/sections/cremería/alpura/productos/crema_alpura_450ml_producto.jpg", price:20,   old:22,  unit:"pieza",   tag:null },
          { id:203, name:"Crema Alpura 200ml",      img:"resources/images/sections/cremería/alpura/productos/crema_alpura_200ml_producto.jpg", price:20,   old:22,  unit:"pieza",   tag:null }
        ]
      },
      {
        id: "lala", name: "Lala", banner: "resources/images/sections/cremería/lala/banner/lala_banner.jpg",
        products: [
          { id:205, name:"Leche Lala entera 1 L",      img:"resources/images/sections/cremería/lala/productos/leche_lala_1l_producto.jpg", price:20,   old:22,  unit:"pieza",   tag:null },
        ]
      },
    ]
  },
  bebidas: {
    label: "Jugos, Aguas y Refrescos",
    brands: [
      {
        id: "coca", name: "Coca-Cola", banner: "resources/images/sections/jugos_refrescos/coca/banner/coca_banner.jpg",
        products: [
          { id:301, name:"Coca-Cola 600ml",  img:"resources/images/sections/jugos_refrescos/coca/productos/coca_600ml_producto.jpg", price:18,   old:null, unit:"botella",   tag:null, bgColor: "#fff0f0" },
          { id:302, name:"Coca-Cola 3L",     img:"resources/images/sections/jugos_refrescos/coca/productos/coca_3l_producto.jpg",    price:32,      old:null, unit:"botella",   tag:null }
        ]
      },
      {
        id: "jumex", name: "Jumex", banner: "resources/images/sections/jugos_refrescos/jumex/banner/jumex_banner.jpg",
        products: [
          { id:303, name:"Jugo mango 500 ml",      img:"", price:18,   old:22,  unit:"botella",   tag:"oferta" },
          { id:304, name:"Jugo guayaba 500 ml",    img:"", price:18,   old:null,unit:"botella",   tag:null },
          { id:305, name:"Néctar durazno 1 L",     img:"", price:28,   old:null,unit:"botella",   tag:null }
        ]
      },
      {
        id: "valle", name: "Del Valle", banner: "resources/images/sections/jugos_refrescos/valle/banner/valle_banner.jpg",
        products: [
          { id:306, name:"Agua natural 1.5 L",     img:"", price:16,   old:null,unit:"botella",   tag:null },
          { id:307, name:"Agua natural 600 ml",    img:"", price:10,   old:null,unit:"botella",   tag:null }
        ]
      },
      {
        id: "bonafont", name: "Bonafont", banner: "resources/images/sections/jugos_refrescos/bonafont/banner/bonafont_banner.jpg",
        products: [
          { id:308, name:"Agua Natural 1.5L",     img:"resources/images/sections/jugos_refrescos/bonafont/productos/bonafont_natural_1_5l_producto.jpg",  price:16,   old:null,unit:"pieza",   tag:null },
          { id:309, name:"Agua Natural 1L",       img:"resources/images/sections/jugos_refrescos/bonafont/productos/bonafont_natural_1l_producto.jpg",    price:16,   old:null,unit:"pieza",   tag:null },
          { id:310, name:"Agua Natural 600ml",    img:"resources/images/sections/jugos_refrescos/bonafont/productos/bonafont_natural_600ml_producto.jpg", price:10,   old:null,unit:"botella",   tag:null }
        ]
      },
      {
        id: "peñafiel", name: "Peñafiel", banner: "resources/images/sections/jugos_refrescos/peñafiel/banner/peñafiel_banner.jpg",
        products: [
          { id:311, name:"Peñafiel Natural 2 L",    img:"", price:16,   old:null, unit:"pieza",   tag:null },
          { id:312, name:"Peñafiel Natural 1 L",    img:"", price:16,   old:null, unit:"pieza",   tag:null },
          { id:313, name:"Peñafiel Natural 600 ml", img:"", price:10,   old:null, unit:"botella", tag:null }
        ]
      }
    ]
  },
  botanas: {
    label: "Botanas",
    brands: [
      {
        id: "sabritas", name: "Sabritas", banner: "resources/images/sections/botanas/sabritas/banner/sabritas_banner.jpg",
        products: [
          { id:401, name:"Papas Sabritas 45 g",    img:"", price:15,   old:null,unit:"bolsa",   tag:null },
          { id:402, name:"Cheetos 40 g",           img:"", price:14,   old:null,unit:"bolsa",   tag:null },
          { id:403, name:"Ruffles 45 g",           img:"", price:15,   old:18,  unit:"bolsa",   tag:"oferta" }
        ]
      },
      {
        id: "barcel", name: "Barcel", banner: "resources/images/sections/botanas/barcel/banner/barcel_banner.jpg",
        products: [
          { id:404, name:"Papas Barcel 45 g",    img:"", price:15,   old:null,unit:"bolsa",   tag:null },
        ]
      },   
      {
        id: "gamesa", name: "Gamesa", banner: "resources/images/sections/botanas/gamesa/banner/gamesa_banner.png",
        products: [
          { id:405, name:"Galletas Marias 200 g",  img:"", price:22,   old:null,unit:"paquete", tag:null },
          { id:406, name:"Galletas Oreo 39 g",     img:"", price:16,   old:null,unit:"paquete", tag:null }
        ]
      }
    ]

  },
  alcohol: {
    label: "Cerveza y Más",
    brands: [
      {
        id: "corona", name: "Corona", banner: "resources/images/sections/alcohol/corona/banner/corona_banner.jpg",
        products: [
          { id:501, name:"Victoria Mega",   img:"resources/images/sections/alcohol/corona/productos/victoria_mega_producto.jpg", price:48,   old:null, unit:"botella",   tag:null },
          { id:502, name:"Victoria Latón",    img:"resources/images/sections/alcohol/corona/productos/victoria_latón_producto.jpg", price:28,   old:30,  unit:"botella",   tag:"oferta" }
        ]
      },
      {
        id: "newmix", name: "New Mix", banner: "resources/images/sections/alcohol/new_mix/banner/new_mix_banner.jpg",
        products: [
          { id:503, name:"New Mix Vampiro",   img:"resources/images/sections/alcohol/new_mix/productos/new_mix_vampiro_producto.jpg", price:35,   old:null, unit:"botella",   tag:null },
          { id:504, name:"New Mix Paloma",    img:"resources/images/sections/alcohol/new_mix/productos/new_mix_paloma_producto.jpg",  price:35,   old:30,  unit:"botella",   tag:"oferta" }
        ]
      },
    ]
  }
};

/* ─── Build flat list for ticker (offers across all categories) ─── */
const ALL_PRODUCTS = Object.values(CATALOG).flatMap(c =>
  c.brands.flatMap(b => b.products.map(p => ({...p, cat: Object.keys(CATALOG).find(k=>CATALOG[k].brands.includes(b)), brand: b.id, brandName: b.name})))
);
const offerItems = ALL_PRODUCTS.filter(x => x.tag === 'oferta');
const tickerSeg = offerItems.map(x =>
  `<span class="ticker-item">${x.name} <span class="ticker-price">$${x.price}</span></span><span class="ticker-sep"></span>`
).join('');
document.getElementById('ticker').innerHTML = tickerSeg + tickerSeg;

/* ─── State ──────────────────────────────────────────────────── */
let cart = {};
let view = { mode: 'home', cat: null, brand: null }; // modes: home | brands | products

/* ─── SVG helpers ────────────────────────────────────────────── */
const imgSVG = `<svg fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`;
const arrowSVG = `<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
const plusSVG  = `<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;

/* ─── Breadcrumb ─────────────────────────────────────────────── */
function renderBreadcrumb() {
  const el = document.getElementById('breadcrumb');
  if (view.mode === 'home') { el.innerHTML = ''; return; }
  const catLabel = CATALOG[view.cat]?.label || '';
  if (view.mode === 'brands') {
    el.innerHTML = `
      <span onclick="goHome()">Inicio</span>
      <span class="sep">›</span>
      <span class="current">${catLabel}</span>`;
  } else {
    const brandName = CATALOG[view.cat]?.brands.find(b => b.id === view.brand)?.name || '';
    el.innerHTML = `
      <span onclick="goHome()">Inicio</span>
      <span class="sep">›</span>
      <span onclick="goToBrands('${view.cat}')">${catLabel}</span>
      <span class="sep">›</span>
      <span class="current">${brandName}</span>`;
  }
}

/* ─── Views ──────────────────────────────────────────────────── */
function goHome() {
  view = { mode: 'home', cat: null, brand: null };
  document.getElementById('sec-title').textContent = 'Lo más pedido';
  document.querySelectorAll('.filter').forEach(f => f.classList.remove('on'));
  document.querySelector('.filter').classList.add('on');
  renderBreadcrumb();
  renderHome();
}

function goToBrands(catKey) {
  view = { mode: 'brands', cat: catKey, brand: null };
  const catData = CATALOG[catKey];
  document.getElementById('sec-title').textContent = catData.label;
  renderBreadcrumb();
  renderBrands(catKey);
}

function goToProducts(catKey, brandId) {
  view = { mode: 'products', cat: catKey, brand: brandId };
  const brand = CATALOG[catKey].brands.find(b => b.id === brandId);
  document.getElementById('sec-title').textContent = brand.name;
  renderBreadcrumb();
  renderProducts(brand.products, catKey);
}

/* ─── Render: home (show all products flat, most popular first) ── */
function renderHome() {
  const q = document.getElementById('q').value.toLowerCase().trim();
  let list = ALL_PRODUCTS;
  if (q) list = list.filter(p => p.name.toLowerCase().includes(q) || CATALOG[p.cat]?.label.toLowerCase().includes(q));
  document.getElementById('sec-count').textContent = list.length + ' productos';
  const g = document.getElementById('grid');
  g.innerHTML = '';
  list.forEach(p => g.appendChild(makeCard(p, p.cat)));
}

/* ─── Render: brand grid (mini-banners) ──────────────────────── */
function renderBrands(catKey) {
  const catData = CATALOG[catKey];
  const q = document.getElementById('q').value.toLowerCase().trim();
  let brands = catData.brands;
  if (q) brands = brands.filter(b => b.name.toLowerCase().includes(q) || b.products.some(p => p.name.toLowerCase().includes(q)));
  document.getElementById('sec-count').textContent = brands.length + ' marcas';
  const g = document.getElementById('grid');
  g.innerHTML = '';
  brands.forEach(b => {
    const card = document.createElement('div');
    card.className = 'brand-card';
    card.onclick = () => goToProducts(catKey, b.id);
    const bannerHTML = b.banner
      ? `<img class="brand-banner" src="${b.banner}" alt="${b.name}">`
      : `<div class="brand-banner-placeholder bg-${catKey}">${imgSVG} Imagen de marca</div>`;
    card.innerHTML = `
      ${bannerHTML}
      <div class="brand-foot">
        <div>
          <div class="brand-name">${b.name}</div>
          <div class="brand-count">${b.products.length} producto${b.products.length !== 1 ? 's' : ''}</div>
        </div>
        <div class="brand-arrow">${arrowSVG}</div>
      </div>`;
    g.appendChild(card);
  });
}

/* ─── Render: product grid ───────────────────────────────────── */
function renderProducts(products, catKey) {
  const q = document.getElementById('q').value.toLowerCase().trim();
  let list = q ? products.filter(p => p.name.toLowerCase().includes(q)) : products;
  document.getElementById('sec-count').textContent = list.length + ' productos';
  const g = document.getElementById('grid');
  g.innerHTML = '';
  list.forEach(p => g.appendChild(makeCard(p, catKey)));
}

/* ─── Category default body colors (fallback when product has no bgColor) ── */
const CAT_COLORS = {
  lacteos:   '#edf7ff',
  abarrotes: '#fdf8e1',
  cremeria:  '#fdf8e1',
  bebidas:   '#e3f2fd',
  botanas:   '#fdeee7',
  panaderia: '#fff3e0',
  verduras:  '#edf7ed',
};

/* ─── Make product card ──────────────────────────────────────── */
function makeCard(p, catKey) {
  const q = cart[p.id]?.qty || 0;
  const ctrl = q === 0
    ? `<button class="add-btn" onclick="add(${p.id})">${plusSVG}</button>`
    : `<div class="qty-ctrl">
        <button class="qty-btn" onclick="chg(${p.id},-1)">−</button>
        <span class="qty-num">${q}</span>
        <button class="qty-btn" onclick="chg(${p.id},1)">+</button>
       </div>`;
  const tagHTML = p.tag ? `<span class="tag tag-${p.tag}">${p.tag === 'oferta' ? 'Oferta' : 'Nuevo'}</span>` : '';
  const imgHTML = p.img
    ? `<img class="card-img" src="${p.img}" alt="${p.name}" loading="lazy">`
    : `<div class="card-img-placeholder bg-${catKey}">${imgSVG} Sin imagen</div>`;
 
  // bgColor: usa el color del producto si existe, si no el color de la categoría
  const bodyBg = p.bgColor || CAT_COLORS[catKey] || '#f9f8f4';
 
  const d = document.createElement('div');
  d.className = 'card';
  d.innerHTML = `
    <div class="card-top bg-${catKey}" style="padding:0; position:relative;">
      ${imgHTML}
      ${tagHTML ? `<div style="position:absolute;top:10px;left:10px">${tagHTML}</div>` : ''}
    </div>
    <div class="card-body" style="background:${bodyBg}; border-radius:0 0 var(--r) var(--r);">
      <div class="card-cat">${CATALOG[catKey]?.label || ''}</div>
      <div class="card-name">${p.name}</div>
      <div class="card-unit">por ${p.unit}</div>
      <div class="card-foot">
        <div class="price-wrap">
          <span class="price">$${p.price}</span>
          ${p.old ? `<span class="price-old">$${p.old}</span>` : ''}
        </div>
        ${ctrl}
      </div>
    </div>`;
  return d;
}


/* ─── Filter chip handler ────────────────────────────────────── */
function setFilter(el, catKey) {
  document.querySelectorAll('.filter').forEach(f => f.classList.remove('on'));
  el.classList.add('on');
  if (catKey === 'todo') { goHome(); return; }
  goToBrands(catKey);
}

/* ─── Search ─────────────────────────────────────────────────── */
document.getElementById('q').addEventListener('input', () => {
  if (view.mode === 'home') renderHome();
  else if (view.mode === 'brands') renderBrands(view.cat);
  else if (view.mode === 'products') {
    const brand = CATALOG[view.cat].brands.find(b => b.id === view.brand);
    renderProducts(brand.products, view.cat);
  }
});

/* ─── Cart ───────────────────────────────────────────────────── */
function add(id) {
  const p = ALL_PRODUCTS.find(x => x.id === id);
  cart[id] = { ...p, qty: 1 };
  sync(); rerender(); showToast(`${p.name} agregado`);
}
function chg(id, d) {
  if (!cart[id]) return;
  cart[id].qty += d;
  if (cart[id].qty <= 0) delete cart[id];
  sync(); rerender();
}
function del(id) { delete cart[id]; sync(); rerender(); }

function rerender() {
  if (view.mode === 'home') renderHome();
  else if (view.mode === 'brands') renderBrands(view.cat);
  else { const b = CATALOG[view.cat].brands.find(b => b.id === view.brand); renderProducts(b.products, view.cat); }
}

function sync() {
  const items = Object.values(cart);
  const cnt = items.reduce((s, x) => s + x.qty, 0);
  const sub = items.reduce((s, x) => s + x.price * x.qty, 0);
  let ship = 0; if (sub > 0 && sub < 50)         ship = 5;
                else if (sub >= 50 && sub < 200) ship = 10;
                else                             ship = 0;
  const badge = document.getElementById('cart-count');
  badge.textContent = cnt; badge.style.display = cnt > 0 ? 'flex' : 'none';
  document.getElementById('cp-sub').textContent = '$' + sub.toFixed(2);
  document.getElementById('cp-ship').textContent = sub === 0 ? '—' : ship === 0 ? 'Gratis' : '$' + ship;
  document.getElementById('cp-total').textContent = '$' + (sub + ship).toFixed(2);
  const foot = document.getElementById('cp-foot');
  const el = document.getElementById('cp-items');
  if (!items.length) {
    foot.style.display = 'none';
    el.innerHTML = `<div class="empty">
      <svg fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 24 24"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
      <p>Tu canasta está vacía</p></div>`;
  } else {
    foot.style.display = 'block';
    el.innerHTML = items.map(i => `
      <div class="ci">
        <div class="ci-emoji" style="font-size:13px;color:var(--ink-3);width:44px;text-align:center;flex-shrink:0">${
          i.img
            ? `<img src="${i.img}" style="width:40px;height:40px;object-fit:contain;border-radius:6px">`
            : `<div style="width:40px;height:40px;background:var(--cream-2);border-radius:6px;display:flex;align-items:center;justify-content:center">${imgSVG}</div>`
        }</div>
        <div style="flex:1">
          <div class="ci-name">${i.name}</div>
          <div class="ci-meta">${i.qty} × $${i.price} por ${i.unit}</div>
          <div class="ci-price" style="color:var(--primary)">$${(i.price * i.qty).toFixed(2)}</div>
        </div>
        <span class="ci-del" onclick="del(${i.id})">
          <svg fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>
        </span>
      </div>`).join('');
  }
}

function openCart()  { document.getElementById('scrim').classList.add('on');    document.getElementById('cart-panel').classList.add('on'); }
function closeCart() { document.getElementById('scrim').classList.remove('on'); document.getElementById('cart-panel').classList.remove('on'); }
document.getElementById('cart-btn').addEventListener('click', openCart);
function sendToWhatsApp() {
  const whatsappNumber = '+525512281996';
  // Obtiene los valores de los elementos
  const items = Object.values(cart); // Array de productos en el carrito
  const subtotal = document.getElementById('cp-sub').textContent;
  const shipping = document.getElementById('cp-ship').textContent;
  const total = document.getElementById('cp-total').textContent;

  // Formato del mensaje
  let message = 'Hola me gustaría realizar el siguiente pedido:\n'

  // Agrega los productos al mensaje
  if (items.length > 0) {
    message += 'Productos:\n';
    items.forEach(item => {
      message += `${item.name} (${item.qty} × $${item.price} por ${item.unit})\n`;
    });
  }
  // Agrega subtotal, envío y total
  message += `\nSubtotal: ${subtotal}\n`;
  message += `Envío: ${shipping}\n`;
  message += `Total: ${total}`;
  // URL de WhatsApp
  const url = `https://api.whatsapp.com/send?phone=${encodeURIComponent(whatsappNumber)}&text=${encodeURIComponent(message)}`;

  // Abre el enlace en una nueva ventana
  window.open(url, '_blank');
}

// Asocia el evento al botón
document.querySelector('.btn-checkout').addEventListener('click', sendToWhatsApp);



let tt;
function showToast(msg) {
  const el = document.getElementById('toast-el');
  el.textContent = msg; el.classList.add('on');
  clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 2600);
}

/* ─── Init ───────────────────────────────────────────────────── */
renderHome(); sync();
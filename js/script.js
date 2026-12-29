/* ─── Catálogo desde Google Sheets / Excel ───────────────────── */
const URL_HOJA = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRPYnOp3CrYVpiH8lNDI5vrt7Hdmw53FTm4eviDY_rJDZwwBp4KQV_EjpGBut9SqivffFenY6lfv4ad/pub?output=xlsx";

let CATALOG = {};
let ALL_PRODUCTS = [];

async function cargarCatalogo(url) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error("No se pudo cargar " + url);
  const libro = XLSX.read(await res.arrayBuffer());
  const leer = hoja => XLSX.utils.sheet_to_json(libro.Sheets[hoja], { defval: null });

  const catalogo = {};
  const marcas = {};
  let siguienteId = 1; // id interno único, aunque en la hoja se repitan
  for (const m of leer("Marcas")) {
    catalogo[m.seccion_id] ??= { label: m.seccion, brands: [] };
    const marca = { id: m.marca_id, name: m.marca, banner: m.banner, products: [] };
    catalogo[m.seccion_id].brands.push(marca);
    marcas[m.marca_id] = marca;
  }

  for (const p of leer("Productos")) {
    if (!p.nombre) continue;
    const marca = marcas[p.marca_id];
    if (!marca) { console.warn("Marca desconocida:", p.nombre, p.marca_id); continue; }
    const producto = {
      id: siguienteId++, name: p.nombre, img: p.imagen ?? "",
      price: Number(p.precio) || 0, old: p.precio_anterior, unit: p.unidad, tag: p.etiqueta
    };
    if (p.bgColor) producto.bgColor = p.bgColor;
    marca.products.push(producto);
  }
  return catalogo;
}

/* ─── Build flat list for ticker (offers across all categories) ─── */
function prepararCatalogo() {
  ALL_PRODUCTS = Object.values(CATALOG).flatMap(c =>
    c.brands.flatMap(b => b.products.map(p => ({...p, cat: Object.keys(CATALOG).find(k=>CATALOG[k].brands.includes(b)), brand: b.id, brandName: b.name})))
  );
  const offerItems = ALL_PRODUCTS.filter(x => x.tag === 'oferta');
  const tickerSeg = offerItems.map(x =>
    `<span class="ticker-item">${x.name} <span class="ticker-price">$${x.price}</span></span><span class="ticker-sep"></span>`
  ).join('');
  document.getElementById('ticker').innerHTML = tickerSeg + tickerSeg;
}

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
  let ship = 0; if (sub > 0 && sub < 50)         ship = 10;
                else if (sub >= 50 && sub < 199) ship = 10;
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
sync();
document.getElementById('sec-count').textContent = 'Cargando productos…';
cargarCatalogo(URL_HOJA).then(datos => {
  CATALOG = datos;
  prepararCatalogo();
  rerender();
}).catch(err => {
  console.error(err);
  document.getElementById('sec-count').textContent = 'No se pudo cargar el catálogo';
});
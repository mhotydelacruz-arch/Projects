/* Ani Katutubo — all JavaScript in one file: settings, data, shared code, router, page scripts */

/* ===== 1. Tailwind colours ===== */
tailwind.config = { theme: { extend: { colors: {
  green: "#2E7D32", brown: "#6D4C41", darkbrown: "#4E3A33", orange: "#EF8D1F", cream: "#FAF7F0",
  ink: "#2B2118", muted: "#6B6258", line: "#E3DCCB", tint: "#E8F3E8", orangeTint: "#FDEBD3", danger: "#B3261E" } } } };

/* ===== 2. Data and picture paths ===== */
/* ============================================================
   Ani Katutubo — sample data (replace with the backend later)
   ALL PICTURE PATHS LIVE HERE. To use your own photos, either
   overwrite the file in assets/images/ with the same name, or
   change the path below.
   ============================================================ */
const IMG = {
  heroField: "assets/images/site/hero-field.jpg",   // big background behind the Home hero
  heroMain: "assets/images/site/hero-main.jpg",     // framed photo on the Home hero
  crops: {
    Leafy: "assets/images/crops/leafy.jpg",
    Roots: "assets/images/crops/roots.jpg",
    Fruit: "assets/images/crops/fruit.jpg",
    Beans: "assets/images/crops/beans.jpg",
    Herbs: "assets/images/crops/herbs.jpg",
  },
};

const REGIONS = ["Cordillera (CAR)", "Ilocos", "Cagayan Valley", "Central Luzon", "Visayas", "Mindanao"];
const GROUPS = ["Kankanaey", "Ibaloi", "Ifugao", "Kalinga", "Aeta", "Lumad"];
const CROPS = ["Leafy", "Roots", "Fruit", "Beans", "Herbs"];

/* Communities / farmer stories (only shown with the community's approval) */
const COMMUNITIES = [
  { id: "atok", name: "Kankanaey farmers of Atok", place: "Atok, Benguet", region: "Cordillera Administrative Region (CAR)", group: "Kankanaey",
    banner: "assets/images/communities/atok.jpg",
    story: ["We grow cabbage, carrots and potatoes on terraced highland farms that our families have worked for generations. We share this story ourselves so that buyers know where their food comes from.",
            "Our elders agreed that our names, photos and story may appear on Ani Katutubo. Buying direct helps us keep our farms in the family."],
    farmers: ["mang-rodel", "ate-liza", "kuya-ben"] },
  { id: "banaue", name: "Ifugao farmers of Banaue", place: "Banaue, Ifugao", region: "Cordillera Administrative Region (CAR)", group: "Ifugao",
    banner: "assets/images/communities/banaue.jpg",
    story: ["Our rice terraces are older than any map. We plant heirloom upland rice and gather what the mountain gives each season.",
            "The community council approved sharing this story so buyers can meet the people behind the rice."],
    farmers: ["kuya-ambo"] },
  { id: "tinglayan", name: "Kalinga farmers of Tinglayan", place: "Tinglayan, Kalinga", region: "Cordillera Administrative Region (CAR)", group: "Kalinga",
    banner: "assets/images/communities/tinglayan.jpg",
    story: ["Our wild honey is harvested slowly, by hand, together with the families of our village.",
            "We agreed as a community to be listed here, with our names and story, and to set our own prices."],
    farmers: ["ate-dina"] },
];

const FARMERS = {
  "mang-rodel": { name: "Mang Rodel Bayas", place: "Atok, Benguet", group: "Kankanaey", community: "atok", makes: "Cabbage, carrots" },
  "ate-liza":   { name: "Ate Liza Dumalig", place: "Buguias, Benguet", group: "Kankanaey", community: "atok", makes: "Strawberries, basil" },
  "kuya-ben":   { name: "Kuya Ben Tomas", place: "Kibungan, Benguet", group: "Kankanaey", community: "atok", makes: "Highland potato, coffee" },
  "kuya-ambo":  { name: "Kuya Ambo Lacson", place: "Banaue, Ifugao", group: "Ifugao", community: "banaue", makes: "Upland rice" },
  "ate-dina":   { name: "Ate Dina Wagayan", place: "Tinglayan, Kalinga", group: "Kalinga", community: "tinglayan", makes: "Wild honey" },
  "ate-mila":   { name: "Ate Mila Cayat", place: "Tinoc, Ifugao", group: "Ifugao", community: "banaue", makes: "Taro (gabi)" },
};

const PRODUCTS = [
  { id: "cabbage", name: "Sweet cabbage", price: 60, unit: "kilo", crop: "Leafy", farmer: "mang-rodel", region: "Cordillera (CAR)", img: "assets/images/products/cabbage.jpg",
    desc: "Crisp, sweet highland cabbage picked the morning it ships. Grown on terraced farms in Atok." },
  { id: "carrots", name: "Carrots", price: 80, unit: "kilo", crop: "Roots", farmer: "ate-liza", region: "Cordillera (CAR)", img: "assets/images/products/carrots.jpg",
    desc: "Sweet, firm carrots from cool mountain soil. Good for soup, stir-fry and raw snacking." },
  { id: "upland-rice", name: "Upland rice", price: 95, unit: "kilo", crop: "Roots", farmer: "kuya-ambo", region: "Cordillera (CAR)", img: "assets/images/products/upland-rice.jpg",
    desc: "Heirloom upland rice from the Banaue terraces. Fragrant, slightly chewy." },
  { id: "wild-honey", name: "Wild honey", price: 450, unit: "bottle", crop: "Herbs", farmer: "ate-dina", region: "Cordillera (CAR)", img: "assets/images/products/wild-honey.jpg",
    desc: "Raw forest honey, collected by hand. Each bottle is about 350 ml." },
  { id: "highland-potato", name: "Highland potato", price: 70, unit: "kilo", crop: "Roots", farmer: "kuya-ben", region: "Cordillera (CAR)", img: "assets/images/products/highland-potato.jpg",
    desc: "Firm, creamy potatoes that hold their shape when boiled or fried." },
  { id: "strawberries", name: "Strawberries", price: 250, unit: "kilo", crop: "Fruit", farmer: "ate-liza", region: "Cordillera (CAR)", img: "assets/images/products/strawberries.jpg",
    desc: "Small, sweet Benguet strawberries. Best eaten within two days." },
  { id: "coffee-beans", name: "Native coffee beans", price: 380, unit: "250 g", crop: "Beans", farmer: "kuya-ben", region: "Cordillera (CAR)", img: "assets/images/products/coffee-beans.jpg",
    desc: "Native arabica, sun-dried and roasted in small batches." },
  { id: "taro", name: "Taro (gabi)", price: 55, unit: "kilo", crop: "Roots", farmer: "ate-mila", region: "Cordillera (CAR)", img: "assets/images/products/taro.jpg",
    desc: "Starchy, nutty gabi from Tinoc. Boil, steam or put it in stew." },
];

/* Seed orders so the Orders page and the Farmer dashboard are not empty */
const SEED_ORDERS = [
  { id: 1042, buyer: "You", farmer: "mang-rodel", items: [{ id: "cabbage", qty: 2 }, { id: "strawberries", qty: 1 }], status: "Ready" },
  { id: 1038, buyer: "You", farmer: "ate-liza", items: [{ id: "carrots", qty: 1 }], status: "Completed" },
  { id: 1051, buyer: "You", farmer: "kuya-ben", items: [{ id: "highland-potato", qty: 3 }], status: "Pending" },
];
const ORDER_STEPS = ["Pending", "Confirmed", "Ready", "Completed"];

/* ===== 3. Shared code, header, router ===== */
/* ============================================================
   Ani Katutubo — shared code: storage, header, footer, helpers
   The header/footer below are ONE component used by every page.
   Each page template in #/index says which header it wants:
   <template id="tpl-shop" data-variant="buyer" data-active="shop" ...>   variants: buyer | seller | plain | none
   ============================================================ */

/* ---------- tiny storage layer (swap for API calls later) ---------- */
const Store = {
  get(key, fallback) { try { const v = localStorage.getItem("ak_" + key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
  set(key, value) { try { localStorage.setItem("ak_" + key, JSON.stringify(value)); } catch (e) { /* private mode */ } },
  clear() { try { Object.keys(localStorage).filter(k => k.startsWith("ak_")).forEach(k => localStorage.removeItem(k)); } catch (e) {} },
};
const Session = {
  get() { return Store.get("session", { role: "guest" }); },
  set(role, name) { Store.set("session", { role, name: name || (role === "buyer" ? "Buyer" : role === "guest" ? "Guest" : "Farmer") }); },
  clear() { Store.set("session", { role: "guest" }); },
};
const Cart = {
  items() { return Store.get("cart", []); },
  save(items) { Store.set("cart", items); updateCartBadges(); },
  add(id, qty = 1) { const c = this.items(); const f = c.find(i => i.id === id); f ? (f.qty += qty) : c.push({ id, qty }); this.save(c); },
  setQty(id, qty) { let c = this.items(); c = qty <= 0 ? c.filter(i => i.id !== id) : c.map(i => i.id === id ? { ...i, qty } : i); this.save(c); },
  count() { return this.items().reduce((n, i) => n + i.qty, 0); },
  clear() { this.save([]); },
};
const Orders = {
  all() { return Store.get("orders", SEED_ORDERS); },
  save(o) { Store.set("orders", o); },
  add(order) { const o = this.all(); o.unshift(order); this.save(o); },
  setStatus(id, status) { this.save(this.all().map(o => o.id === id ? { ...o, status } : o)); },
  nextId() { return Math.max(1050, ...this.all().map(o => o.id)) + 1; },
};
/* products = built-in + the ones a farmer added on the Add product page */
function allProducts() { return PRODUCTS.concat(Store.get("myProducts", [])); }
function findProduct(id) { return allProducts().find(p => p.id === id); }
function farmerOf(id) { return FARMERS[id] || { name: id, place: "", group: "", community: "" }; }
const peso = n => "₱" + Number(n).toLocaleString("en-PH");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const qs = name => new URLSearchParams((location.hash.split("?")[1]) || "").get(name);
function orderTotal(o) { return o.items.reduce((s, i) => { const p = findProduct(i.id); return s + (p ? p.price * i.qty : 0); }, 0); }
function orderLines(o) { return o.items.map(i => { const p = findProduct(i.id); return p ? `${p.name} ${i.qty} ${p.unit === "kilo" ? "kg" : "× " + p.unit}` : ""; }).join(", "); }

/* ---------- icons (inline SVG, no extra files) ---------- */
const ICON = {
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6.6C9 13.7 11 13 12 12"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="w-5 h-5"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 7H6"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="w-5 h-5"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="dot"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/></svg>',
  shop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="dot"><path d="M4 7h16l-1 13H5L4 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="dot"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
};

/* ---------- header ---------- */
const BUYER_NAV = [["home", "Home", "#/home"], ["shop", "Shop", "#/shop"], ["community", "Community stories", "#/community"]];

function headerBuyer(active) {
  const s = Session.get();
  const guest = s.role === "guest";
  const nav = BUYER_NAV.map(([k, l, h]) => `<a class="nav-item ${active === k ? "active" : ""}" href="${h}">${l}</a>`).join("");
  return `
  <div class="stripe"></div>
  <div class="max-w-[1200px] mx-auto px-4 md:px-6 py-3 flex flex-wrap md:flex-nowrap items-center gap-x-4 gap-y-3">
    <a href="#/home" class="flex items-center gap-2.5 shrink-0 order-1" aria-label="Ani Katutubo, Home">
      <span class="w-11 h-11 rounded-xl bg-green text-white grid place-items-center">${ICON.leaf}</span>
      <span class="leading-tight"><b class="block text-[19px] text-brown">Ani Katutubo</b><span class="hidden sm:block text-xs text-muted">Farm to table, community first</span></span>
    </a>
    <form data-search class="order-3 md:order-2 w-full md:w-auto md:flex-1 flex items-center bg-white border-2 border-green rounded-xl overflow-hidden h-12">
      <span class="pl-3 text-muted">${ICON.search}</span>
      <input name="q" type="search" class="flex-1 min-w-0 h-full px-2.5 outline-none text-[15px] bg-transparent" placeholder="Search vegetables, fruit, honey, rice…" aria-label="Search products">
      <button class="h-11 px-5 mr-0.5 bg-green text-white font-bold">Search</button>
    </form>
    <div class="order-2 md:order-3 ml-auto md:ml-0 flex items-center gap-2.5">
      <div class="relative">
        <button class="h-11 pl-1 pr-2 rounded-full border border-line bg-white flex items-center gap-1" data-menu="acct" aria-label="Account menu">
          <span class="w-9 h-9 rounded-full bg-orangeTint grid place-items-center text-brown">${ICON.user}</span><span class="text-xs">▾</span></button>
        <div class="menu" id="menu-acct">
          ${guest ? `<a href="#/login">Sign in</a><a href="#/register">Create account</a>` : ""}
          <a href="#/orders">My orders</a>
          ${guest ? "" : `<button data-signout>Sign out</button>`}
        </div>
      </div>
      <a href="#/checkout" class="btn btn-primary !min-h-[44px]" aria-label="Cart">${ICON.cart}<span class="hidden sm:inline">Cart</span><span class="cart-badge min-w-[22px] h-[22px] rounded-full bg-orange text-ink text-xs font-bold grid place-items-center px-1">0</span></a>
    </div>
  </div>
  <nav class="hidden md:block border-t border-line"><div class="max-w-[1200px] mx-auto px-4 md:px-6 flex items-center">
    ${nav}<span class="flex-1"></span><a class="nav-item ${active === "orders" ? "active" : ""}" href="#/orders">Orders</a>
  </div></nav>`;
}

function headerSeller(active) {
  const nav = [["dashboard", "Dashboard", "#/farmer"], ["add", "Add product", "#/add-product"], ["sales", "Sales summary", "#/sales"]]
    .map(([k, l, h]) => `<a class="nav-item ${active === k ? "active" : ""}" href="${h}">${l}</a>`).join("");
  return `
  <div class="stripe"></div>
  <div class="max-w-[1200px] mx-auto px-4 md:px-6 py-3 flex items-center gap-4">
    <a href="#/farmer" class="flex items-center gap-2.5 shrink-0" aria-label="Ani Katutubo, Farmer dashboard">
      <span class="w-11 h-11 rounded-xl bg-brown text-white grid place-items-center">${ICON.leaf}</span>
      <span class="leading-tight"><b class="block text-[19px] text-brown">Ani Katutubo</b><span class="text-xs text-muted">Farmer portal</span></span>
    </a>
    <span class="flex-1"></span>
    <a href="#/home" class="btn btn-ghost hidden sm:inline-flex">Shop as buyer</a>
    <div class="relative">
      <button class="h-11 pl-1 pr-2 rounded-full border border-line bg-white flex items-center gap-1" data-menu="acct" aria-label="Account menu">
        <span class="w-9 h-9 rounded-full bg-orangeTint grid place-items-center text-brown">${ICON.user}</span><span class="text-xs">▾</span></button>
      <div class="menu" id="menu-acct">
        <a href="#/farmer">My dashboard</a><a href="#/add-product">Add product</a>
        <a href="#/home" class="sm:hidden">Shop as buyer</a>
        <button data-signout>Sign out</button>
      </div>
    </div>
  </div>
  <nav class="border-t border-line"><div class="max-w-[1200px] mx-auto px-4 md:px-6 flex items-center overflow-x-auto no-scrollbar">
    ${nav}<a class="nav-item sm:hidden" href="#/home">Shop as buyer</a>
  </div></nav>`;
}

function headerPlain() {
  return `<div class="stripe"></div>
  <div class="max-w-[1200px] mx-auto px-4 md:px-6 py-3 flex items-center">
    <a href="#/index" class="flex items-center gap-2.5"><span class="w-11 h-11 rounded-xl bg-green text-white grid place-items-center">${ICON.leaf}</span>
    <b class="text-[19px] text-brown">Ani Katutubo</b></a></div>`;
}

function bottomNavBuyer(active) {
  const t = [["home", "Home", "#/home", ICON.home], ["shop", "Shop", "#/shop", ICON.shop], ["cart", "Cart", "#/checkout", ICON.cart.replace('class="w-5 h-5"', 'class="dot"')], ["orders", "Orders", "#/orders", ICON.list]];
  return t.map(([k, l, h, i]) => `<a href="${h}" class="${active === k ? "active" : ""}">${i}${k === "cart" ? '<span class="cart-badge absolute top-1.5 left-1/2 ml-1.5 min-w-[18px] h-[18px] rounded-full bg-orange text-ink text-[11px] font-bold grid place-items-center px-1">0</span>' : ""}<span>${l}</span></a>`).join("");
}

function footerHtml(kind) {
  if (kind === "none") return "";
  return `<div class="weave-band mt-14"></div>
  <footer class="bg-darkbrown text-[#f3ece0]"><div class="max-w-[1200px] mx-auto px-4 md:px-6 py-10 grid gap-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
    <div><b class="text-xl">Ani Katutubo</b><p class="text-sm opacity-80 mt-2 max-w-sm">Fresh produce direct from indigenous farming communities across the Philippines.</p></div>
    <div><b class="text-sm">Explore</b><ul class="mt-2 space-y-1 text-sm opacity-85"><li><a href="#/shop">Shop</a></li><li><a href="#/community">Community stories</a></li><li><a href="#/orders">Orders</a></li></ul></div>
    <div><b class="text-sm">Sell with us</b><ul class="mt-2 space-y-1 text-sm opacity-85"><li><a href="#/register">Register as a farmer</a></li><li><a href="#/login">Coordinator access</a></li></ul></div>
    <div><b class="text-sm">Help</b><ul class="mt-2 space-y-1 text-sm opacity-85"><li><a href="#/offline">Offline help</a></li><li><a href="#/index">Portals</a></li><li><a href="#/admin-login">Staff sign in</a></li></ul></div>
  </div>
  <div class="max-w-[1200px] mx-auto px-4 md:px-6 pb-8 text-xs opacity-70">Community names, photos and stories are shown only with the community’s approval.</div></footer>`;
}

/* ---------- router + boot ---------- */
function updateCartBadges() { document.querySelectorAll(".cart-badge").forEach(b => { const n = Cart.count(); b.textContent = n; b.style.display = n ? "grid" : "none"; }); }
function toast(msg) {
  let t = document.getElementById("toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
}
function signOut() { Session.clear(); location.href = "#/index"; }


const FALLBACK_IMG = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#E8F3E8"/><text x="50%" y="50%" fill="#2E7D32" font-family="sans-serif" font-size="28" font-weight="700" text-anchor="middle">Add your photo here</text></svg>');

function render() {
  const raw = (location.hash || "#/index").slice(2);
  let name = raw.split("?")[0] || "index", scrollTo = null;
  if (name === "sales") { name = "farmer"; scrollTo = "sales"; }
  const t = document.getElementById("tpl-" + name) || document.getElementById("tpl-home");
  const app = document.getElementById("app");
  app.innerHTML = ""; app.appendChild(t.content.cloneNode(true));
  document.body.dataset.page = t.dataset.page;
  const v = t.dataset.variant, a = t.dataset.active;
  const h = document.getElementById("site-header");
  if (v === "none") { h.className = ""; h.innerHTML = ""; }
  else { h.className = "bg-white border-b border-line sticky top-0 z-40"; h.innerHTML = v === "seller" ? headerSeller(a) : v === "plain" ? headerPlain() : headerBuyer(a); }
  document.querySelectorAll(".bottom-nav").forEach(n => n.remove());
  document.body.classList.toggle("has-bottom-nav", v === "buyer");
  if (v === "buyer") { const b = document.createElement("nav"); b.className = "bottom-nav"; b.setAttribute("aria-label", "Main"); b.innerHTML = bottomNavBuyer(a); document.body.appendChild(b); }
  document.getElementById("site-footer").innerHTML = footerHtml(t.dataset.footer);
  updateCartBadges();
  window.scrollTo(0, 0);
  const fn = PAGES[t.dataset.page]; if (fn) fn();
  if (scrollTo) setTimeout(() => { const el = document.getElementById(scrollTo); if (el) el.scrollIntoView(); }, 0);
}

document.addEventListener("DOMContentLoaded", () => {
  document.addEventListener("click", e => {
    const m = e.target.closest("[data-menu]");
    document.querySelectorAll(".menu.open").forEach(x => { if (!m || x.id !== "menu-" + m.dataset.menu) x.classList.remove("open"); });
    if (m) document.getElementById("menu-" + m.dataset.menu).classList.toggle("open");
    if (e.target.closest("[data-signout]")) signOut();
  });
  document.addEventListener("submit", e => {   // header search -> Shop
    if (e.target.matches("[data-search]")) { e.preventDefault(); const q = e.target.querySelector("input[name=q]").value.trim(); location.hash = "#/shop" + (q ? "?q=" + encodeURIComponent(q) : ""); }
  });
  document.addEventListener("error", e => { if (e.target.tagName === "IMG" && !e.target.dataset.fb) { e.target.dataset.fb = 1; e.target.src = FALLBACK_IMG; } }, true);   // missing photo -> neutral placeholder
  window.addEventListener("hashchange", render);
  render();
});

/* ===== 4. Page scripts ===== */
/* ============================================================
   Ani Katutubo — page scripts. One function per page.
   <body data-page="home"> runs PAGES.home() after the header loads.
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- shared bits ---------- */
function productCard(p) {
  const f = farmerOf(p.farmer);
  return `<article class="card overflow-hidden flex flex-col">
    <a href="#/product?id=${p.id}" class="block"><img class="product-img" src="${p.img}" alt="${esc(p.name)}" loading="lazy" onerror="this.style.opacity=.3"></a>
    <div class="p-3.5 flex-1 flex flex-col">
      <a href="#/product?id=${p.id}" class="font-bold">${esc(p.name)}</a>
      <b class="text-green">${peso(p.price)} <span class="font-semibold text-[13px]">/ ${esc(p.unit)}</span></b>
      <span class="text-xs text-muted mt-0.5">${esc(f.name.replace(/ \w+$/, ""))} · ${esc(f.place)}</span>
      <button class="btn btn-outline mt-3 !min-h-[44px]" data-add="${p.id}">+ Add</button>
    </div></article>`;
}
/* Add (or + button) -> adds to the cart, then Checkout (Tap Guide) */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-add]");
  if (b) { Cart.add(b.dataset.add, 1); location.href = "#/checkout"; }
});
function chipRow(items, current, attr) {
  return items.map(i => `<button class="chip ${current === i ? "on" : ""}" ${attr}="${esc(i)}">${esc(i)}</button>`).join("");
}
function matches(p, f) {
  const q = (f.q || "").toLowerCase();
  const fm = farmerOf(p.farmer);
  return (!f.crop || p.crop === f.crop) && (!f.region || p.region === f.region) &&
    (!q || (p.name + " " + p.crop + " " + fm.name + " " + fm.place + " " + p.desc).toLowerCase().includes(q));
}

const PAGES = {};

/* ---------- Portal page ---------- */
PAGES.portal = () => {
  $$("[data-info]").forEach(b => b.addEventListener("click", () => $("#" + b.dataset.info).classList.toggle("hidden")));
};

/* ---------- Sign in ---------- */
PAGES.login = () => {
  let role = "buyer";
  $$("[data-role]").forEach(b => b.addEventListener("click", () => {
    role = b.dataset.role;
    $$("[data-role]").forEach(x => x.classList.toggle("on", x === b));
    $("#id-label").textContent = role === "buyer" ? "Email or phone" : "Phone number";
  }));
  $("#show").addEventListener("click", e => { const i = $("#pw"); i.type = i.type === "password" ? "text" : "password"; e.target.textContent = i.type === "password" ? "Show" : "Hide"; });
  $("#forgot").addEventListener("click", () => toast("Password reset is sent by SMS in the real app."));
  $("#login-form").addEventListener("submit", e => {
    e.preventDefault();
    Session.set(role, $("#ident").value || undefined);
    location.href = role === "buyer" ? "#/home" : "#/farmer";
  });
};

/* ---------- Code sign in (OTP) ---------- */
PAGES.otp = () => {
  $("#send").addEventListener("click", () => { toast("Code sent. (Demo: any 6 digits work.)"); $("#code").focus(); });
  $("#otp-form").addEventListener("submit", e => { e.preventDefault(); Session.set("buyer"); location.href = "#/home"; });
};

/* ---------- Register ---------- */
PAGES.register = () => {
  const ids = [["region", REGIONS, "Choose a region"], ["group", GROUPS, "Choose a group"]];
  ids.forEach(([id, list, ph]) => $("#" + id).innerHTML = `<option value="">${ph}</option>` + list.map(x => `<option>${x}</option>`).join(""));
  $("#reg-form").addEventListener("submit", e => {
    e.preventDefault();
    if (!$("#consent").checked) { toast("Please confirm your community agrees to be listed."); $("#consent").focus(); return; }
    Store.set("registration", { status: "pending", name: $("#fullname").value, community: $("#community").value });
    toast("Registered. Waiting for admin approval.");
    setTimeout(() => location.href = "#/login", 700);
  });
};

/* ---------- Offline ---------- */
PAGES.offline = () => {};

/* ---------- Home ---------- */
PAGES.home = () => {
  $("#hero").style.backgroundImage = `url(${IMG.heroField})`;
  $("#hero-main").src = IMG.heroMain;
  $("#latest").innerHTML = PRODUCTS.slice(0, 8).map(productCard).join("");
  $("#crops").innerHTML = CROPS.map(c => `<a href="#/shop?crop=${c}" class="flex flex-col items-center gap-2 w-[86px]"><img class="w-[80px] h-[80px] rounded-full object-cover border-2 border-white shadow" src="${IMG.crops[c]}" alt=""><span class="text-sm font-semibold">${c}</span></a>`).join("");
  $("#regions").innerHTML = REGIONS.map(r => `<a class="chip" href="#/shop?region=${encodeURIComponent(r)}">${r}</a>`).join("");
  $("#groups").innerHTML = GROUPS.map(g => `<a class="chip chip-green" href="#/community?group=${g}">${g}</a>`).join("");
  $("#featured").innerHTML = ["mang-rodel", "ate-dina", "kuya-ambo"].map(k => { const f = FARMERS[k]; const ini = f.name.split(" ").filter(w => !/^(Mang|Ate|Kuya)$/.test(w)).map(w => w[0]).join("");
    return `<a href="#/community?id=${f.community}" class="card p-5 block hover:shadow-md transition"><div class="flex items-center gap-3"><span class="w-12 h-12 rounded-full bg-tint text-green font-bold grid place-items-center">${ini}</span><div><b>${f.name}</b><div class="text-xs text-muted">${f.place}</div></div></div><span class="chip chip-green mt-3 !min-h-[28px] text-xs font-bold">${f.group}</span><p class="mt-4 text-green font-semibold text-sm">Read the community story →</p></a>`; }).join("");
};

/* ---------- Shop (cards) and Shop table ---------- */
function shopPage(render) {
  const f = { q: qs("q") || "", crop: qs("crop") || "", region: qs("region") || "" };
  $("#q").value = f.q;
  const draw = () => {
    $("#crop-chips").innerHTML = chipRow(["All", ...CROPS], f.crop || "All", "data-crop");
    $("#region-chips").innerHTML = chipRow(["All", ...REGIONS], f.region || "All", "data-region");
    const list = allProducts().filter(p => matches(p, f));
    $("#count").textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;
    $("#empty").classList.toggle("hidden", list.length > 0);
    render(list);
    $("#cart-bar-count").textContent = Cart.count();
  };
  $("#crop-chips").addEventListener("click", e => { const b = e.target.closest("[data-crop]"); if (b) { f.crop = b.dataset.crop === "All" ? "" : b.dataset.crop; draw(); } });
  $("#region-chips").addEventListener("click", e => { const b = e.target.closest("[data-region]"); if (b) { f.region = b.dataset.region === "All" ? "" : b.dataset.region; draw(); } });
  $("#q").addEventListener("input", e => { f.q = e.target.value; draw(); });
  $("#clear").addEventListener("click", () => { f.q = f.crop = f.region = ""; $("#q").value = ""; draw(); });
  draw();
}
PAGES.shop = () => shopPage(list => $("#grid").innerHTML = list.map(productCard).join(""));
PAGES["shop-table"] = () => shopPage(list => $("#rows").innerHTML = list.map(p => { const f = farmerOf(p.farmer);
  return `<tr class="border-t border-line"><td class="p-3"><a href="#/product?id=${p.id}" class="flex items-center gap-3"><img src="${p.img}" class="w-14 h-14 rounded-lg object-cover" alt=""><b>${esc(p.name)}</b></a></td>
  <td class="p-3 hidden sm:table-cell text-muted text-sm">${esc(f.name)}<br>${esc(f.place)}</td><td class="p-3 font-bold text-green whitespace-nowrap">${peso(p.price)}<span class="font-normal text-xs text-muted"> / ${esc(p.unit)}</span></td>
  <td class="p-3 text-right"><button class="btn btn-outline !px-3" data-add="${p.id}" aria-label="Add ${esc(p.name)}">+</button></td></tr>`; }).join(""));

/* ---------- Product ---------- */
PAGES.product = () => {
  const p = findProduct(qs("id")) || PRODUCTS[0];
  const f = farmerOf(p.farmer);
  document.title = p.name + " — Ani Katutubo";
  $("#p-img").src = p.img; $("#p-img").alt = p.name;
  $("#p-name").textContent = p.name;
  $("#p-price").innerHTML = `${peso(p.price)} <span class="text-base font-semibold">/ ${esc(p.unit)}</span>`;
  $("#p-desc").textContent = p.desc;
  $("#p-farmer").textContent = f.name; $("#p-place").textContent = f.place + (f.group ? " · " + f.group : "");
  $("#profile").href = "#/community?id=" + (f.community || "atok");
  let qty = 1; const draw = () => { $("#qty").textContent = qty; $("#p-total").textContent = peso(p.price * qty); };
  $("#minus").onclick = () => { qty = Math.max(1, qty - 1); draw(); };
  $("#plus").onclick = () => { qty = Math.min(99, qty + 1); draw(); };
  $("#add").onclick = () => { Cart.add(p.id, qty); location.href = "#/checkout"; };
  draw();
};

/* ---------- Checkout ---------- */
PAGES.checkout = () => {
  const draw = () => {
    const items = Cart.items().filter(i => findProduct(i.id));
    $("#empty").classList.toggle("hidden", items.length > 0);
    $("#filled").classList.toggle("hidden", items.length === 0);
    $("#lines").innerHTML = items.map(i => { const p = findProduct(i.id); return `<li class="flex flex-wrap items-center gap-3 py-3 border-t border-line first:border-0">
      <img src="${p.img}" class="w-16 h-16 rounded-lg object-cover" alt=""><div class="flex-1 min-w-0"><b class="block truncate">${esc(p.name)}</b><span class="text-xs text-muted">${peso(p.price)} / ${esc(p.unit)} · ${esc(farmerOf(p.farmer).name)}</span></div>
      <div class="flex items-center gap-1"><button class="btn btn-ghost !min-h-[40px] !px-3" data-dec="${p.id}" aria-label="Less">−</button><span class="w-7 text-center font-bold">${i.qty}</span><button class="btn btn-ghost !min-h-[40px] !px-3" data-inc="${p.id}" aria-label="More">+</button></div>
      <b class="w-20 text-right">${peso(p.price * i.qty)}</b></li>`; }).join("");
    const sub = items.reduce((s, i) => s + findProduct(i.id).price * i.qty, 0);
    const fee = $("input[name=method]:checked").value === "Delivery" ? 50 : 0;
    $("#sub").textContent = peso(sub); $("#fee").textContent = fee ? peso(fee) : "Free"; $("#total").textContent = peso(sub + fee);
  };
  $("#lines").addEventListener("click", e => {
    const d = e.target.closest("[data-dec]"), i = e.target.closest("[data-inc]");
    if (d) { const it = Cart.items().find(x => x.id === d.dataset.dec); Cart.setQty(d.dataset.dec, it.qty - 1); draw(); }
    if (i) { const it = Cart.items().find(x => x.id === i.dataset.inc); Cart.setQty(i.dataset.inc, it.qty + 1); draw(); }
  });
  $$("input[name=method]").forEach(r => r.addEventListener("change", draw));
  $("#order-form").addEventListener("submit", e => {
    e.preventDefault();
    const byFarmer = {};
    Cart.items().forEach(i => { const p = findProduct(i.id); if (p) (byFarmer[p.farmer] = byFarmer[p.farmer] || []).push(i); });
    Object.entries(byFarmer).forEach(([farmer, items]) => Orders.add({ id: Orders.nextId(), buyer: "You", farmer, items, status: "Pending", method: $("input[name=method]:checked").value, contact: $("#name").value + " · " + $("#phone").value }));
    Cart.clear();
    location.href = "#/orders";   // Tap Guide: Place order -> My orders
  });
  draw();
};

/* ---------- My orders ---------- */
PAGES.orders = () => {
  const list = Orders.all().filter(o => o.buyer === "You");
  $("#empty").classList.toggle("hidden", list.length > 0);
  $("#list").innerHTML = list.map(o => {
    const idx = ORDER_STEPS.indexOf(o.status), f = farmerOf(o.farmer);
    return `<article class="card p-4 flex flex-col gap-2">
      <div class="flex items-center justify-between gap-2"><b class="text-brown text-lg">Order #${o.id}</b><span class="badge badge-${o.status}">${o.status}</span></div>
      <p class="text-sm text-muted">${esc(f.name.replace(/ \w+$/, ""))} · ${esc(f.place.split(",")[0])} · ${esc(orderLines(o))}</p>
      <b>Total ${peso(orderTotal(o))}</b>
      <div class="steps mt-1">${ORDER_STEPS.map((s, i) => `<div class="step ${i <= idx ? "done" : ""} ${i === idx ? "now" : ""}"><i></i>${s}</div>`).join("")}</div>
      ${o.status === "Completed" ? `<button class="btn btn-outline mt-2" data-rate>Rate this farmer ★</button>` : ""}
      ${o.status === "Completed" ? `<button class="btn btn-primary" data-reorder="${o.id}">Reorder (uses today’s prices)</button>` : ""}
    </article>`; }).join("");
  $("#list").addEventListener("click", e => {
    if (e.target.closest("[data-rate]")) toast("Rating opens in the real app.");   // Tap Guide: same page
    const r = e.target.closest("[data-reorder]");
    if (r) { Orders.all().find(o => o.id == r.dataset.reorder).items.forEach(i => Cart.add(i.id, i.qty)); location.href = "#/checkout"; }
  });
};

/* ---------- Community stories ---------- */
PAGES.community = () => {
  const g = qs("group");
  let c = COMMUNITIES.find(x => x.id === qs("id")) || COMMUNITIES.find(x => x.group === g) || COMMUNITIES[0];
  $("#switch").innerHTML = COMMUNITIES.map(x => `<a class="chip ${x.id === c.id ? "on" : ""}" href="#/community?id=${x.id}">${x.group} · ${x.place.split(",")[0]}</a>`).join("");
  $("#banner").src = c.banner; $("#c-name").textContent = c.name; $("#c-place").textContent = c.place + " · " + c.region;
  $("#c-story").innerHTML = c.story.map(t => `<p class="mt-3 first:mt-0">${esc(t)}</p>`).join("");
  $("#c-farmers").innerHTML = c.farmers.map(k => { const f = FARMERS[k]; return `<li class="flex items-center gap-3 py-3 border-t border-line first:border-0"><span class="w-11 h-11 rounded-full bg-tint"></span><div><b class="block">${f.name}</b><span class="text-xs text-muted">${f.makes}</span></div></li>`; }).join("");
  document.title = c.name + " — Ani Katutubo";
};

/* ============================ SELLER ============================ */
const MY_FARMER = "mang-rodel";   // demo identity of the signed-in farmer
function regStatus() { return qs("status") || (Store.get("registration", {}).status) || "approved"; }

/* ---------- Farmer dashboard ---------- */
PAGES.farmer = () => {
  const s = Session.get(), coord = s.role === "coordinator";
  $("#banner").classList.toggle("hidden", regStatus() !== "rejected");
  $("#who").textContent = coord ? "Coordinator view — all your farmers" : farmerOf(MY_FARMER).name;
  let filter = coord ? "all" : MY_FARMER;
  const chips = $("#farmer-chips");
  if (coord) { chips.innerHTML = chipRow(["All farmers", ...Object.values(FARMERS).map(f => f.name)], "All farmers", "data-fc"); } else chips.classList.add("hidden");
  const next = { Pending: ["Confirm", "Confirmed"], Confirmed: ["Mark ready", "Ready"], Ready: ["Complete", "Completed"] };
  const draw = () => {
    const mine = Orders.all().filter(o => filter === "all" || o.farmer === filter);
    const done = mine.filter(o => o.status === "Completed");
    $("#st-new").textContent = mine.filter(o => o.status === "Pending").length;
    $("#st-ready").textContent = mine.filter(o => o.status === "Ready").length;
    $("#st-done").textContent = done.length;
    $("#st-sales").textContent = peso(done.reduce((n, o) => n + orderTotal(o), 0));
    $("#no-orders").classList.toggle("hidden", mine.length > 0);
    $("#orders").innerHTML = mine.map(o => `<article class="card p-4 flex flex-wrap items-center gap-3">
      <div class="flex-1 min-w-[220px]"><b class="text-brown">Order #${o.id}</b> <span class="badge badge-${o.status} ml-1">${o.status}</span>
      <p class="text-sm text-muted mt-1">${esc(orderLines(o))}${coord ? " · " + esc(farmerOf(o.farmer).name) : ""}</p></div>
      <b>${peso(orderTotal(o))}</b>
      ${next[o.status] ? `<button class="btn btn-primary" data-adv="${o.id}" data-to="${next[o.status][1]}">${next[o.status][0]}</button>` : `<span class="text-sm text-muted w-[110px] text-center">Done</span>`}</article>`).join("");
    const myP = allProducts().filter(p => filter === "all" || p.farmer === filter);
    $("#products").innerHTML = myP.map(p => `<li class="flex items-center gap-3 py-3 border-t border-line first:border-0"><img src="${p.img}" class="w-14 h-14 rounded-lg object-cover" alt=""><div class="flex-1"><b>${esc(p.name)}</b><div class="text-xs text-muted">${esc(p.crop)}</div></div><b class="text-green">${peso(p.price)} <span class="text-xs font-normal text-muted">/ ${esc(p.unit)}</span></b></li>`).join("");
    const by = {};
    done.forEach(o => o.items.forEach(i => { const p = findProduct(i.id); if (p) { by[p.name] = by[p.name] || { q: 0, t: 0 }; by[p.name].q += i.qty; by[p.name].t += p.price * i.qty; } }));
    const rows = Object.entries(by);
    $("#sales-rows").innerHTML = rows.length ? rows.map(([n, v]) => `<tr class="border-t border-line"><td class="p-3 font-semibold">${esc(n)}</td><td class="p-3">${v.q}</td><td class="p-3 text-right font-bold">${peso(v.t)}</td></tr>`).join("") : `<tr><td colspan="3" class="p-4 text-muted text-sm">Completed orders will show here.</td></tr>`;
  };
  $("#orders").addEventListener("click", e => { const b = e.target.closest("[data-adv]"); if (b) { Orders.setStatus(+b.dataset.adv, b.dataset.to); toast("Order #" + b.dataset.adv + " is now " + b.dataset.to); draw(); } });
  chips.addEventListener("click", e => { const b = e.target.closest("[data-fc]"); if (!b) return; const n = b.dataset.fc; filter = n === "All farmers" ? "all" : Object.keys(FARMERS).find(k => FARMERS[k].name === n); $$("[data-fc]", chips).forEach(x => x.classList.toggle("on", x === b)); draw(); });
  if (Store.get("flash")) { toast(Store.get("flash")); Store.set("flash", ""); }
  draw();
};

/* ---------- Add product ---------- */
PAGES["add-product"] = () => {
  $("#crop").innerHTML = CROPS.map(c => `<option>${c}</option>`).join("");
  let photo = "";
  $("#photo").addEventListener("change", e => {
    const file = e.target.files[0]; if (!file) return;
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {   // shrink so it fits in browser storage
      const k = Math.min(1, 800 / img.width), c = document.createElement("canvas");
      c.width = img.width * k; c.height = img.height * k; c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      photo = c.toDataURL("image/jpeg", .82); $("#preview").src = photo; $("#preview").classList.remove("hidden"); URL.revokeObjectURL(url);
    }; img.src = url;
  });
  $("#add-form").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#pname").value.trim();
    const p = { id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString(36), name, price: +$("#price").value, unit: $("#unit").value, crop: $("#crop").value,
      farmer: MY_FARMER, region: "Cordillera (CAR)", img: photo || "assets/images/products/cabbage.jpg", desc: $("#desc").value || "Fresh from our farm." };
    const mine = Store.get("myProducts", []); mine.push(p); Store.set("myProducts", mine);
    Store.set("flash", name + " saved. Buyers can see it in the Shop.");
    location.href = "#/farmer";   // Tap Guide: Save -> Farmer dashboard
  });
};

/* ---------- Registration status ---------- */
PAGES["registration-status"] = () => {
  const st = regStatus();
  const T = { pending: ["Waiting for review", "An admin is checking your application and your community’s consent. This usually takes a day or two.", "bg-orangeTint text-[#7a4a0a]"],
    approved: ["Approved", "You can add products and receive orders.", "bg-tint text-green"],
    rejected: ["Your application needs changes", "An admin asked for a change before approving you. Update your details and apply again — you will not lose your place.", "bg-orangeTint text-[#7a4a0a]"] }[st] || [];
  $("#st-title").textContent = T[0]; $("#st-text").textContent = T[1]; $("#st-badge").className = "badge " + T[2]; $("#st-badge").textContent = st[0].toUpperCase() + st.slice(1);
  $("#reason").classList.toggle("hidden", st !== "rejected");
};

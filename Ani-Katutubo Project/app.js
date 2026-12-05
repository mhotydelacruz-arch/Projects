/* Ani Katutubo — all JavaScript in one file
   1. Tailwind colours   2. Data + PICTURES   3. Storage   4. Shared UI (header, footer)
   5. Router   6. Page scripts                                                       */

/* ===== 1. Tailwind colours ===== */
tailwind.config = { theme: { extend: { colors: {
  green: "#2E7D32", brown: "#6D4C41", darkbrown: "#4E3A33", orange: "#EF8D1F", cream: "#FAF7F0",
  ink: "#2B2118", muted: "#6B6258", line: "#E3DCCB", tint: "#E8F3E8", orangeTint: "#FDEBD3", danger: "#B3261E" } } } };

/* ===== 2. Data and pictures =====
   PICTURES: every picture in the app is set right here.
   Each value is a link or a file path. Replace it with your own, e.g.  "photos/cabbage.jpg"
   (the photos folder must sit next to index.html) or  "https://your-site.com/cabbage.jpg".  */
const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=75`;
const PHOTO = {
  heroField: U("1789983087714-af8435c85980"),   // big field behind the Home hero
  heroMain: U("1754810940905-19a8d26f870e"),    // framed photo on Home + the Welcome page
  login: U("1567306295427-94503f8300d7"),       // photo on the Sign in page
  community: U("1754810940745-25668d27581e"),   // banner on Community stories
  cabbage: U("1697346327617-c333613a349a"), carrots: U("1633380110125-f6e685676160"), potato: U("1518977676601-b53f82aba655"),
  sayote: U("1757332914630-12ea5bb701c0"), strawberries: U("1626371972453-9d3041d2c1db"), basil: U("1786072558550-93423e8d9a34"),
  lettuce: U("1515356956468-873dd257f911"), beans: U("1693667660455-7ce865932e6a"), rice: U("1728895604559-a4e16081504e"),
  honey: U("1613548058193-1cd24c1bebcf"), coffee: U("1447933601403-0c6688de566e"), taro: U("1757283961544-e161ac41b201"),
};
const CROP_PHOTO = { Leafy: PHOTO.lettuce, Roots: PHOTO.carrots, Fruit: PHOTO.strawberries, Beans: PHOTO.beans, Herbs: PHOTO.basil };

const REGIONS = ["Cordillera (CAR)", "Ilocos", "Cagayan Valley", "Central Luzon", "Mindanao"];
const GROUPS = ["Kankanaey", "Ibaloi", "Ifugao", "Kalinga", "Aeta", "Lumad"];
const CROPS = ["Leafy", "Roots", "Fruit", "Beans", "Herbs"];

const FARMERS = {   // name, town, province, group, region, community
  "mang-rodel": ["Mang Rodel Bayas", "Atok", "Benguet", "Kankanaey", "Cordillera (CAR)", "atok"],
  "ate-liza": ["Ate Liza Dumalig", "Buguias", "Benguet", "Kankanaey", "Cordillera (CAR)", "atok"],
  "kuya-ben": ["Kuya Ben Tomas", "Kibungan", "Benguet", "Kankanaey", "Cordillera (CAR)", "atok"],
  "ate-mila": ["Ate Mila Cayat", "Sagada", "Mountain Province", "Kankanaey", "Cordillera (CAR)", "sagada"],
  "kuya-ambo": ["Kuya Ambo Lacson", "Banaue", "Ifugao", "Ifugao", "Cordillera (CAR)", "banaue"],
  "ate-dina": ["Ate Dina Wagayan", "Tinglayan", "Kalinga", "Kalinga", "Cordillera (CAR)", "tinglayan"],
  "ate-nora": ["Ate Nora Sibayan", "Tubao", "La Union", "Ibaloi", "Ilocos", "atok"],
  "kuya-tony": ["Kuya Tony Dulnuan", "Kasibu", "Nueva Vizcaya", "Ifugao", "Cagayan Valley", "banaue"],
  "kuya-lito": ["Kuya Lito Ramos", "Botolan", "Zambales", "Aeta", "Central Luzon", "atok"],
  "ate-neneng": ["Ate Neneng Salay", "Impasug-ong", "Bukidnon", "Lumad", "Mindanao", "atok"],
};
const fm = id => { const f = FARMERS[id] || ["Farmer", "", "", "", "", "atok"]; return { id, name: f[0], short: f[0].split(" ").slice(0, 2).join(" "), town: f[1], province: f[2], group: f[3], region: f[4], community: f[5] }; };

const COMMUNITIES = [
  { id: "atok", name: "Kankanaey farmers of Atok", place: "Atok, Benguet", region: "Cordillera Administrative Region (CAR)", group: "Kankanaey", farmers: ["mang-rodel", "ate-liza", "kuya-ben"],
    story: ["We grow cabbage, carrots and potatoes on terraced highland farms that our families have worked for generations. We share this story ourselves so that buyers know where their food comes from.", "Our elders agreed that our names, photos and story may appear on Ani Katutubo. Buying direct helps us keep our farms in the family."] },
  { id: "sagada", name: "Kankanaey farmers of Sagada", place: "Sagada, Mountain Province", region: "Cordillera Administrative Region (CAR)", group: "Kankanaey", farmers: ["ate-mila"],
    story: ["Our sayote and beans grow on steep slopes, tended by hand.", "The community council approved sharing this story so buyers know who grows their food."] },
  { id: "banaue", name: "Ifugao farmers of Banaue", place: "Banaue, Ifugao", region: "Cordillera Administrative Region (CAR)", group: "Ifugao", farmers: ["kuya-ambo", "kuya-tony"],
    story: ["Our rice terraces are older than any map. We plant heirloom upland rice and gather what the mountain gives each season.", "The community council approved sharing this story so buyers can meet the people behind the rice."] },
  { id: "tinglayan", name: "Kalinga farmers of Tinglayan", place: "Tinglayan, Kalinga", region: "Cordillera Administrative Region (CAR)", group: "Kalinga", farmers: ["ate-dina"],
    story: ["Our wild honey is harvested slowly, by hand, together with the families of our village.", "We agreed as a community to be listed here, with our names and story, and to set our own prices."] },
];

/* [id, name, price, unit, crop, farmer, stock(kg), photo, on-Home] */
const P = [
  ["cabbage", "Sweet cabbage", 60, "kilo", "Leafy", "mang-rodel", 42, PHOTO.cabbage, 1],
  ["carrots", "Carrots", 80, "kilo", "Roots", "ate-liza", 30, PHOTO.carrots, 1],
  ["highland-potato", "Highland potato", 70, "kilo", "Roots", "kuya-ben", 120, PHOTO.potato, 1],
  ["sayote", "Sayote", 35, "kilo", "Fruit", "ate-mila", 0, PHOTO.sayote, 0],
  ["strawberries", "Strawberries", 250, "kilo", "Fruit", "mang-rodel", 18, PHOTO.strawberries, 1],
  ["basil", "Basil", 120, "kilo", "Herbs", "ate-liza", 9, PHOTO.basil, 0],
  ["lettuce", "Lettuce", 90, "kilo", "Leafy", "kuya-ben", 55, PHOTO.lettuce, 0],
  ["beans", "Beans", 110, "kilo", "Beans", "ate-mila", 25, PHOTO.beans, 0],
  ["upland-rice", "Upland rice", 95, "kilo", "Roots", "kuya-ambo", 200, PHOTO.rice, 1],
  ["wild-honey", "Wild honey", 450, "bottle", "Herbs", "ate-dina", 15, PHOTO.honey, 1],
  ["coffee-beans", "Native coffee beans", 380, "250 g", "Beans", "kuya-ben", 40, PHOTO.coffee, 1],
  ["taro", "Taro (gabi)", 55, "kilo", "Roots", "ate-mila", 60, PHOTO.taro, 1],
  ["pechay", "Pechay", 45, "kilo", "Leafy", "ate-nora", 30, PHOTO.lettuce, 0],
  ["mustasa", "Mustasa", 40, "kilo", "Leafy", "kuya-ben", 25, PHOTO.lettuce, 0],
  ["radish", "Radish", 50, "kilo", "Roots", "ate-nora", 35, PHOTO.carrots, 0],
  ["sweet-potato", "Sweet potato", 65, "kilo", "Roots", "kuya-tony", 80, PHOTO.potato, 0],
  ["ginger", "Ginger", 140, "kilo", "Roots", "kuya-ambo", 22, PHOTO.taro, 0],
  ["string-beans", "String beans", 100, "kilo", "Beans", "kuya-lito", 28, PHOTO.beans, 0],
  ["mung-beans", "Mung beans", 130, "kilo", "Beans", "ate-neneng", 50, PHOTO.beans, 0],
  ["oregano", "Oregano", 160, "kilo", "Herbs", "ate-neneng", 12, PHOTO.basil, 0],
  ["mint", "Mint", 110, "kilo", "Herbs", "ate-nora", 8, PHOTO.basil, 0],
  ["wild-berries", "Wild berries", 320, "kilo", "Fruit", "mang-rodel", 6, PHOTO.strawberries, 0],
  ["squash", "Squash", 45, "kilo", "Fruit", "kuya-tony", 70, PHOTO.potato, 0],
  ["red-cabbage", "Red cabbage", 75, "kilo", "Leafy", "mang-rodel", 20, PHOTO.cabbage, 0],
];
const PRODUCTS = P.map(([id, name, price, unit, crop, farmer, stock, img, home]) => ({ id, name, price, unit, crop, farmer, stock, img, home,
  desc: crop === "Leafy" ? `Crisp ${name.toLowerCase()}, harvested this week and packed by the farmer.` : `Fresh ${name.toLowerCase()} grown by the farmer and harvested this week.` }));

const SEED_ORDERS = [   // buyer "You" = shown on My orders; other buyers = shown on the Farmer dashboard
  { id: 1042, buyer: "You", farmer: "mang-rodel", items: [{ id: "cabbage", qty: 2 }, { id: "strawberries", qty: 1 }], status: "Ready" },
  { id: 1038, buyer: "You", farmer: "ate-liza", items: [{ id: "carrots", qty: 1 }, { id: "basil", qty: 0.5 }], status: "Completed" },
  { id: 1051, buyer: "You", farmer: "kuya-ben", items: [{ id: "highland-potato", qty: 3 }], status: "Pending" },
  { id: 2001, buyer: "Jen Santos", farmer: "mang-rodel", items: [{ id: "cabbage", qty: 2 }], status: "Pending" },
  { id: 2002, buyer: "Mark Dela Cruz", farmer: "mang-rodel", items: [{ id: "strawberries", qty: 1 }], status: "Confirmed" },
  { id: 2003, buyer: "Ana Pacio", farmer: "mang-rodel", items: [{ id: "carrots", qty: 3 }], status: "Ready" },
  { id: 2004, buyer: "Restaurant Sabel", farmer: "mang-rodel", items: [{ id: "highland-potato", qty: 40 }], status: "Pending" },
  { id: 2005, buyer: "Coop Atok", farmer: "mang-rodel", items: [{ id: "lettuce", qty: 20 }], status: "Completed" },
];
const ORDER_STEPS = ["Pending", "Confirmed", "Ready", "Completed"];
const MONTHLY = [["November", 14, 8450], ["October", 19, 11200], ["September", 11, 6730], ["August", 9, 5120]];
const REVIEWS = [["Jen", 5, "Fresh and packed well. Picked up the same day."], ["Mark", 4, "A little small but good price."]];
const MY_FARMER = "mang-rodel";   // demo: the signed-in farmer

/* ===== 3. Storage (swap for real API calls when the backend exists) ===== */
const Store = {
  get(k, d) { try { const v = localStorage.getItem("ak_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("ak_" + k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
};
const Session = { get: () => Store.get("session", { role: "guest" }), set: (role) => Store.set("session", { role }), clear: () => Store.set("session", { role: "guest" }) };
const Cart = {
  items() { return Store.get("cart", [{ id: "cabbage", qty: 2 }, { id: "carrots", qty: 1 }, { id: "strawberries", qty: 1 }]); },
  save(c) { Store.set("cart", c); updateCartBadges(); },
  add(id, qty = 1) { const c = this.items(); const f = c.find(i => i.id === id); f ? (f.qty += qty) : c.push({ id, qty }); this.save(c); },
  setQty(id, qty) { this.save(qty <= 0 ? this.items().filter(i => i.id !== id) : this.items().map(i => i.id === id ? { ...i, qty } : i)); },
  remove(id) { this.save(this.items().filter(i => i.id !== id)); },
  count() { return this.items().length; },
  clear() { this.save([]); },
};
const Orders = {
  all() { return Store.get("orders", SEED_ORDERS); },
  save(o) { Store.set("orders", o); },
  add(o) { const a = this.all(); a.unshift(o); this.save(a); },
  setStatus(id, s) { this.save(this.all().map(o => o.id === id ? { ...o, status: s } : o)); },
  nextId() { return Math.max(3000, ...this.all().map(o => o.id)) + 1; },
};
const allProducts = () => PRODUCTS.concat(Store.get("myProducts", []));
const findProduct = id => allProducts().find(p => p.id === id);
const peso = n => "₱" + Number(n).toLocaleString("en-PH");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const qs = k => new URLSearchParams((location.hash.split("?")[1]) || "").get(k);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const unitShort = u => u === "kilo" ? "kg" : u;
const qtyText = (p, q) => p.unit === "kilo" ? `${q} kg` : `${q} × ${p.unit}`;
const orderTotal = o => o.items.reduce((s, i) => { const p = findProduct(i.id); return s + (p ? p.price * i.qty : 0); }, 0);
const orderLines = o => o.items.map(i => { const p = findProduct(i.id); return p ? `${p.name} ${qtyText(p, i.qty)}` : ""; }).join(", ");
const stars = n => "★".repeat(n) + "☆".repeat(5 - n);
const initials = name => name.split(" ").filter(w => !/^(Mang|Ate|Kuya)$/.test(w)).map(w => w[0]).join("").slice(0, 2);

/* ===== 4. Shared UI: ONE header (buyer / seller), footer, bottom bar ===== */
const ICON = {
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6.6C9 13.7 11 13 12 12"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="w-5 h-5"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 7H6"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="w-5 h-5"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="w-5 h-5"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="dot"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/></svg>',
  shop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="dot"><path d="M4 7h16l-1 13H5L4 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
  cartDot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="dot"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 7H6"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="dot"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="w-6 h-6"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/></svg>',
  basket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><path d="m5 11 4-7M19 11l-4-7M2 11h20l-2 9H4l-2-9Z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>',
};

const langMenu = `<div class="relative"><button class="h-11 px-3 rounded-full border border-line bg-white flex items-center gap-1.5 font-bold text-sm" data-menu="lang" aria-label="Language">${ICON.globe}EN<span class="text-xs font-normal">▾</span></button>
  <div class="menu" id="menu-lang"><button data-lang="EN">English</button><button data-lang="FIL">Filipino</button></div></div>`;
const acctBtn = `<button class="h-11 pl-1 pr-2 rounded-full border border-line bg-white flex items-center gap-1" data-menu="acct" aria-label="Account menu"><span class="w-9 h-9 rounded-full bg-orangeTint grid place-items-center text-brown">${ICON.user}</span><span class="text-xs">▾</span></button>`;

function headerBuyer(active) {
  const guest = Session.get().role === "guest";
  const nav = [["home", "Home", "#/home"], ["shop", "Shop", "#/shop"], ["community", "Community stories", "#/community"]].map(([k, l, h]) => `<a class="nav-item ${active === k ? "active" : ""}" href="${h}">${l}</a>`).join("");
  return `<div class="stripe"></div>
  <div class="max-w-[1200px] mx-auto px-4 md:px-6 py-3 flex flex-wrap md:flex-nowrap items-center gap-x-3 gap-y-3">
    <a href="#/home" class="flex items-center gap-2.5 shrink-0 order-1" aria-label="Ani Katutubo, Home"><span class="w-11 h-11 rounded-xl bg-green text-white grid place-items-center">${ICON.leaf}</span>
      <span class="leading-tight"><b class="block text-[19px] text-brown">Ani Katutubo</b><span class="hidden sm:block text-xs text-muted">Farm to table, community first</span></span></a>
    <form data-search class="order-3 md:order-2 w-full md:w-auto md:flex-1 flex items-center bg-white border-2 border-green rounded-xl overflow-hidden h-12">
      <span class="pl-3 text-muted">${ICON.search}</span><input name="q" type="search" class="flex-1 min-w-0 h-full px-2.5 outline-none text-[15px] bg-transparent" placeholder="Search vegetables, fruit, honey, rice…" aria-label="Search products">
      <button class="h-12 px-5 bg-green text-white font-bold">Search</button></form>
    <div class="order-2 md:order-3 ml-auto md:ml-0 flex items-center gap-2">
      <div class="hidden sm:block">${langMenu}</div>
      <div class="relative">${acctBtn}<div class="menu" id="menu-acct">${guest ? `<a href="#/login">Sign in</a><a href="#/register">Create account</a>` : ""}<a href="#/orders">My orders</a>${guest ? "" : `<button data-signout>Sign out</button>`}</div></div>
      <a href="#/checkout" class="btn btn-primary" aria-label="Cart">${ICON.cart}<span class="hidden sm:inline">Cart</span><span class="cart-badge min-w-[22px] h-[22px] rounded-full bg-orange text-ink text-xs font-bold grid place-items-center px-1">0</span></a>
    </div></div>
  <nav class="hidden md:block border-t border-line"><div class="max-w-[1200px] mx-auto px-4 md:px-6 flex items-center">${nav}<span class="flex-1"></span><a class="nav-item ${active === "orders" ? "active" : ""}" href="#/orders">Orders</a></div></nav>`;
}
function headerSeller(active) {
  const nav = [["dashboard", "Dashboard", "#/farmer"], ["add", "Add product", "#/add-product"], ["sales", "Sales summary", "#/sales"], ["buyer", "Shop as buyer", "#/home"]].map(([k, l, h]) => `<a class="nav-item ${active === k ? "active" : ""}" href="${h}">${l}</a>`).join("");
  return `<div class="stripe"></div>
  <div class="max-w-[1200px] mx-auto px-4 md:px-6 py-3 flex items-center gap-2 sm:gap-3 min-w-0">
    <a href="#/farmer" class="flex items-center gap-2.5 shrink-0" aria-label="Ani Katutubo, Farmer dashboard"><span class="w-11 h-11 rounded-xl bg-green text-white grid place-items-center">${ICON.leaf}</span>
      <span class="leading-tight"><b class="block text-[19px] text-brown">Ani Katutubo</b><span class="hidden sm:block text-xs text-muted">Farm to table, community first</span></span></a>
    <span class="flex-1"></span>${langMenu}
    <div class="relative">${acctBtn}<div class="menu" id="menu-acct"><a href="#/farmer">My dashboard</a><a href="#/add-product">Add product</a><button data-signout>Sign out</button></div></div></div>
  <nav class="border-t border-line"><div class="max-w-[1200px] mx-auto px-4 md:px-6 flex items-center overflow-x-auto no-scrollbar">${nav}</div></nav>`;
}
function bottomNavBuyer(active) {
  return [["home", "Home", "#/home", ICON.home], ["shop", "Shop", "#/shop", ICON.shop], ["cart", "Cart", "#/checkout", ICON.cartDot], ["orders", "Orders", "#/orders", ICON.list]]
    .map(([k, l, h, i]) => `<a href="${h}" class="${active === k ? "active" : ""}">${i}${k === "cart" ? '<span class="cart-badge absolute top-1.5 left-1/2 ml-1.5 min-w-[18px] h-[18px] rounded-full bg-orange text-ink text-[11px] font-bold grid place-items-center px-1">0</span>' : ""}<span>${l}</span></a>`).join("");
}
function footerHtml(kind) {
  if (kind === "none") return "";
  return `<div class="diamond-band mt-14"></div><footer class="bg-darkbrown text-[#f3ece0]"><div class="max-w-[1200px] mx-auto px-4 md:px-6 py-10 grid gap-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
    <div><b class="text-xl">Ani Katutubo</b><p class="text-sm opacity-80 mt-2 max-w-sm">Fresh produce direct from indigenous farming communities across the Philippines.</p></div>
    <div><b class="text-sm">Explore</b><ul class="mt-2 space-y-1 text-sm opacity-85"><li><a href="#/shop">Shop</a></li><li><a href="#/community">Community stories</a></li><li><a href="#/orders">Orders</a></li></ul></div>
    <div><b class="text-sm">Sell with us</b><ul class="mt-2 space-y-1 text-sm opacity-85"><li><a href="#/register">Register as a farmer</a></li><li><a href="#/login">Coordinator access</a></li></ul></div>
    <div><b class="text-sm">Help</b><ul class="mt-2 space-y-1 text-sm opacity-85"><li><a href="#/offline">Offline help</a></li><li><a href="#/index">Welcome page</a></li><li><a href="#/admin-login">Staff sign in</a></li></ul></div></div>
    <div class="max-w-[1200px] mx-auto px-4 md:px-6 pb-8 text-xs opacity-70">Community names, photos and stories are shown only with the community’s approval.</div></footer>`;
}
function updateCartBadges() { $$(".cart-badge").forEach(b => { const n = Cart.count(); b.textContent = n; b.style.display = n ? "grid" : "none"; }); }
function toast(msg) {
  let t = $("#toast"); if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2400);
}
const signOut = () => { Session.clear(); location.hash = "#/index"; };
const FALLBACK_IMG = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#E8F3E8"/><text x="50%" y="50%" fill="#2E7D32" font-family="sans-serif" font-size="28" font-weight="700" text-anchor="middle">Add your photo here</text></svg>');

/* ===== 5. Router: every page is a <template id="tpl-NAME"> in index.html, opened with #/NAME ===== */
function render() {
  const raw = (location.hash || "#/index").slice(2);
  let name = raw.split("?")[0] || "index", scrollTo = null;
  if (name === "sales") { name = "farmer"; scrollTo = "sales"; }
  const t = document.getElementById("tpl-" + name) || document.getElementById("tpl-home");
  const app = $("#app"); app.innerHTML = ""; app.appendChild(t.content.cloneNode(true));
  document.body.dataset.page = t.dataset.page;
  const v = t.dataset.variant, a = scrollTo ? "sales" : t.dataset.active;
  const h = $("#site-header");
  if (v === "none") { h.className = ""; h.innerHTML = ""; }
  else { h.className = "bg-white border-b border-line sticky top-0 z-40"; h.innerHTML = v === "seller" ? headerSeller(a) : headerBuyer(a); }
  $$(".bottom-nav").forEach(n => n.remove());
  document.body.classList.toggle("has-bottom-nav", v === "buyer");
  if (v === "buyer") { const b = document.createElement("nav"); b.className = "bottom-nav"; b.setAttribute("aria-label", "Main"); b.innerHTML = bottomNavBuyer(a); document.body.appendChild(b); }
  $("#site-footer").innerHTML = footerHtml(t.dataset.footer);
  updateCartBadges();
  window.scrollTo(0, 0);
  const fn = PAGES[t.dataset.page]; if (fn) fn();
  if (scrollTo) setTimeout(() => { const el = $("#sales"); if (el) el.scrollIntoView(); }, 0);
}
document.addEventListener("DOMContentLoaded", () => {
  document.addEventListener("click", e => {
    const m = e.target.closest("[data-menu]");
    $$(".menu.open").forEach(x => { if (!m || x.id !== "menu-" + m.dataset.menu) x.classList.remove("open"); });
    if (m) $("#menu-" + m.dataset.menu).classList.toggle("open");
    if (e.target.closest("[data-signout]")) signOut();
    const l = e.target.closest("[data-lang]"); if (l) toast(l.dataset.lang === "EN" ? "English" : "Filipino text comes with the backend.");
    const add = e.target.closest("[data-add]");   // Tap Guide: Add -> Checkout
    if (add) { const box = add.closest("[data-addbox]"); const q = box ? parseFloat($(".qty", box).value) || 1 : 1; Cart.add(add.dataset.add, q); location.hash = "#/checkout"; }
    const help = e.target.closest("[data-help]"); if (help) toast("Need help? Ask your coordinator, or text us after the backend is added.");
  });
  document.addEventListener("submit", e => { if (e.target.matches("[data-search]")) { e.preventDefault(); const q = e.target.querySelector("input[name=q]").value.trim(); location.hash = "#/shop" + (q ? "?q=" + encodeURIComponent(q) : ""); } });
  document.addEventListener("error", e => { if (e.target.tagName === "IMG" && !e.target.dataset.fb) { e.target.dataset.fb = 1; e.target.src = FALLBACK_IMG; } }, true);
  window.addEventListener("hashchange", render);
  render();
});

/* ===== 6. Page scripts ===== */
const PAGES = {};
const card = (p, withAdd = true) => { const f = fm(p.farmer), out = p.stock <= 0;
  return `<article class="card overflow-hidden flex flex-col"><a href="#/product?id=${p.id}"><img class="product-img" src="${p.img}" alt="${esc(p.name)}" loading="lazy"></a>
  <div class="p-3.5 flex-1 flex flex-col"><a href="#/product?id=${p.id}" class="font-bold">${esc(p.name)}</a><b class="text-green text-[15px]">${peso(p.price)} / ${esc(p.unit)}</b>
  <span class="text-xs text-muted mt-0.5">${esc(f.short)} · ${esc(f.town)}</span>
  ${withAdd ? `<div class="mt-3 flex gap-2" data-addbox><input class="qty" type="number" min="1" value="${out ? 0 : 1}" ${out ? "disabled" : ""} aria-label="Quantity"><button class="btn btn-primary flex-1" data-add="${p.id}" ${out ? "disabled" : ""}>${out ? "Sold out" : "Add"}</button></div>` : ""}</div></article>`; };

PAGES.portal = () => { $("#portal-photo").src = PHOTO.heroMain; };

PAGES.login = () => {
  $("#login-photo").src = PHOTO.login;
  let role = "buyer";
  $$("[data-role]").forEach(b => b.addEventListener("click", () => { role = b.dataset.role; $$("[data-role]").forEach(x => x.classList.toggle("on", x === b)); }));
  $("#show").addEventListener("click", e => { const i = $("#pw"); i.type = i.type === "password" ? "text" : "password"; e.target.textContent = i.type === "password" ? "Show" : "Hide"; });
  $("#forgot").addEventListener("click", () => toast("A reset code is sent by SMS in the real app."));
  $("#login-form").addEventListener("submit", e => { e.preventDefault(); Session.set(role); location.hash = role === "buyer" ? "#/home" : "#/farmer"; });
};

PAGES.otp = () => {
  const boxes = $$(".otp-box");
  boxes.forEach((b, i) => {
    b.addEventListener("input", () => { b.value = b.value.replace(/\D/g, "").slice(-1); if (b.value && boxes[i + 1]) boxes[i + 1].focus(); });
    b.addEventListener("keydown", e => { if (e.key === "Backspace" && !b.value && boxes[i - 1]) boxes[i - 1].focus(); });
    b.addEventListener("paste", e => { const d = (e.clipboardData.getData("text") || "").replace(/\D/g, "").slice(0, 6); if (d) { e.preventDefault(); d.split("").forEach((c, k) => boxes[k].value = c); boxes[Math.min(d.length, 5)].focus(); } });
  });
  $("#send").addEventListener("click", () => { toast("Code sent. (Demo: any 6 digits work.)"); boxes[0].focus(); });
  $("#otp-form").addEventListener("submit", e => { e.preventDefault(); if (boxes.some(b => !b.value)) { toast("Enter the 6-digit code."); return; } Session.set("buyer"); location.hash = "#/home"; });
};

PAGES.register = () => {
  [["region", REGIONS, "Choose a region"], ["group", GROUPS, "Choose a group"]].forEach(([id, list, ph]) => $("#" + id).innerHTML = `<option value="">${ph}</option>` + list.map(x => `<option>${x}</option>`).join(""));
  $("#reg-form").addEventListener("submit", e => {
    e.preventDefault();
    if (!$("#consent").checked) { toast("Please confirm your community agrees to be listed."); return; }
    Store.set("registration", { status: "pending" }); toast("Registered. Waiting for admin approval.");
    setTimeout(() => location.hash = "#/login", 700);   // Tap Guide: Register -> Sign in
  });
};

PAGES.home = () => {
  $("#hero").style.backgroundImage = `url(${PHOTO.heroField})`; $("#hero-main").src = PHOTO.heroMain;
  $("#latest").innerHTML = allProducts().filter(p => p.home).map(p => card(p, false)).join("");
  $("#crops").innerHTML = CROPS.map(c => `<a href="#/shop?crop=${c}" class="flex flex-col items-center gap-2 w-[88px]"><img class="w-[80px] h-[80px] rounded-full object-cover border-2 border-white shadow" src="${CROP_PHOTO[c]}" alt=""><span class="text-sm font-semibold">${c}</span></a>`).join("");
  $("#regions").innerHTML = REGIONS.map(r => `<a class="chip" href="#/shop?region=${encodeURIComponent(r)}">${r}</a>`).join("");
  $("#groups").innerHTML = GROUPS.map(g => `<a class="chip chip-green" href="#/community?group=${g}">${g}</a>`).join("");
  $("#featured").innerHTML = ["mang-rodel", "ate-dina", "kuya-ambo"].map(k => { const f = fm(k);
    return `<a href="#/community?id=${f.community}" class="card p-5 block hover:shadow-md transition"><div class="flex items-center gap-3"><span class="w-12 h-12 rounded-full bg-tint text-green font-bold grid place-items-center">${initials(f.name)}</span><div><b>${f.name}</b><div class="text-xs text-muted">${f.town}, ${f.province}</div></div></div><span class="chip chip-green mt-3 !min-h-[28px] text-xs">${f.group}</span><p class="mt-4 text-green font-semibold text-sm">Read the community story →</p></a>`; }).join("");
};

/* ----- Shop (cards) and Shop table share filters, cart panel, paging ----- */
function shopPage(view) {
  const one = v => v ? [v] : [];
  const f = { q: qs("q") || "", crops: new Set(one(qs("crop"))), regions: new Set(one(qs("region"))), groups: new Set(one(qs("group"))), max: 500, sort: view === "table" ? "name" : "featured", dir: 1, page: 1 };
  const filterGroup = (title, list, key) => `<b class="block text-sm mt-4 first:mt-0">${title}</b>` + list.map(x => `<label class="flex items-center gap-3 min-h-[40px] cursor-pointer"><input type="checkbox" class="check" data-f="${key}" value="${esc(x)}" ${f[key].has(x) ? "checked" : ""}><span class="text-[15px]">${esc(x)}</span></label>`).join("");
  $("#filters-body").innerHTML = filterGroup("Crop", CROPS, "crops") + filterGroup("Region", REGIONS, "regions") + filterGroup("Indigenous group", GROUPS, "groups") +
    `<b class="block text-sm mt-4">Price per kilo</b><input id="price" type="range" min="0" max="500" step="5" value="500" class="mt-2" aria-label="Maximum price"><span id="price-text" class="text-xs text-muted">₱0 – ₱500</span>`;
  $("#q").value = f.q;
  const SORTS = { featured: (a, b) => 0, name: (a, b) => a.name.localeCompare(b.name), price: (a, b) => a.price - b.price, stock: (a, b) => a.stock - b.stock, farmer: (a, b) => fm(a.farmer).name.localeCompare(fm(b.farmer).name) };
  const draw = () => {
    const q = f.q.toLowerCase();
    let list = allProducts().filter(p => { const fr = fm(p.farmer);
      return (!f.crops.size || f.crops.has(p.crop)) && (!f.regions.size || f.regions.has(fr.region)) && (!f.groups.size || f.groups.has(fr.group)) && p.price <= f.max &&
        (!q || (p.name + " " + p.crop + " " + fr.name + " " + fr.town).toLowerCase().includes(q)); });
    list.sort((a, b) => SORTS[f.sort](a, b) * f.dir);
    const pages = Math.max(1, Math.ceil(list.length / 8)); f.page = Math.min(f.page, pages);
    const slice = list.slice((f.page - 1) * 8, f.page * 8);
    $("#count").textContent = `${list.length} products found` + (view === "table" ? " · click a column heading to sort" : "");
    $("#empty").classList.toggle("hidden", list.length > 0);
    if (view === "cards") $("#grid").innerHTML = slice.map(p => card(p)).join("");
    else { $("#rows").innerHTML = slice.map(p => { const fr = fm(p.farmer), out = p.stock <= 0;
      return `<tr class="border-t border-line" data-addbox><td class="p-3 font-bold"><a href="#/product?id=${p.id}">${esc(p.name)}</a></td><td class="p-3 whitespace-nowrap">${peso(p.price)} / ${unitShort(p.unit)}</td><td class="p-3">${p.stock} ${p.unit === "kilo" ? "kg" : ""}</td>
      <td class="p-3 hidden sm:table-cell">${esc(fr.short)} · ${esc(fr.town)}</td><td class="p-3"><input class="qty" type="number" min="1" value="${out ? 0 : 1}" ${out ? "disabled" : ""} aria-label="Quantity"></td>
      <td class="p-3 text-right"><button class="btn btn-primary" data-add="${p.id}" ${out ? "disabled" : ""}>${out ? "Sold out" : "Add"}</button></td></tr>`; }).join("");
      $$("th[data-sort]").forEach(th => { const k = th.dataset.sort; th.querySelector("i").textContent = f.sort === k ? (f.dir === 1 ? " ▲" : " ▼") : ""; }); }
    $("#paging").innerHTML = pages > 1 ? Array.from({ length: pages }, (_, i) => `<button class="seg w-11 !px-0 ${f.page === i + 1 ? "!bg-green !text-white !border-green" : ""}" data-page="${i + 1}">${i + 1}</button>`).join("") + (f.page < pages ? `<button class="seg" data-page="${f.page + 1}">Next</button>` : "") : "";
    drawCart();
  };
  const drawCart = () => { const items = Cart.items().filter(i => findProduct(i.id)); let total = 0;
    $("#cart-panel").innerHTML = `<h2 class="font-bold text-lg text-brown">Your cart (${items.length})</h2>` + (items.length ? items.map(i => { const p = findProduct(i.id); total += p.price * i.qty;
      return `<div class="flex justify-between gap-2 mt-3"><div><b class="text-sm block">${esc(p.name)}</b><span class="text-xs text-muted">${qtyText(p, i.qty)}</span></div><b class="text-green">${peso(p.price * i.qty)}</b></div>`; }).join("") +
      `<div class="flex justify-between items-center mt-4 pt-3 border-t border-line"><b class="text-brown">Total</b><b class="text-xl text-green">${peso(total)}</b></div>` : `<p class="text-sm text-muted mt-2">Your cart is empty.</p>`) +
      `<a href="#/checkout" class="btn btn-primary w-full mt-3 btn-lg">Checkout</a>`;
    $("#cart-bar-count").textContent = items.length; };
  $("#filters-body").addEventListener("change", e => { const k = e.target.dataset.f; if (k) { e.target.checked ? f[k].add(e.target.value) : f[k].delete(e.target.value); f.page = 1; draw(); } });
  $("#price").addEventListener("input", e => { f.max = +e.target.value; $("#price-text").textContent = "₱0 – ₱" + f.max; f.page = 1; draw(); });
  $("#q").addEventListener("input", e => { f.q = e.target.value; f.page = 1; draw(); });
  $("#clear").addEventListener("click", () => { f.q = ""; f.crops.clear(); f.regions.clear(); f.groups.clear(); f.max = 500; $("#q").value = ""; $("#price").value = 500; $("#price-text").textContent = "₱0 – ₱500"; $$("[data-f]").forEach(c => c.checked = false); draw(); });
  $("#paging").addEventListener("click", e => { const b = e.target.closest("[data-page]"); if (b) { f.page = +b.dataset.page; draw(); window.scrollTo(0, 0); } });
  $("#toggle-filters").addEventListener("click", () => $("#filters").classList.toggle("hidden"));
  if (view === "cards") $("#sort").addEventListener("change", e => { const [k, d] = e.target.value.split("-"); f.sort = k; f.dir = d === "desc" ? -1 : 1; draw(); });
  else $$("th[data-sort]").forEach(th => th.addEventListener("click", () => { const k = th.dataset.sort; f.dir = f.sort === k ? -f.dir : 1; f.sort = k; draw(); }));
  draw();
}
PAGES.shop = () => shopPage("cards");
PAGES["shop-table"] = () => shopPage("table");

PAGES.product = () => {
  const p = findProduct(qs("id")) || PRODUCTS[0], f = fm(p.farmer), out = p.stock <= 0;
  document.title = p.name + " — Ani Katutubo";
  $("#crumbs").innerHTML = `<a href="#/shop">Shop</a> › <a href="#/shop?crop=${p.crop}">${p.crop}</a> › ${esc(p.name)}`;
  $("#p-img").src = p.img; $("#p-img").alt = p.name; $("#p-name").textContent = p.name;
  $("#p-price").textContent = `${peso(p.price)} per ${p.unit}`;
  $("#p-stock").textContent = out ? "Sold out" : `${p.stock} ${p.unit === "kilo" ? "kg" : p.unit} left`;
  $("#p-desc").textContent = p.desc; $("#p-unit").textContent = p.unit === "kilo" ? "(kg)" : "";
  $("#p-ini").textContent = initials(f.name); $("#p-farmer").textContent = f.name; $("#p-place").textContent = `Farm in ${f.town}, ${f.province} · ${f.group}`;
  $("#profile").href = "#/community?id=" + f.community;
  $("#reviews").innerHTML = REVIEWS.map(([n, s, t]) => `<div class="card px-4 py-3"><b class="text-brown"><span class="tracking-wider">${stars(s)}</span> ${n}</b><p class="mt-1">${t}</p></div>`).join("");
  const q = $("#qty"); $("#minus").onclick = () => q.value = Math.max(1, (+q.value || 1) - 1); $("#plus").onclick = () => q.value = Math.min(p.stock || 99, (+q.value || 1) + 1);
  const add = $("#add"); if (out) { add.disabled = true; add.textContent = "Sold out"; }
  add.onclick = () => { Cart.add(p.id, +q.value || 1); location.hash = "#/checkout"; };
};

PAGES.checkout = () => {
  let method = "Pick-up", pay = "Cash on delivery";
  const draw = () => {
    const items = Cart.items().filter(i => findProduct(i.id));
    $("#empty").classList.toggle("hidden", items.length > 0); $("#filled").classList.toggle("hidden", items.length === 0);
    $("#cart-title").textContent = `Your cart (${items.length})`;
    $("#lines").innerHTML = items.map(i => { const p = findProduct(i.id), f = fm(p.farmer);
      return `<li class="flex items-start gap-3 py-3 border-t border-line first:border-0"><img src="${p.img}" class="w-16 h-16 rounded-lg object-cover" alt="">
      <div class="flex-1 min-w-0"><b class="block">${esc(p.name)}</b><span class="text-xs text-muted">${qtyText(p, i.qty)} × ${peso(p.price)} · ${esc(f.short)}, ${esc(f.town)}</span></div>
      <div class="text-right"><b class="text-green block">${peso(p.price * i.qty)}</b><button class="text-danger text-xs font-bold min-h-[32px]" data-remove="${p.id}">Remove</button></div></li>`; }).join("");
    const sub = items.reduce((s, i) => s + findProduct(i.id).price * i.qty, 0);
    $("#sum-count").textContent = `Items (${items.length})`; $("#sub").textContent = peso(sub); $("#total").textContent = peso(sub);
    $("#addr-box").classList.toggle("hidden", method !== "Delivery"); $("#ref-box").classList.toggle("hidden", pay !== "GCash reference");
    $$("[data-method]").forEach(b => b.classList.toggle("on", b.dataset.method === method));
    $$("[data-pay]").forEach(b => b.classList.toggle("!bg-tint", b.dataset.pay === pay)); $$("[name=pay]").forEach(r => r.checked = r.value === pay);
  };
  $("#lines").addEventListener("click", e => { const r = e.target.closest("[data-remove]"); if (r) { Cart.remove(r.dataset.remove); draw(); } });
  $$("[data-method]").forEach(b => b.addEventListener("click", () => { method = b.dataset.method; draw(); }));
  $$("[data-pay]").forEach(b => b.addEventListener("click", () => { pay = b.dataset.pay; draw(); }));
  $("#order-form").addEventListener("submit", e => {
    e.preventDefault();
    if (method === "Delivery" && !$("#addr").value.trim()) { toast("Please add your delivery address."); $("#addr").focus(); return; }
    if (pay === "GCash reference" && !$("#ref").value.trim()) { toast("Please add your GCash reference."); $("#ref").focus(); return; }
    const by = {}; Cart.items().forEach(i => { const p = findProduct(i.id); if (p) (by[p.farmer] = by[p.farmer] || []).push(i); });
    Object.entries(by).forEach(([farmer, items]) => Orders.add({ id: Orders.nextId(), buyer: "You", farmer, items, status: "Pending", method, pay, address: $("#addr").value, fresh: true }));
    Cart.clear(); location.hash = "#/orders";   // Tap Guide: Place order -> My orders
  });
  draw();
};

PAGES.orders = () => {
  const list = Orders.all().filter(o => o.buyer === "You");
  $("#empty").classList.toggle("hidden", list.length > 0);
  $("#list").innerHTML = list.map(o => { const idx = ORDER_STEPS.indexOf(o.status), f = fm(o.farmer);
    return `<article class="card p-4 flex flex-col gap-2"><div class="flex items-center justify-between gap-2"><b class="text-brown text-lg">Order #${o.id}</b><span class="badge badge-${o.status}">${o.status}</span></div>
    <p class="text-sm text-muted">${esc(f.short)} · ${esc(f.town)} · ${esc(orderLines(o))}</p><b>Total ${peso(orderTotal(o))}</b>
    <div class="steps mt-1">${ORDER_STEPS.map((s, i) => `<div class="step ${i <= idx ? "done" : ""} ${i === idx ? "now" : ""}"><i></i>${s}</div>`).join("")}</div>
    ${o.status === "Completed" ? `<button class="btn btn-outline mt-2" data-rate>Rate this farmer ★</button><button class="btn btn-primary" data-reorder="${o.id}">Reorder (uses today’s prices)</button>` : ""}</article>`; }).join("");
  $("#list").addEventListener("click", e => {
    if (e.target.closest("[data-rate]")) toast("Rating opens in the real app.");   // Tap Guide: same page
    const r = e.target.closest("[data-reorder]"); if (r) { Orders.all().find(o => o.id == r.dataset.reorder).items.forEach(i => Cart.add(i.id, i.qty)); location.hash = "#/checkout"; }
  });
};

PAGES.community = () => {
  const c = COMMUNITIES.find(x => x.id === qs("id")) || COMMUNITIES.find(x => x.group === qs("group")) || COMMUNITIES[0];
  $("#switch").innerHTML = COMMUNITIES.map(x => `<a class="chip ${x.id === c.id ? "on" : ""}" href="#/community?id=${x.id}">${x.group} · ${x.place.split(",")[0]}</a>`).join("");
  $("#banner").src = PHOTO.community; $("#c-name").textContent = c.name; $("#c-place").textContent = c.place + " · " + c.region;
  $("#c-story").innerHTML = c.story.map(t => `<p class="mt-3 first:mt-0">${esc(t)}</p>`).join("");
  $("#c-farmers").innerHTML = c.farmers.map(k => { const f = fm(k), mk = [...new Set(allProducts().filter(p => p.farmer === k).map(p => p.name))].slice(0, 2).join(", ");
    return `<li class="flex items-center gap-3 py-3 border-t border-line first:border-0"><span class="w-11 h-11 rounded-full bg-tint grid place-items-center text-green font-bold text-sm">${initials(f.name)}</span><div><b class="block">${f.name}</b><span class="text-xs text-muted">${esc(mk)}</span></div></li>`; }).join("");
  document.title = c.name + " — Ani Katutubo";
};

/* ----- Seller ----- */
const regStatus = () => qs("status") || (Store.get("registration", {}).status) || "approved";
PAGES.farmer = () => {
  const coord = Session.get().role === "coordinator";
  $("#banner").classList.toggle("hidden", regStatus() !== "rejected");
  $("#who").textContent = coord ? "Coordinator view · you manage 4 farmers" : fm(MY_FARMER).name + " · " + fm(MY_FARMER).town;
  let cur = MY_FARMER;
  const chips = $("#farmer-chips"), team = ["mang-rodel", "ate-liza", "kuya-ben", "ate-mila"];
  if (coord) chips.innerHTML = team.map(k => `<button class="chip ${k === cur ? "on" : ""}" data-fc="${k}">${fm(k).short.replace(/^\w+ /, "")} · ${fm(k).town}</button>`).join(""); else chips.classList.add("hidden");
  const next = { Pending: ["Confirm", "Confirmed"], Confirmed: ["Mark ready", "Ready"], Ready: ["Complete", "Completed"] };
  const draw = () => {
    const mine = Orders.all().filter(o => o.farmer === cur), fresh = Orders.all().filter(o => o.farmer === cur && o.fresh && o.status === "Completed");
    const sales = 8450 + fresh.reduce((n, o) => n + orderTotal(o), 0);
    $("#st-new").textContent = mine.filter(o => o.status === "Pending").length;
    $("#st-products").textContent = allProducts().filter(p => p.farmer === cur).length;
    $("#st-sales").textContent = peso(sales);
    $("#orders").innerHTML = mine.length ? mine.map(o => `<tr class="border-t border-line"><td class="p-4 font-bold">${esc(o.buyer === "You" ? "Online buyer" : o.buyer)}</td><td class="p-4">${esc(orderLines(o))}</td><td class="p-4">${peso(orderTotal(o))}</td><td class="p-4">${o.status}</td>
      <td class="p-3">${next[o.status] ? `<button class="btn btn-primary !min-h-[44px] !px-4 !text-sm" data-adv="${o.id}" data-to="${next[o.status][1]}">${next[o.status][0]}</button>` : `<span class="btn btn-ghost !bg-[#E3DCCB] !border-0 !min-h-[44px] !px-4 !text-sm text-muted">Done</span>`}</td></tr>`).join("") : `<tr><td colspan="5" class="p-6 text-muted">No orders yet. They show here when buyers check out.</td></tr>`;
    $("#monthly").innerHTML = MONTHLY.map(([m, n, t], i) => `<li class="py-3 border-t border-line first:border-0 flex justify-between"><div><b class="block">${m}</b><span class="text-xs text-muted">${n} orders</span></div><b class="text-green">${peso(i === 0 ? sales : t)}</b></li>`).join("");
  };
  $("#orders").addEventListener("click", e => { const b = e.target.closest("[data-adv]"); if (b) { Orders.setStatus(+b.dataset.adv, b.dataset.to); toast(`Order #${b.dataset.adv} is now ${b.dataset.to}`); draw(); } });
  chips.addEventListener("click", e => { const b = e.target.closest("[data-fc]"); if (b) { cur = b.dataset.fc; $$("[data-fc]", chips).forEach(x => x.classList.toggle("on", x === b)); draw(); } });
  const flash = Store.get("flash", ""); if (flash) { toast(flash); Store.set("flash", ""); }
  draw();
};

PAGES["add-product"] = () => {
  const coord = Session.get().role === "coordinator", team = ["mang-rodel", "ate-liza", "kuya-ben", "ate-mila"];
  $("#for").innerHTML = (coord ? team : [MY_FARMER]).map(k => `<option value="${k}">${fm(k).name} · ${fm(k).town}</option>`).join(""); $("#for").disabled = !coord;
  $("#crop").innerHTML = `<option value="">Choose a category</option>` + CROPS.map(c => `<option>${c}</option>`).join("");
  let photo = "";
  $("#photo").addEventListener("change", e => {
    const file = e.target.files[0]; if (!file) return; const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => { const k = Math.min(1, 800 / img.width), c = document.createElement("canvas"); c.width = img.width * k; c.height = img.height * k; c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      photo = c.toDataURL("image/jpeg", .82); $("#preview").src = photo; $("#preview").classList.remove("hidden"); $("#drop-text").textContent = "Photo added. Tap to change."; URL.revokeObjectURL(url); };
    img.src = url;
  });
  $("#add-form").addEventListener("submit", e => {
    e.preventDefault(); const name = $("#pname").value.trim();
    const p = { id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString(36), name, price: +$("#price").value, unit: "kilo", crop: $("#crop").value, farmer: $("#for").value, stock: +$("#stock").value || 0, img: photo || FALLBACK_IMG, home: 0, desc: $("#desc").value || "Fresh from our farm." };
    const mine = Store.get("myProducts", []); mine.push(p); Store.set("myProducts", mine);
    Store.set("flash", name + " saved. It now appears in the Shop."); location.hash = "#/farmer";   // Tap Guide: Save -> Farmer dashboard
  });
};

PAGES["registration-status"] = () => {
  const st = regStatus();
  const T = { pending: ["Waiting for review", "Your application is being checked", "An admin is checking your application and your community’s consent. This usually takes a day or two.", "Submitted a moment ago."],
    approved: ["Approved", "Your application is approved", "You can add products and receive orders.", ""],
    rejected: ["Needs changes", "Your application is not approved yet", "What to do: add the missing details, then apply again. If you need help, ask your coordinator.", "Reviewed on Nov 24 by an admin."] }[st];
  $("#st-badge").textContent = T[0]; $("#st-title").textContent = T[1]; $("#st-text").textContent = T[2]; $("#st-when").textContent = T[3];
  $("#reason").classList.toggle("hidden", st !== "rejected");
};

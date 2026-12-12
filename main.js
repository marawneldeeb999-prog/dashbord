const seedProducts = [
  { id: 1, name: "طقم أطباق سيراميك", category: "المطبخ", price: 1250, stock: 24, icon: "◉", tone: "sand" },
  { id: 2, name: "فازة ديكور يدوية", category: "ديكور", price: 680, stock: 8, icon: "♧", tone: "rose" },
  { id: 3, name: "مفرش طاولة كتان", category: "مفروشات", price: 940, stock: 0, icon: "▤", tone: "sage" },
  { id: 4, name: "مصباح طاولة خشبي", category: "إضاءة", price: 1790, stock: 16, icon: "♧", tone: "clay" },
  { id: 5, name: "سلة تخزين من الخوص", category: "تنظيم", price: 520, stock: 5, icon: "▥", tone: "cream" },
  { id: 6, name: "طقم أكواب زجاجية", category: "المطبخ", price: 390, stock: 32, icon: "◉", tone: "sage" },
  { id: 7, name: "حامل توابل خشبي", category: "المطبخ", price: 760, stock: 14, icon: "▤", tone: "clay" },
  { id: 8, name: "صينية تقديم رخام", category: "المطبخ", price: 580, stock: 7, icon: "▱", tone: "cream" },
  { id: 9, name: "شمعدان سيراميك", category: "ديكور", price: 430, stock: 19, icon: "♧", tone: "rose" },
  { id: 10, name: "لوحة فنية جدارية", category: "ديكور", price: 1150, stock: 6, icon: "▧", tone: "sand" },
  { id: 11, name: "مرآة بإطار خشبي", category: "ديكور", price: 1490, stock: 11, icon: "◉", tone: "clay" },
  { id: 12, name: "وسادة ديكور مخمل", category: "مفروشات", price: 340, stock: 27, icon: "▧", tone: "rose" },
  { id: 13, name: "بطانية قطنية ناعمة", category: "مفروشات", price: 890, stock: 13, icon: "▤", tone: "sage" },
  { id: 14, name: "سجادة مدخل منسوجة", category: "مفروشات", price: 720, stock: 9, icon: "▱", tone: "cream" },
  { id: 15, name: "مصباح حائط نحاسي", category: "إضاءة", price: 980, stock: 4, icon: "♧", tone: "clay" },
  { id: 16, name: "صندوق تنظيم متعدد الاستخدام", category: "تنظيم", price: 460, stock: 22, icon: "▣", tone: "sand" },
  { id: 17, name: "علاقة مفاتيح خشبية", category: "تنظيم", price: 275, stock: 18, icon: "⌑", tone: "sage" },
  { id: 18, name: "رف توابل جداري", category: "المطبخ", price: 630, stock: 12, icon: "▤", tone: "clay" },
  { id: 19, name: "طبق فاكهة زخرفي", category: "ديكور", price: 550, stock: 0, icon: "◉", tone: "cream" },
  { id: 20, name: "علبة تخزين قماشية", category: "تنظيم", price: 310, stock: 15, icon: "▣", tone: "rose" },
];

const orders = [
  { id: "#BT-2048", customer: "سارة أحمد", date: "اليوم، ١٠:٤٢ ص", total: 1850, status: "قيد التجهيز", initials: "س", tone: "lavender" },
  { id: "#BT-2047", customer: "مريم خالد", date: "اليوم، ٩:١٥ ص", total: 940, status: "تم التوصيل", initials: "م", tone: "peach" },
  { id: "#BT-2046", customer: "نور محمود", date: "أمس، ٦:٣٠ م", total: 2460, status: "تم التوصيل", initials: "ن", tone: "mint" },
  { id: "#BT-2045", customer: "ليلى حسن", date: "أمس، ٣:٠٨ م", total: 680, status: "ملغي", initials: "ل", tone: "blue" },
];

const customers = [
  { name: "سارة أحمد", email: "sara.ahmed@example.com", phone: "010 2345 6789", orders: 8, spent: 12450, initials: "س", tone: "lavender" },
  { name: "مريم خالد", email: "mariam.k@example.com", phone: "011 4567 8901", orders: 5, spent: 8930, initials: "م", tone: "peach" },
  { name: "نور محمود", email: "nour.m@example.com", phone: "012 3456 7890", orders: 12, spent: 18200, initials: "ن", tone: "mint" },
  { name: "ليلى حسن", email: "laila.h@example.com", phone: "010 9876 5432", orders: 3, spent: 4680, initials: "ل", tone: "blue" },
  { name: "هدى علي", email: "hoda.ali@example.com", phone: "011 2233 4455", orders: 6, spent: 7150, initials: "هـ", tone: "peach" },
  { name: "ياسمين سمير", email: "yasmin.s@example.com", phone: "012 6677 8899", orders: 4, spent: 5920, initials: "ي", tone: "lavender" },
];

const storageKey = "beit-dashboard-products";
const priceFormatter = new Intl.NumberFormat("ar-EG");
const byId = (id) => document.getElementById(id);
let products = readProducts();
let currentPage = "الرئيسية";

function readProducts() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return [...seedProducts];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [...seedProducts];
  } catch (error) {
    console.error("تعذر قراءة المنتجات المحفوظة:", error);
    return [...seedProducts];
  }
}

function saveProducts() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(products));
  } catch (error) {
    console.error("تعذر حفظ المنتجات:", error);
    showToast("تعذر حفظ المنتج في هذا المتصفح.");
  }
}

function formatPrice(value) {
  return `${priceFormatter.format(value)} ج.م`;
}

function getStockStatus(stock) {
  if (stock === 0) return { text: "نفد المخزون", className: "out" };
  if (stock < 10) return { text: "مخزون منخفض", className: "low" };
  return { text: "متوفر", className: "available" };
}

function renderProducts() {
  const search = byId("productSearch").value.trim();
  const category = byId("categoryFilter").value;
  renderCategorySummary();
  const filtered = products.filter((product) => {
    const matchesText = product.name.includes(search) || product.category.includes(search);
    return matchesText && (category === "الكل" || product.category === category);
  });
  const table = byId("productsTable");

  if (filtered.length === 0) {
    table.innerHTML = '<tr><td class="empty-row" colspan="6">لا توجد منتجات مطابقة لبحثك.</td></tr>';
    return;
  }

  table.innerHTML = filtered.map((product) => {
    const status = getStockStatus(product.stock);
    return `<tr>
      <td><div class="product-cell"><span class="product-thumb ${escapeHtml(product.tone)}">${escapeHtml(product.icon)}</span><strong>${escapeHtml(product.name)}</strong></div></td>
      <td class="muted-cell">${escapeHtml(product.category)}</td>
      <td class="price-cell">${formatPrice(product.price)}</td>
      <td class="muted-cell">${priceFormatter.format(product.stock)} قطعة</td>
      <td><span class="status-pill status-${status.className}"><i></i>${status.text}</span></td>
      <td><button class="row-more" type="button" data-delete-product="${product.id}" aria-label="حذف ${escapeHtml(product.name)}">×</button></td>
    </tr>`;
  }).join("");

}

function renderCategorySummary() {
  const counts = {
    kitchen: products.filter((product) => product.category === "المطبخ").length,
    decor: products.filter((product) => product.category === "ديكور").length,
    furniture: products.filter((product) => product.category === "مفروشات").length,
  };
  counts.other = products.length - counts.kitchen - counts.decor - counts.furniture;
  byId("productCount").innerHTML = `${priceFormatter.format(products.length)} <small>منتج</small>`;
  byId("categoryTotal").textContent = priceFormatter.format(products.length);
  byId("categoryKitchen").innerHTML = `${priceFormatter.format(counts.kitchen)} <small>منتج</small>`;
  byId("categoryDecor").innerHTML = `${priceFormatter.format(counts.decor)} <small>منتج</small>`;
  byId("categoryFurniture").innerHTML = `${priceFormatter.format(counts.furniture)} <small>منتج</small>`;
  byId("categoryOther").innerHTML = `${priceFormatter.format(counts.other)} <small>منتج</small>`;
  const total = products.length || 1;
  const kitchenEnd = counts.kitchen / total * 100;
  const decorEnd = kitchenEnd + counts.decor / total * 100;
  const furnitureEnd = decorEnd + counts.furniture / total * 100;
  byId("categoryDonut").style.background = `conic-gradient(#829078 0 ${kitchenEnd}%, #c99d7c ${kitchenEnd}% ${decorEnd}%, #a697ad ${decorEnd}% ${furnitureEnd}%, #8ca4b4 ${furnitureEnd}% 100%)`;
}

function renderOrders() {
  byId("ordersList").innerHTML = orders.map((order) => {
    const statusClass = order.status === "تم التوصيل" ? "delivered" : order.status === "ملغي" ? "cancelled" : "processing";
    return `<div class="order-row">
      <span class="customer-avatar ${order.tone}">${order.initials}</span>
      <div class="order-main"><strong>${order.customer}</strong><span>${order.id} · ${order.date}</span></div>
      <div class="order-side"><strong>${formatPrice(order.total)}</strong><span class="order-status ${statusClass}">${order.status}</span></div>
    </div>`;
  }).join("");
}

function renderRouteProducts() {
  const search = byId("allProductSearch")?.value.trim() || "";
  const category = byId("allProductCategory")?.value || "الكل";
  const filtered = products.filter((product) => {
    const matchesText = product.name.includes(search) || product.category.includes(search);
    return matchesText && (category === "الكل" || product.category === category);
  });
  const table = byId("allProductsTable");
  if (!table) return;
  table.innerHTML = filtered.length ? filtered.map((product) => {
    const status = getStockStatus(product.stock);
    return `<tr>
      <td><div class="product-cell"><span class="product-thumb ${escapeHtml(product.tone)}">${escapeHtml(product.icon)}</span><strong>${escapeHtml(product.name)}</strong></div></td>
      <td class="muted-cell">${escapeHtml(product.category)}</td><td class="price-cell">${formatPrice(product.price)}</td>
      <td class="muted-cell">${priceFormatter.format(product.stock)} قطعة</td>
      <td><span class="status-pill status-${status.className}"><i></i>${status.text}</span></td>
      <td><button class="row-more" type="button" data-delete-product="${product.id}" aria-label="حذف ${escapeHtml(product.name)}">×</button></td>
    </tr>`;
  }).join("") : '<tr><td class="empty-row" colspan="6">لا توجد منتجات مطابقة لبحثك.</td></tr>';
}

function renderRouteOrders() {
  const search = byId("allOrderSearch")?.value.trim() || "";
  const statusFilter = byId("orderStatusFilter")?.value || "الكل";
  const filtered = orders.filter((order) => {
    const matchesText = order.customer.includes(search) || order.id.includes(search);
    return matchesText && (statusFilter === "الكل" || order.status === statusFilter);
  });
  const table = byId("allOrdersTable");
  if (!table) return;
  table.innerHTML = filtered.length ? filtered.map((order) => {
    const statusClass = order.status === "تم التوصيل" ? "delivered" : order.status === "ملغي" ? "cancelled" : "processing";
    return `<tr><td><strong>${order.id}</strong></td><td>${escapeHtml(order.customer)}</td><td>${order.date}</td><td>${formatPrice(order.total)}</td><td><span class="order-status ${statusClass}">${order.status}</span></td></tr>`;
  }).join("") : '<tr><td class="empty-row" colspan="5">لا توجد طلبات مطابقة.</td></tr>';
}

function renderRoutePage(page) {
  const route = byId("routePage");
  route.hidden = false;
  const headings = {
    "المنتجات": ["إدارة المنتجات", "أضف المنتجات وتابع الأسعار والمخزون من مكان واحد."],
    "الطلبات": ["إدارة الطلبات", "تابع طلبات متجرك وحالات تجهيزها وتوصيلها."],
    "العملاء": ["عملاؤك", "نظرة كاملة على العملاء وعمليات الشراء."],
    "التقارير": ["التقارير والتحليلات", "تابع أداء متجرك ومبيعاتك خلال الفترة المحددة."],
    "الإعدادات": ["إعدادات المتجر", "تحكم في معلومات متجرك وتفضيلات لوحة الإدارة."],
  };
  const [title, subtitle] = headings[page] || headings["المنتجات"];
  let content = "";

  if (page === "المنتجات") {
    content = `<div class="route-toolbar">
      <label class="table-search"><span>⌕</span><input id="allProductSearch" placeholder="ابحث عن منتج..." aria-label="ابحث عن منتج" /></label>
      <select class="filter-button" id="allProductCategory" aria-label="تصفية حسب الفئة"><option value="الكل">كل الفئات</option><option>المطبخ</option><option>ديكور</option><option>مفروشات</option><option>إضاءة</option><option>تنظيم</option></select>
      <button class="primary-button" id="routeAddProduct" type="button">＋ إضافة منتج</button>
    </div>
    <article class="panel route-table-panel"><div class="table-scroll"><table><thead><tr><th>المنتج</th><th>الفئة</th><th>السعر</th><th>المخزون</th><th>الحالة</th><th>إجراءات</th></tr></thead><tbody id="allProductsTable"></tbody></table></div></article>`;
  } else if (page === "الطلبات") {
    content = `<div class="route-toolbar">
      <label class="table-search"><span>⌕</span><input id="allOrderSearch" placeholder="ابحث برقم الطلب أو العميل..." aria-label="ابحث في الطلبات" /></label>
      <select class="filter-button" id="orderStatusFilter" aria-label="تصفية حالة الطلب"><option value="الكل">كل الحالات</option><option>قيد التجهيز</option><option>تم التوصيل</option><option>ملغي</option></select>
    </div><article class="panel route-table-panel"><div class="table-scroll"><table><thead><tr><th>رقم الطلب</th><th>العميل</th><th>التاريخ</th><th>الإجمالي</th><th>الحالة</th></tr></thead><tbody id="allOrdersTable"></tbody></table></div></article>`;
  } else if (page === "العملاء") {
    content = `<div class="route-stat-grid"><article class="route-stat"><span>إجمالي العملاء</span><strong>٣٤٢</strong><small>عميل مسجل</small></article><article class="route-stat"><span>عملاء جدد</span><strong>٢٨</strong><small>خلال هذا الشهر</small></article><article class="route-stat"><span>متوسط قيمة الطلب</span><strong>١٬٢٦٠ <small>ج.م</small></strong><small>لكل طلب</small></article></div>
    <article class="panel route-table-panel"><div class="panel-heading"><div><h2>قائمة العملاء</h2><p>بيانات العملاء الأكثر نشاطًا</p></div></div><div class="table-scroll"><table><thead><tr><th>العميل</th><th>رقم الهاتف</th><th>عدد الطلبات</th><th>إجمالي المشتريات</th></tr></thead><tbody>${customers.map((customer) => `<tr><td><div class="product-cell"><span class="customer-avatar ${customer.tone}">${customer.initials}</span><div class="customer-info"><strong>${customer.name}</strong><small>${customer.email}</small></div></div></td><td>${customer.phone}</td><td>${priceFormatter.format(customer.orders)} طلب</td><td class="price-cell">${formatPrice(customer.spent)}</td></tr>`).join("")}</tbody></table></div></article>`;
  } else if (page === "التقارير") {
    content = `<div class="route-stat-grid"><article class="route-stat"><span>إجمالي المبيعات</span><strong>٣٨٦٬٤٠٠ <small>ج.م</small></strong><small class="positive">↑ ١٢٫٨٪ عن العام الماضي</small></article><article class="route-stat"><span>إجمالي الطلبات</span><strong>١٬٢٨٤</strong><small class="positive">↑ ٨٫٢٪ عن العام الماضي</small></article><article class="route-stat"><span>معدل إتمام الطلبات</span><strong>٩٤٪</strong><small>من إجمالي الطلبات</small></article></div>
    <article class="panel report-panel"><div class="panel-heading"><div><h2>أداء المبيعات</h2><p>نمو المبيعات خلال آخر ١٢ شهرًا</p></div><button class="select-button" type="button">هذا العام ⌄</button></div><div class="report-chart">${document.querySelector(".chart-wrap").outerHTML}</div></article>
    <article class="panel report-insight"><span class="insight-icon">✦</span><div><h2>أداء مميز هذا الشهر</h2><p>ارتفعت مبيعات متجرك بنسبة ١٢٫٨٪ مقارنة بالفترة السابقة. فئة المطبخ هي الأكثر مبيعًا.</p></div></article>`;
  } else {
    const savedSettings = readSettings();
    content = `<form class="panel settings-form" id="settingsForm"><div class="panel-heading"><div><h2>معلومات المتجر</h2><p>تظهر هذه المعلومات لعملائك في المتجر.</p></div></div>
      <div class="settings-grid"><label>اسم المتجر<input name="storeName" required value="${escapeHtml(savedSettings.storeName)}" /></label><label>البريد الإلكتروني<input name="email" type="email" required value="${escapeHtml(savedSettings.email)}" /></label><label>رقم الهاتف<input name="phone" type="tel" value="${escapeHtml(savedSettings.phone)}" /></label><label>العملة<select name="currency"><option value="ج.م" ${savedSettings.currency === "ج.م" ? "selected" : ""}>الجنيه المصري (ج.م)</option><option value="ر.س" ${savedSettings.currency === "ر.س" ? "selected" : ""}>الريال السعودي (ر.س)</option><option value="$" ${savedSettings.currency === "$" ? "selected" : ""}>الدولار ($)</option></select></label></div>
      <div class="settings-actions"><button class="primary-button" type="submit">حفظ التغييرات</button></div></form>
      <article class="panel settings-note"><h2>إشعارات الطلبات</h2><p>إعدادات التنبيه للطلبات الجديدة وحالة المخزون.</p><label><input type="checkbox" checked /> تنبيهي عند وصول طلب جديد</label><label><input type="checkbox" checked /> تنبيهي عند انخفاض المخزون</label></article>`;
  }

  route.innerHTML = `<div class="route-heading"><p class="eyebrow">${page}</p><h1>${title}</h1><p class="welcome-subtitle">${subtitle}</p></div>${content}<footer class="page-footer"><span>© ٢٠٢٥ بيت للمنتجات المنزلية</span><span>صُنع بكل عناية <b>♥</b></span></footer>`;
  if (page === "المنتجات") renderRouteProducts();
  if (page === "الطلبات") renderRouteOrders();
}

function readSettings() {
  const defaults = { storeName: "متجر بيت", email: "hello@beit.example", phone: "010 0000 0000", currency: "ج.م" };
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem("beit-dashboard-settings") || "{}") };
  } catch (error) {
    console.error("تعذر قراءة إعدادات المتجر:", error);
    return defaults;
  }
}

function showPage(page) {
  currentPage = page;
  byId("currentPage").textContent = page;
  document.querySelectorAll(".nav-link[data-page]").forEach((link) => {
    link.classList.toggle("active", link.dataset.page === page);
  });
  const isHome = page === "الرئيسية";
  ["#pageContent > .welcome-row", "#pageContent > .stats-grid", "#pageContent > .middle-grid", "#pageContent > .bottom-grid", "#pageContent > .page-footer"].forEach((selector) => {
    const element = document.querySelector(selector);
    if (element) element.hidden = !isHome;
  });
  byId("routePage").hidden = isHome;
  if (!isHome) renderRoutePage(page);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function showToast(message) {
  const toast = byId("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => toast.classList.remove("visible"), 2800);
}

function openModal() {
  byId("productModal").hidden = false;
  byId("productForm").elements.name.focus();
}

function closeModal() {
  byId("productModal").hidden = true;
  byId("productForm").reset();
}

byId("productSearch").addEventListener("input", renderProducts);
byId("categoryFilter").addEventListener("change", renderProducts);
byId("addProductButton").addEventListener("click", openModal);
byId("closeModal").addEventListener("click", closeModal);
byId("cancelModal").addEventListener("click", closeModal);
byId("productModal").addEventListener("click", (event) => {
  if (event.target === byId("productModal")) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !byId("productModal").hidden) closeModal();
});

byId("productForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get("name")).trim();
  const price = Number(data.get("price"));
  const stock = Number(data.get("stock"));
  if (!name || !Number.isFinite(price) || price <= 0 || !Number.isInteger(stock) || stock < 0) {
    showToast("تأكد من إدخال بيانات صحيحة للمنتج.");
    return;
  }

  products.unshift({
    id: Date.now(),
    name,
    category: String(data.get("category")),
    price,
    stock,
    icon: "◉",
    tone: "sand",
  });
  saveProducts();
  byId("productSearch").value = "";
  byId("categoryFilter").value = "الكل";
  renderProducts();
  if (currentPage === "المنتجات") renderRouteProducts();
  closeModal();
  showToast("تمت إضافة المنتج بنجاح.");
});

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("#routeAddProduct");
  if (addButton) openModal();
});

document.addEventListener("input", (event) => {
  if (event.target.id === "allProductSearch") renderRouteProducts();
  if (event.target.id === "allOrderSearch") renderRouteOrders();
});

document.addEventListener("change", (event) => {
  if (event.target.id === "allProductCategory") renderRouteProducts();
  if (event.target.id === "orderStatusFilter") renderRouteOrders();
});

byId("productsTable").addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete-product]");
  if (!button) return;
  const product = products.find((item) => item.id === Number(button.dataset.deleteProduct));
  if (!product || !window.confirm(`هل تريد حذف "${product.name}"؟`)) return;
  products = products.filter((item) => item.id !== product.id);
  saveProducts();
  renderProducts();
  if (currentPage === "المنتجات") renderRouteProducts();
  showToast("تم حذف المنتج.");
});

byId("routePage").addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete-product]");
  if (!button) return;
  const product = products.find((item) => item.id === Number(button.dataset.deleteProduct));
  if (!product || !window.confirm(`هل تريد حذف "${product.name}"؟`)) return;
  products = products.filter((item) => item.id !== product.id);
  saveProducts();
  renderProducts();
  renderRouteProducts();
  showToast("تم حذف المنتج.");
});

document.addEventListener("click", (event) => {
  const button = event.target.closest(".nav-link[data-page], [data-page-link]");
  if (button) showPage(button.dataset.page || button.dataset.pageLink);
});

byId("globalSearch").addEventListener("input", (event) => {
  if (currentPage === "المنتجات") {
    const routeSearch = byId("allProductSearch");
    if (routeSearch) routeSearch.value = event.target.value;
    renderRouteProducts();
    return;
  }
  byId("productSearch").value = event.target.value;
  renderProducts();
});

byId("routePage").addEventListener("submit", (event) => {
  if (event.target.id !== "settingsForm") return;
  event.preventDefault();
  const formData = new FormData(event.target);
  const settings = Object.fromEntries(formData.entries());
  try {
    localStorage.setItem("beit-dashboard-settings", JSON.stringify(settings));
    showToast("تم حفظ إعدادات المتجر.");
  } catch (error) {
    console.error("تعذر حفظ إعدادات المتجر:", error);
    showToast("تعذر حفظ الإعدادات في هذا المتصفح.");
  }
});
byId("supportButton").addEventListener("click", () => {
  showToast("يسعدنا مساعدتك! تواصل مع فريق الدعم عبر support@beit.example");
});

renderProducts();
renderOrders();
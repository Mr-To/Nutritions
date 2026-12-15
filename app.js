import {
  CATEGORIES,
  PRODUCTS,
  NEEDS_RECOMMENDER,
  FOUR_STEPS,
  JOURNAL_POSTS,
  FAQS
} from "./data/products.js";

const FREE_SHIP_THRESHOLD = 1500000;
const CART_KEY = "ngoclinh_hb_cart_v1";

const state = {
  activeNeedId: NEEDS_RECOMMENDER[0].id,
  activeCategory: "all",
  searchQuery: "",
  sortBy: "featured",
  cart: loadCart()
};

const formatVND = (amount) =>
  new Intl.NumberFormat("vi-VN").format(amount) + "₫";

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
  } catch {
    // Ignore storage quota errors
  }
}

let toastTimer = null;
function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2600);
}

/* Sticky header elevation */
window.addEventListener(
  "scroll",
  () => {
    document.documentElement.classList.toggle("is-stuck", window.scrollY > 12);
  },
  { passive: true }
);

/* Top announcement bar dismiss */
const saleBar = document.getElementById("sale-bar");
const closeSaleBarBtn = document.getElementById("close-sale-bar");
if (sessionStorage.getItem("nl_sale_closed") === "1" && saleBar) {
  saleBar.hidden = true;
}
closeSaleBarBtn?.addEventListener("click", () => {
  if (saleBar) saleBar.hidden = true;
  sessionStorage.setItem("nl_sale_closed", "1");
});

/* Mobile Left-to-Right Slide-In Drawer */
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenuCloseBtn = document.getElementById("mobile-menu-close");
const mobileNavPanel = document.getElementById("mobile-nav-panel");
const mobileNavBackdrop = document.getElementById("mobile-nav-backdrop");

function setMobileMenuOpen(open) {
  if (!mobileMenuBtn || !mobileNavPanel) return;
  mobileMenuBtn.setAttribute("aria-expanded", String(open));
  mobileMenuBtn.setAttribute("aria-label", open ? "Đóng menu điều hướng" : "Mở menu điều hướng");
  mobileNavPanel.setAttribute("aria-hidden", String(!open));
  mobileNavPanel.classList.toggle("is-open", open);
  mobileNavBackdrop?.classList.toggle("is-open", open);
  const cartDrawer = document.getElementById("cart-drawer");
  if (open) {
    document.body.style.overflow = "hidden";
  } else if (!cartDrawer || cartDrawer.hidden) {
    document.body.style.overflow = "";
  }
}

mobileMenuBtn?.addEventListener("click", () => {
  const isOpen = mobileMenuBtn.getAttribute("aria-expanded") === "true";
  setMobileMenuOpen(!isOpen);
});

mobileMenuCloseBtn?.addEventListener("click", () => setMobileMenuOpen(false));
mobileNavBackdrop?.addEventListener("click", () => setMobileMenuOpen(false));

mobileNavPanel?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMobileMenuOpen(false));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMobileMenuOpen(false);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1220) {
    setMobileMenuOpen(false);
  }
});

/* Section 2: Interactive Recommender */
function renderNeedsRecommender() {
  const pillsEl = document.getElementById("needs-pills");
  const cardEl = document.getElementById("rec-card");
  if (!pillsEl || !cardEl) return;

  pillsEl.innerHTML = NEEDS_RECOMMENDER.map(
    (item) => `
      <button
        type="button"
        class="filter-pill press"
        aria-pressed="${item.id === state.activeNeedId}"
        data-need-id="${item.id}"
      >${item.pill}</button>
    `
  ).join("");

  const current =
    NEEDS_RECOMMENDER.find((x) => x.id === state.activeNeedId) ||
    NEEDS_RECOMMENDER[0];

  const includedProducts = current.productIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  cardEl.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 12px">
      <div style="font-weight: 600; color: var(--accent-deep)">Ngọc Linh gợi ý cho bạn</div>
      <h3 class="h-display" style="margin: 0; font-size: clamp(28px, 3.2vw, 44px); line-height: 1.12">${current.title}</h3>
      <p style="margin: 0; color: var(--ink-muted)">${current.why}</p>
      <div style="display: flex; flex-wrap: wrap; gap: 8px 24px; align-items: baseline; margin-top: 6px">
        <span class="rec-price">${formatVND(current.comboPrice)}</span>
        <span style="color: var(--ink-muted)">${current.meta}</span>
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px">
        ${includedProducts
          .map(
            (p) =>
              `<button type="button" class="btn-pill press" style="min-height: 36px; padding: 4px 12px; font-size: 15px" data-open-product="${p.id}">${p.shortName}</button>`
          )
          .join("")}
      </div>
    </div>

    <div style="display: flex; flex-direction: column; gap: 16px">
      <div style="font-weight: 600">Lợi ích nổi bật của bộ giải pháp</div>
      <div class="check-list">
        ${current.benefits
          .map(
            (b) => `
            <div class="check-item">
              <span class="check-icon" aria-hidden="true">✓</span>
              <span>${b}</span>
            </div>
          `
          )
          .join("")}
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px">
        <button type="button" class="btn-pill btn-pill--accent press" id="add-rec-combo-btn">Thêm trọn bộ vào giỏ</button>
        <a href="#san-pham" class="btn-pill press">Xem từng sản phẩm</a>
      </div>
    </div>
  `;

  pillsEl.querySelectorAll("[data-need-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeNeedId = btn.dataset.needId;
      renderNeedsRecommender();
    });
  });

  document.getElementById("add-rec-combo-btn")?.addEventListener("click", () => {
    current.productIds.forEach((id) => addToCart(id, 1, false));
    openCartDrawer();
    showToast(`Đã thêm ${current.title} vào giỏ hàng`);
  });
}

/* Section 3: 4-Step Routine */
function renderFourSteps() {
  const container = document.getElementById("four-steps-list");
  if (!container) return;

  container.innerHTML = FOUR_STEPS.map(
    (s) => `
      <article class="step-row">
        <div class="step-grid">
          <div style="display: flex; gap: 18px; align-items: center">
            <div class="step-badge">${s.step}</div>
            <h3 class="h-display h-card" style="margin: 0">${s.title}</h3>
          </div>
          <p style="margin: 0; color: var(--ink-muted)">${s.desc}</p>
          <div style="display: flex; flex-wrap: wrap; gap: 6px 24px; align-items: baseline; justify-content: space-between">
            <span>${s.meta}</span>
            <span class="h-display" style="font-weight: 700; font-size: 26px">${s.price}</span>
          </div>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-top: 16px">
          <button type="button" class="btn-pill btn-pill--accent press" data-add-cart="${s.productId}">Thêm sản phẩm gợi ý</button>
          <button type="button" class="btn-pill press" data-open-product="${s.productId}">Xem chi tiết ›</button>
        </div>
      </article>
    `
  ).join("");
}

/* Section 4: Catalog Filter, Sort & Render */
function getFilteredProducts() {
  const q = state.searchQuery.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const matchCat =
      state.activeCategory === "all" || p.category === state.activeCategory;
    if (!matchCat) return false;
    if (!q) return true;
    const haystack = [
      p.name,
      p.shortName,
      p.categoryLabel,
      p.summary,
      p.ingredients,
      ...p.benefits
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });

  if (state.sortBy === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sortBy === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else {
    list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }
  return list;
}

function renderCategoryPills() {
  const el = document.getElementById("category-pills");
  if (!el) return;
  el.innerHTML = CATEGORIES.map(
    (c) => `
      <button
        type="button"
        class="filter-pill press"
        aria-pressed="${c.id === state.activeCategory}"
        data-cat-id="${c.id}"
      >${c.label}</button>
    `
  ).join("");

  el.querySelectorAll("[data-cat-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeCategory = btn.dataset.catId;
      renderCategoryPills();
      renderProducts();
    });
  });
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  const empty = document.getElementById("catalog-empty");
  if (!grid || !empty) return;

  const list = getFilteredProducts();
  empty.hidden = list.length > 0;

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="p-card lift">
        <div class="p-thumb-wrap">
          <img class="p-thumb" src="${p.image}" alt="${p.name}" loading="lazy">
          <span class="p-badge" style="background: ${p.accentTone}">${p.badge}</span>
          <span class="p-sku">Mã: ${p.sku}</span>
        </div>
        <div class="p-body">
          <div class="p-cat">${p.categoryLabel}</div>
          <h3 class="p-title">${p.name}</h3>
          <p class="p-summary">${p.summary}</p>
          <div class="p-meta">
            <div>
              <div class="p-price">${formatVND(p.price)}</div>
              ${
                p.altPriceNote
                  ? `<div style="font-size: 13px; color: var(--accent-deep)">${p.altPriceNote}</div>`
                  : ""
              }
            </div>
            <span class="p-pack">${p.pack}</span>
          </div>
          <div class="p-actions">
            <button type="button" class="btn-pill press" data-open-product="${p.id}">Chi tiết</button>
            <button type="button" class="btn-pill btn-pill--accent press" data-add-cart="${p.id}">+ Giỏ hàng</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function renderMarquee() {
  const container = document.getElementById("product-marquee");
  if (!container) return;

  const half = Math.ceil(PRODUCTS.length / 2);
  const rowA = PRODUCTS.slice(0, half);
  const rowB = PRODUCTS.slice(half);

  const buildRow = (items, isBack) => {
    const html = items
      .map(
        (p) =>
          `<button type="button" class="mq-link" data-open-product="${p.id}">${p.shortName}</button><span aria-hidden="true" style="padding: 0 0.45em">✦</span>`
      )
      .join("");
    return `<div class="mqrow" ${isBack ? "data-back" : ""}>${html}${html}</div>`;
  };

  container.innerHTML = buildRow(rowA, false) + buildRow(rowB, true);
}

/* Section 7: Journal Articles */
function renderJournal() {
  const grid = document.getElementById("journal-grid");
  if (!grid) return;
  grid.innerHTML = JOURNAL_POSTS.map(
    (post) => `
      <button type="button" class="journal-card lift" data-open-article="${post.id}">
        <span class="journal-img-wrap">
          <img src="${post.image}" alt="${post.title}" loading="lazy">
        </span>
        <span style="font-size: 15px; color: var(--accent-deep); font-weight: 600">${post.tag} · ${post.readTime}</span>
        <span class="h-display" style="font-size: 24px; font-weight: 600; line-height: 1.3">${post.title}</span>
        <span style="font-size: 17px; color: var(--ink-muted)">${post.excerpt}</span>
      </button>
    `
  ).join("");
}

/* Section 8: FAQ Accordion */
function renderFaqs() {
  const list = document.getElementById("faq-list");
  if (!list) return;
  list.innerHTML = FAQS.map(
    (f, idx) => `
      <div class="faq-item">
        <button type="button" class="faq-btn" aria-expanded="${idx === 0}" aria-controls="faq-ans-${idx}">
          <span>${f.q}</span>
          <span class="faq-plus" aria-hidden="true">+</span>
        </button>
        <p id="faq-ans-${idx}" class="faq-ans" ${idx === 0 ? "" : "hidden"}>${f.a}</p>
      </div>
    `
  ).join("");

  list.querySelectorAll(".faq-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      const ans = document.getElementById(btn.getAttribute("aria-controls"));
      if (ans) ans.hidden = expanded;
    });
  });
}

/* Modals */
function openProductModal(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  const dialog = document.getElementById("product-dialog");
  const body = document.getElementById("product-dialog-body");
  if (!p || !dialog || !body) return;

  body.innerHTML = `
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; align-items: start">
      <div style="border-radius: 14px; overflow: hidden; border: 1px solid var(--divider); background: var(--bg-white); padding: 14px">
        <img src="${p.image}" alt="${p.name}" style="width: 100%; aspect-ratio: 4/3; object-fit: contain">
      </div>
      <div style="display: flex; flex-direction: column; gap: 10px">
        <span class="p-cat">${p.categoryLabel} · Mã ${p.sku}</span>
        <h3 id="pd-title" class="h-display" style="margin: 0; font-size: 28px; line-height: 1.2">${p.name}</h3>
        <div style="display: flex; align-items: baseline; gap: 12px">
          <span class="h-display" style="font-size: 30px; font-weight: 700">${formatVND(p.price)}</span>
          <span style="color: var(--ink-muted); font-size: 16px">${p.pack}</span>
        </div>
        ${p.altPriceNote ? `<div style="font-size: 15px; color: var(--accent-deep)">Tùy chọn khác: ${p.altPriceNote}</div>` : ""}
        <p style="margin: 4px 0 0; font-size: 18px">${p.summary}</p>
      </div>
    </div>

    <div style="margin-top: 22px; display: flex; flex-direction: column; gap: 16px; border-top: 1px solid var(--divider); padding-top: 18px">
      <div>
        <strong style="display: block; margin-bottom: 8px">Công dụng chính</strong>
        <div class="check-list">
          ${p.benefits
            .map(
              (b) => `
            <div class="check-item">
              <span class="check-icon" aria-hidden="true">✓</span>
              <span style="font-size: 18px">${b}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>
      <div>
        <strong style="display: block; margin-bottom: 4px">Thành phần nổi bật</strong>
        <p style="margin: 0; font-size: 17px; color: var(--ink-muted)">${p.ingredients}</p>
      </div>
      <div>
        <strong style="display: block; margin-bottom: 4px">Hướng dẫn sử dụng</strong>
        <p style="margin: 0; font-size: 17px; color: var(--ink-muted)">${p.usage}</p>
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; padding-top: 8px">
        <div class="qty-ctrl">
          <button type="button" id="modal-qty-minus" aria-label="Giảm số lượng">−</button>
          <span id="modal-qty-val">1</span>
          <button type="button" id="modal-qty-plus" aria-label="Tăng số lượng">+</button>
        </div>
        <button type="button" class="btn-pill btn-pill--accent press" id="modal-add-btn" style="flex: 1">Thêm vào giỏ hàng</button>
      </div>
    </div>
  `;

  let qty = 1;
  const qtyEl = document.getElementById("modal-qty-val");
  document.getElementById("modal-qty-minus")?.addEventListener("click", () => {
    qty = Math.max(1, qty - 1);
    if (qtyEl) qtyEl.textContent = String(qty);
  });
  document.getElementById("modal-qty-plus")?.addEventListener("click", () => {
    qty += 1;
    if (qtyEl) qtyEl.textContent = String(qty);
  });
  document.getElementById("modal-add-btn")?.addEventListener("click", () => {
    addToCart(p.id, qty, true);
    dialog.close();
  });

  dialog.showModal();
}

function openHandbookModal() {
  const dialog = document.getElementById("info-dialog");
  const titleEl = document.getElementById("info-dialog-title");
  const bodyEl = document.getElementById("info-dialog-body");
  if (!dialog || !titleEl || !bodyEl) return;

  titleEl.textContent = "Cẩm nang phối hợp dinh dưỡng theo khung giờ";
  bodyEl.innerHTML = `
    <p style="margin-top: 0; color: var(--ink-muted)">
      Chia đúng khung giờ giúp các vitamin tan trong nước và tan trong dầu hấp thu tối ưu, không cạnh tranh nhau.
    </p>
    <div style="display: flex; flex-direction: column; gap: 14px">
      <div style="background: var(--bg-white); border: 1px solid var(--divider); border-radius: 14px; padding: 18px">
        <strong style="color: var(--accent-deep)">BUỔI SÁNG · Năng lượng &amp; Khởi động</strong>
        <p style="margin: 6px 0 0; font-size: 18px">
          • Trước/trong bữa sáng: 1 ly <strong>All Plant Protein</strong> hoặc <strong>BodyKey</strong> (nếu kiểm soát cân nặng).<br>
          • Ngay sau ăn sáng: <strong>Vitamin C Kéo Dài</strong>, <strong>Vitamin B Dual-Action</strong>, <strong>Probiotic</strong> (hoặc uống trước ăn 15 phút).
        </p>
      </div>
      <div style="background: var(--bg-white); border: 1px solid var(--divider); border-radius: 14px; padding: 18px">
        <strong style="color: var(--accent-deep)">BUỔI TRƯA · Hấp thu vi chất tan trong dầu</strong>
        <p style="margin: 6px 0 0; font-size: 18px">
          • Ngay sau bữa trưa: <strong>Double X</strong> (hoặc Daily), <strong>Triple Omega-3</strong>, <strong>Vitamin E</strong>, <strong>CoQ10</strong>.<br>
          • Nhóm xương khớp: <strong>Cal Mag D</strong> + <strong>Joint Health</strong> uống chia đều sau bữa ăn.
        </p>
      </div>
      <div style="background: var(--bg-white); border: 1px solid var(--divider); border-radius: 14px; padding: 18px">
        <strong style="color: var(--accent-deep)">BUỔI TỐI · Phục hồi &amp; Thải độc</strong>
        <p style="margin: 6px 0 0; font-size: 18px">
          • Nếu ăn tối nhẹ giữ dáng: thay bằng 1 gói <strong>BodyKey</strong> trước 19h.<br>
          • Hỗ trợ gan &amp; tiêu hóa: <strong>Liver Health</strong> sau bữa ăn tối và uống đủ nước cùng <strong>Fiber Powder</strong> ban ngày.
        </p>
      </div>
    </div>
  `;
  dialog.showModal();
}

function openArticleModal(articleId) {
  const post = JOURNAL_POSTS.find((a) => a.id === articleId);
  const dialog = document.getElementById("info-dialog");
  const titleEl = document.getElementById("info-dialog-title");
  const bodyEl = document.getElementById("info-dialog-body");
  if (!post || !dialog || !titleEl || !bodyEl) return;

  titleEl.textContent = post.tag;
  bodyEl.innerHTML = `
    <img src="${post.image}" alt="${post.title}" style="width: 100%; aspect-ratio: 16/9; object-fit: cover; border-radius: 14px; border: 1px solid var(--divider); margin-bottom: 18px">
    <h3 class="h-display" style="margin: 0 0 14px; font-size: 30px; line-height: 1.2">${post.title}</h3>
    ${post.body.map((para) => `<p style="font-size: 19px; line-height: 1.65">${para}</p>`).join("")}
  `;
  dialog.showModal();
}

/* Search Dialog */
function renderModalSearch(query) {
  const container = document.getElementById("modal-search-results");
  if (!container) return;
  const q = query.trim().toLowerCase();
  const matches = q
    ? PRODUCTS.filter((p) =>
        [p.name, p.shortName, p.categoryLabel, p.summary, p.ingredients]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
    : PRODUCTS.slice(0, 6);

  if (matches.length === 0) {
    container.innerHTML = `<p style="color: var(--ink-muted)">Không tìm thấy sản phẩm phù hợp với “${query}”.</p>`;
    return;
  }

  container.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 10px">
      ${matches
        .map(
          (p) => `
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 12px 14px; background: var(--bg-white); border: 1px solid var(--divider); border-radius: 12px">
            <div style="min-width: 0">
              <div style="font-weight: 600">${p.name}</div>
              <div style="font-size: 15px; color: var(--ink-muted)">${p.categoryLabel} · ${formatVND(p.price)}</div>
            </div>
            <div style="display: flex; gap: 8px; flex: none">
              <button type="button" class="btn-pill press" style="min-height: 38px; padding: 6px 12px; font-size: 15px" data-search-pick="${p.id}">Xem</button>
              <button type="button" class="btn-pill btn-pill--accent press" style="min-height: 38px; padding: 6px 12px; font-size: 15px" data-add-cart="${p.id}">+ Giỏ</button>
            </div>
          </div>
        `
        )
        .join("")}
    </div>
  `;

  container.querySelectorAll("[data-search-pick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("search-dialog")?.close();
      openProductModal(btn.dataset.searchPick);
    });
  });
}

/* Shopping Cart */
function addToCart(productId, qty = 1, notify = true) {
  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: productId, qty });
  }
  saveCart();
  renderCart();
  if (notify) {
    const p = PRODUCTS.find((item) => item.id === productId);
    showToast(`Đã thêm ${p ? p.shortName : "sản phẩm"} vào giỏ`);
  }
}

function updateCartQty(productId, delta) {
  const item = state.cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== productId);
  }
  saveCart();
  renderCart();
}

function renderCart() {
  const countEl = document.getElementById("cart-count");
  const listEl = document.getElementById("cart-items-list");
  const subtotalEl = document.getElementById("cart-subtotal");
  const shipBarEl = document.getElementById("shipping-bar");
  const summaryInput = document.getElementById("order-summary-input");
  const footerEl = document.getElementById("cart-footer");

  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  if (countEl) countEl.textContent = String(totalCount);

  const detailed = state.cart
    .map((entry) => {
      const p = PRODUCTS.find((x) => x.id === entry.id);
      return p ? { ...p, qty: entry.qty } : null;
    })
    .filter(Boolean);

  const subtotal = detailed.reduce((sum, p) => sum + p.price * p.qty, 0);
  if (subtotalEl) subtotalEl.textContent = formatVND(subtotal);

  if (shipBarEl) {
    if (subtotal === 0) {
      shipBarEl.textContent = "Miễn phí giao hàng toàn quốc cho đơn từ 1.500.000₫.";
    } else if (subtotal >= FREE_SHIP_THRESHOLD) {
      shipBarEl.textContent = "✓ Đơn hàng của bạn đã đủ điều kiện Miễn phí giao hàng!";
    } else {
      const remain = FREE_SHIP_THRESHOLD - subtotal;
      shipBarEl.textContent = `Mua thêm ${formatVND(remain)} để được Miễn phí giao hàng toàn quốc.`;
    }
  }

  if (summaryInput) {
    summaryInput.value =
      detailed.map((p) => `${p.name} x${p.qty} (${formatVND(p.price * p.qty)})`).join("; ") +
      ` | Tổng: ${formatVND(subtotal)}`;
  }

  if (!listEl || !footerEl) return;

  if (detailed.length === 0) {
    footerEl.hidden = true;
    listEl.innerHTML = `
      <div style="text-align: center; padding: 48px 16px; color: var(--ink-muted)">
        <p style="font-family: var(--font-display); font-size: 24px; color: var(--ink); margin: 0 0 8px">Giỏ hàng đang trống</p>
        <p style="margin: 0 0 20px">Hãy chọn sản phẩm Nutrilite hoặc một bộ gợi ý lộ trình phù hợp với bạn nhé.</p>
        <button type="button" class="btn-pill btn-pill--accent press" id="empty-cart-browse">Xem sản phẩm</button>
      </div>
    `;
    document.getElementById("empty-cart-browse")?.addEventListener("click", () => {
      closeCartDrawer();
      document.getElementById("san-pham")?.scrollIntoView({ behavior: "smooth" });
    });
    return;
  }

  footerEl.hidden = false;
  listEl.innerHTML = detailed
    .map(
      (p) => `
      <div class="cart-item">
        <img src="${p.image}" alt="" style="width: 64px; height: 64px; object-fit: cover; border-radius: 10px; border: 1px solid var(--divider); flex: none">
        <div style="flex: 1; min-width: 0">
          <div style="font-weight: 600; font-size: 17px; line-height: 1.25">${p.name}</div>
          <div style="font-size: 15px; color: var(--ink-muted); margin-top: 2px">${formatVND(p.price)}</div>
        </div>
        <div class="qty-ctrl">
          <button type="button" data-cart-dec="${p.id}" aria-label="Giảm">−</button>
          <span>${p.qty}</span>
          <button type="button" data-cart-inc="${p.id}" aria-label="Tăng">+</button>
        </div>
      </div>
    `
    )
    .join("");

  listEl.querySelectorAll("[data-cart-dec]").forEach((btn) => {
    btn.addEventListener("click", () => updateCartQty(btn.dataset.cartDec, -1));
  });
  listEl.querySelectorAll("[data-cart-inc]").forEach((btn) => {
    btn.addEventListener("click", () => updateCartQty(btn.dataset.cartInc, 1));
  });
}

function openCartDrawer() {
  const drawer = document.getElementById("cart-drawer");
  if (!drawer) return;
  drawer.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
  const drawer = document.getElementById("cart-drawer");
  if (!drawer) return;
  drawer.hidden = true;
  document.body.style.overflow = "";
}

/* Netlify Form submission helper (works on live Netlify + graceful local preview) */
async function submitNetlifyForm(form) {
  const formData = new FormData(form);
  const body = new URLSearchParams(formData).toString();
  try {
    const res = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body
    });
    return res.ok;
  } catch {
    return false;
  }
}

/* Global Event Wiring */
document.addEventListener("click", (e) => {
  const openProdBtn = e.target.closest("[data-open-product]");
  if (openProdBtn) {
    openProductModal(openProdBtn.dataset.openProduct);
    return;
  }

  const addCartBtn = e.target.closest("[data-add-cart]");
  if (addCartBtn) {
    addToCart(addCartBtn.dataset.addCart, 1, true);
    return;
  }

  const filterJumpBtn = e.target.closest("[data-filter-jump]");
  if (filterJumpBtn) {
    state.activeCategory = filterJumpBtn.dataset.filterJump;
    renderCategoryPills();
    renderProducts();
    document.getElementById("san-pham")?.scrollIntoView({ behavior: "smooth" });
    return;
  }

  const articleBtn = e.target.closest("[data-open-article]");
  if (articleBtn) {
    openArticleModal(articleBtn.dataset.openArticle);
    return;
  }

  const closeDlgBtn = e.target.closest("[data-close-dialog]");
  if (closeDlgBtn) {
    document.getElementById(closeDlgBtn.dataset.closeDialog)?.close();
  }
});

/* Dialog backdrop close */
document.querySelectorAll("dialog.nl-dialog").forEach((dlg) => {
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
});

document.getElementById("catalog-search")?.addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  renderProducts();
});

document.getElementById("catalog-sort")?.addEventListener("change", (e) => {
  state.sortBy = e.target.value;
  renderProducts();
});

document.getElementById("open-handbook-btn")?.addEventListener("click", openHandbookModal);

document.getElementById("add-beauty-duo-btn")?.addEventListener("click", () => {
  ["all-plant-protein", "vitamin-c-er", "vitamin-e"].forEach((id) =>
    addToCart(id, 1, false)
  );
  openCartDrawer();
  showToast("Đã thêm Combo Sáng Da & Đề Kháng vào giỏ");
});

document.getElementById("open-search-btn")?.addEventListener("click", () => {
  const dlg = document.getElementById("search-dialog");
  const input = document.getElementById("modal-search-input");
  if (!dlg) return;
  renderModalSearch(input?.value || "");
  dlg.showModal();
  input?.focus();
});

document.getElementById("modal-search-input")?.addEventListener("input", (e) => {
  renderModalSearch(e.target.value);
});

document.getElementById("open-cart-btn")?.addEventListener("click", openCartDrawer);
document.getElementById("cta-open-cart-btn")?.addEventListener("click", openCartDrawer);
document.getElementById("close-cart-btn")?.addEventListener("click", closeCartDrawer);
document.getElementById("cart-drawer")?.addEventListener("click", (e) => {
  if (e.target.id === "cart-drawer") closeCartDrawer();
});

document.getElementById("consult-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  await submitNetlifyForm(form);
  form.hidden = true;
  const successBox = document.getElementById("consult-success");
  if (successBox) successBox.hidden = false;
});

document.getElementById("checkout-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  await submitNetlifyForm(form);
  state.cart = [];
  saveCart();
  renderCart();
  closeCartDrawer();
  showToast("Đã gửi đơn hàng thành công! Ngọc Linh sẽ liên hệ xác nhận sớm.");
  form.reset();
});

/* Initial Render */
renderNeedsRecommender();
renderFourSteps();
renderCategoryPills();
renderProducts();
renderMarquee();
renderJournal();
renderFaqs();
renderCart();

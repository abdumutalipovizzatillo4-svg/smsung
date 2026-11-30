/* ==========================================================================
   SAMSUNG EXPERIENCE — MAIN APPLICATION CONTROLLER
   ========================================================================== */

const AppState = {
  showcaseTab: 'featured',
  category: 'All',
  priceRange: 'all',
  brand: 'All',
  minRating: 0,
  sortBy: 'popular',
  catalogQuery: '',
  visibleLimit: 12
};

/* ---------------- OVERLAYS (MODALS & DRAWERS) ---------------- */

function openOverlayById(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('open');
  el.setAttribute('aria-hidden', 'false');
}

function closeOverlayById(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
}

function closeAllOverlays() {
  ['searchModal', 'productModal', 'infoModal', 'cartDrawer', 'wishlistDrawer', 'mobileDrawer'].forEach(closeOverlayById);
  closeMegaMenu();
}

function initOverlayClosers() {
  document.querySelectorAll('.close-modal, .close-drawer').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.close;
      if (targetId) closeOverlayById(targetId);
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeOverlayById(backdrop.id);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });
}

/* ---------------- THEME (LIGHT / DARK MODE) ---------------- */

function initThemeToggle() {
  const btn = document.getElementById('themeToggleBtn');
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  if (btn) {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem(STORAGE_KEYS.THEME, next);
      showToast(next === 'dark' ? 'Dark Mode faollashtirildi' : 'Light Mode faollashtirildi');
    });
  }
}

/* ---------------- NAVBAR & MEGA MENU ---------------- */

let megaCloseTimeout = null;

function openMegaMenu(key) {
  clearTimeout(megaCloseTimeout);
  const megaMenu = document.getElementById('megaMenu');
  const contentEl = document.getElementById('megaMenuContent');
  const data = MEGA_MENU_DATA[key];
  if (!megaMenu || !contentEl || !data) return;

  const featuredProds = data.featuredIds.map(getProductById).filter(Boolean);

  contentEl.innerHTML = `
    <div class="mega-sidebar">
      <h4>${escapeHtml(data.title)}</h4>
      <div class="mega-cat-list">
        ${data.categories.map((cat) => `<button type="button" class="mega-cat-btn" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)} &rarr;</button>`).join('')}
      </div>
    </div>
    <div class="mega-products-grid">
      ${featuredProds.map((p) => `
        <div class="mega-product-card" data-id="${p.id}">
          <img src="${p.image}" alt="${escapeHtml(p.name)}" />
          <h5>${escapeHtml(p.name)}</h5>
          <span>${formatPrice(p.price)}</span>
        </div>
      `).join('')}
    </div>
  `;

  contentEl.querySelectorAll('.mega-cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectCategoryAndScroll(btn.dataset.cat);
      closeMegaMenu();
    });
  });

  contentEl.querySelectorAll('.mega-product-card').forEach((card) => {
    card.addEventListener('click', () => {
      closeMegaMenu();
      openProductDetailModal(card.dataset.id);
    });
  });

  megaMenu.classList.add('open');
  megaMenu.setAttribute('aria-hidden', 'false');
}

function closeMegaMenu() {
  const megaMenu = document.getElementById('megaMenu');
  if (!megaMenu) return;
  megaMenu.classList.remove('open');
  megaMenu.setAttribute('aria-hidden', 'true');
}

function initNavbarAndDrawers() {
  const header = document.getElementById('mainHeader');

  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 12);
    const backTop = document.getElementById('backToTopBtn');
    if (backTop) backTop.classList.toggle('visible', window.scrollY > 450);
  }, { passive: true });

  document.querySelectorAll('.nav-item.has-mega').forEach((item) => {
    const key = item.dataset.mega;
    const btn = item.querySelector('.nav-link');

    item.addEventListener('mouseenter', () => openMegaMenu(key));
    item.addEventListener('mouseleave', () => {
      megaCloseTimeout = setTimeout(closeMegaMenu, 160);
    });
    btn?.addEventListener('click', () => {
      const isOpen = document.getElementById('megaMenu')?.classList.contains('open');
      if (isOpen) closeMegaMenu();
      else openMegaMenu(key);
    });
  });

  const megaMenuEl = document.getElementById('megaMenu');
  if (megaMenuEl) {
    megaMenuEl.addEventListener('mouseenter', () => clearTimeout(megaCloseTimeout));
    megaMenuEl.addEventListener('mouseleave', () => {
      megaCloseTimeout = setTimeout(closeMegaMenu, 160);
    });
  }

  // Mobile Drawer
  const mobileCategoryLinks = document.getElementById('mobileCategoryLinks');
  if (mobileCategoryLinks) {
    mobileCategoryLinks.innerHTML = CATEGORIES_META.map((cat) => `
      <li><button type="button" class="mobile-cat-item" data-cat="${escapeHtml(cat.name)}">${cat.icon} ${escapeHtml(cat.name)}</button></li>
    `).join('');

    mobileCategoryLinks.querySelectorAll('.mobile-cat-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeOverlayById('mobileDrawer');
        selectCategoryAndScroll(btn.dataset.cat);
      });
    });
  }

  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => openOverlayById('mobileDrawer'));
  document.getElementById('openCartBtn')?.addEventListener('click', () => {
    renderCartUI();
    openOverlayById('cartDrawer');
  });
  document.getElementById('openWishlistBtn')?.addEventListener('click', () => {
    renderWishlistUI();
    openOverlayById('wishlistDrawer');
  });
  document.getElementById('openAccountBtn')?.addEventListener('click', openDemoAccountModal);
  document.getElementById('checkoutBtn')?.addEventListener('click', openDemoCheckoutModal);
  document.getElementById('clearCartBtn')?.addEventListener('click', clearCart);

  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => closeOverlayById('mobileDrawer'));
  });

  document.querySelectorAll('.filter-trigger, .quick-cat-btn').forEach((el) => {
    el.addEventListener('click', (e) => {
      const cat = el.dataset.category;
      if (cat) {
        if (el.tagName === 'A') e.preventDefault();
        selectCategoryAndScroll(cat);
      }
    });
  });

  document.getElementById('backToTopBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function selectCategoryAndScroll(categoryName) {
  AppState.category = categoryName;
  AppState.visibleLimit = 20;
  const selectEl = document.getElementById('filterCategory');
  if (selectEl) selectEl.value = categoryName;
  renderCatalogGrid();
  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
}

/* ---------------- CATEGORIES & PRODUCT CARD BUILDER ---------------- */

function renderCategoriesGrid() {
  const grid = document.getElementById('categoryGrid');
  const selectEl = document.getElementById('filterCategory');

  if (selectEl) {
    selectEl.innerHTML = `<option value="All">Barcha toifalar (${CATEGORIES_META.length})</option>` +
      CATEGORIES_META.map((c) => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.name)}</option>`).join('');
  }

  if (!grid) return;

  grid.innerHTML = CATEGORIES_META.map((cat) => {
    const count = PRODUCTS.filter((p) => p.category === cat.name).length;
    return `
      <button type="button" class="category-card" data-cat="${escapeHtml(cat.name)}">
        <div class="cat-icon-box" aria-hidden="true">${cat.icon}</div>
        <h3>${escapeHtml(cat.name)}</h3>
        <span>${escapeHtml(cat.subtitle)} • ${count} ta</span>
      </button>
    `;
  }).join('');

  grid.querySelectorAll('.category-card').forEach((card) => {
    card.addEventListener('click', () => selectCategoryAndScroll(card.dataset.cat));
  });
}

function createProductCardHtml(product) {
  const wishActive = isInWishlist(product.id);
  const fullStars = Math.round(product.rating);
  const starsStr = '★'.repeat(fullStars) + '☆'.repeat(Math.max(0, 5 - fullStars));

  return `
    <article class="product-card" data-id="${product.id}">
      <div class="card-top-meta">
        <div>
          ${product.discountPercent > 0 ? `<span class="discount-pill">-${product.discountPercent}%</span>` : ''}
          ${product.isNew ? `<span class="new-pill">YANGI</span>` : ''}
        </div>
        <button type="button" class="wishlist-toggle ${wishActive ? 'active' : ''}" data-id="${product.id}" aria-label="Sevimlilarga qo‘shish" title="Sevimlilar">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
        </button>
      </div>

      <div class="card-image-wrap card-open-detail">
        <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" />
      </div>

      <span class="card-category">${escapeHtml(product.category)}</span>
      <h3 class="card-title card-open-detail">${escapeHtml(product.name)}</h3>
      <p class="card-desc">${escapeHtml(product.description)}</p>

      <div class="card-specs-mini">
        ${product.specs.slice(0, 2).map((s) => `<span class="spec-chip">${escapeHtml(s)}</span>`).join('')}
      </div>

      <div class="card-rating">
        <span class="stars" aria-hidden="true">${starsStr}</span>
        <strong>${product.rating.toFixed(1)}</strong>
        <span style="color:var(--text-muted);font-size:0.75rem;">(Demo reyting)</span>
      </div>

      <div class="card-price-block">
        <span class="current-price">${formatPrice(product.price)}</span>
        ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ''}
      </div>

      <div class="card-actions">
        <button type="button" class="btn btn-primary btn-sm card-add-cart">Savatga</button>
        <button type="button" class="btn btn-outline btn-sm card-buy-now">Hoziroq</button>
        <button type="button" class="btn btn-ghost btn-sm btn-details card-open-detail">Batafsil (View Details)</button>
      </div>
    </article>
  `;
}

function bindProductCardEvents(containerEl) {
  if (!containerEl) return;

  containerEl.querySelectorAll('.product-card').forEach((card) => {
    const id = card.dataset.id;

    card.querySelectorAll('.card-open-detail').forEach((el) => {
      el.addEventListener('click', () => openProductDetailModal(id));
    });

    card.querySelector('.card-add-cart')?.addEventListener('click', () => {
      addToCart(id);
    });

    card.querySelector('.card-buy-now')?.addEventListener('click', () => {
      addToCart(id);
      openOverlayById('cartDrawer');
    });

    card.querySelector('.wishlist-toggle')?.addEventListener('click', (e) => {
      toggleWishlist(id, e.currentTarget);
    });
  });
}

/* ---------------- SHOWCASE TABS (FEATURED / BEST SELLERS / NEW) ---------------- */

function renderShowcaseGrid() {
  const grid = document.getElementById('showcaseGrid');
  if (!grid) return;

  let list = PRODUCTS;
  if (AppState.showcaseTab === 'featured') {
    list = PRODUCTS.filter((p) => p.isFeatured);
  } else if (AppState.showcaseTab === 'bestseller') {
    list = PRODUCTS.filter((p) => p.isBestSeller);
  } else if (AppState.showcaseTab === 'new') {
    list = PRODUCTS.filter((p) => p.isNew);
  }

  const shown = list.slice(0, 8);
  grid.innerHTML = shown.map(createProductCardHtml).join('');
  bindProductCardEvents(grid);
}

function initShowcaseTabs() {
  document.querySelectorAll('.pill-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.pill-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      AppState.showcaseTab = tab.dataset.showcase;
      renderShowcaseGrid();
    });
  });
}

/* ---------------- CATALOG FILTERS & SORT ---------------- */

function getFilteredAndSortedProducts() {
  const list = PRODUCTS.filter((p) => {
    if (AppState.category !== 'All' && p.category !== AppState.category) return false;
    if (AppState.brand !== 'All' && p.brand !== AppState.brand) return false;
    if (AppState.minRating > 0 && p.rating < AppState.minRating) return false;

    if (AppState.priceRange !== 'all') {
      const [minStr, maxStr] = AppState.priceRange.split('-');
      const minP = Number(minStr);
      const maxP = Number(maxStr);
      if (p.price < minP || p.price > maxP) return false;
    }

    if (AppState.catalogQuery.trim()) {
      const q = AppState.catalogQuery.trim().toLowerCase();
      const hay = `${p.name} ${p.category} ${p.brand} ${p.description} ${p.specs.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }

    return true;
  });

  switch (AppState.sortBy) {
    case 'price-asc':
      return [...list].sort((a, b) => a.price - b.price);
    case 'price-desc':
      return [...list].sort((a, b) => b.price - a.price);
    case 'newest':
      return [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.rating - a.rating);
    case 'popular':
    default:
      return [...list].sort((a, b) => b.popularityScore - a.popularityScore);
  }
}

function renderCatalogGrid() {
  const grid = document.getElementById('catalogGrid');
  const counter = document.getElementById('catalogCounter');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  if (!grid) return;

  const filtered = getFilteredAndSortedProducts();
  const visibleItems = filtered.slice(0, AppState.visibleLimit);

  if (counter) {
    counter.textContent = `${filtered.length} ta mahsulot topildi (${visibleItems.length} tasi ko‘rsatilmoqda)`;
  }

  if (loadMoreBtn) {
    loadMoreBtn.style.display = visibleItems.length < filtered.length ? 'inline-flex' : 'none';
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <div class="empty-state-icon">📦</div>
        <h4>Tanlangan filterlar bo‘yicha mahsulot topilmadi</h4>
        <p style="margin:8px 0 18px;font-size:0.9rem;">Narx oralig‘ini, toifani yoki qidiruv so‘zini o‘zgartirib ko‘ring.</p>
        <button type="button" class="btn btn-primary btn-sm" id="emptyResetBtn">Filterlarni tozalash</button>
      </div>
    `;
    document.getElementById('emptyResetBtn')?.addEventListener('click', resetAllFilters);
    return;
  }

  grid.innerHTML = visibleItems.map(createProductCardHtml).join('');
  bindProductCardEvents(grid);
}

function resetAllFilters() {
  AppState.category = 'All';
  AppState.priceRange = 'all';
  AppState.brand = 'All';
  AppState.minRating = 0;
  AppState.sortBy = 'popular';
  AppState.catalogQuery = '';
  AppState.visibleLimit = 12;

  const catEl = document.getElementById('filterCategory');
  const priceEl = document.getElementById('filterPrice');
  const brandEl = document.getElementById('filterBrand');
  const ratingEl = document.getElementById('filterRating');
  const sortEl = document.getElementById('sortProducts');
  const searchEl = document.getElementById('catalogSearchInput');
  const clearBtn = document.getElementById('clearCatalogSearch');

  if (catEl) catEl.value = 'All';
  if (priceEl) priceEl.value = 'all';
  if (brandEl) brandEl.value = 'All';
  if (ratingEl) ratingEl.value = '0';
  if (sortEl) sortEl.value = 'popular';
  if (searchEl) searchEl.value = '';
  if (clearBtn) clearBtn.hidden = true;

  renderCatalogGrid();
}

function initFiltersAndSort() {
  document.getElementById('filterCategory')?.addEventListener('change', (e) => {
    AppState.category = e.target.value;
    AppState.visibleLimit = 20;
    renderCatalogGrid();
  });

  document.getElementById('filterPrice')?.addEventListener('change', (e) => {
    AppState.priceRange = e.target.value;
    renderCatalogGrid();
  });

  document.getElementById('filterBrand')?.addEventListener('change', (e) => {
    AppState.brand = e.target.value;
    renderCatalogGrid();
  });

  document.getElementById('filterRating')?.addEventListener('change', (e) => {
    AppState.minRating = Number(e.target.value);
    renderCatalogGrid();
  });

  document.getElementById('sortProducts')?.addEventListener('change', (e) => {
    AppState.sortBy = e.target.value;
    renderCatalogGrid();
  });

  document.getElementById('resetFiltersBtn')?.addEventListener('click', resetAllFilters);

  const catSearchInput = document.getElementById('catalogSearchInput');
  const clearCatSearch = document.getElementById('clearCatalogSearch');

  catSearchInput?.addEventListener('input', (e) => {
    AppState.catalogQuery = e.target.value;
    if (clearCatSearch) clearCatSearch.hidden = !e.target.value;
    renderCatalogGrid();
  });

  clearCatSearch?.addEventListener('click', () => {
    if (catSearchInput) catSearchInput.value = '';
    AppState.catalogQuery = '';
    clearCatSearch.hidden = true;
    renderCatalogGrid();
  });

  document.getElementById('loadMoreBtn')?.addEventListener('click', () => {
    AppState.visibleLimit += 12;
    renderCatalogGrid();
  });
}

/* ---------------- PRODUCT DETAILS MODAL ---------------- */

function openProductDetailModal(productId) {
  const product = getProductById(productId);
  const bodyEl = document.getElementById('productModalBody');
  if (!product || !bodyEl) return;

  let selectedColor = product.colors[0];
  let selectedStorage = product.storageOptions[0];
  let selectedQty = 1;

  bodyEl.innerHTML = `
    <div class="detail-grid">
      <div>
        <div class="detail-gallery-main">
          <img id="detailMainImg" src="${product.gallery[0]}" alt="${escapeHtml(product.name)}" />
        </div>
        <div class="detail-thumbs">
          ${product.gallery.map((imgSrc, idx) => `
            <button type="button" class="detail-thumb ${idx === 0 ? 'active' : ''}" data-src="${imgSrc}" aria-label="Rasm ${idx + 1}">
              <img src="${imgSrc}" alt="${escapeHtml(product.name)} ko‘rinish ${idx + 1}" />
            </button>
          `).join('')}
        </div>
      </div>

      <div>
        <span class="eyebrow">${escapeHtml(product.category)} • ${escapeHtml(product.brand)}</span>
        <h2 style="font-size:1.75rem;margin-bottom:10px;">${escapeHtml(product.name)}</h2>
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
          <strong style="font-size:1.5rem;color:var(--brand-blue);">${formatPrice(product.price)}</strong>
          ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ''}
          <span style="font-size:0.84rem;color:var(--warning);">★ ${product.rating.toFixed(1)} (Demo)</span>
        </div>

        <p style="color:var(--text-secondary);font-size:0.94rem;">${escapeHtml(product.description)}</p>

        <div class="detail-option-group">
          <label>Rangni tanlang:</label>
          <div class="option-pills" id="detailColorPills">
            ${product.colors.map((c, i) => `<button type="button" class="option-pill ${i === 0 ? 'active' : ''}" data-val="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('')}
          </div>
        </div>

        <div class="detail-option-group">
          <label>Xotira / Variant:</label>
          <div class="option-pills" id="detailStoragePills">
            ${product.storageOptions.map((s, i) => `<button type="button" class="option-pill ${i === 0 ? 'active' : ''}" data-val="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join('')}
          </div>
        </div>

        <div class="detail-option-group">
          <label>Miqdor:</label>
          <div class="qty-stepper">
            <button type="button" id="detailQtyDec">−</button>
            <span id="detailQtyVal">1</span>
            <button type="button" id="detailQtyInc">+</button>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px;">
          <button type="button" id="detailAddCartBtn" class="btn btn-primary" style="flex:1;">Add to Cart</button>
          <button type="button" id="detailBuyNowBtn" class="btn btn-outline" style="flex:1;">Buy Now</button>
          <button type="button" id="detailWishBtn" class="btn btn-ghost">♡ Sevimlilar</button>
        </div>

        <div class="detail-specs-table">
          <strong style="font-size:0.86rem;text-transform:uppercase;color:var(--text-muted);">Texnik xususiyatlar (Demo)</strong>
          ${product.specs.map((sp, i) => `
            <div class="detail-spec-row">
              <span>Xususiyat #${i + 1}</span>
              <strong>${escapeHtml(sp)}</strong>
            </div>
          `).join('')}
        </div>

        <div style="margin-top:22px;padding-top:16px;border-top:1px solid var(--border-color);">
          <strong style="display:block;margin-bottom:10px;">Customer Reviews (Demo sharhlar)</strong>
          <p style="font-size:0.86rem;color:var(--text-secondary);">★★★★★ “Dizayn va ishlash tezligi a’lo darajada. Interfeys juda qulay.” — <strong>Azizbek T.</strong></p>
          <p style="font-size:0.86rem;color:var(--text-secondary);margin-top:6px;">★★★★☆ “Ekran sifati va funksionalligi kutganimdan ham yaxshi chiqdi.” — <strong>Dilnoza M.</strong></p>
        </div>
      </div>
    </div>
  `;

  // Gallery thumbnails
  const mainImg = document.getElementById('detailMainImg');
  bodyEl.querySelectorAll('.detail-thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      bodyEl.querySelectorAll('.detail-thumb').forEach((t) => t.classList.remove('active'));
      thumb.classList.add('active');
      if (mainImg) mainImg.src = thumb.dataset.src;
    });
  });

  // Option pills
  bodyEl.querySelectorAll('#detailColorPills .option-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      bodyEl.querySelectorAll('#detailColorPills .option-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      selectedColor = pill.dataset.val;
    });
  });

  bodyEl.querySelectorAll('#detailStoragePills .option-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      bodyEl.querySelectorAll('#detailStoragePills .option-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      selectedStorage = pill.dataset.val;
    });
  });

  // Quantity stepper
  const qtyValEl = document.getElementById('detailQtyVal');
  document.getElementById('detailQtyDec')?.addEventListener('click', () => {
    if (selectedQty > 1) {
      selectedQty -= 1;
      if (qtyValEl) qtyValEl.textContent = String(selectedQty);
    }
  });
  document.getElementById('detailQtyInc')?.addEventListener('click', () => {
    selectedQty += 1;
    if (qtyValEl) qtyValEl.textContent = String(selectedQty);
  });

  document.getElementById('detailAddCartBtn')?.addEventListener('click', () => {
    addToCart(product.id, { color: selectedColor, storage: selectedStorage, qty: selectedQty });
    closeOverlayById('productModal');
  });

  document.getElementById('detailBuyNowBtn')?.addEventListener('click', () => {
    addToCart(product.id, { color: selectedColor, storage: selectedStorage, qty: selectedQty });
    closeOverlayById('productModal');
    openOverlayById('cartDrawer');
  });

  document.getElementById('detailWishBtn')?.addEventListener('click', () => {
    toggleWishlist(product.id);
  });

  openOverlayById('productModal');
}

/* ---------------- DEMO MODALS (CHECKOUT, ACCOUNT, LEGAL, CONTACT) ---------------- */

function openDemoCheckoutModal() {
  if (StoreState.cart.length === 0) {
    showToast('Savat bo‘sh! Avval mahsulot qo‘shing.', 'error');
    return;
  }

  const total = StoreState.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const body = document.getElementById('infoModalBody');
  if (!body) return;

  closeOverlayById('cartDrawer');
  body.innerHTML = `
    <span class="eyebrow">Frontend Demo Checkout</span>
    <h3 style="font-size:1.5rem;margin-bottom:12px;">Buyurtma simulyatsiyasi</h3>
    <p style="color:var(--text-secondary);font-size:0.92rem;margin-bottom:18px;">
      Bu frontend demo loyiha bo‘lgani uchun haqiqiy bank kartasi yoki to‘lov tizimiga ulanmagan. Savatdagi <strong>${StoreState.cart.reduce((s, i) => s + i.qty, 0)} ta</strong> mahsulot uchun demo buyurtmani tasdiqlashingiz mumkin.
    </p>
    <div style="background:var(--bg-secondary);padding:16px;border-radius:var(--radius-md);margin-bottom:20px;">
      <div style="display:flex;justify-content:space-between;font-size:1.05rem;">
        <span>Demo jami summa:</span>
        <strong>${formatPrice(total)}</strong>
      </div>
    </div>
    <button type="button" id="confirmDemoOrderBtn" class="btn btn-primary btn-block">Demo buyurtmani yakunlash</button>
  `;

  openOverlayById('infoModal');

  document.getElementById('confirmDemoOrderBtn')?.addEventListener('click', () => {
    clearCart();
    closeOverlayById('infoModal');
    showToast('Demo buyurtma qabul qilindi! (Haqiqiy to‘lov amalga oshirilmadi)', 'success');
  });
}

function openDemoAccountModal() {
  const body = document.getElementById('infoModalBody');
  if (!body) return;
  body.innerHTML = `
    <span class="eyebrow">Foydalanuvchi Profili (Demo)</span>
    <h3 style="font-size:1.45rem;margin-bottom:10px;">Mehmon Foydalanuvchi</h3>
    <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:16px;">
      LocalStorage holati: Savatda <strong>${StoreState.cart.reduce((s, i) => s + i.qty, 0)}</strong> ta mahsulot, Sevimlilarda <strong>${StoreState.wishlist.length}</strong> ta mahsulot saqlangan.
    </p>
    <button type="button" class="btn btn-primary btn-sm" id="closeAccountDemoBtn">Tushunarli</button>
  `;
  openOverlayById('infoModal');
  document.getElementById('closeAccountDemoBtn')?.addEventListener('click', () => closeOverlayById('infoModal'));
}

function initFaqAndForms() {
  // FAQ Accordion
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Galaxy AI Interactive Switcher
  const aiMessages = {
    translate: {
      tag: 'Real-vaqt tarjima faol (Demo)',
      quote: '“Salom! Ertaga soat 10:00 da uchrashuvimiz bormi?” &rarr; <strong>“Hello! Do we have our meeting tomorrow at 10:00 AM?”</strong>'
    },
    photo: {
      tag: 'ProVisual & Generative Edit (Demo)',
      quote: 'Kadrdagi ortiqcha obyektlar bir teginishda olib tashlandi va yoritish muvozanati avtomatik sozlandi.'
    },
    smartthings: {
      tag: 'SmartThings AI Energy (Demo)',
      quote: 'Muzlatkich va kir yuvish mashinasi energiya tejamkor jadvalga o‘tkazildi • Taxminiy tejash: <strong>18% (Demo)</strong>.'
    }
  };

  const aiOutputBox = document.getElementById('aiOutputBox');
  document.querySelectorAll('.ai-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.ai-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      const mode = chip.dataset.aiMode;
      const data = aiMessages[mode];
      if (aiOutputBox && data) {
        aiOutputBox.innerHTML = `<p class="ai-tag">${data.tag}</p><p class="ai-quote">${data.quote}</p>`;
      }
    });
  });

  // Newsletter Form
  const form = document.getElementById('newsletterForm');
  const emailInput = document.getElementById('newsletterEmail');
  const feedback = document.getElementById('newsletterFeedback');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = (emailInput?.value || '').trim();
    if (!val || !val.includes('@') || !val.includes('.')) {
      if (feedback) {
        feedback.style.color = 'var(--danger)';
        feedback.textContent = 'Iltimos, to‘g‘ri elektron pochta manzilini kiriting.';
      }
      return;
    }
    if (feedback) {
      feedback.style.color = 'var(--success)';
      feedback.textContent = `Tabriklaymiz! ${val} manzili demo obuna ro‘yxatiga qo‘shildi.`;
    }
    if (emailInput) emailInput.value = '';
    showToast('Yangiliklarga obuna bo‘ldingiz (Demo)', 'success');
  });

  // Footer Legal & Contact buttons
  document.getElementById('footerContactBtn')?.addEventListener('click', () => {
    const body = document.getElementById('infoModalBody');
    if (!body) return;
    body.innerHTML = `
      <span class="eyebrow">Aloqa (Demo)</span>
      <h3 style="font-size:1.45rem;margin-bottom:10px;">Qo‘llab-quvvatlash ma’lumotlari</h3>
      <p style="color:var(--text-secondary);font-size:0.92rem;">Ushbu loyiha mustaqil frontend demo bo‘lib, rasmiy Samsung qo‘llab-quvvatlash xizmati emas. Rasmiy yordam uchun Samsung rasmiy sahifasiga murojaat qiling.</p>
    `;
    openOverlayById('infoModal');
  });

  document.querySelectorAll('.legal-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.legal;
      const body = document.getElementById('infoModalBody');
      if (!body) return;
      body.innerHTML = `
        <span class="eyebrow">Huquqiy Eslatma (Demo)</span>
        <h3 style="font-size:1.45rem;margin-bottom:10px;">${type === 'privacy' ? 'Privacy Policy (Demo)' : 'Terms & Conditions (Demo)'}</h3>
        <p style="color:var(--text-secondary);font-size:0.92rem;">
          Saytdagi savat, sevimlilar va mavzu sozlamalari faqat foydalanuvchi brauzeridagi <code>LocalStorage</code> ichida saqlanadi. Tashqi serverga shaxsiy ma’lumotlar yuborilmaydi.
        </p>
      `;
      openOverlayById('infoModal');
    });
  });
}

function renderOfferVisuals() {
  const v1 = document.getElementById('offerVisual1');
  const v2 = document.getElementById('offerVisual2');
  const p1 = getProductById('p-01');
  const p2 = getProductById('p-22');
  if (v1 && p1) v1.innerHTML = `<img src="${p1.image}" alt="${escapeHtml(p1.name)}" />`;
  if (v2 && p2) v2.innerHTML = `<img src="${p2.image}" alt="${escapeHtml(p2.name)}" />`;
}

/* ---------------- BOOTSTRAP ---------------- */

document.addEventListener('DOMContentLoaded', () => {
  initPageLoader();
  initThemeToggle();
  renderHeroCarousel();
  renderCategoriesGrid();
  renderOfferVisuals();
  renderShowcaseGrid();
  renderCatalogGrid();
  initShowcaseTabs();
  initFiltersAndSort();
  initSearchSystem();
  initNavbarAndDrawers();
  initOverlayClosers();
  initFaqAndForms();
  renderCartUI();
  renderWishlistUI();
  initScrollReveal();
});
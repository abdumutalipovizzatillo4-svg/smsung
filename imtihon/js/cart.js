/* ==========================================================================
   SAMSUNG EXPERIENCE — SHOPPING CART, WISHLIST & LOCALSTORAGE ENGINE
   ========================================================================== */

const STORAGE_KEYS = {
  CART: 'samsung_exp_cart_v1',
  WISHLIST: 'samsung_exp_wishlist_v1',
  THEME: 'samsung_exp_theme_v1'
};

const StoreState = {
  cart: [],
  wishlist: []
};

function loadStoreState() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '[]');
    const savedWish = JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST) || '[]');
    StoreState.cart = Array.isArray(savedCart) ? savedCart : [];
    StoreState.wishlist = Array.isArray(savedWish) ? savedWish : [];
  } catch (err) {
    StoreState.cart = [];
    StoreState.wishlist = [];
  }
}

function saveCartState() {
  try {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(StoreState.cart));
  } catch (err) {
    // Ignore storage quota errors
  }
}

function saveWishlistState() {
  try {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(StoreState.wishlist));
  } catch (err) {
    // Ignore storage quota errors
  }
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  const icon = type === 'success' ? '✓' : type === 'error' ? '!' : '✦';
  toast.innerHTML = `<strong style="color:#60a5fa">${icon}</strong><span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 2600);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/* ---------------- CART OPERATIONS ---------------- */

function addToCart(productId, options = {}) {
  const product = getProductById(productId);
  if (!product) return;

  const color = options.color || product.colors[0];
  const storage = options.storage || product.storageOptions[0];
  const qty = Math.max(1, parseInt(options.qty, 10) || 1);

  const existingIndex = StoreState.cart.findIndex(
    (item) => item.id === product.id && item.color === color && item.storage === storage
  );

  if (existingIndex > -1) {
    StoreState.cart[existingIndex].qty += qty;
  } else {
    StoreState.cart.push({
      key: `${product.id}__${color}__${storage}`,
      id: product.id,
      name: product.name,
      price: product.price,
      oldPrice: product.oldPrice || product.price,
      image: product.image,
      color,
      storage,
      qty
    });
  }

  saveCartState();
  renderCartUI();
  showToast(`"${product.name}" savatga qo‘shildi`, 'success');
}

function updateCartQty(itemKey, delta) {
  const idx = StoreState.cart.findIndex((i) => i.key === itemKey);
  if (idx === -1) return;

  const nextQty = StoreState.cart[idx].qty + delta;
  if (nextQty <= 0) {
    StoreState.cart.splice(idx, 1);
  } else {
    StoreState.cart[idx].qty = nextQty;
  }

  saveCartState();
  renderCartUI();
}

function removeFromCart(itemKey) {
  StoreState.cart = StoreState.cart.filter((i) => i.key !== itemKey);
  saveCartState();
  renderCartUI();
  showToast('Mahsulot savatdan o‘chirildi');
}

function clearCart() {
  StoreState.cart = [];
  saveCartState();
  renderCartUI();
  showToast('Savat tozalandi');
}

function renderCartUI() {
  const badge = document.getElementById('cartBadge');
  const drawerCount = document.getElementById('drawerCartCount');
  const itemsContainer = document.getElementById('cartItemsContainer');
  const subtotalEl = document.getElementById('cartSubtotal');
  const savedEl = document.getElementById('cartSaved');
  const totalEl = document.getElementById('cartTotal');

  const totalCount = StoreState.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = StoreState.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const saved = StoreState.cart.reduce((sum, item) => {
    const diff = item.oldPrice > item.price ? (item.oldPrice - item.price) * item.qty : 0;
    return sum + diff;
  }, 0);

  if (badge) badge.textContent = String(totalCount);
  if (drawerCount) drawerCount.textContent = String(totalCount);
  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (savedEl) savedEl.textContent = `-${formatPrice(saved)}`;
  if (totalEl) totalEl.textContent = formatPrice(subtotal);

  if (!itemsContainer) return;

  if (StoreState.cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🛒</div>
        <h4>Savatingiz hozircha bo‘sh</h4>
        <p style="margin:8px 0 18px;font-size:0.88rem;">Katalogdan o‘zingizga mos Samsung qurilmasini tanlang.</p>
        <a href="#catalog" class="btn btn-primary btn-sm" id="emptyCartCatalogBtn">Katalogga o‘tish</a>
      </div>
    `;
    const jumpBtn = document.getElementById('emptyCartCatalogBtn');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => closeOverlayById('cartDrawer'));
    }
    return;
  }

  itemsContainer.innerHTML = StoreState.cart.map((item) => `
    <div class="cart-item-row" data-key="${escapeHtml(item.key)}">
      <div class="cart-item-img">
        <img src="${item.image}" alt="${escapeHtml(item.name)}" />
      </div>
      <div class="cart-item-info">
        <h4>${escapeHtml(item.name)}</h4>
        <p class="cart-item-variant">${escapeHtml(item.color)} • ${escapeHtml(item.storage)}</p>
        <strong>${formatPrice(item.price * item.qty)}</strong>
        <div class="cart-item-controls">
          <div class="qty-stepper">
            <button type="button" class="cart-dec" aria-label="Kamaytirish">−</button>
            <span>${item.qty}</span>
            <button type="button" class="cart-inc" aria-label="Ko‘paytirish">+</button>
          </div>
          <button type="button" class="remove-item-btn">O‘chirish</button>
        </div>
      </div>
    </div>
  `).join('');

  itemsContainer.querySelectorAll('.cart-item-row').forEach((row) => {
    const key = row.dataset.key;
    row.querySelector('.cart-dec')?.addEventListener('click', () => updateCartQty(key, -1));
    row.querySelector('.cart-inc')?.addEventListener('click', () => updateCartQty(key, 1));
    row.querySelector('.remove-item-btn')?.addEventListener('click', () => removeFromCart(key));
  });
}

/* ---------------- WISHLIST OPERATIONS ---------------- */

function isInWishlist(productId) {
  return StoreState.wishlist.includes(productId);
}

function toggleWishlist(productId, triggerBtn = null) {
  const product = getProductById(productId);
  if (!product) return;

  const idx = StoreState.wishlist.indexOf(productId);
  let added = false;

  if (idx > -1) {
    StoreState.wishlist.splice(idx, 1);
    showToast(`"${product.name}" sevimlilardan olib tashlandi`);
  } else {
    StoreState.wishlist.push(productId);
    added = true;
    showToast(`"${product.name}" sevimlilarga qo‘shildi`, 'success');
  }

  saveWishlistState();
  renderWishlistUI();
  syncWishlistButtons(productId, added);

  if (triggerBtn && added) {
    triggerBtn.classList.add('pop');
    setTimeout(() => triggerBtn.classList.remove('pop'), 400);
  }
}

function syncWishlistButtons(productId, isActive) {
  document.querySelectorAll(`.wishlist-toggle[data-id="${productId}"]`).forEach((btn) => {
    btn.classList.toggle('active', isActive);
  });
}

function renderWishlistUI() {
  const badge = document.getElementById('wishlistBadge');
  const drawerCount = document.getElementById('drawerWishCount');
  const container = document.getElementById('wishlistContainer');

  if (badge) badge.textContent = String(StoreState.wishlist.length);
  if (drawerCount) drawerCount.textContent = String(StoreState.wishlist.length);
  if (!container) return;

  const wishProducts = StoreState.wishlist
    .map((id) => getProductById(id))
    .filter(Boolean);

  if (wishProducts.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🤍</div>
        <h4>Sevimlilar ro‘yxati bo‘sh</h4>
        <p style="margin-top:8px;font-size:0.88rem;">Yoqtirgan qurilmalardagi yurakcha tugmasini bosib saqlang.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = wishProducts.map((prod) => `
    <div class="cart-item-row">
      <div class="cart-item-img">
        <img src="${prod.image}" alt="${escapeHtml(prod.name)}" />
      </div>
      <div class="cart-item-info">
        <h4>${escapeHtml(prod.name)}</h4>
        <p class="cart-item-variant">${escapeHtml(prod.category)} • <strong>${formatPrice(prod.price)}</strong></p>
        <div style="display:flex;gap:8px;margin-top:8px;">
          <button type="button" class="btn btn-primary btn-sm wish-add-cart" data-id="${prod.id}">Savatga</button>
          <button type="button" class="btn btn-ghost btn-sm wish-remove" data-id="${prod.id}">O‘chirish</button>
        </div>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.wish-add-cart').forEach((btn) => {
    btn.addEventListener('click', () => {
      addToCart(btn.dataset.id);
      closeOverlayById('wishlistDrawer');
      openOverlayById('cartDrawer');
    });
  });

  container.querySelectorAll('.wish-remove').forEach((btn) => {
    btn.addEventListener('click', () => toggleWishlist(btn.dataset.id));
  });
}

loadStoreState();
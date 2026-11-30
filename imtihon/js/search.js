/* ==========================================================================
   SAMSUNG EXPERIENCE — REAL-TIME SEARCH & PRICE/CATEGORY/NAME MATCHING
   ========================================================================== */

function searchProducts(query) {
  const raw = (query || '').trim().toLowerCase();
  if (!raw) return PRODUCTS.slice(0, 8);

  // Price filter support inside search, e.g. "<500", "under 800", "$1000"
  const numMatch = raw.match(/(\d+)/);
  const wantsUnder = raw.includes('gacha') || raw.includes('under') || raw.includes('<') || raw.includes('arzon');

  return PRODUCTS.filter((prod) => {
    const hay = `${prod.name} ${prod.category} ${prod.brand} ${prod.description} ${prod.specs.join(' ')}`.toLowerCase();
    const textHit = hay.includes(raw);

    let priceHit = false;
    if (numMatch) {
      const targetPrice = Number(numMatch[1]);
      priceHit = wantsUnder
        ? prod.price <= targetPrice
        : Math.abs(prod.price - targetPrice) <= 250 || String(prod.price).includes(numMatch[1]);
    }

    return textHit || priceHit;
  });
}

function renderSearchResults(query, containerEl) {
  if (!containerEl) return;
  const matches = searchProducts(query);

  if (matches.length === 0) {
    containerEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🔍</div>
        <h4>“${escapeHtml(query)}” bo‘yicha mahsulot topilmadi</h4>
        <p style="margin-top:6px;font-size:0.88rem;">Boshqa kalit so‘z yoki toifa nomini kiriting (masalan: Galaxy S26, OLED, Buds3, Watch).</p>
      </div>
    `;
    return;
  }

  containerEl.innerHTML = matches.slice(0, 12).map((prod) => `
    <div class="search-result-item" data-id="${prod.id}">
      <div class="search-result-left">
        <img src="${prod.image}" alt="${escapeHtml(prod.name)}" />
        <div>
          <h4 style="font-size:0.95rem;">${escapeHtml(prod.name)}</h4>
          <p style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(prod.category)} • ★ ${prod.rating} (Demo)</p>
        </div>
      </div>
      <div style="text-align:right;">
        <strong style="color:var(--brand-blue);font-size:1rem;">${formatPrice(prod.price)}</strong>
      </div>
    </div>
  `).join('');

  containerEl.querySelectorAll('.search-result-item').forEach((row) => {
    row.addEventListener('click', () => {
      closeOverlayById('searchModal');
      openProductDetailModal(row.dataset.id);
    });
  });
}

function initSearchSystem() {
  const openBtn = document.getElementById('openSearchBtn');
  const modal = document.getElementById('searchModal');
  const input = document.getElementById('globalSearchInput');
  const resultsEl = document.getElementById('globalSearchResults');

  if (openBtn && modal) {
    openBtn.addEventListener('click', () => {
      openOverlayById('searchModal');
      renderSearchResults(input ? input.value : '', resultsEl);
      setTimeout(() => input && input.focus(), 120);
    });
  }

  if (input && resultsEl) {
    input.addEventListener('input', (e) => {
      renderSearchResults(e.target.value, resultsEl);
    });
  }

  document.querySelectorAll('.suggestion-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const q = chip.dataset.query || '';
      if (input) input.value = q;
      renderSearchResults(q, resultsEl);
    });
  });

  // Keyboard shortcut Ctrl+K / Cmd+K
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openOverlayById('searchModal');
      renderSearchResults(input ? input.value : '', resultsEl);
      setTimeout(() => input && input.focus(), 120);
    }
  });
}
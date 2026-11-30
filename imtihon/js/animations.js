/* ==========================================================================
   SAMSUNG EXPERIENCE — PAGE LOADER, SCROLL REVEAL & HERO CAROUSEL
   ========================================================================== */

let heroCurrentIndex = 0;
let heroAutoTimer = null;

function initPageLoader() {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;

  const hideLoader = () => {
    loader.classList.add('loaded');
  };

  window.addEventListener('load', () => {
    setTimeout(hideLoader, 320);
  });

  // Safety fallback in case assets take long
  setTimeout(hideLoader, 1600);
}

function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

function renderHeroCarousel() {
  const sliderEl = document.getElementById('heroSlider');
  const dotsEl = document.getElementById('heroDots');
  if (!sliderEl || !dotsEl) return;

  sliderEl.innerHTML = HERO_SLIDES.map((slide, idx) => {
    const prod = getProductById(slide.id) || PRODUCTS[0];
    return `
      <div class="hero-slide ${idx === 0 ? 'active' : ''}" data-index="${idx}">
        <div class="hero-content">
          <span class="hero-badge">${escapeHtml(slide.badge)}</span>
          <h1>${escapeHtml(slide.title)}</h1>
          <p>${escapeHtml(slide.subtitle)}</p>
          <div class="hero-price-tag">${escapeHtml(slide.priceText)}</div>
          <div class="hero-cta-group">
            <button type="button" class="btn btn-primary hero-shop-btn" data-id="${prod.id}">${escapeHtml(slide.primaryCta)}</button>
            <button type="button" class="btn btn-outline hero-learn-btn" data-id="${prod.id}">${escapeHtml(slide.secondaryCta)}</button>
          </div>
        </div>
        <div class="hero-visual">
          <img src="${prod.image}" alt="${escapeHtml(slide.title)}" />
        </div>
      </div>
    `;
  }).join('');

  dotsEl.innerHTML = HERO_SLIDES.map((_, idx) => `
    <button type="button" class="hero-dot ${idx === 0 ? 'active' : ''}" aria-label="${idx + 1}-slayd" data-index="${idx}"></button>
  `).join('');

  // Bind slide actions
  sliderEl.querySelectorAll('.hero-shop-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      addToCart(btn.dataset.id);
      openOverlayById('cartDrawer');
    });
  });

  sliderEl.querySelectorAll('.hero-learn-btn').forEach((btn) => {
    btn.addEventListener('click', () => openProductDetailModal(btn.dataset.id));
  });

  dotsEl.querySelectorAll('.hero-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      goToHeroSlide(Number(dot.dataset.index));
      restartHeroAutoplay();
    });
  });

  document.getElementById('heroPrev')?.addEventListener('click', () => {
    goToHeroSlide(heroCurrentIndex - 1);
    restartHeroAutoplay();
  });

  document.getElementById('heroNext')?.addEventListener('click', () => {
    goToHeroSlide(heroCurrentIndex + 1);
    restartHeroAutoplay();
  });

  // Touch swipe support
  let touchStartX = 0;
  sliderEl.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  sliderEl.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 45) {
      goToHeroSlide(diff > 0 ? heroCurrentIndex + 1 : heroCurrentIndex - 1);
      restartHeroAutoplay();
    }
  }, { passive: true });

  startHeroAutoplay();
}

function goToHeroSlide(index) {
  const total = HERO_SLIDES.length;
  heroCurrentIndex = ((index % total) + total) % total;

  document.querySelectorAll('#heroSlider .hero-slide').forEach((slide, idx) => {
    slide.classList.toggle('active', idx === heroCurrentIndex);
  });

  document.querySelectorAll('#heroDots .hero-dot').forEach((dot, idx) => {
    dot.classList.toggle('active', idx === heroCurrentIndex);
  });
}

function startHeroAutoplay() {
  stopHeroAutoplay();
  heroAutoTimer = setInterval(() => {
    goToHeroSlide(heroCurrentIndex + 1);
  }, 5500);
}

function stopHeroAutoplay() {
  if (heroAutoTimer) {
    clearInterval(heroAutoTimer);
    heroAutoTimer = null;
  }
}

function restartHeroAutoplay() {
  startHeroAutoplay();
}